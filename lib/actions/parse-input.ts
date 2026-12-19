import type { z } from "zod";

import { ApiError, type FieldErrors } from "@/lib/api/api-error";

/**
 * Checks what the browser sent to a server action. Anyone can call an action
 * directly, so the form's own checks are not enough.
 */
export function parseInput<Schema extends z.ZodType>(
  schema: Schema,
  input: unknown,
): z.output<Schema> {
  const result = schema.safeParse(input);
  if (result.success) return result.data;

  const fieldErrors: FieldErrors = {};
  for (const { path, message } of result.error.issues) {
    fieldErrors[path.join(".")] ??= message;
  }
  throw new ApiError(400, "Check your details.", fieldErrors);
}
