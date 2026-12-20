"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";

/** Marks a link as active right after the click, before its page has loaded. */
export function useActiveLink(links: { href: string; exact?: boolean }[]) {
  const pathname = usePathname();
  const [clicked, setClicked] = useState<string | null>(null);

  const [shownPath, setShownPath] = useState(pathname);
  if (pathname !== shownPath) {
    setShownPath(pathname);
    setClicked(null);
  }

  // The longest match wins: "Add gear" lives inside "Inventory".
  const active = links
    .filter(({ href, exact }) =>
      exact ? pathname === href : pathname.startsWith(href),
    )
    .sort((a, b) => b.href.length - a.href.length)[0]?.href;

  return {
    active,
    clicked,
    markClicked: (href: string) => setClicked(href === pathname ? null : href),
  };
}
