"use client";

import { Backpack, Check, CreditCard, MessageSquareCheck } from "lucide-react";
import Link from "next/link";

import { IconTile } from "@/components/shared/icon-tile";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import { formatRentalDay } from "@/lib/rental-dates";

export type PlacedOrder = {
  id: string;
  providerName: string;
  startDate: string;
  endDate: string;
  totalAmount: string;
};

export function OrderPlaced({ orders }: { orders: PlacedOrder[] }) {
  const isOneOrder = orders.length === 1;

  const nextSteps = [
    {
      icon: MessageSquareCheck,
      tint: "bg-tint-sky",
      text: isOneOrder
        ? "The provider checks the gear and confirms your order."
        : "Each provider checks their gear and confirms their order.",
    },
    {
      icon: CreditCard,
      tint: "bg-tint-sand",
      text: isOneOrder
        ? "You pay by card with Stripe."
        : "You pay for each order by card with Stripe.",
    },
    {
      icon: Backpack,
      tint: "bg-tint-sage",
      text: isOneOrder
        ? `You pick it up on ${formatRentalDay(orders[0].startDate)}.`
        : "You collect each order on its pick-up day.",
    },
  ];

  return (
    <section className="mx-auto max-w-lg rise rounded-3xl border bg-card p-6 shadow-card sm:p-8">
      <span className="flex size-16 animate-in items-center justify-center rounded-full bg-primary text-primary-foreground duration-500 zoom-in-50 motion-reduce:animate-none">
        <Check className="size-8" aria-hidden="true" />
      </span>
      <h1
        ref={(heading) => heading?.focus()}
        tabIndex={-1}
        className="mt-5 heading text-3xl outline-none sm:text-4xl"
      >
        {isOneOrder ? "Order placed" : `${orders.length} orders placed`}
      </h1>
      <p className="mt-2 text-muted-foreground">
        Your gear is held for you. Nothing has been charged yet.
      </p>

      <div className="-mx-6 my-6 ticket-cut sm:-mx-8" />

      <ul className="grid gap-4">
        {orders.map(({ id, providerName, startDate, endDate, totalAmount }) => (
          <li key={id}>
            {!isOneOrder && (
              <p className="mb-1.5 text-sm font-medium wrap-anywhere">
                From {providerName}
              </p>
            )}
            <dl className="grid grid-cols-3 gap-3 text-sm">
              {[
                ["Pick up", formatRentalDay(startDate)],
                ["Return", formatRentalDay(endDate)],
                ["Total", formatPrice(totalAmount)],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="mt-0.5 text-base font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>

      <h2 className="mt-7 font-semibold">What happens next</h2>
      <ol className="mt-3 grid gap-3">
        {nextSteps.map(({ icon, tint, text }, index) => (
          <li
            key={text}
            style={
              { "--rise-delay": `${200 + index * 90}ms` } as React.CSSProperties
            }
            className="group flex rise items-center gap-3.5 text-sm"
          >
            <IconTile icon={icon} className={tint} />
            {text}
          </li>
        ))}
      </ol>

      <div className="mt-7 grid gap-2.5 sm:grid-cols-2">
        <Button asChild size="lg">
          <Link href="/dashboard/customer/orders">See my orders</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/gear">Keep browsing</Link>
        </Button>
      </div>
    </section>
  );
}
