import { notFound } from "next/navigation";

import { ApiError } from "@/lib/api/api-error";
import { getOrder } from "@/services/orders";

/** The order for its own page, or null when the backend can't be reached. */
export async function loadOrder(id: string) {
  try {
    return await getOrder(id);
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    // 403 means the order belongs to someone else.
    if (error.status === 404 || error.status === 403) notFound();
    return null;
  }
}
