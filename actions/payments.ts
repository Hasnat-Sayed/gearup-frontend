"use server";

import { parseInput } from "@/lib/actions/parse-input";
import { runAction } from "@/lib/actions/run-action";
import { idSchema } from "@/lib/validations/id";
import { createPaymentSession, getPayment } from "@/services/payments";

export async function startPaymentAction(orderId: string) {
  return runAction(async () => {
    const id = parseInput(idSchema, orderId);
    const { paymentUrl } = await createPaymentSession(id);
    return paymentUrl;
  });
}

export async function getPaymentAction(paymentId: string) {
  return runAction(async () => getPayment(parseInput(idSchema, paymentId)));
}
