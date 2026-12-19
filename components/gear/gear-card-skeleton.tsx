import { Skeleton } from "@/components/ui/skeleton";

/** Holds the place of a GearCard while the gear loads. */
export function GearCardSkeleton() {
  return (
    <div>
      <Skeleton className="aspect-16/10 rounded-xl" />
      <Skeleton className="mt-3 h-5 w-3/4" />
      <Skeleton className="mt-2 h-4 w-1/2" />
    </div>
  );
}
