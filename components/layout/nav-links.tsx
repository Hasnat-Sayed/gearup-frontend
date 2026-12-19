"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { useSession } from "@/components/auth/session-provider";
import { getMainLinks } from "@/components/layout/nav-config";
import { cn } from "@/lib/utils";

export function NavLinks() {
  const links = getMainLinks(useSession()?.role);
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState<string | null>(null);

  const active = links.find(({ href }) => pathname.startsWith(href));
  // The highlight follows the mouse, then slides back to the current page.
  const highlighted = hovered ?? active?.href;

  return (
    <nav aria-label="Main" onMouseLeave={() => setHovered(null)}>
      <ul className="flex items-center gap-1">
        {links.map(({ href, label }) => {
          const isActive = href === active?.href;

          return (
            <li key={href} className="relative">
              {highlighted === href && (
                <motion.span
                  layoutId="nav-highlight"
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
                aria-current={isActive ? "page" : undefined}
                onMouseEnter={() => setHovered(href)}
                onFocus={() => setHovered(href)}
                onBlur={() => setHovered(null)}
                className={cn(
                  "relative flex h-10 items-center rounded-lg px-3.5 text-sm text-muted-foreground transition-colors hover:text-foreground",
                  isActive && "font-medium text-foreground",
                )}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
