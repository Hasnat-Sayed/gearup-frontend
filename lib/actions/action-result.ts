import type { FieldErrors } from "@/lib/api/api-error";

export type ActionFailure = {
  ok: false;
  status: number;
  message: string;
  fieldErrors: FieldErrors;
};

// What every server action returns. Forms check `ok` to know what to show.
export type ActionResult<T = void> = { ok: true; data: T } | ActionFailure;
