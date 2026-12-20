"use client";

import { useState, useTransition } from "react";

import { SubmitButton } from "@/components/shared/submit-button";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

export function ConfirmDialog({
  trigger,
  title,
  text,
  confirmText,
  pendingText,
  cancelText,
  onConfirm,
}: {
  trigger: React.ReactNode;
  title: string;
  text: string;
  confirmText: string;
  pendingText: string;
  cancelText: string;
  onConfirm: () => Promise<void>;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startConfirm] = useTransition();

  function confirm() {
    startConfirm(async () => {
      await onConfirm();
      setIsOpen(false);
    });
  }

  return (
    <AlertDialog
      open={isOpen}
      onOpenChange={(open) => !isPending && setIsOpen(open)}
    >
      <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogTitle>{title}</AlertDialogTitle>
        <AlertDialogDescription>{text}</AlertDialogDescription>
        <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
          <AlertDialogCancel asChild>
            <Button variant="outline" disabled={isPending}>
              {cancelText}
            </Button>
          </AlertDialogCancel>
          <SubmitButton
            type="button"
            size="default"
            variant="destructive"
            isPending={isPending}
            pendingText={pendingText}
            onClick={confirm}
          >
            {confirmText}
          </SubmitButton>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
