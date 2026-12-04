"use client";

import * as React from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertCircle,
  Briefcase,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileDown,
  Layers,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  RotateCcw,
  Send,
  ShoppingBag,
} from "lucide-react";
import { LinkedInIcon } from "@/components/icons/LinkedInIcon";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { profile } from "@/data/portfolio";
import {
  CONTACT_INTENTS,
  contactFormSchema,
  type ContactFormValues,
  type ContactIntent,
} from "@/lib/validations";
import { cn } from "@/lib/utils";

const DRAFT_STORAGE_KEY = "dhruvik_portfolio_contact_draft_v1";

const INTENT_CONFIG: Record<
  ContactIntent,
  {
    icon: React.ComponentType<{ className?: string }>;
    placeholder: string;
  }
> = {
  "Full-Time Role": {
    icon: Briefcase,
    placeholder:
      "Share the role, team stack, location/remote policy, and what problems you're hiring to solve...",
  },
  "Shopify App": {
    icon: ShoppingBag,
    placeholder:
      "Tell me about your Shopify store or app idea—catalog scale, integrations, or timeline...",
  },
  "SaaS / Project": {
    icon: Layers,
    placeholder:
      "Describe the product, target architecture, key milestones, and when you'd like to kick off...",
  },
  "Say Hello": {
    icon: MessageSquare,
    placeholder:
      "Drop a quick note, technical question, or collaboration idea—happy to chat...",
  },
};

interface FallbackState {
  visible: boolean;
  message: string;
}

interface ReceiptState {
  intent: ContactIntent;
  name: string;
  email: string;
  message: string;
}

function formatIstTime(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}

let cachedIstTime = "";

function subscribeIstClock(callback: () => void) {
  cachedIstTime = formatIstTime(new Date());
  const intervalId = window.setInterval(() => {
    const next = formatIstTime(new Date());
    if (next !== cachedIstTime) {
      cachedIstTime = next;
      callback();
    }
  }, 30_000);
  return () => window.clearInterval(intervalId);
}

function getIstSnapshot(): string {
  if (!cachedIstTime) {
    cachedIstTime = formatIstTime(new Date());
  }
  return cachedIstTime;
}

function getIstServerSnapshot(): string | null {
  return null;
}

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = React.useState(false);
  const istTime = React.useSyncExternalStore(
    subscribeIstClock,
    getIstSnapshot,
    getIstServerSnapshot
  );
  const [receipt, setReceipt] = React.useState<ReceiptState | null>(null);
  const [fallback, setFallback] = React.useState<FallbackState>({
    visible: false,
    message: "",
  });

  const {
    register,
    handleSubmit,
    reset,
    setError,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    mode: "onTouched",
    defaultValues: {
      intent: "Full-Time Role",
      name: "",
      email: "",
      message: "",
      hp: "",
    },
  });

  const watchedIntent =
    useWatch({ control, name: "intent" }) ?? "Full-Time Role";
  const watchedName = useWatch({ control, name: "name" }) ?? "";
  const watchedEmail = useWatch({ control, name: "email" }) ?? "";
  const watchedMessage = useWatch({ control, name: "message" }) ?? "";

  const hasDraftContent = Boolean(
    watchedName.trim() || watchedEmail.trim() || watchedMessage.trim()
  );

  // Restore draft ONLY on an accidental page reload in the same tab (never on a fresh visit)
  React.useEffect(() => {
    try {
      // Clean up any legacy localStorage draft from earlier versions
      window.localStorage.removeItem(DRAFT_STORAGE_KEY);

      const navEntry = performance.getEntriesByType("navigation")[0] as
        | PerformanceNavigationTiming
        | undefined;
      const isReload = navEntry?.type === "reload";

      if (!isReload) {
        window.sessionStorage.removeItem(DRAFT_STORAGE_KEY);
        return;
      }

      const raw = window.sessionStorage.getItem(DRAFT_STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw) as Partial<ContactFormValues>;
      if (
        saved.intent &&
        (CONTACT_INTENTS as readonly string[]).includes(saved.intent)
      ) {
        setValue("intent", saved.intent);
      }
      if (typeof saved.name === "string" && saved.name) {
        setValue("name", saved.name);
      }
      if (typeof saved.email === "string" && saved.email) {
        setValue("email", saved.email);
      }
      if (typeof saved.message === "string" && saved.message) {
        setValue("message", saved.message);
      }
    } catch {
      // Ignore storage access or malformed JSON errors
    }
  }, [setValue]);

  const hasSkippedInitialPersistRef = React.useRef(false);

  // Persist draft in sessionStorage (tab-scoped) as user types
  React.useEffect(() => {
    if (!hasSkippedInitialPersistRef.current) {
      hasSkippedInitialPersistRef.current = true;
      return;
    }

    try {
      if (watchedName || watchedEmail || watchedMessage) {
        window.sessionStorage.setItem(
          DRAFT_STORAGE_KEY,
          JSON.stringify({
            intent: watchedIntent,
            name: watchedName,
            email: watchedEmail,
            message: watchedMessage,
          })
        );
      } else {
        window.sessionStorage.removeItem(DRAFT_STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota / private mode errors
    }
  }, [watchedIntent, watchedName, watchedEmail, watchedMessage]);

  const clearDraft = () => {
    reset({
      intent: "Full-Time Role",
      name: "",
      email: "",
      message: "",
      hp: "",
    });
    setFallback({ visible: false, message: "" });
    try {
      window.sessionStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      toast.success("Email copied!", { description: profile.email });
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      toast.error(
        "Could not copy automatically. Please copy the address manually."
      );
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
        setReceipt({
          intent: values.intent,
          name: values.name,
          email: values.email,
          message: values.message,
        });
        toast.success("Message sent!", {
          description: "Thanks for reaching out—I'll get back to you soon.",
        });
        reset({
          intent: values.intent,
          name: "",
          email: "",
          message: "",
          hp: "",
        });
        try {
          window.sessionStorage.removeItem(DRAFT_STORAGE_KEY);
        } catch {
          // Ignore
        }
        return;
      }

      if (response.status === 400 && payload.errors) {
        for (const [field, messages] of Object.entries(payload.errors)) {
          const firstError = messages?.[0];
          if (
            firstError &&
            (field === "name" ||
              field === "email" ||
              field === "message" ||
              field === "intent")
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
            payload.message ||
            "Please wait a few minutes before sending another message.",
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

  const handleTextareaKeyDown = (
    event: React.KeyboardEvent<HTMLTextAreaElement>
  ) => {
    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
      event.preventDefault();
      void handleSubmit(onSubmit)();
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
          {/* Interactive Contact Card */}
          <Card className="border-border/80 bg-card/90 lg:col-span-3">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle className="text-base">Send a Message</CardTitle>
              {!receipt && hasDraftContent && (
                <span className="font-mono text-[11px] text-muted-foreground">
                  Draft auto-saved
                </span>
              )}
            </CardHeader>

            <CardContent>
              <AnimatePresence mode="wait">
                {receipt ? (
                  <motion.div
                    key="receipt"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-5 py-2"
                  >
                    <div className="flex items-start gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-emerald-500/35 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="h-5 w-5" />
                      </span>
                      <div className="space-y-1">
                        <h3 className="text-lg font-semibold text-foreground">
                          Message delivered, {receipt.name}!
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          Your note reached my inbox. I typically reply within
                          24 hours.
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl border border-border/80 bg-muted/40 p-4 text-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-2.5 text-[11px] text-muted-foreground">
                        <span className="font-medium text-emerald-600 dark:text-emerald-400">
                          Sent successfully
                        </span>
                        <span className="font-mono">
                          Topic: {receipt.intent}
                        </span>
                      </div>
                      <dl className="mt-3 space-y-1.5 text-foreground/90">
                        <div className="flex flex-wrap gap-2">
                          <dt className="text-muted-foreground">Reply to:</dt>
                          <dd className="break-all font-mono">
                            {receipt.email}
                          </dd>
                        </div>
                        <div className="space-y-1 pt-1">
                          <dt className="text-muted-foreground">Message:</dt>
                          <dd className="line-clamp-3 leading-relaxed text-muted-foreground">
                            {receipt.message}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setReceipt(null)}
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Send another message
                      </Button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    onSubmit={handleSubmit(onSubmit)}
                    noValidate
                    className="space-y-5"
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

                    {/* Topic / Intent Selector */}
                    <div className="space-y-2">
                      <span className="text-xs font-medium text-foreground">
                        What brings you here?
                      </span>
                      <div
                        role="radiogroup"
                        aria-label="Inquiry topic"
                        className="grid grid-cols-2 gap-2 sm:grid-cols-4"
                      >
                        {CONTACT_INTENTS.map((intentOption) => {
                          const Icon = INTENT_CONFIG[intentOption].icon;
                          const isSelected = watchedIntent === intentOption;
                          return (
                            <button
                              key={intentOption}
                              type="button"
                              role="radio"
                              aria-checked={isSelected}
                              onClick={() =>
                                setValue("intent", intentOption, {
                                  shouldValidate: true,
                                })
                              }
                              className={cn(
                                "flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                isSelected
                                  ? "border-emerald-500/60 bg-emerald-500/10 text-foreground shadow-xs"
                                  : "border-border/80 bg-background/60 text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                              )}
                            >
                              <Icon
                                className={cn(
                                  "h-3.5 w-3.5 shrink-0",
                                  isSelected
                                    ? "text-emerald-500"
                                    : "text-muted-foreground"
                                )}
                              />
                              <span className="truncate">{intentOption}</span>
                            </button>
                          );
                        })}
                      </div>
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
                          aria-describedby={
                            errors.name ? "contact-name-error" : undefined
                          }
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
                          aria-describedby={
                            errors.email ? "contact-email-error" : undefined
                          }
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
                          {watchedMessage.length} / 2000
                        </span>
                      </div>
                      <Textarea
                        id="contact-message"
                        placeholder={INTENT_CONFIG[watchedIntent].placeholder}
                        rows={5}
                        maxLength={2000}
                        onKeyDown={handleTextareaKeyDown}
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
                            <p className="leading-relaxed">
                              {fallback.message}
                            </p>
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
                                {copiedEmail ? (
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

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
                      <div className="flex items-center gap-3">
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
                        <span className="hidden items-center gap-1 font-mono text-[11px] text-muted-foreground sm:inline-flex">
                          <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 text-[10px]">
                            ⌘
                          </kbd>
                          <span>+</span>
                          <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 text-[10px]">
                            ↵
                          </kbd>
                        </span>
                      </div>

                      {hasDraftContent && (
                        <button
                          type="button"
                          onClick={clearDraft}
                          className="inline-flex cursor-pointer items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
                        >
                          <RotateCcw className="h-3 w-3" />
                          Clear draft
                        </button>
                      )}
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </CardContent>
          </Card>

          {/* Direct Contact Card */}
          <Card className="flex flex-col justify-between border-border/80 bg-card/90 lg:col-span-2">
            <CardHeader className="pb-4">
              <CardTitle className="text-base">Direct Channels</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col justify-between space-y-6">
              <div className="space-y-3.5 text-sm">
                {/* Live Local Time & Availability */}
                <div className="rounded-lg border border-emerald-500/25 bg-emerald-500/5 p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-medium text-foreground">
                      <span className="relative flex h-2 w-2" aria-hidden="true">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                      </span>
                      Available to connect
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-700 dark:text-emerald-400">
                      <Clock className="h-3 w-3" />
                      {istTime ? `${istTime} IST` : "IST (UTC+5:30)"}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    Usually responds within 24 hours.
                  </p>
                </div>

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
                    {copiedEmail ? (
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
                    download={profile.resumeFilename}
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
