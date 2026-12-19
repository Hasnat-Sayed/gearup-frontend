"use client";

// Temporary, like app/page.tsx. Deleted when the real home page arrives.

import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import type { ActionFailure } from "@/lib/actions/action-result";
import { showActionError } from "@/lib/actions/show-action-error";

const failure: ActionFailure = {
  ok: false,
  status: 400,
  message: "",
  fieldErrors: {},
};

export function ToastDemo() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button
        variant="outline"
        onClick={() =>
          toast.success("Order confirmed", {
            description: "The renter can pay now.",
          })
        }
      >
        Success toast
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          showActionError({
            ...failure,
            message: 'Only 1 unit(s) of "Trek 820" are available.',
          })
        }
      >
        Backend error
      </Button>
      <Button
        variant="outline"
        onClick={() => showActionError({ ...failure, status: 0 })}
      >
        Offline error
      </Button>
    </div>
  );
}
