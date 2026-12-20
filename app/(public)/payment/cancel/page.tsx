import type { Metadata } from "next";
import Link from "next/link";

import { EmptyState } from "@/components/shared/empty-state";
import { TopoBackground } from "@/components/shared/topo-background";
import { Button } from "@/components/ui/button";
import { getListHref } from "@/lib/list-filters";

export const metadata: Metadata = {
  title: "Payment cancelled | GearUp",
  robots: { index: false },
};

export default function PaymentCancelPage() {
  return (
    <div className="mx-auto w-full max-w-xl px-5 py-12 sm:py-16">
      <TopoBackground pattern="valley" />
      <EmptyState
        as="h1"
        title="You left before paying"
        text="No money was taken. Your gear is still held, so you can pay whenever you're ready."
      >
        <Button asChild variant="outline">
          <Link href="/gear">Keep browsing</Link>
        </Button>
        <Button asChild variant="brand">
          <Link
            href={getListHref("/dashboard/customer/orders", {
              status: "CONFIRMED",
            })}
          >
            Back to my order
          </Link>
        </Button>
      </EmptyState>
    </div>
  );
}
