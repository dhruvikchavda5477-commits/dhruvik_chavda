import { NextResponse } from "next/server";
import { Resend } from "resend";
import { profile } from "@/data/portfolio";
import { contactFormSchema } from "@/lib/validations";

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;

const ipRequests = new Map<string, number[]>();

function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0]?.trim() || "unknown";
  }
  const realIp = request.headers.get("x-real-ip");
  return realIp?.trim() || "unknown";
}

function isRateLimited(ip: string): { limited: boolean; retryAfterSec: number } {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recentTimestamps = (ipRequests.get(ip) ?? []).filter(
    (timestamp) => timestamp > windowStart
  );

  if (recentTimestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = recentTimestamps[0] ?? now;
    const retryAfterSec = Math.max(
      1,
      Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000)
    );
    ipRequests.set(ip, recentTimestamps);
    return { limited: true, retryAfterSec };
  }

  recentTimestamps.push(now);
  ipRequests.set(ip, recentTimestamps);

  // Prevent unbounded growth in long-lived instances
  if (ipRequests.size > 1000) {
    for (const [key, timestamps] of ipRequests.entries()) {
      const valid = timestamps.filter((t) => t > windowStart);
      if (valid.length === 0) {
        ipRequests.delete(key);
      } else {
        ipRequests.set(key, valid);
      }
    }
  }

  return { limited: false, retryAfterSec: 0 };
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  // Silently accept honeypot-filled submissions to avoid tipping off bots
  if (
    typeof body === "object" &&
    body !== null &&
    "hp" in body &&
    typeof (body as { hp?: unknown }).hp === "string" &&
    (body as { hp: string }).hp.trim().length > 0
  ) {
    return NextResponse.json({ ok: true, message: "Message received." });
  }

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message || "Invalid form data.";
    return NextResponse.json(
      { ok: false, message: firstIssue, errors: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const ip = getClientIp(request);
  const rateLimit = isRateLimited(ip);
  if (rateLimit.limited) {
    return NextResponse.json(
      {
        ok: false,
        message: "Too many messages sent recently. Please try again in a few minutes.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateLimit.retryAfterSec),
        },
      }
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      {
        ok: false,
        fallback: true,
        message:
          "Email delivery is not configured on this deployment yet. Please reach out directly via email below.",
      },
      { status: 503 }
    );
  }

  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || profile.email;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    "Portfolio Contact <onboarding@resend.dev>";

  const { intent, name, email, message } = parsed.data;
  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `[${intent}] Portfolio Inquiry from ${name}`,
      text: `Topic: ${intent}\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; line-height: 1.6; color: #18181b; max-width: 600px;">
          <h2 style="margin: 0 0 12px; font-size: 18px;">New Portfolio Inquiry</h2>
          <p style="margin: 4px 0;"><strong>Topic:</strong> ${escapeHtml(intent)}</p>
          <p style="margin: 4px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p style="margin: 4px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
          <hr style="border: 0; border-top: 1px solid #e4e4e7; margin: 16px 0;" />
          <p style="white-space: pre-wrap; margin: 0;">${escapeHtml(message)}</p>
        </div>
      `,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          fallback: true,
          message:
            "Unable to deliver via Resend right now. Please email me directly below.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Message sent successfully.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        fallback: true,
        message:
          "Temporary error sending your message. Please email me directly below.",
      },
      { status: 502 }
    );
  }
}
