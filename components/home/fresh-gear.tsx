import Link from "next/link";

import { GearCard } from "@/components/gear/gear-card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { getGearItems } from "@/services/gear";

const MAX_ITEMS = 4;

/** The newest gear. Shows nothing if the gear can't load. */
export async function FreshGear() {
  const items = await getNewestGear();
  if (items.length === 0) return null;

  return (
    <section className="container-page py-10 sm:py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="heading text-3xl sm:text-4xl">Fresh on the rack</h2>
          <p className="mt-2 text-muted-foreground">
            The most recently listed gear.
          </p>
        </div>
        <Button asChild variant="outline">
          <Link href="/gear">See all gear</Link>
        </Button>
      </div>
      <div
        className={cn(
          "mt-6 grid gap-x-6 gap-y-8 sm:grid-cols-2",
          items.length === MAX_ITEMS ? "lg:grid-cols-4" : "lg:grid-cols-3",
        )}
      >
        {items.map((gear) => (
          <GearCard key={gear.id} gear={gear} />
        ))}
      </div>
    </section>
  );
}

/** Holds the space while the gear loads, so the page doesn't jump. */
export function FreshGearSkeleton() {
  return (
    <div className="container-page py-10 sm:py-12">
      <Skeleton className="h-16 w-64" />
      <div className="mt-6 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <div key={item}>
            <Skeleton className="aspect-16/10 rounded-xl" />
            <Skeleton className="mt-3 h-5 w-3/4" />
            <Skeleton className="mt-2 h-4 w-1/2" />
          </div>
        ))}
      </div>
    </div>
  );
}

async function getNewestGear() {
  try {
    const { items } = await getGearItems({
      sortBy: "createdAt",
      sortOrder: "desc",
      limit: MAX_ITEMS,
    });
    return items;
  } catch {
    return [];
  }
}
