import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { UserList, UserListSkeleton } from "@/components/admin/user-list";
import { UsersToolbar } from "@/components/admin/users-toolbar";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { EmptyState } from "@/components/shared/empty-state";
import { Pagination } from "@/components/shared/pagination";
import { SignalLost } from "@/components/shared/signal-lost";
import { Button } from "@/components/ui/button";
import { getSession } from "@/lib/auth/get-session";
import {
  getUsersHref,
  parseUserFilters,
  type UserFilters,
} from "@/lib/user-filters";
import { getUsers } from "@/services/admin";

export const metadata: Metadata = { title: "Users | GearUp" };

const PAGE_SIZE = 10;

export default async function UsersPage({
  searchParams,
}: PageProps<"/dashboard/admin/users">) {
  const filters = parseUserFilters(await searchParams);

  return (
    <>
      <DashboardHeader
        title="Users"
        text="Find members and suspend or activate their accounts."
      />
      <div className="mt-7 grid grid-cols-1 gap-5">
        <UsersToolbar filters={filters} skeleton={<UserListSkeleton />}>
          <Suspense key={getUsersHref(filters)} fallback={<UserListSkeleton />}>
            <Results filters={filters} />
          </Suspense>
        </UsersToolbar>
      </div>
    </>
  );
}

async function Results({ filters }: { filters: UserFilters }) {
  const { search, role, status, page } = filters;
  const [me, users] = await Promise.all([
    getSession(),
    getUsers({
      searchTerm: search || undefined,
      role: role || undefined,
      activeStatus: status || undefined,
      page,
      limit: PAGE_SIZE,
    }).catch(() => null),
  ]);
  if (!users) return <SignalLost />;

  const { total, totalPages } = users.meta;
  if (totalPages > 0 && page > totalPages) {
    redirect(getUsersHref({ ...filters, page: totalPages }));
  }

  if (users.items.length === 0) {
    return (
      <EmptyState
        title="No one found"
        text="Try a shorter name or email, or clear the filters."
      >
        <Button asChild variant="outline">
          <Link href={getUsersHref()}>Show all users</Link>
        </Button>
      </EmptyState>
    );
  }

  return (
    <>
      <p role="status" className="text-sm text-muted-foreground">
        {total} {total === 1 ? "user" : "users"}
      </p>
      <UserList users={users.items} myId={me?.id} />
      <Pagination
        page={page}
        totalPages={totalPages}
        getHref={(number) => getUsersHref({ ...filters, page: number })}
        className="mt-1"
      />
    </>
  );
}
