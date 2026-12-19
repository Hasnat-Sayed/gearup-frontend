import type { Metadata } from "next";
import Link from "next/link";

import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = { title: "Log in | GearUp" };

export default async function LoginPage({
  searchParams,
}: PageProps<"/auth/login">) {
  const params = await searchParams;
  const redirectTo =
    typeof params.redirectTo === "string" ? params.redirectTo : undefined;

  return (
    <>
      <h1 className="heading text-4xl">Welcome back</h1>
      <p className="mt-3 mb-8 text-muted-foreground">
        New to GearUp?{" "}
        <Link
          href={{
            pathname: "/auth/register",
            query: redirectTo ? { redirectTo } : undefined,
          }}
          className="font-semibold text-foreground underline underline-offset-4"
        >
          Create an account
        </Link>
      </p>
      <LoginForm redirectTo={redirectTo} />
    </>
  );
}
