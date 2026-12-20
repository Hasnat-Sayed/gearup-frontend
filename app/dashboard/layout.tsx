import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { SessionProvider } from "@/components/auth/session-provider";
import { DashboardMenu } from "@/components/dashboard/dashboard-menu";
import { DashboardNav } from "@/components/dashboard/dashboard-nav";
import { BagLink } from "@/components/layout/bag-link";
import { ROLE_LABELS } from "@/components/layout/nav-config";
import { UserMenu } from "@/components/layout/user-menu";
import { Logo } from "@/components/shared/logo";
import { SkipLink } from "@/components/shared/skip-link";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { TopoBackground } from "@/components/shared/topo-background";
import { Badge } from "@/components/ui/badge";
import { getSession } from "@/lib/auth/get-session";

export const metadata: Metadata = { robots: { index: false } };

export default async function DashboardLayout({
  children,
}: LayoutProps<"/dashboard">) {
  const user = await getSession();
  if (!user) redirect("/auth/login?redirectTo=/dashboard");

  return (
    <SessionProvider user={user}>
      <SkipLink />
      <div className="flex flex-1">
        <aside
          aria-label="Sidebar"
          className="sticky top-0 hidden h-dvh w-62 shrink-0 flex-col overflow-y-auto border-r bg-card px-3.5 pb-3.5 lg:flex"
        >
          <div className="flex h-17 shrink-0 items-center justify-between px-1.5">
            <Logo />
            <Badge>{ROLE_LABELS[user.role]}</Badge>
          </div>
          <div className="mt-4 flex flex-1">
            <DashboardNav role={user.role} />
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-40 flex h-17 items-center gap-1 border-b bg-card px-5 sm:gap-2 lg:px-8">
            <DashboardMenu role={user.role} />
            <Logo className="lg:hidden" />
            <div className="ml-auto flex items-center gap-1 sm:gap-2">
              <ThemeToggle />
              {user.role === "CUSTOMER" && <BagLink />}
              <UserMenu user={user} />
            </div>
          </header>
          <main id="content" className="relative isolate flex-1">
            <TopoBackground pattern="ridge" />
            <div className="mx-auto w-full max-w-6xl px-5 py-8 lg:px-8 lg:py-10">
              {children}
            </div>
          </main>
        </div>
      </div>
    </SessionProvider>
  );
}
