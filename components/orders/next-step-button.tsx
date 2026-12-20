"use client";

import { useNextStep } from "@/components/orders/use-next-step";
import { SubmitButton } from "@/components/shared/submit-button";
import type { OrderStatus } from "@/lib/order-status";

export function NextStepButton({
  orderId,
  status,
}: {
  orderId: string;
  status: OrderStatus;
}) {
  const { step, isSaving, takeStep } = useNextStep({ id: orderId, status });
  if (!step) return null;

  return (
    <SubmitButton
      type="button"
      size="default"
      variant={step.variant}
      className="w-full"
      isPending={isSaving}
      disabled={isSaving}
      pendingText="Saving…"
      onClick={takeStep}
    >
      {step.action}
    </SubmitButton>
  );
}
