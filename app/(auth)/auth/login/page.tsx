import type { Metadata } from "next";

import { LoginForm } from "@/components/auth/login-form";
import { TextLink } from "@/components/shared/text-link";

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
        <TextLink
          href={{
            pathname: "/auth/register",
            query: redirectTo ? { redirectTo } : undefined,
          }}
        >
          Create an account
        </TextLink>
      </p>
      <LoginForm redirectTo={redirectTo} />
    </>
  );
}
