import { z } from "zod";

export const CONTACT_INTENTS = [
  "Full-Time Role",
  "Shopify App",
  "SaaS / Project",
  "Say Hello",
] as const;

export type ContactIntent = (typeof CONTACT_INTENTS)[number];

export const contactFormSchema = z.object({
  intent: z.enum(CONTACT_INTENTS),
  name: z
    .string()
    .trim()
    .min(1, "Please enter your name.")
    .min(2, "Name must be at least 2 characters.")
    .max(100, "Name must be 100 characters or fewer.")
    .regex(
      /^[a-zA-Z\u00C0-\u024F\s.'-]+$/,
      "Name can only contain letters, spaces, periods, hyphens, and apostrophes."
    ),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .email("Please enter a valid email address (e.g. name@company.com).")
    .max(160, "Email must be 160 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(1, "Please enter a message.")
    .min(10, "Message must be at least 10 characters.")
    .max(2000, "Message must be 2000 characters or fewer."),
  // Hidden honeypot field — handled silently on the server; never fail client focus
  hp: z.string().optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
