"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { updateProfileAction } from "@/actions/profile";
import { SubmitButton } from "@/components/shared/submit-button";
import { TextField } from "@/components/shared/text-field";
import { applyFieldErrors } from "@/lib/actions/apply-field-errors";
import { callAction } from "@/lib/actions/call-action";
import { showActionError } from "@/lib/actions/show-action-error";
import { profileSchema, type ProfileValues } from "@/lib/validations/user";

export function ProfileForm({
  defaultValues,
  email,
}: {
  defaultValues: ProfileValues;
  email: string;
}) {
  const form = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues,
  });
  const { errors, isDirty, isSubmitting } = form.formState;

  async function onSubmit(values: ProfileValues) {
    const result = await callAction(() => updateProfileAction(values));

    if (result.ok) {
      form.reset(values);
      toast.success("Profile saved");
    } else if (!applyFieldErrors(form, result.fieldErrors)) {
      showActionError(result);
    }
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      noValidate
      className="grid content-start gap-5 rounded-2xl border bg-card p-5 shadow-card sm:p-6"
    >
      <h2 className="font-semibold">Edit your details</h2>
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          label="Full name"
          autoComplete="name"
          error={errors.name?.message}
          {...form.register("name")}
        />
        <TextField
          label="Phone (optional)"
          type="tel"
          autoComplete="tel"
          error={errors.phone?.message}
          {...form.register("phone")}
        />
      </div>
      <div>
        <TextField label="Email" type="email" value={email} disabled readOnly />
        <p className="mt-2 text-sm text-muted-foreground">
          You log in with this email, so it can&apos;t be changed.
        </p>
      </div>
      <SubmitButton
        isPending={isSubmitting}
        pendingText="Saving…"
        disabled={!isDirty}
        className="sm:justify-self-start"
      >
        Save changes
      </SubmitButton>
    </form>
  );
}
