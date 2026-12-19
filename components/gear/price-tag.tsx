import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

/** An orange label, shaped like a paper price tag. */
export function PriceTag({
  pricePerDay,
  className,
}: {
  pricePerDay: string;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "bg-brand py-1.5 pr-3 pl-5 text-sm font-semibold text-brand-foreground [clip-path:polygon(10px_0,100%_0,100%_100%,10px_100%,0_50%)]",
        className,
      )}
    >
      {formatPrice(pricePerDay)} <span className="font-normal">/ day</span>
    </p>
  );
}
