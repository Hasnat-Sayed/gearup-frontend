"use server";

import { parseInput } from "@/lib/actions/parse-input";
import { runAction } from "@/lib/actions/run-action";
import { orderIdSchema } from "@/lib/validations/order";
import { createPaymentSession } from "@/services/payments";

export async function startPaymentAction(orderId: string) {
  return runAction(async () => {
    const id = parseInput(orderIdSchema, orderId);
    const { paymentUrl } = await createPaymentSession(id);
    return paymentUrl;
  });
}
