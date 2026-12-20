"use client";

import { CircleSlash, ShieldCheck, UserRound } from "lucide-react";
import Link from "next/link";

import { useSession } from "@/components/auth/session-provider";
import { PriceTag } from "@/components/gear/price-tag";
import { AddToBagButton } from "@/components/rental/add-to-bag-button";
import { DateRangeField } from "@/components/rental/date-range-field";
import { RENT_PANEL_ID, RentButton } from "@/components/rental/rent-button";
import { useRentalDates } from "@/components/rental/rental-dates-provider";
import { useRental } from "@/components/rental/rental-provider";
import { UnitsStepper } from "@/components/rental/units-stepper";
import { IconTile } from "@/components/shared/icon-tile";
import { Button } from "@/components/ui/button";
import { formatPrice, formatUnits } from "@/lib/format";
import { formatDays } from "@/lib/rental-dates";

export function RentPanel({ similarHref }: { similarHref: string }) {
  const { pricePerDay, unitsFree } = useRental().gear;
  const user = useSession();
  const canRent = !user || user.role === "CUSTOMER";

  return (
    <section
      id={RENT_PANEL_ID}
      aria-label="Rent this gear"
      className="mt-6 scroll-mt-6 scroll-mb-28 lg:scroll-mb-4 rounded-2xl border bg-card p-5 shadow-card"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <PriceTag
          pricePerDay={String(pricePerDay)}
          className="py-2 pr-4 pl-6 text-lg"
        />
        <p className="text-sm text-muted-foreground">Minimum 1 day</p>
      </div>

      {!canRent ? (
        <Notice
          icon={UserRound}
          title="Renting needs a customer account"
          text="You're logged in with an account that lists or manages gear."
        />
      ) : unitsFree === 0 ? (
        <Notice
          icon={CircleSlash}
          title="All rented out right now"
          text="It shows up as free again once a renter brings it back."
        >
          <Button asChild variant="outline" className="mt-4 w-full">
            <Link href={similarHref}>See similar gear</Link>
          </Button>
        </Notice>
      ) : (
        <RentFields />
      )}
    </section>
  );
}

function RentFields() {
  const { gear, units, setUnits } = useRental();
  const { days } = useRentalDates();
  const total = gear.pricePerDay * units * days;

  return (
    <>
      <div className="mt-5 grid gap-4">
        <DateRangeField />
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium">Units</p>
            <p className="text-xs text-muted-foreground">
              {gear.unitsFree} free to book
            </p>
          </div>
          <UnitsStepper
            units={units}
            unitsFree={gear.unitsFree}
            onChange={setUnits}
          />
        </div>
      </div>

      <div className="ticket-cut -mx-5 my-5" />

      <div aria-live="polite">
        {days > 0 ? (
          <dl className="grid gap-2">
            <div className="flex justify-between gap-3 text-sm text-muted-foreground">
              <dt>
                {formatPrice(gear.pricePerDay)} × {formatUnits(units)} ×{" "}
                {formatDays(days)}
              </dt>
              <dd>{formatPrice(total)}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-3 font-semibold">
              <dt>Total</dt>
              <dd key={total} className="rise text-xl [--rise-time:350ms]">
                {formatPrice(total)}
              </dd>
            </div>
          </dl>
        ) : (
          <p className="text-sm text-muted-foreground">
            Choose your dates to see the total.
          </p>
        )}
      </div>

      <div className="mt-4 hidden gap-2.5 lg:grid">
        <RentButton />
        <AddToBagButton />
      </div>

      <p className="mt-4 flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
        <ShieldCheck
          className="mt-0.5 size-4.5 shrink-0 text-primary"
          aria-hidden="true"
        />
        Nothing is charged now. Once the provider confirms, you pay securely
        with Stripe.
      </p>
    </>
  );
}

function Notice({
  icon,
  title,
  text,
  children,
}: {
  icon: React.ComponentProps<typeof IconTile>["icon"];
  title: string;
  text: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="group mt-5 border-t pt-5">
      <div className="flex gap-3.5">
        <IconTile icon={icon} className="bg-tint-blush" />
        <div>
          <h2 className="text-sm font-semibold">{title}</h2>
          <p className="mt-0.5 text-sm text-muted-foreground">{text}</p>
        </div>
      </div>
      {children}
    </div>
  );
}
