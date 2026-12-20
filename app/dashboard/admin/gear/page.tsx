import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { ListingList } from "@/components/admin/listing-list";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { SearchBar } from "@/components/dashboard/search-bar";
import { InventoryListSkeleton } from "@/components/provider/inventory-list";
import { EmptyState } from "@/components/shared/empty-state";
import { Pagination } from "@/components/shared/pagination";
import { SignalLost } from "@/components/shared/signal-lost";
import { Button } from "@/components/ui/button";
import { getListHref, parsePage, parseSearch } from "@/lib/list-filters";
import { getAllGearItems } from "@/services/admin";

export const metadata: Metadata = { title: "Gear listings | GearUp" };

const BASE_PATH = "/dashboard/admin/gear";
const PAGE_SIZE = 10;

type Filters = { search: string; page: number };

export default async function GearListingsPage({
  searchParams,
}: PageProps<"/dashboard/admin/gear">) {
  const params = await searchParams;
  const filters = {
    search: parseSearch(params.search),
    page: parsePage(params.page),
  };

  return (
    <>
      <DashboardHeader
        title="Gear listings"
        text="Everything providers rent out. Remove what doesn't belong here."
      />
      <div className="mt-7 grid grid-cols-1 gap-5">
        <SearchBar
          label="Search by name or brand"
          search={filters.search}
          basePath={BASE_PATH}
          skeleton={<InventoryListSkeleton />}
        >
          <Suspense
            key={getListHref("", filters)}
            fallback={<InventoryListSkeleton />}
          >
            <Results {...filters} />
          </Suspense>
        </SearchBar>
      </div>
    </>
  );
}

async function Results({ search, page }: Filters) {
  const gear = await getAllGearItems({
    searchTerm: search || undefined,
    page,
    limit: PAGE_SIZE,
  }).catch(() => null);
  if (!gear) return <SignalLost />;

  const { total, totalPages } = gear.meta;
  if (totalPages > 0 && page > totalPages) {
    redirect(getListHref(BASE_PATH, { search, page: totalPages }));
  }

  if (gear.items.length === 0) {
    return search ? (
      <EmptyState
        title="No gear found"
        text={`Nothing matches "${search}". Try a shorter name or the brand.`}
      >
        <Button asChild variant="outline">
          <Link href={BASE_PATH}>Show all listings</Link>
        </Button>
      </EmptyState>
    ) : (
      <EmptyState
        title="No gear listed yet"
        text="Gear shows up here as soon as a provider adds it."
      />
    );
  }

  return (
    <>
      <p role="status" className="text-sm text-muted-foreground">
        {total} {total === 1 ? "listing" : "listings"}
      </p>
      <ListingList gear={gear.items} />
      <Pagination
        page={page}
        totalPages={totalPages}
        getHref={(number) => getListHref(BASE_PATH, { search, page: number })}
        className="mt-1"
      />
    </>
  );
}
