import type { ApiFailure } from "@/lib/api/types";

export type FieldErrors = Record<string, string>;

// Status 0 means the backend never answered.
const NETWORK_ERROR = 0;

export class ApiError extends Error {
  readonly status: number;
  readonly fieldErrors: FieldErrors;

  constructor(status: number, message: string, fieldErrors: FieldErrors = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.fieldErrors = fieldErrors;
  }

  static network() {
    return new ApiError(
      NETWORK_ERROR,
      "Can't reach GearUp right now. Check your connection and try again.",
    );
  }

  static fromResponse(status: number, body: ApiFailure) {
    return new ApiError(status, body.message, getFieldErrors(body));
  }

  get isNetworkError() {
    return this.status === NETWORK_ERROR;
  }
}

// Turns [{ path: "body.email", message }] into { email: message }.
function getFieldErrors({ errorDetails }: ApiFailure): FieldErrors {
  if (!Array.isArray(errorDetails)) return {};

  const fieldErrors: FieldErrors = {};
  for (const { path, message } of errorDetails) {
    const field = path.replace(/^(body|query|params)\./, "");
    fieldErrors[field] ??= message;
  }
  return fieldErrors;
}
