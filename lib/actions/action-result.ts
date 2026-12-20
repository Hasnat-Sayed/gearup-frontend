import type { FieldErrors } from "@/lib/api/api-error";

export type ActionFailure = {
  ok: false;
  status: number;
  message: string;
  fieldErrors: FieldErrors;
};

export type ActionResult<T = void> = { ok: true; data: T } | ActionFailure;
