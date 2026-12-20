import "server-only";

import { unstable_rethrow } from "next/navigation";

import type { ActionResult } from "@/lib/actions/action-result";
import { ApiError } from "@/lib/api/api-error";

export async function runAction<T>(
  action: () => Promise<T>,
): Promise<ActionResult<T>> {
  try {
    return { ok: true, data: await action() };
  } catch (error) {
    unstable_rethrow(error);

    if (error instanceof ApiError) {
      return {
        ok: false,
        status: error.status,
        message: error.message,
        fieldErrors: error.fieldErrors,
      };
    }

    console.error(error);
    return {
      ok: false,
      status: 500,
      message: "Something went wrong. Please try again.",
      fieldErrors: {},
    };
  }
}
