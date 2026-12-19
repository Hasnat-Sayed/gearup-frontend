import { cn } from "@/lib/utils";

/** "2 of 3 free", shown on top of a gear photo. */
export function AvailabilityBadge({
  available,
  total,
  className,
}: {
  available: number;
  total: number;
  className?: string;
}) {
  const isFree = available > 0;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-white/92 px-2.5 py-1 text-xs font-medium text-[#14342b] shadow-sm",
        className,
      )}
    >
      <span
        className={cn(
          "size-1.5 rounded-full",
          isFree ? "bg-available" : "bg-unavailable",
        )}
      />
      {isFree ? `${available} of ${total} free` : "All rented out"}
    </span>
  );
}
