import { Ban, CalendarCheck, Tent, UsersRound } from "lucide-react";
import Link from "next/link";

import { MonthlyChart } from "@/components/admin/monthly-chart";
import { NewestMembers } from "@/components/admin/newest-members";
import {
  StatStrip,
  StatStripSkeleton,
} from "@/components/dashboard/stat-strip";
import { StatusBars } from "@/components/dashboard/status-bars";
import { OrderList, OrderListSkeleton } from "@/components/orders/order-list";
import { EmptyState } from "@/components/shared/empty-state";
import { SignalLost } from "@/components/shared/signal-lost";
import { Skeleton } from "@/components/ui/skeleton";
import { getListHref } from "@/lib/list-filters";
import { getMonthlyTotals } from "@/lib/monthly-totals";
import type { OrderStatus } from "@/lib/order-status";
import { getAllGearItems, getAllRentals, getUsers } from "@/services/admin";
import type { Role } from "@/types/user";

const USERS_PATH = "/dashboard/admin/users";
const RENTALS_PATH = "/dashboard/admin/rentals";
const EVERYTHING = 1000;
const SHOWN = 5;

const COLUMNS =
  "mt-10 grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]";

export async function AdminOverview() {
  const [users, gear, rentals] = await Promise.all([
    getUsers({ limit: EVERYTHING }).catch(() => null),
    getAllGearItems({ limit: 1 }).catch(() => null),
    getAllRentals({ limit: EVERYTHING }).catch(() => null),
  ]);

  if (!users || !gear || !rentals) {
    return (
      <div className="mt-8">
        <SignalLost />
      </div>
    );
  }

  const countRole = (role: Role) =>
    users.items.filter((user) => user.role === role).length;
  const suspended = users.items.filter(
    ({ activeStatus }) => activeStatus === "SUSPENDED",
  ).length;

  const counts: Partial<Record<OrderStatus, number>> = {};
  for (const { status } of rentals.items) {
    counts[status] = (counts[status] ?? 0) + 1;
  }
  const finished = (counts.RETURNED ?? 0) + (counts.CANCELLED ?? 0);

  return (
    <>
      <StatStrip
        stats={[
          {
            label: "Users",
            value: users.meta.total,
            text: `Renters ${countRole("CUSTOMER")}, providers ${countRole("PROVIDER")}`,
            icon: UsersRound,
            tint: "bg-tint-sky",
            href: USERS_PATH,
          },
          {
            label: "Suspended",
            value: suspended,
            text: "Blocked from logging in",
            icon: Ban,
            tint: "bg-tint-blush",
            href: getListHref(USERS_PATH, { status: "SUSPENDED" }),
          },
          {
            label: "Gear listings",
            value: gear.meta.total,
            text: "Across all providers",
            icon: Tent,
            tint: "bg-tint-sage",
            href: "/dashboard/admin/gear",
          },
          {
            label: "Rentals",
            value: rentals.meta.total,
            text: `${rentals.items.length - finished} still in progress`,
            icon: CalendarCheck,
            tint: "bg-tint-lilac",
            href: RENTALS_PATH,
          },
        ]}
      />

      <div className={COLUMNS}>
        <MonthlyChart months={getMonthlyTotals(rentals.items)} />
        <StatusBars counts={counts} />
        <section>
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 className="text-lg font-semibold">Latest rentals</h2>
            {rentals.items.length > 0 && (
              <Link
                href={RENTALS_PATH}
                className="animated-underline text-sm font-medium"
              >
                All rentals
              </Link>
            )}
          </div>
          {rentals.items.length > 0 ? (
            <OrderList
              orders={rentals.items.slice(0, SHOWN)}
              basePath={RENTALS_PATH}
            />
          ) : (
            <EmptyState
              title="No rentals yet"
              text="The first order on GearUp will show up here."
            />
          )}
        </section>
        <NewestMembers users={users.items.slice(0, SHOWN)} />
      </div>
    </>
  );
}

export function AdminOverviewSkeleton() {
  return (
    <>
      <StatStripSkeleton />
      <div className={COLUMNS}>
        <Skeleton className="h-70 rounded-2xl" />
        <Skeleton className="h-70 rounded-2xl" />
        <div>
          <h2 className="mb-4 text-lg font-semibold">Latest rentals</h2>
          <OrderListSkeleton />
        </div>
        <Skeleton className="h-80 rounded-2xl" />
      </div>
    </>
  );
}
