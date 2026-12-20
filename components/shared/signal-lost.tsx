import { EmptyState } from "@/components/shared/empty-state";
import { RetryButton } from "@/components/shared/retry-button";

/** Shown when the backend doesn't answer. */
export function SignalLost() {
  return (
    <EmptyState
      title="We lost the signal"
      text="GearUp isn't answering right now. It may just be waking up, so give it a few seconds."
    >
      <RetryButton />
    </EmptyState>
  );
}
