import { Check } from "lucide-react";

import { ORDER_STATUS, type OrderStatus } from "@/lib/order-status";
import { cn } from "@/lib/utils";

const STEPS = ["PLACED", "CONFIRMED", "PAID", "PICKED_UP", "RETURNED"] as const;

export function StatusTrail({
  status,
}: {
  status: Exclude<OrderStatus, "CANCELLED">;
}) {
  const reached = STEPS.indexOf(status);
  const next = reached + 1;

  return (
    <ol aria-label="Order progress" className="flex">
      {STEPS.map((step, index) => {
        const isDone = index <= reached;

        return (
          <li
            key={step}
            aria-current={index === reached ? "step" : undefined}
            style={
              { "--rise-delay": `${index * 120}ms` } as React.CSSProperties
            }
            className="relative flex min-w-0 flex-1 flex-col items-center gap-2"
          >
            {index > 0 && (
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-4 right-1/2 w-full border-t-2",
                  isDone ? "border-primary" : "border-dashed",
                )}
              />
            )}
            <span
              aria-hidden="true"
              className={cn(
                "rise relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold",
                isDone && "bg-primary text-primary-foreground",
                index === next && "border-[2.5px] border-brand bg-card",
                index > next && "bg-secondary text-muted-foreground",
              )}
            >
              {isDone ? <Check className="size-4.5" /> : index + 1}
            </span>
            <span
              className={cn(
                "text-sm whitespace-nowrap",
                // Phones have no room for five labels, so only show this one.
                index !== reached && "max-sm:sr-only",
                isDone || index === next
                  ? "font-medium"
                  : "text-muted-foreground",
              )}
            >
              {ORDER_STATUS[step].label}
              <span className="sr-only">
                {isDone ? " (done)" : " (not yet)"}
              </span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}
