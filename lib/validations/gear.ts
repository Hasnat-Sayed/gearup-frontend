import { z } from "zod";

import { MAX_PHOTOS } from "@/lib/photos";

export const gearSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(120, "Keep the name under 120 characters."),
  categoryId: z.string().min(1, "Choose a category."),
  brand: z.string().trim().max(60, "Keep the brand under 60 characters."),
  pricePerDay: z
    .number("Enter a price.")
    .positive("The price must be more than $0.")
    .max(10_000, "The price can't be more than $10,000.")
    .multipleOf(0.01, "Use at most 2 decimals, like 12.50."),
  quantityTotal: z
    .number("Enter how many you own.")
    .int("Use a whole number.")
    .min(1, "You need at least 1 unit.")
    .max(1000, "You can list up to 1000 units."),
  description: z
    .string()
    .trim()
    .min(10, "Description must be at least 10 characters.")
    .max(2000, "Keep the description under 2000 characters."),
  images: z
    .array(z.url({ protocol: /^https?$/, error: "One photo has a bad link." }))
    .min(1, "Add at least one photo.")
    .max(MAX_PHOTOS, `Use up to ${MAX_PHOTOS} photos.`),
});

export type GearValues = z.infer<typeof gearSchema>;
