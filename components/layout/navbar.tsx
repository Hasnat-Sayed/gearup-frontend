import { Backpack } from "lucide-react";
import Link from "next/link";

import { MobileMenu } from "@/components/layout/mobile-menu";
import { NavLinks } from "@/components/layout/nav-links";
import { UserMenu } from "@/components/layout/user-menu";
import { Logo } from "@/components/shared/logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";
import type { SessionUser } from "@/utils/jwt";

export function Navbar({ user }: { user: SessionUser | null }) {
  // Only renters use the bag, and visitors may still become one.
  const showBag = !user || user.role === "CUSTOMER";

  return (
    <header className="sticky top-0 z-40 border-b bg-card">
      <div className="container-page flex h-17 items-center gap-3 lg:gap-8">
        <Logo />
        <div className="hidden lg:block">
          <NavLinks />
        </div>

        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <ThemeToggle />
          {showBag && (
            <Button asChild variant="ghost" size="icon">
              <Link href="/bag" aria-label="Rental bag">
                <Backpack className="size-5.5" />
              </Link>
            </Button>
          )}
          {user ? (
            <UserMenu user={user} />
          ) : (
            <>
              <Button asChild variant="ghost" className="hidden sm:inline-flex">
                <Link href="/auth/login">Log in</Link>
              </Button>
              <Button asChild className="hidden sm:inline-flex">
                <Link href="/auth/register">Sign up</Link>
              </Button>
            </>
          )}
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
