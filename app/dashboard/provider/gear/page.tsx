import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { AddGearButton } from "@/components/provider/add-gear-button";
import {
  InventoryList,
  InventoryListSkeleton,
} from "@/components/provider/inventory-list";
import { EmptyState } from "@/components/shared/empty-state";
import { Pagination } from "@/components/shared/pagination";
import { SignalLost } from "@/components/shared/signal-lost";
import { getListHref, parsePage } from "@/lib/list-filters";
import { getMyGearItems } from "@/services/gear";

export const metadata: Metadata = { title: "Inventory | GearUp" };

const BASE_PATH = "/dashboard/provider/gear";
const PAGE_SIZE = 8;

export default async function InventoryPage({
  searchParams,
}: PageProps<"/dashboard/provider/gear">) {
  const page = parsePage((await searchParams).page);

  return (
    <>
      <DashboardHeader
        title="Inventory"
        text="Everything you rent out, newest first."
      >
        <AddGearButton />
      </DashboardHeader>
      <div className="mt-7 grid gap-6">
        <Suspense key={page} fallback={<InventoryListSkeleton />}>
          <Inventory page={page} />
        </Suspense>
      </div>
    </>
  );
}

async function Inventory({ page }: { page: number }) {
  const gear = await getMyGearItems({ page, limit: PAGE_SIZE }).catch(
    () => null,
  );
  if (!gear) return <SignalLost />;

  const { totalPages } = gear.meta;
  if (totalPages > 0 && page > totalPages) {
    redirect(getListHref(BASE_PATH, { page: totalPages }));
  }

  if (gear.items.length === 0) {
    return (
      <EmptyState
        title="Nothing listed yet"
        text="Gear you add will show up here, with its price and stock."
      >
        <AddGearButton />
      </EmptyState>
    );
  }

  return (
    <>
      <InventoryList gear={gear.items} />
      <Pagination
        page={page}
        totalPages={totalPages}
        getHref={(number) => getListHref(BASE_PATH, { page: number })}
      />
    </>
  );
}
