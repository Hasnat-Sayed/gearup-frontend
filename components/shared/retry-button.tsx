"use client";

import { useTransition } from "react";
import { LoaderCircle, RotateCw } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";

/** Loads the page's data again without reloading the whole page. */
export function RetryButton() {
  const router = useRouter();
  const [isLoading, startLoading] = useTransition();

  return (
    <Button
      aria-busy={isLoading}
      disabled={isLoading}
      onClick={() => startLoading(() => router.refresh())}
    >
      {isLoading ? <LoaderCircle className="animate-spin" /> : <RotateCw />}
      {isLoading ? "Trying again…" : "Try again"}
    </Button>
  );
}
