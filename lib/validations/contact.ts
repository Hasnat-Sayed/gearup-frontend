import { z } from "zod";

export const CONTACT_TOPICS = [
  "Renting gear",
  "Listing my gear",
  "Payments",
  "Something else",
] as const;

// The message travels inside a mailto link, and very long links get cut off.
export const MAX_MESSAGE_LENGTH = 1000;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name."),
  topic: z.enum(CONTACT_TOPICS),
  message: z
    .string()
    .trim()
    .min(10, "Write at least 10 characters.")
    .max(MAX_MESSAGE_LENGTH, `Keep it under ${MAX_MESSAGE_LENGTH} characters.`),
});

export type ContactValues = z.infer<typeof contactSchema>;
