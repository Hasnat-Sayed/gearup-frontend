import { toast } from "sonner";

import type { ActionFailure } from "@/lib/actions/action-result";

type FriendlyMessage = { title: string; description?: string };

function getFriendlyMessage({
  status,
  message,
  fieldErrors,
}: ActionFailure): FriendlyMessage {
  if (status === 0) {
    return {
      title: "Can't reach GearUp right now",
      description: "Check your connection and try again.",
    };
  }
  if (status >= 500) {
    return {
      title: "Something went wrong on our side",
      description: "Please try again in a moment.",
    };
  }

  const [firstFieldError] = Object.values(fieldErrors);
  if (firstFieldError) {
    return { title: "Check your details", description: firstFieldError };
  }

  // The backend's own messages are already clear, e.g. "Order already paid."
  return { title: message };
}

/** Shows a failed action as a toast, in words a visitor understands. */
export function showActionError(failure: ActionFailure) {
  const { title, description } = getFriendlyMessage(failure);
  toast.error(title, { description });
}
