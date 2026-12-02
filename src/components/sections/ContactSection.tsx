"use client";

import * as React from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  Check,
  Copy,
  FileDown,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { LinkedInIcon } from "@/components/icons/LinkedInIcon";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { profile } from "@/data/portfolio";
import {
  contactFormSchema,
  type ContactFormValues,
} from "@/lib/validations";

interface FallbackState {
  visible: boolean;
  message: string;
}

export function ContactSection() {
  const [copied, setCopied] = React.useState(false);
  const [fallback, setFallback] = React.useState<FallbackState>({
    visible: false,
    message: "",
  });

  const {
    register,
    handleSubmit,
    reset,
    setError,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      message: "",
      hp: "",
    },
  });

  const messageValue = useWatch({ control, name: "message" }) ?? "";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      toast.success("Email copied!", { description: profile.email });
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy automatically. Please copy the address manually.");
    }
  };

  const onSubmit = async (values: ContactFormValues) => {
    setFallback({ visible: false, message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        message?: string;
        fallback?: boolean;
        errors?: Partial<Record<keyof ContactFormValues, string[]>>;
      };

      if (response.ok) {
        toast.success("Message sent!", {
          description: "Thanks for reaching out—I'll get back to you soon.",
        });
        reset();
        return;
      }

      if (response.status === 400 && payload.errors) {
        for (const [field, messages] of Object.entries(payload.errors)) {
          const firstError = messages?.[0];
          if (
            firstError &&
            (field === "name" || field === "email" || field === "message")
          ) {
            setError(field, { type: "server", message: firstError });
          }
        }
        toast.error("Please check the highlighted fields", {
          description: payload.message || "Some form fields need your attention.",
        });
        return;
      }

      if (response.status === 503 || payload.fallback) {
        const msg =
          payload.message ||
          "Direct form delivery is not configured yet. Please email me directly using the links below.";
        setFallback({ visible: true, message: msg });
        toast.info("Use direct email instead", { description: profile.email });
        return;
      }

      if (response.status === 429) {
        toast.error("Too many requests", {
          description:
            payload.message || "Please wait a few minutes before sending another message.",
        });
        return;
      }

      toast.error("Could not send message", {
        description: payload.message || "Please try again or email me directly.",
      });
    } catch {
      setFallback({
        visible: true,
        message:
          "Network error while sending the form. You can reach me immediately by email below.",
      });
      toast.error("Network error", {
        description: "Please use the direct email option below.",
      });
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Contact
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Let&apos;s Build Something Reliable
          </h2>
          <p className="max-w-xl text-sm text-muted-foreground sm:text-base">
            Looking to hire a Full-Stack or Shopify developer, or want to
            discuss a project? Send a message here or reach out directly.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-5">
          {/* Contact Form */}
          <Card className="border-border/80 bg-card/90 lg:col-span-3">
            <CardHeader>
              <CardTitle className="text-base">Send a Message</CardTitle>
            </CardHeader>
            <CardContent>
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="space-y-4"
              >
                {/* Honeypot field — hidden from humans and assistive tech */}
                <div className="sr-only" inert>
                  <input
                    id="contact-hp"
                    type="text"
                    tabIndex={-1}
                    autoComplete="new-password"
                    aria-label="Leave this field empty"
                    {...register("hp")}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="text-xs font-medium text-foreground"
                    >
                      Name
                    </label>
                    <Input
                      id="contact-name"
                      placeholder="Your name"
                      autoComplete="name"
                      maxLength={100}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                      {...register("name")}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        className="text-xs text-destructive"
                        role="alert"
                      >
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="text-xs font-medium text-foreground"
                    >
                      Email
                    </label>
                    <Input
                      id="contact-email"
                      type="email"
                      placeholder="you@company.com"
                      autoComplete="email"
                      maxLength={160}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                      {...register("email")}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        className="text-xs text-destructive"
                        role="alert"
                      >
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="contact-message"
                      className="text-xs font-medium text-foreground"
                    >
                      Message
                    </label>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {messageValue.length} / 2000
                    </span>
                  </div>
                  <Textarea
                    id="contact-message"
                    placeholder="Tell me about the role, project, or problem you're solving..."
                    rows={5}
                    maxLength={2000}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "contact-message-error" : undefined
                    }
                    {...register("message")}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="text-xs text-destructive"
                      role="alert"
                    >
                      {errors.message.message}
                    </p>
                  )}
                </div>

                {fallback.visible && (
                  <div
                    role="status"
                    className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-3.5 text-xs text-foreground"
                  >
                    <div className="flex items-start gap-2">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                      <div className="space-y-2.5">
                        <p className="leading-relaxed">{fallback.message}</p>
                        <div className="flex flex-wrap gap-2">
                          <Button asChild size="sm" variant="default">
                            <a href={`mailto:${profile.email}`}>
                              <Mail className="h-3.5 w-3.5" />
                              Email {profile.email}
                            </a>
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={handleCopyEmail}
                          >
                            {copied ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-emerald-500" />
                                Copied!
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" />
                                Copy Email
                              </>
                            )}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Direct Contact Card */}
          <Card className="flex flex-col justify-between border-border/80 bg-card/90 lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-base">Direct Channels</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col justify-between space-y-6">
              <div className="space-y-3.5 text-sm">
                <div className="rounded-lg border border-border/75 bg-muted/40 p-3.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Email
                  </p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="mt-1 block break-all font-mono text-xs text-foreground underline-offset-4 hover:underline"
                  >
                    {profile.email}
                  </a>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleCopyEmail}
                    className="mt-3 w-full"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy Email
                      </>
                    )}
                  </Button>
                </div>

                <div className="space-y-2.5 pt-1 text-xs text-muted-foreground">
                  <p className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 shrink-0 text-foreground/70" />
                    <a
                      href={`tel:${profile.phone}`}
                      className="transition-colors hover:text-foreground"
                    >
                      {profile.phone}
                    </a>
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-foreground/70" />
                    <span>{profile.location}</span>
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2 border-t border-border/70 pt-4">
                <Button asChild variant="outline" className="w-full">
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                    Connect on LinkedIn
                  </a>
                </Button>
                <Button asChild variant="secondary" className="w-full">
                  <a
                    href={profile.resumePath}
                    download="Dhruvik_Chavda_Resume.pdf"
                  >
                    <FileDown className="h-4 w-4" />
                    Download Resume (PDF)
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
