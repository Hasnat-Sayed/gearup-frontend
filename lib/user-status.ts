import type { ActiveStatus } from "@/types/user";

export const USER_STATUS: Record<
  ActiveStatus,
  { label: string; className: string }
> = {
  ACTIVE: {
    label: "Active",
    className: "bg-status-picked-up text-status-picked-up-foreground",
  },
  SUSPENDED: {
    label: "Suspended",
    className: "bg-status-cancelled text-status-cancelled-foreground",
  },
};
