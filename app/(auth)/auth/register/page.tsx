import type { Metadata } from "next";

import { RegisterForm } from "@/components/auth/register-form";
import { TextLink } from "@/components/shared/text-link";

export const metadata: Metadata = { title: "Create an account | GearUp" };

export default async function RegisterPage({
  searchParams,
}: PageProps<"/auth/register">) {
  const params = await searchParams;
  const redirectTo =
    typeof params.redirectTo === "string" ? params.redirectTo : undefined;

  return (
    <>
      <h1 className="heading text-4xl">Create your account</h1>
      <p className="mt-3 mb-8 text-muted-foreground">
        Already have one?{" "}
        <TextLink
          href={{
            pathname: "/auth/login",
            query: redirectTo ? { redirectTo } : undefined,
          }}
        >
          Log in
        </TextLink>
      </p>
      <RegisterForm
        // Starts fresh when the link changes the suggested role.
        key={String(params.role)}
        defaultRole={params.role === "provider" ? "PROVIDER" : "CUSTOMER"}
        redirectTo={redirectTo}
      />
    </>
  );
}
