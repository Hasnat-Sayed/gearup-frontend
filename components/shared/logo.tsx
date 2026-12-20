import Link from "next/link";

import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "heading flex items-center gap-2.5 rounded-lg text-[1.375rem] max-[22rem]:gap-1.5 max-[22rem]:text-lg",
        className,
      )}
    >
      <svg
        viewBox="0 0 30 30"
        className="size-7.5 max-[22rem]:size-6"
        aria-hidden="true"
      >
        <rect width="30" height="30" rx="8" className="fill-primary" />
        <path
          d="M6 21l6-8 4 5 3-3 5 6"
          fill="none"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="stroke-primary-foreground"
        />
        <circle cx="21" cy="9" r="2" className="fill-brand" />
      </svg>
      gearup
    </Link>
  );
}
