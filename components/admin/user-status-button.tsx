"use client";

import { useTransition } from "react";
import { toast } from "sonner";

import { updateUserStatusAction } from "@/actions/admin";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { SubmitButton } from "@/components/shared/submit-button";
import { Button } from "@/components/ui/button";
import { callAction } from "@/lib/actions/call-action";
import { showActionError } from "@/lib/actions/show-action-error";
import type { ActiveStatus, User } from "@/types/user";

const BUTTON_STYLE = "w-full @3xl:w-28";

export function UserStatusButton({
  user: { id, name, activeStatus },
}: {
  user: Pick<User, "id" | "name" | "activeStatus">;
}) {
  const [isActivating, startActivating] = useTransition();

  async function changeStatus(newStatus: ActiveStatus) {
    const result = await callAction(() =>
      updateUserStatusAction(id, newStatus),
    );

    if (result.ok) {
      toast.success(
        newStatus === "ACTIVE" ? "Account activated" : "Account suspended",
        { description: name },
      );
    } else {
      showActionError(result);
    }
  }

  if (activeStatus === "SUSPENDED") {
    return (
      <SubmitButton
        type="button"
        size="sm"
        isPending={isActivating}
        pendingText="Saving…"
        aria-label={`Activate ${name}`}
        onClick={() => {
          if (!isActivating) startActivating(() => changeStatus("ACTIVE"));
        }}
        className={BUTTON_STYLE}
      >
        Activate
      </SubmitButton>
    );
  }

  return (
    <ConfirmDialog
      trigger={
        <Button
          size="sm"
          variant="outline"
          aria-label={`Suspend ${name}`}
          className={`${BUTTON_STYLE} text-destructive hover:border-destructive/40 hover:bg-destructive/10 hover:text-destructive`}
        >
          Suspend
        </Button>
      }
      title="Suspend this account?"
      text={`${name} won't be able to log in or use GearUp until you activate the account again. Their gear and orders stay as they are.`}
      confirmText="Suspend account"
      pendingText="Suspending…"
      cancelText="Cancel"
      onConfirm={() => changeStatus("SUSPENDED")}
    />
  );
}
