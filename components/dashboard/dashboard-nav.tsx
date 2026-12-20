"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Compass } from "lucide-react";
import Link from "next/link";

import { DASHBOARD_LINKS } from "@/components/dashboard/dashboard-links";
import { useActiveLink } from "@/lib/use-active-link";
import { cn } from "@/lib/utils";
import type { Role } from "@/types/user";

const linkClass =
  "group relative flex h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground";
const iconClass =
  "size-4.5 transition-[scale] duration-400 ease-in-out group-hover:scale-115 motion-reduce:transition-none";

export function DashboardNav({
  role,
  onNavigate,
}: {
  role: Role;
  onNavigate?: () => void;
}) {
  const links = DASHBOARD_LINKS[role];
  const { active, clicked, markClicked } = useActiveLink(links);
  const reduceMotion = useReducedMotion();
  const highlightId = useId();
  const current = clicked ?? active;

  return (
    <motion.nav
      layout
      layoutRoot
      aria-label="Dashboard"
      className="flex flex-1 flex-col"
    >
      <ul className="grid gap-1">
        {links.map(({ href, label, icon: Icon }) => (
          <li key={href} className="relative">
            {current === href && (
              <motion.span
                layoutId={highlightId}
                className="absolute inset-0 rounded-lg bg-accent"
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 420, damping: 36 }
                }
              />
            )}
            <Link
              href={href}
              aria-current={href === active ? "page" : undefined}
              onNavigate={() => {
                markClicked(href);
                onNavigate?.();
              }}
              className={cn(linkClass, href === current && "text-foreground")}
            >
              <Icon
                className={cn(iconClass, href === current && "text-primary")}
                aria-hidden="true"
              />
              {label}
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-auto border-t pt-3">
        <Link
          href="/gear"
          onNavigate={onNavigate}
          className={cn(linkClass, "hover:bg-accent")}
        >
          <Compass className={iconClass} aria-hidden="true" />
          Browse gear
        </Link>
      </div>
    </motion.nav>
  );
}
