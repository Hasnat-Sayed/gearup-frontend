"use server";

import { redirect } from "next/navigation";

import { parseInput } from "@/lib/actions/parse-input";
import { runAction } from "@/lib/actions/run-action";
import { getDashboardPath, getSafeRedirect } from "@/lib/auth/redirects";
import { clearSession, saveSession } from "@/lib/auth/session-cookies";
import {
  loginSchema,
  registerSchema,
  type LoginValues,
  type RegisterValues,
} from "@/lib/validations/auth";
import { login, logout } from "@/services/auth";
import { registerUser } from "@/services/users";

/** Logs in and returns the page to open next. */
export async function loginAction(values: LoginValues, redirectTo?: string) {
  return runAction(async () => {
    const session = await login(parseInput(loginSchema, values));
    await saveSession(session);

    return {
      redirectTo: getSafeRedirect(redirectTo) ?? getDashboardPath(session.role),
    };
  });
}

/** Creates the account, then logs the new user in straight away. */
export async function registerAction(
  values: RegisterValues,
  redirectTo?: string,
) {
  return runAction(async () => {
    const { phone, ...account } = parseInput(registerSchema, values);
    await registerUser({ ...account, phone: phone || undefined });

    const { email, password } = account;
    const session = await login({ email, password });
    await saveSession(session);

    return {
      redirectTo: getSafeRedirect(redirectTo) ?? getDashboardPath(session.role),
    };
  });
}

export async function logoutAction() {
  return runAction(async () => {
    // The cookies here are what count, so a backend hiccup shouldn't block this.
    await logout().catch(() => undefined);
    await clearSession();
    redirect("/");
  });
}
