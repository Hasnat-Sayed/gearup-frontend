"use client";

import { useEffect, useSyncExternalStore } from "react";
import { usePathname, useSearchParams } from "next/navigation";

import {
  finishPageProgress,
  getPageProgress,
  subscribeToPageProgress,
} from "@/lib/page-progress";
import { cn } from "@/lib/utils";

/** A thin line at the top of the window while a slow page opens. */
export function PageProgressBar() {
  const progress = useSyncExternalStore(
    subscribeToPageProgress,
    getPageProgress,
    () => "idle",
  );
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // The address changes at the moment the new page is on screen.
  useEffect(() => finishPageProgress(), [pathname, searchParams]);

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed inset-x-0 top-0 z-60 h-0.75 origin-left bg-brand",
        progress === "idle" && "opacity-0",
        progress === "loading" && "page-progress",
        progress === "done" && "opacity-0 transition-opacity duration-400",
      )}
    />
  );
}
