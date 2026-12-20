"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Star } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { createReviewAction } from "@/actions/reviews";
import { StarPicker } from "@/components/reviews/star-picker";
import { SubmitButton } from "@/components/shared/submit-button";
import { TextAreaField } from "@/components/shared/text-area-field";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { callAction } from "@/lib/actions/call-action";
import { showActionError } from "@/lib/actions/show-action-error";
import {
  reviewFormSchema,
  type ReviewFormValues,
} from "@/lib/validations/review";

export function ReviewDialog({
  gearItemId,
  gearName,
}: {
  gearItemId: string;
  gearName: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  // The form lives out here, so closing the dialog keeps what was written.
  const form = useForm<ReviewFormValues>({
    resolver: zodResolver(reviewFormSchema),
    defaultValues: { rating: 0, comment: "" },
  });
  const { errors, isSubmitting } = form.formState;

  async function onSubmit(values: ReviewFormValues) {
    const result = await callAction(() =>
      createReviewAction({ ...values, gearItemId }),
    );
    if (!result.ok) {
      showActionError(result);
      return;
    }
    setIsOpen(false);
    toast.success("Thanks for your review");
  }

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => !isSubmitting && setIsOpen(open)}
    >
      <DialogTrigger asChild>
        <Button variant="outline" className="group">
          <Star className="transition-[scale] duration-400 ease-in-out group-hover:scale-115 motion-reduce:transition-none" />
          Leave a review
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>How was it?</DialogTitle>
        <DialogDescription className="wrap-anywhere">
          {gearName}
        </DialogDescription>

        <form
          onSubmit={form.handleSubmit(onSubmit)}
          noValidate
          className="mt-6 grid gap-5"
        >
          <Controller
            control={form.control}
            name="rating"
            render={({ field }) => (
              <StarPicker
                value={field.value}
                onChange={field.onChange}
                error={errors.rating?.message}
                disabled={isSubmitting}
              />
            )}
          />
          <TextAreaField
            label="What should other renters know? (optional)"
            rows={4}
            disabled={isSubmitting}
            error={errors.comment?.message}
            {...form.register("comment")}
          />
          <SubmitButton isPending={isSubmitting} pendingText="Posting…">
            Post review
          </SubmitButton>
          <p className="text-center text-sm text-muted-foreground">
            Everyone can see it, and you can&apos;t change it later.
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
}
