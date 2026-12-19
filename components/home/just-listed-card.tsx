import Link from "next/link";

import { AvailabilityBadge } from "@/components/gear/availability-badge";
import { GearImage } from "@/components/gear/gear-image";
import { getReadyGear } from "@/components/home/get-ready-gear";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";

/** The newest gear you can rent. Shows nothing if there is none. */
export async function JustListedCard() {
  const { newest: gear } = await getReadyGear();
  if (!gear) return null;

  return (
    <div className="rise absolute right-0 bottom-0 flex w-66 gap-3 rounded-2xl border bg-card p-2 shadow-card">
      <div className="relative w-28 shrink-0 overflow-hidden rounded-lg">
        <GearImage src={gear.images[0]} alt="" sizes="7rem" />
        <h2 className="absolute top-1.5 left-1.5 rounded-full bg-white/92 px-2 py-0.5 text-xs font-medium text-[#14342b] shadow-sm">
          Just listed
        </h2>
      </div>

      <div className="min-w-0 flex-1 py-0.5 text-sm">
        <p
          title={gear.name}
          className="line-clamp-2 leading-tight font-medium wrap-anywhere"
        >
          {gear.name}
        </p>
        <p className="mt-1">
          <span className="font-semibold">{formatPrice(gear.pricePerDay)}</span>{" "}
          <span className="text-muted-foreground">/ day</span>
        </p>
        <AvailabilityBadge
          available={gear.quantityAvailable}
          total={gear.quantityTotal}
          className="bg-transparent p-0 text-muted-foreground shadow-none"
        />
        <Button asChild size="sm" className="mt-1.5 h-8 w-full px-2">
          <Link href={`/gear/${gear.id}`}>See this gear</Link>
        </Button>
      </div>
    </div>
  );
}
