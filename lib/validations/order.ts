import { z } from "zod";

const rentalDay = z.iso.date("Choose your rental dates.");

export const orderSchema = z
  .object({
    startDate: rentalDay,
    endDate: rentalDay,
    items: z
      .array(
        z.object({
          gearItemId: z.string().min(1),
          quantity: z.int().positive(),
        }),
      )
      .min(1, "Your bag is empty."),
  })
  .refine(({ startDate, endDate }) => endDate > startDate, {
    path: ["endDate"],
    message: "The return day must be after the pick-up day.",
  });

export const gearIdsSchema = z.array(z.string().min(1)).max(50);

export const nextStatusSchema = z.enum(["CONFIRMED", "PICKED_UP", "RETURNED"]);
