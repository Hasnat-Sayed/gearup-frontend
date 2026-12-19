import Link from "next/link";

import { AvailabilityBadge } from "@/components/gear/availability-badge";
import { GearImage } from "@/components/gear/gear-image";
import { PriceTag } from "@/components/gear/price-tag";
import type { GearListItem } from "@/types/gear";

/** One gear item in a grid. The whole card opens its details page. */
export function GearCard({ gear }: { gear: GearListItem }) {
  return (
    <article className="group relative">
      <div className="relative aspect-16/10 overflow-hidden rounded-xl shadow-card">
        <GearImage
          src={gear.images[0]}
          alt=""
          sizes="(min-width: 1024px) 24rem, (min-width: 640px) 50vw, 100vw"
          className="transition-[scale] duration-500 ease-in-out group-hover:scale-105 motion-reduce:transition-none"
        />
        <AvailabilityBadge
          available={gear.quantityAvailable}
          total={gear.quantityTotal}
          className="absolute top-3 left-3"
        />
        <PriceTag
          pricePerDay={gear.pricePerDay}
          className="absolute right-0 bottom-3.5"
        />
      </div>

      <h3 className="mt-3 font-semibold">
        {/* The ::after covers the card, so a click anywhere opens the link. */}
        <Link
          href={`/gear/${gear.id}`}
          title={gear.name}
          className="line-clamp-2 leading-snug wrap-anywhere after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-ring"
        >
          {gear.name}
        </Link>
      </h3>
      <p className="mt-1 truncate text-sm text-muted-foreground">
        {getSummary(gear)}
      </p>
    </article>
  );
}

/** For example "Trek, Cycling, 2 reviews". */
function getSummary({ brand, category, _count }: GearListItem) {
  const reviews =
    _count.reviews > 0 &&
    `${_count.reviews} ${_count.reviews === 1 ? "review" : "reviews"}`;

  return [brand, category.name.trim(), reviews].filter(Boolean).join(", ");
}
