import { CountUp } from "@/components/dashboard/count-up";
import {
  isOrderStatus,
  ORDER_STATUS,
  type OrderStatus,
} from "@/lib/order-status";

const BAR_COLORS: Record<OrderStatus, string> = {
  PLACED: "bg-[#e9a93a]",
  CONFIRMED: "bg-[#4c86d9]",
  PAID: "bg-[#8c74d9]",
  PICKED_UP: "bg-[#3da672]",
  RETURNED: "bg-[#9aa4a0]",
  CANCELLED: "bg-[#d9604e]",
};

export function StatusBars({
  counts,
}: {
  counts: Partial<Record<OrderStatus, number>>;
}) {
  const statuses = Object.keys(ORDER_STATUS).filter(isOrderStatus);
  const values = statuses.map((status) => counts[status] ?? 0);
  const total = values.reduce((sum, value) => sum + value, 0);
  const highest = Math.max(...values, 1);

  return (
    <section className="trail-scene rounded-2xl border bg-card p-5 shadow-card">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="font-semibold">Orders by status</h2>
        <p className="text-sm text-muted-foreground">
          <CountUp value={total} /> total
        </p>
      </div>
      <ul className="mt-5 grid gap-3.5 text-sm">
        {statuses.map((status, index) => (
          <li key={status} className="flex items-center gap-3">
            <span className="w-20">{ORDER_STATUS[status].label}</span>
            <span className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
              <span
                className="block h-full"
                style={{ width: `${(values[index] / highest) * 100}%` }}
              >
                <span
                  className={`grow-bar block h-full rounded-full ${BAR_COLORS[status]}`}
                  style={{ "--stop-at": index * 0.08 } as React.CSSProperties}
                />
              </span>
            </span>
            <span className="w-7 text-right font-medium">
              <CountUp value={values[index]} />
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
