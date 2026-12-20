import { Star } from "lucide-react";

import { cn } from "@/lib/utils";

export function StarRating({
  rating,
  className,
}: {
  rating: number;
  className?: string;
}) {
  return (
    <span
      role="img"
      aria-label={`${Number(rating.toFixed(1))} out of 5 stars`}
      className={cn("relative inline-flex w-fit [&_svg]:size-4", className)}
    >
      <StarRow className="text-foreground/15" />
      <StarRow
        className="absolute inset-0 text-brand"
        style={{ clipPath: `inset(0 ${100 - rating * 20}% 0 0)` }}
      />
    </span>
  );
}

function StarRow({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span className={cn("flex", className)} {...props}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star key={star} className="shrink-0 fill-current" strokeWidth={0} />
      ))}
    </span>
  );
}
