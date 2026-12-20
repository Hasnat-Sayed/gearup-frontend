import { z } from "zod";

export const categorySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Write at least 2 characters.")
    .max(30, "Keep it under 30 characters."),
});

export type CategoryValues = z.infer<typeof categorySchema>;
