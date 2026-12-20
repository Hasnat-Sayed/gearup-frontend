"use client";

import { useEffect, useState } from "react";
import { LockKeyhole } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { startPaymentAction } from "@/actions/payments";
import { SubmitButton } from "@/components/shared/submit-button";
import { callAction } from "@/lib/actions/call-action";
import { showActionError } from "@/lib/actions/show-action-error";

export function PayButton({ orderId }: { orderId: string }) {
  const router = useRouter();
  const [isOpening, setIsOpening] = useState(false);

  // Coming back from Stripe can restore this page exactly as it was left,
  // with the button still loading and an old order status.
  useEffect(() => {
    function handlePageShow({ persisted }: PageTransitionEvent) {
      if (!persisted) return;
      setIsOpening(false);
      router.refresh();
    }
    window.addEventListener("pageshow", handlePageShow);
    return () => window.removeEventListener("pageshow", handlePageShow);
  }, [router]);

  async function pay() {
    setIsOpening(true);
    const result = await callAction(() => startPaymentAction(orderId));

    if (result.ok) {
      window.location.assign(result.data);
      return;
    }

    if (result.status === 400) {
      toast.error("This order can't be paid right now", {
        description: "Its status just changed. Here is the latest.",
      });
      router.refresh();
    } else {
      showActionError(result);
    }
    setIsOpening(false);
  }

  return (
    <SubmitButton
      type="button"
      variant="brand"
      className="group w-full"
      disabled={isOpening}
      isPending={isOpening}
      pendingText="Opening Stripe…"
      onClick={pay}
    >
      <LockKeyhole className="transition-[scale] duration-400 ease-in-out group-hover:scale-115 motion-reduce:transition-none" />
      Pay with Stripe
    </SubmitButton>
  );
}
