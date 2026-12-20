import { Badge } from "@/components/ui/badge";
import { ORDER_STATUS, type OrderStatus } from "@/lib/order-status";
import { PAYMENT_STATUS } from "@/lib/payment-status";
import { USER_STATUS } from "@/lib/user-status";
import { cn } from "@/lib/utils";
import type { PaymentStatus } from "@/types/payment";
import type { ActiveStatus } from "@/types/user";

type BadgeProps<Status> = { status: Status; className?: string };

export function StatusBadge({ status, className }: BadgeProps<OrderStatus>) {
  return <DotBadge {...ORDER_STATUS[status]} extraClassName={className} />;
}

export function PaymentStatusBadge({
  status,
  className,
}: BadgeProps<PaymentStatus>) {
  return <DotBadge {...PAYMENT_STATUS[status]} extraClassName={className} />;
}

export function UserStatusBadge({
  status,
  className,
}: BadgeProps<ActiveStatus>) {
  return <DotBadge {...USER_STATUS[status]} extraClassName={className} />;
}

function DotBadge({
  label,
  className,
  extraClassName,
}: {
  label: string;
  className: string;
  extraClassName?: string;
}) {
  return (
    <Badge
      className={cn("border border-current/30", className, extraClassName)}
    >
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      {label}
    </Badge>
  );
}
