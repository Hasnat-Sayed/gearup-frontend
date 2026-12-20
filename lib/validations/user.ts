import { z } from "zod";

export const activeStatusSchema = z.enum(["ACTIVE", "SUSPENDED"]);
