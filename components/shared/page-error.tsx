"use client";

import Link from "next/link";

import { EmptyState } from "@/components/shared/empty-state";
import { RetryButton } from "@/components/shared/retry-button";
import { Button } from "@/components/ui/button";

export function PageError({
  retry,
  home = { href: "/", label: "Go home" },
}: {
  retry: () => void;
  home?: { href: string; label: string };
}) {
  return (
    <EmptyState
      as="h1"
      title="We took a wrong turn"
      text="Something broke on this page, and it isn't your fault. Trying again often fixes it."
    >
      <RetryButton onRetry={retry} />
      <Button asChild variant="outline">
        <Link href={home.href}>{home.label}</Link>
      </Button>
    </EmptyState>
  );
}
