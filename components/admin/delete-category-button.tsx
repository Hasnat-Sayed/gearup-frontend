"use client";

import { Trash2 } from "lucide-react";
import { toast } from "sonner";

import { deleteCategoryAction } from "@/actions/categories";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Button } from "@/components/ui/button";
import { callAction } from "@/lib/actions/call-action";
import { showActionError } from "@/lib/actions/show-action-error";

export function DeleteCategoryButton({
  id,
  name,
  isInUse,
}: {
  id: string;
  name: string;
  isInUse: boolean;
}) {
  async function deleteCategory() {
    const result = await callAction(() => deleteCategoryAction(id));

    if (result.ok) {
      toast.success("Category deleted", { description: name });
    } else if (result.status === 400) {
      toast.error("This category can't be deleted", {
        description: "It still has gear in it.",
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
          disabled={isInUse}
          aria-label={
            isInUse
              ? `${name} has gear, so it can't be deleted`
              : `Delete ${name}`
          }
          className="group/delete text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
        >
          <Trash2 className="size-4.5 transition-[scale] duration-400 ease-in-out group-hover/delete:scale-115 motion-reduce:transition-none" />
        </Button>
      }
      title="Delete this category?"
      text={`"${name}" will disappear from the home page and the gear filters.`}
      confirmText="Delete category"
      pendingText="Deleting…"
      cancelText="Keep it"
      onConfirm={deleteCategory}
    />
  );
}
