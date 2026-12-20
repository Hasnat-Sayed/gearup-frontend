import { cn } from "@/lib/utils";

export function StockBar({
  available,
  total,
  className,
}: {
  available: number;
  total: number;
  className?: string;
}) {
  const share = total > 0 ? available / total : 0;

  return (
    <div className={cn("text-sm", className)}>
      <p>
        {available} of {total} free
      </p>
      <span
        aria-hidden="true"
        className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-muted"
      >
        <span
          className={cn("block h-full rounded-full", share > 0 && "bg-primary")}
          style={{ width: `${share * 100}%` }}
        />
      </span>
    </div>
  );
}
