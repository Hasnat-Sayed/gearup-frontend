"use client";

import { useSession } from "@/components/auth/session-provider";
import { AddToBagButton } from "@/components/rental/add-to-bag-button";
import { RentButton } from "@/components/rental/rent-button";
import { useRentalDates } from "@/components/rental/rental-dates-provider";
import { useRental } from "@/components/rental/rental-provider";
import { formatPrice, formatUnits } from "@/lib/format";
import { formatDays } from "@/lib/rental-dates";

export function RentBar() {
  const { gear, units } = useRental();
  const { days } = useRentalDates();
  const user = useSession();

  const total = gear.pricePerDay * units * Math.max(days, 1);

  if (gear.unitsFree === 0 || (user && user.role !== "CUSTOMER")) return null;

  return (
    <div className="sticky bottom-0 z-30 -mx-5 mt-10 flex items-center justify-between gap-4 border-t bg-card px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-12px_28px_-18px_rgb(0_0_0/0.35)] lg:hidden">
      <div className="min-w-0">
        <p key={total} className="heading rise text-2xl [--rise-time:350ms]">
          {formatPrice(total)}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          {days > 0 ? `${formatDays(days)}, ${formatUnits(units)}` : "a day"}
        </p>
      </div>
      <div className="flex gap-2">
        <AddToBagButton iconOnly />
        <RentButton className="px-5" />
      </div>
    </div>
  );
}
