"use client";

import { useSession } from "@/components/auth/session-provider";
import { RentButton } from "@/components/rental/rent-button";
import { useRental } from "@/components/rental/rental-provider";
import { formatPrice } from "@/lib/format";
import { formatDays } from "@/lib/rental-dates";

export function RentBar() {
  const { pricePerDay, unitsFree, units, days, total } = useRental();
  const user = useSession();

  if (unitsFree === 0 || (user && user.role !== "CUSTOMER")) return null;

  return (
    <div className="sticky bottom-0 z-30 -mx-5 mt-10 flex items-center justify-between gap-4 border-t bg-card px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-12px_28px_-18px_rgb(0_0_0/0.35)] lg:hidden">
      <div className="min-w-0">
        <p key={total} className="heading rise text-2xl [--rise-time:350ms]">
          {formatPrice(days > 0 ? total : pricePerDay)}
        </p>
        <p className="mt-1 truncate text-sm text-muted-foreground">
          {days > 0
            ? `${formatDays(days)}, ${units} ${units === 1 ? "unit" : "units"}`
            : "a day"}
        </p>
      </div>
      <RentButton />
    </div>
  );
}
