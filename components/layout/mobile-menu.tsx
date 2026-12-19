"use client";

import { ChevronRight, Menu } from "lucide-react";
import Link from "next/link";

import { useSession } from "@/components/auth/session-provider";
import { getMainLinks } from "@/components/layout/nav-config";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function MobileMenu() {
  const user = useSession();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="size-5.5" />
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
          <SheetDescription className="sr-only">
            Links to the main pages
          </SheetDescription>
        </SheetHeader>

        <nav aria-label="Main">
          <ul className="divide-y border-y">
            {getMainLinks(user?.role).map(({ href, label }) => (
              <li key={href}>
                <SheetClose asChild>
                  <Link
                    href={href}
                    className="flex h-14 items-center justify-between font-medium"
                  >
                    {label}
                    <ChevronRight className="size-4 text-muted-foreground" />
                  </Link>
                </SheetClose>
              </li>
            ))}
          </ul>
        </nav>

        {!user && (
          <div className="mt-auto grid gap-3">
            <SheetClose asChild>
              <Button asChild size="lg">
                <Link href="/auth/register">Sign up</Link>
              </Button>
            </SheetClose>
            <SheetClose asChild>
              <Button asChild size="lg" variant="outline">
                <Link href="/auth/login">Log in</Link>
              </Button>
            </SheetClose>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
