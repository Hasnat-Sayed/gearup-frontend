import { Pencil } from "lucide-react";
import Link from "next/link";

import { GearImage } from "@/components/gear/gear-image";
import { DeleteGearButton } from "@/components/provider/delete-gear-button";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { InventoryItem } from "@/types/gear";

const CARD = "divide-y overflow-hidden rounded-2xl border bg-card shadow-card";

export function InventoryList({ gear }: { gear: InventoryItem[] }) {
  return (
    <ul className={CARD}>
      {gear.map((item, index) => (
        <li
          key={item.id}
          style={{ "--rise-delay": `${index * 45}ms` } as React.CSSProperties}
          className="group rise p-4 [--rise-time:450ms] sm:px-5"
        >
          <InventoryRow item={item} />
        </li>
      ))}
    </ul>
  );
}

function InventoryRow({ item }: { item: InventoryItem }) {
  const { id, name, images, category, pricePerDay } = item;
  const { quantityAvailable, quantityTotal } = item;
  const share = quantityTotal > 0 ? quantityAvailable / quantityTotal : 0;

  return (
    <div className="flex items-center gap-4">
      <span className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-secondary">
        <GearImage
          src={images[0]}
          alt=""
          sizes="3.5rem"
          className="transition-[scale] duration-500 ease-in-out group-hover:scale-108 motion-reduce:transition-none"
        />
      </span>

      <div className="flex min-w-0 flex-1 flex-col gap-x-5 gap-y-2 md:flex-row md:items-center">
        <div className="min-w-0 flex-1">
          <Link
            href={`/gear/${id}`}
            className="line-clamp-2 font-semibold wrap-anywhere underline-offset-4 hover:underline md:line-clamp-1"
          >
            {name}
          </Link>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {category.name.trim()}
          </p>
        </div>
        <p className="text-sm md:w-24">
          <span className="text-base font-semibold">
            {formatPrice(pricePerDay)}
          </span>{" "}
          / day
        </p>
        <div className="w-full max-w-36 text-sm md:w-36">
          <p>
            {quantityAvailable} of {quantityTotal} free
          </p>
          <span
            aria-hidden="true"
            className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-muted"
          >
            <span
              className={cn(
                "block h-full rounded-full",
                share > 0 && "bg-primary",
              )}
              style={{ width: `${share * 100}%` }}
            />
          </span>
        </div>
      </div>

      <div className="flex shrink-0 flex-col md:flex-row">
        <Button
          variant="ghost"
          size="icon"
          className="group/edit text-muted-foreground hover:text-foreground"
          asChild
        >
          <Link
            href={`/dashboard/provider/gear/${id}/edit`}
            aria-label={`Edit ${name}`}
          >
            <Pencil className="size-4.5 transition-[scale] duration-400 ease-in-out group-hover/edit:scale-115 motion-reduce:transition-none" />
          </Link>
        </Button>
        <DeleteGearButton gearId={id} gearName={name} />
      </div>
    </div>
  );
}

export function InventoryListSkeleton() {
  return (
    <div role="status" aria-label="Loading your gear" className={CARD}>
      {[1, 2, 3, 4].map((row) => (
        <div key={row} className="flex items-center gap-4 p-4 sm:px-5">
          <Skeleton className="size-14 rounded-xl" />
          <div className="flex-1">
            <Skeleton className="h-4 w-3/5 max-w-56" />
            <Skeleton className="mt-2.5 h-3.5 w-28" />
          </div>
          <Skeleton className="hidden h-8 w-36 md:block" />
          <Skeleton className="size-11" />
        </div>
      ))}
    </div>
  );
}
