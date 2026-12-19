import "server-only";

import { unstable_rethrow } from "next/navigation";

import type { ActionResult } from "@/lib/actions/action-result";
import { ApiError } from "@/lib/api/api-error";

/**
 * Runs the body of a server action and turns errors into a plain result,
 * because Next.js hides thrown error messages from the browser.
 */
export async function runAction<T>(
  action: () => Promise<T>,
): Promise<ActionResult<T>> {
  try {
    return { ok: true, data: await action() };
  } catch (error) {
    // Lets redirect() and notFound() keep working inside an action.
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
