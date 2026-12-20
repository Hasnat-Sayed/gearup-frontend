"use client";

import { Trash2 } from "lucide-react";
import { toast } from "sonner";

import { deleteGearAction } from "@/actions/gear";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Button } from "@/components/ui/button";
import { callAction } from "@/lib/actions/call-action";
import { showActionError } from "@/lib/actions/show-action-error";

export function DeleteGearButton({
  gearId,
  gearName,
}: {
  gearId: string;
  gearName: string;
}) {
  async function deleteGear() {
    const result = await callAction(() => deleteGearAction(gearId));

    if (result.ok) {
      toast.success("Gear deleted", { description: gearName });
    } else if (result.status === 409) {
      toast.error("This gear can't be deleted", {
        description: "It was rented before, and those orders still need it.",
      });
    } else {
      showActionError(result);
    }
  }

  return (
    <ConfirmDialog
      trigger={
        <Button
          variant="ghost"
          size="icon"
          aria-label={`Delete ${gearName}`}
          className="group/delete text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
        >
          <Trash2 className="size-4.5 transition-[scale] duration-400 ease-in-out group-hover/delete:scale-115 motion-reduce:transition-none" />
        </Button>
      }
      title="Delete this gear?"
      text={`"${gearName}" and its reviews will be gone for good. Gear that was ever rented can't be deleted.`}
      confirmText="Delete gear"
      pendingText="Deleting…"
      cancelText="Keep it"
      onConfirm={deleteGear}
    />
  );
}
