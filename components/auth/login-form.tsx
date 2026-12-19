"use client";

import { useTransition } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { loginAction } from "@/actions/auth";
import { FormError } from "@/components/shared/form-error";
import { PasswordField } from "@/components/shared/password-field";
import { SubmitButton } from "@/components/shared/submit-button";
import { TextField } from "@/components/shared/text-field";
import { applyFieldErrors } from "@/lib/actions/apply-field-errors";
import { callAction } from "@/lib/actions/call-action";
import { showActionError } from "@/lib/actions/show-action-error";
import { loginSchema, type LoginValues } from "@/lib/validations/auth";

export function LoginForm({ redirectTo }: { redirectTo?: string }) {
  const router = useRouter();
  const [isOpeningPage, startOpeningPage] = useTransition();
  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });
  const { errors, isSubmitting } = form.formState;

  async function onSubmit(values: LoginValues) {
    const result = await callAction(() => loginAction(values, redirectTo));

    if (result.ok) {
      toast.success("Welcome back");
      startOpeningPage(() => router.replace(result.data.redirectTo));
      return;
    }

    if (applyFieldErrors(form, result.fieldErrors)) return;

    const isLoginProblem = result.status === 401 || result.status === 403;
    if (isLoginProblem) form.setError("root", { message: result.message });
    else showActionError(result);
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      noValidate
      className="grid gap-5"
    >
      <TextField
        label="Email"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...form.register("email")}
      />
      <PasswordField
        label="Password"
        autoComplete="current-password"
        error={errors.password?.message}
        {...form.register("password")}
      />
      <FormError message={errors.root?.message} />
      <SubmitButton
        isPending={isSubmitting || isOpeningPage}
        pendingText="Logging in…"
      >
        Log in
      </SubmitButton>
    </form>
  );
}
