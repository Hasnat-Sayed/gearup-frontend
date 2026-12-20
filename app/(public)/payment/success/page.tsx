import { Suspense } from "react";
import type { Metadata } from "next";

import {
  PaymentResult,
  PaymentResultSkeleton,
} from "@/components/payments/payment-result";
import { TopoBackground } from "@/components/shared/topo-background";

export const metadata: Metadata = {
  title: "Your payment | GearUp",
  robots: { index: false },
};

export default async function PaymentSuccessPage({
  searchParams,
}: PageProps<"/payment/success">) {
  const { session_id: sessionId } = await searchParams;

  return (
    <div className="mx-auto w-full max-w-xl px-5 py-12 sm:py-16">
      <TopoBackground pattern="ridge" />
      <Suspense fallback={<PaymentResultSkeleton />}>
        <PaymentResult
          sessionId={typeof sessionId === "string" ? sessionId : ""}
        />
      </Suspense>
    </div>
  );
}
