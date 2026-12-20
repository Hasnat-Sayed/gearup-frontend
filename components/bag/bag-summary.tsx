"use client";

import { useTransition } from "react";
import { ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { flushSync } from "react-dom";
import { toast } from "sonner";

import { placeOrderAction } from "@/actions/orders";
import { useSession } from "@/components/auth/session-provider";
import { getStockProblem } from "@/components/bag/bag-item-row";
import type { PlacedOrder } from "@/components/bag/order-placed";
import { SubmitButton } from "@/components/shared/submit-button";
import { Button } from "@/components/ui/button";
import { callAction } from "@/lib/actions/call-action";
import { showActionError } from "@/lib/actions/show-action-error";
import type { BagGroup } from "@/lib/bag-groups";
import { formatPrice } from "@/lib/format";
import { formatDateRange } from "@/lib/rental-dates";
import { useBag } from "@/stores/bag";

const LOGIN_HREF = "/auth/login?redirectTo=/bag";

export function BagSummary({
  groups,
  onPlaced,
  onRefused,
}: {
  groups: BagGroup[];
  onPlaced: (order: PlacedOrder) => void;
  onRefused: () => void;
}) {
  const router = useRouter();
  const user = useSession();
  const removeItems = useBag((bag) => bag.removeItems);
  const [isPlacing, startPlacing] = useTransition();

  const total = groups.reduce((sum, group) => sum + group.total, 0);
  const orderCount = groups.filter(({ days }) => days > 0).length;
  const isMissingDates = orderCount < groups.length;
  const hasStockProblem = groups.some(({ items }) =>
    items.some(getStockProblem),
  );

  /** Returns false when the remaining orders should not be tried. */
  async function placeOrder({ dates, provider, items }: BagGroup) {
    const { start, end } = dates;
    if (!start || !end) return true;

    const result = await callAction(() =>
      placeOrderAction({
        startDate: start,
        endDate: end,
        items: items.map(({ gearId, units }) => ({
          gearItemId: gearId,
          quantity: units,
        })),
      }),
    );

    if (result.ok) {
      // Shown first, so the page never flashes "Your bag is empty".
      flushSync(() =>
        onPlaced({ ...result.data, providerName: provider.name }),
      );
      removeItems(items.map(({ gearId }) => gearId));
      return true;
    }

    if (result.status === 401) {
      toast.error("Please log in again to place your order");
      router.push(LOGIN_HREF);
      return false;
    }

    if (result.status === 0) {
      // The order may have gone through before the connection dropped.
      toast.error("We lost the connection", {
        description:
          "Check your orders before you try again, so you don't rent twice.",
      });
      return false;
    }

    showActionError(result);
    onRefused();
    return true;
  }

  function placeOrders() {
    startPlacing(async () => {
      for (const group of groups) {
        if (!(await placeOrder(group))) break;
      }
    });
  }

  return (
    <aside
      aria-label="Order summary"
      className="rise rounded-2xl border bg-card p-5 shadow-card [--rise-delay:120ms] lg:sticky lg:top-23"
    >
      <h2 className="text-lg font-semibold">Summary</h2>

      <div className="mt-4 grid gap-4">
        {groups.map(({ key, provider, dates, days, items, total }) => (
          <div key={key}>
            <p className="text-sm font-medium">{formatDateRange(dates)}</p>
            {groups.length > 1 && provider && (
              <p className="truncate text-sm text-muted-foreground">
                From {provider.name}
              </p>
            )}
            <dl className="mt-1.5 grid gap-1.5 text-sm text-muted-foreground">
              {items.map(({ gearId, name, pricePerDay, units }) => (
                <div key={gearId} className="flex justify-between gap-4">
                  <dt className="min-w-0 truncate">
                    {units} × {name}
                  </dt>
                  <dd>
                    {days > 0 ? formatPrice(pricePerDay * units * days) : "–"}
                  </dd>
                </div>
              ))}
              {groups.length > 1 && items.length > 1 && days > 0 && (
                <div className="flex justify-between gap-4 text-foreground">
                  <dt>This order</dt>
                  <dd>{formatPrice(total)}</dd>
                </div>
              )}
            </dl>
          </div>
        ))}
      </div>

      <div className="ticket-cut -mx-5 my-5" />

      <p
        aria-live="polite"
        className="flex items-baseline justify-between gap-3 font-semibold"
      >
        Total
        <span key={total} className="rise text-xl [--rise-time:350ms]">
          {formatPrice(total)}
        </span>
      </p>

      {user ? (
        <SubmitButton
          type="button"
          variant="brand"
          isPending={isPlacing}
          pendingText="Placing your order…"
          disabled={hasStockProblem || isMissingDates}
          onClick={placeOrders}
          className="mt-5 w-full"
        >
          {orderCount > 1 ? `Place ${orderCount} orders` : "Place order"}
        </SubmitButton>
      ) : (
        <Button asChild variant="brand" size="lg" className="mt-5 w-full">
          <Link href={LOGIN_HREF}>Log in to place your order</Link>
        </Button>
      )}

      <p className="mt-4 flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
        <ShieldCheck
          className="mt-0.5 size-4.5 shrink-0 text-primary"
          aria-hidden="true"
        />
        {hasStockProblem
          ? "Fix the items marked in red to place your order."
          : isMissingDates
            ? "Choose dates for all your gear to place your order."
            : orderCount > 1
              ? "Nothing is charged now. Each order is confirmed and paid separately."
              : "Nothing is charged now. Your gear is held for you as soon as you place the order."}
      </p>
    </aside>
  );
}
