import { z } from "zod";

import { registerSchema } from "@/lib/validations/auth";

export const activeStatusSchema = z.enum(["ACTIVE", "SUSPENDED"]);

export const profileSchema = registerSchema.pick({ name: true, phone: true });

export type ProfileValues = z.infer<typeof profileSchema>;
