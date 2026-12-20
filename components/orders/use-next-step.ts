"use client";

import { useOptimistic, useTransition } from "react";
import { toast } from "sonner";

import { updateOrderStatusAction } from "@/actions/orders";
import { callAction } from "@/lib/actions/call-action";
import { showActionError } from "@/lib/actions/show-action-error";
import { formatOrderNumber, NEXT_STEP } from "@/lib/order-status";
import type { Order } from "@/types/order";

/** Shows the new status right away, and the old one again if saving fails. */
export function useNextStep(order: Pick<Order, "id" | "status">) {
  const [status, showStatus] = useOptimistic(order.status);
  const [isSaving, startSaving] = useTransition();
  const step = NEXT_STEP[order.status];

  function takeStep() {
    if (!step || isSaving) return;

    startSaving(async () => {
      showStatus(step.status);
      const result = await callAction(() =>
        updateOrderStatusAction(order.id, step.status),
      );

      if (result.ok) {
        toast.success(step.done, { description: formatOrderNumber(order.id) });
      } else if (result.status === 400) {
        toast.error("This order already changed", {
          description: "You're now looking at its latest status.",
        });
      } else {
        showActionError(result);
      }
    });
  }

  return { status, step, isSaving, takeStep };
}
