import { unstable_rethrow } from "next/navigation";

import type { ActionResult } from "@/lib/actions/action-result";

/**
 * Calls a server action from the browser. If the visitor is offline, the call
 * itself fails, so this turns that into a normal failed result too.
 */
export async function callAction<T>(
  action: () => Promise<ActionResult<T>>,
): Promise<ActionResult<T>> {
  try {
    return await action();
  } catch (error) {
    unstable_rethrow(error);
    return { ok: false, status: 0, message: "Network error", fieldErrors: {} };
  }
}
