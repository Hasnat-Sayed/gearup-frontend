"use client";

import { useOptimistic, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { cn } from "@/lib/utils";

export function FilterTabs({
  label,
  tabs,
  current,
  skeleton,
  children,
}: {
  label: string;
  tabs: { value: string; label: string; href: string }[];
  current: string;
  skeleton: React.ReactNode;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [isLoading, startLoading] = useTransition();
  const [shown, setShown] = useOptimistic(current);

  return (
    <>
      <nav aria-label={label}>
        <ul className="flex flex-wrap gap-2">
          {tabs.map(({ value, label, href }) => (
            <li key={value}>
              <Link
                href={href}
                scroll={false}
                aria-current={value === shown ? "true" : undefined}
                onNavigate={(event) => {
                  event.preventDefault();
                  startLoading(() => {
                    setShown(value);
                    router.push(href, { scroll: false });
                  });
                }}
                className={cn(
                  "flex h-10 items-center rounded-full border bg-card px-4 text-sm font-medium transition-colors duration-300 hover:bg-accent",
                  value === shown &&
                    "border-primary bg-primary text-primary-foreground hover:bg-primary",
                )}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {isLoading ? skeleton : children}
    </>
  );
}
