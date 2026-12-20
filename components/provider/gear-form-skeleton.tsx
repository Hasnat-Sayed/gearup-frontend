import { Skeleton } from "@/components/ui/skeleton";

export function GearFormSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading the form"
      className="mt-7 grid items-start gap-7 xl:grid-cols-[minmax(0,1fr)_20rem]"
    >
      <div className="grid gap-6 rounded-2xl border bg-card p-5 shadow-card sm:p-6">
        <Skeleton className="h-11" />
        <div className="grid gap-6 sm:grid-cols-2 sm:gap-x-3">
          {[1, 2, 3, 4].map((field) => (
            <Skeleton key={field} className="h-11" />
          ))}
        </div>
        <Skeleton className="h-32" />
        <Skeleton className="h-40" />
      </div>
      <Skeleton className="hidden h-72 rounded-2xl xl:block" />
    </div>
  );
}
