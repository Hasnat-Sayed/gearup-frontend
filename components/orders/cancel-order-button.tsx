"use client";

import { CircleX } from "lucide-react";
import { toast } from "sonner";

import { cancelOrderAction } from "@/actions/orders";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Button } from "@/components/ui/button";
import { callAction } from "@/lib/actions/call-action";
import { showActionError } from "@/lib/actions/show-action-error";

export function CancelOrderButton({ orderId }: { orderId: string }) {
  async function cancel() {
    const result = await callAction(() => cancelOrderAction(orderId));
    if (result.ok) toast.success("Order cancelled");
    else showActionError(result);
  }

  return (
    <ConfirmDialog
      trigger={
        <Button
          variant="outline"
          className="group w-full text-destructive hover:border-destructive/40 hover:bg-destructive/10"
        >
          <CircleX className="transition-[scale] duration-400 ease-in-out group-hover:scale-115 motion-reduce:transition-none" />
          Cancel order
        </Button>
      }
      title="Cancel this order?"
      text="Your gear goes back on the shelf for other renters. You can't undo this, but you can order again if it's still free."
      confirmText="Cancel order"
      pendingText="Cancelling…"
      cancelText="Keep order"
      onConfirm={cancel}
    />
  );
}
