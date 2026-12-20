import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { GearCard } from "@/components/gear/gear-card";
import { GearCardSkeleton } from "@/components/gear/gear-card-skeleton";
import { CompassArt } from "@/components/shared/compass-art";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { getGearItems } from "@/services/gear";
import type { GearDetails, GearListItem } from "@/types/gear";

const MAX_ITEMS = 3;

// The last cell is the "See all gear" tile, so the row is always full.
const COLUMNS = ["", "sm:grid-cols-2", "lg:grid-cols-3", "lg:grid-cols-4"];

/** Other gear to look at. Shows nothing if there is none, or it can't load. */
export async function SimilarGear({ gear }: { gear: GearDetails }) {
  const activity = gear.category.name;
  const [sameActivity, newest] = await Promise.all([
    getOtherGear(gear.id, activity),
    getOtherGear(gear.id),
  ]);

  // With too little in this activity, the newest gear fills the row.
  const hasEnough = sameActivity.length >= MAX_ITEMS;
  const items = [
    ...sameActivity,
    ...newest.filter(({ category }) => category.id !== gear.categoryId),
  ].slice(0, MAX_ITEMS);

  if (items.length === 0) return null;

  return (
    <section className="mt-14 sm:mt-16">
      <h2 className="heading text-2xl sm:text-3xl">
        {hasEnough ? `More in ${activity.trim()}` : "More gear to try"}
      </h2>
      <div
        className={cn(
          "trail-scene mt-6 grid gap-x-6 gap-y-8 sm:grid-cols-2",
          COLUMNS[items.length],
        )}
      >
        {items.map((item, index) => (
          <div
            key={item.id}
            className="scroll-rise"
            style={{ "--stop-at": index * 0.12 } as React.CSSProperties}
          >
            <GearCard gear={item} />
          </div>
        ))}
        <div
          className="scroll-rise"
          style={{ "--stop-at": items.length * 0.12 } as React.CSSProperties}
        >
          <AllGearTile />
        </div>
      </div>
    </section>
  );
}

export function SimilarGearSkeleton() {
  return (
    <div className="mt-14 sm:mt-16">
      <Skeleton className="h-9 w-56" />
      <div className="mt-6 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((item) => (
          <GearCardSkeleton key={item} />
        ))}
      </div>
    </div>
  );
}

function AllGearTile() {
  return (
    <Link
      href="/gear"
      className="group flex aspect-16/10 flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-primary/30 bg-card/70 font-semibold transition-colors duration-400 hover:border-primary/60 hover:bg-card"
    >
      <CompassArt className="size-18 transition-[scale] duration-400 ease-in-out group-hover:scale-110 motion-reduce:transition-none" />
      <span className="flex items-center gap-1.5">
        See all gear
        <ArrowRight
          className="size-4 transition-[translate] duration-400 ease-in-out group-hover:translate-x-1 motion-reduce:transition-none"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}

async function getOtherGear(
  id: string,
  category?: string,
): Promise<GearListItem[]> {
  try {
    // One extra, because the item on this page can be in the list.
    const { items } = await getGearItems({ category, limit: MAX_ITEMS + 1 });
    return items.filter((item) => item.id !== id);
  } catch {
    return [];
  }
}
