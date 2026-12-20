import { Skeleton } from "@/components/ui/skeleton";

export function BagSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading your bag"
      className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_23rem]"
    >
      <div className="grid gap-3">
        <Skeleton className="h-29 rounded-2xl" />
        <Skeleton className="h-29 rounded-2xl" />
      </div>
      <Skeleton className="h-88 rounded-2xl" />
    </div>
  );
}
