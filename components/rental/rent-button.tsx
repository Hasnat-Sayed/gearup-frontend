"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { useRentalDates } from "@/components/rental/rental-dates-provider";
import { useRental } from "@/components/rental/rental-provider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const RENT_PANEL_ID = "rent";

export function RentButton({ className }: { className?: string }) {
  const { addToBag } = useRental();
  const { days, openCalendar } = useRentalDates();

  const label = (
    <>
      Rent now
      <ArrowRight className="transition-[translate] duration-300 group-hover/rent:translate-x-1 motion-reduce:transition-none" />
    </>
  );

  function askForDates() {
    document
      .getElementById(RENT_PANEL_ID)
      ?.scrollIntoView({ block: "nearest" });
    openCalendar();
  }

  return (
    <Button
      asChild={days > 0}
      variant="brand"
      size="lg"
      className={cn("group/rent", className)}
      onClick={days > 0 ? addToBag : askForDates}
    >
      {days > 0 ? <Link href="/bag">{label}</Link> : label}
    </Button>
  );
}
