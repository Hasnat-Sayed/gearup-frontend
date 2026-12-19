"use client";

import { useTransition } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { registerAction } from "@/actions/auth";
import { RolePicker } from "@/components/auth/role-picker";
import { FormError } from "@/components/shared/form-error";
import { PasswordField } from "@/components/shared/password-field";
import { SubmitButton } from "@/components/shared/submit-button";
import { TextField } from "@/components/shared/text-field";
import { applyFieldErrors } from "@/lib/actions/apply-field-errors";
import { callAction } from "@/lib/actions/call-action";
import { showActionError } from "@/lib/actions/show-action-error";
import { registerSchema, type RegisterValues } from "@/lib/validations/auth";

export function RegisterForm({
  defaultRole,
  redirectTo,
}: {
  defaultRole: RegisterValues["role"];
  redirectTo?: string;
}) {
  const router = useRouter();
  const [isOpeningPage, startOpeningPage] = useTransition();
  const form = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      role: defaultRole,
      name: "",
      email: "",
      phone: "",
      password: "",
    },
  });
  const { errors, isSubmitting } = form.formState;
  const role = useWatch({ control: form.control, name: "role" });

  async function onSubmit(values: RegisterValues) {
    const result = await callAction(() => registerAction(values, redirectTo));

    if (result.ok) {
      toast.success(`Welcome to GearUp, ${values.name.trim()}`);
      startOpeningPage(() => router.replace(result.data.redirectTo));
      return;
    }

    if (applyFieldErrors(form, result.fieldErrors)) return;

    // For example "A user with this email already exists."
    if (result.status === 400) {
      form.setError("root", { message: result.message });
    } else {
      showActionError(result);
    }
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      noValidate
      className="grid gap-5"
    >
      <RolePicker value={role} registration={form.register("role")} />

      <div className="grid gap-5 sm:grid-cols-2 sm:gap-3">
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
      <TextField
        label="Email"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...form.register("email")}
      />
      <PasswordField
        label="Password"
        autoComplete="new-password"
        error={errors.password?.message}
        {...form.register("password")}
      />
      <FormError message={errors.root?.message} />
      <SubmitButton
        variant="brand"
        isPending={isSubmitting || isOpeningPage}
        pendingText="Creating account…"
      >
        Create {role === "PROVIDER" ? "provider" : "renter"} account
      </SubmitButton>
    </form>
  );
}
