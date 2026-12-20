import { Skeleton } from "@/components/ui/skeleton";

export default function OrderLoading() {
  return (
    <div role="status" aria-label="Loading the order">
      <Skeleton className="h-5 w-24" />
      <Skeleton className="mt-5 h-4 w-32" />
      <Skeleton className="mt-3 h-9 w-64" />
      <Skeleton className="mt-3 h-5 w-72 max-w-full" />
      <Skeleton className="mt-7 h-56 rounded-2xl sm:h-28" />
      <div className="mt-6 grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]">
        <Skeleton className="h-40 rounded-2xl" />
        <Skeleton className="h-72 rounded-2xl" />
      </div>
    </div>
  );
}
