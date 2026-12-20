import { z } from "zod";

import { idSchema } from "@/lib/validations/id";

export const reviewFormSchema = z.object({
  rating: z.int().min(1, "Choose your stars first.").max(5),
  comment: z
    .string()
    .trim()
    .max(1000, "Keep it under 1000 characters.")
    .refine(({ length }) => length === 0 || length >= 3, {
      message: "Write at least 3 characters, or leave it empty.",
    }),
});

export const reviewSchema = reviewFormSchema.extend({ gearItemId: idSchema });

export type ReviewFormValues = z.infer<typeof reviewFormSchema>;
export type ReviewValues = z.infer<typeof reviewSchema>;
