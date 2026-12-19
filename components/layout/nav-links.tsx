"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { MAIN_LINKS } from "@/components/layout/nav-config";
import { cn } from "@/lib/utils";

export function NavLinks() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState<string | null>(null);
  const [clicked, setClicked] = useState<string | null>(null);

  // The new page is open, so the click is done.
  const [shownPath, setShownPath] = useState(pathname);
  if (pathname !== shownPath) {
    setShownPath(pathname);
    setClicked(null);
  }

  const active = MAIN_LINKS.find(({ href }) =>
    // Every address starts with "/", so Home needs an exact match.
    href === "/" ? pathname === "/" : pathname.startsWith(href),
  );
  // A clicked link counts as current right away, even if its page is slow.
  const current = clicked ?? active?.href;
  // The highlight follows the mouse, but a click holds it until the page opens.
  const highlighted = clicked ?? hovered ?? current;

  return (
    // The navbar is sticky. With layoutRoot the highlight is measured from this
    // nav and not from the page, so it doesn't fly in when the page scrolls.
    <motion.nav
      layout
      layoutRoot
      aria-label="Main"
      onMouseLeave={() => setHovered(null)}
    >
      <ul className="flex items-center gap-1">
        {MAIN_LINKS.map(({ href, label }) => {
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
                aria-current={href === active?.href ? "page" : undefined}
                onNavigate={() => setClicked(href === pathname ? null : href)}
                onMouseEnter={() => setHovered(href)}
                onFocus={() => setHovered(href)}
                onBlur={() => setHovered(null)}
                className={cn(
                  "relative flex h-10 items-center rounded-lg px-3.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
                  href === current && "text-foreground",
                )}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </motion.nav>
  );
}
