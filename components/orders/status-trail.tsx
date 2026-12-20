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
    <ol
      aria-label="Order progress"
      className="flex flex-col rounded-2xl border bg-card px-5 py-6 shadow-card sm:flex-row sm:px-7"
    >
      {STEPS.map((step, index) => {
        const isDone = index <= reached;

        return (
          <li
            key={step}
            aria-current={index === reached ? "step" : undefined}
            style={
              { "--rise-delay": `${index * 120}ms` } as React.CSSProperties
            }
            className="relative flex items-center gap-3.5 pb-6 last:pb-0 sm:flex-1 sm:flex-col sm:gap-2.5 sm:pb-0"
          >
            {index > 0 && (
              <span
                aria-hidden="true"
                className={cn(
                  "absolute bottom-1/2 left-4 h-full -translate-x-1/2 border-l-2 sm:top-4 sm:right-1/2 sm:bottom-auto sm:left-auto sm:h-0 sm:w-full sm:translate-x-0 sm:border-t-2 sm:border-l-0",
                  isDone ? "border-primary" : "border-dashed",
                  index === STEPS.length - 1 && "bottom-4",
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
                "text-sm",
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
