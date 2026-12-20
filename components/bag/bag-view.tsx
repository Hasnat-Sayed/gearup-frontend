"use client";

import { useEffect, useState } from "react";
import { CircleCheck, Plus } from "lucide-react";
import Link from "next/link";

import { getBagGearAction } from "@/actions/orders";
import { useSession } from "@/components/auth/session-provider";
import { BagGroup } from "@/components/bag/bag-group";
import { BagSkeleton } from "@/components/bag/bag-skeleton";
import { BagSummary } from "@/components/bag/bag-summary";
import { OrderPlaced, type PlacedOrder } from "@/components/bag/order-placed";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { callAction } from "@/lib/actions/call-action";
import { getDashboardPath } from "@/lib/auth/redirects";
import { formatOrders } from "@/lib/format";
import { groupIntoOrders } from "@/lib/bag-groups";
import { useIsHydrated } from "@/lib/use-is-hydrated";
import { useBag } from "@/stores/bag";

async function refreshBag() {
  const { items, updateGear } = useBag.getState();
  if (items.length === 0) return;

  const gearIds = items.map(({ gearId }) => gearId);
  const result = await callAction(() => getBagGearAction(gearIds));
  if (result.ok) updateGear(result.data);
}

export function BagView() {
  const user = useSession();
  const isHydrated = useIsHydrated();
  const items = useBag((bag) => bag.items);
  const [placedOrders, setPlacedOrders] = useState<PlacedOrder[]>([]);
  const groups = groupIntoOrders(items);

  // Prices and stock may have changed since the gear was added.
  useEffect(() => {
    void refreshBag();
  }, []);

  if (placedOrders.length > 0 && items.length === 0) {
    return <OrderPlaced orders={placedOrders} />;
  }

  if (user && user.role !== "CUSTOMER") {
    return (
      <EmptyState
        title="Renting needs a customer account"
        text="You're logged in with an account that lists or manages gear."
      >
        <Button asChild>
          <Link href={getDashboardPath(user.role)}>Go to your dashboard</Link>
        </Button>
      </EmptyState>
    );
  }

  return (
    <>
      <h1 className="rise heading text-4xl sm:text-5xl">Your rental bag</h1>
      <p className="mt-3 mb-7 rise text-muted-foreground [--rise-delay:60ms]">
        Gear from the same provider with the same dates goes in one order. You
        pay once the provider confirms.
      </p>

      {!isHydrated ? (
        <BagSkeleton />
      ) : items.length === 0 ? (
        <EmptyState
          title="Your bag is empty"
          text="Find something for your next trip and it will wait for you here."
        >
          <Button asChild>
            <Link href="/gear">Browse gear</Link>
          </Button>
        </EmptyState>
      ) : (
        <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_23rem]">
          <div className="grid gap-7">
            {placedOrders.length > 0 && (
              <p
                role="status"
                className="rise flex items-center gap-3 rounded-2xl bg-tint-sage px-4 py-3.5 text-sm"
              >
                <CircleCheck className="size-5 shrink-0 text-primary" />
                {formatOrders(placedOrders.length)} placed. The gear below is
                not ordered yet.
              </p>
            )}
            {groups.map((group) => (
              <BagGroup key={group.key} group={group} />
            ))}
            <Button asChild variant="outline" className="group w-full sm:w-fit">
              <Link href="/gear">
                <Plus className="transition-[scale] duration-400 ease-in-out group-hover:scale-125 motion-reduce:transition-none" />
                Browse more gear
              </Link>
            </Button>
          </div>
          <BagSummary
            groups={groups}
            onPlaced={(order) => setPlacedOrders((old) => [...old, order])}
            onRefused={refreshBag}
          />
        </div>
      )}
    </>
  );
}
