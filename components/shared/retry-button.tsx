"use client";

import { useTransition } from "react";
import { LoaderCircle, RotateCw } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";

export function RetryButton({ onRetry }: { onRetry?: () => void }) {
  const router = useRouter();
  const [isLoading, startLoading] = useTransition();

  return (
    <Button
      aria-busy={isLoading}
      disabled={isLoading}
      onClick={() => startLoading(() => (onRetry ?? router.refresh)())}
    >
      {isLoading ? <LoaderCircle className="animate-spin" /> : <RotateCw />}
      {isLoading ? "Trying again…" : "Try again"}
    </Button>
  );
}
