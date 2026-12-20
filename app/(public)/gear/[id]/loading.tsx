import { GearDetailsLayout } from "@/components/gear/gear-details-layout";
import { Skeleton } from "@/components/ui/skeleton";

export default function GearDetailsLoading() {
  return (
    <>
      <p role="status" className="sr-only">
        Loading the gear…
      </p>
      <GearDetailsLayout
        gallery={<Skeleton className="aspect-4/3 rounded-2xl sm:rounded-3xl" />}
        summary={
          <>
            <div className="flex gap-2">
              <Skeleton className="h-8 w-24 rounded-full" />
              <Skeleton className="h-8 w-28 rounded-full" />
            </div>
            <Skeleton className="mt-4 h-9 w-full sm:h-11" />
            <Skeleton className="mt-2 h-9 w-2/3 sm:h-11" />
            <Skeleton className="mt-4 h-5 w-44" />
            <Skeleton className="mt-6 h-105 rounded-2xl" />
          </>
        }
      >
        <Skeleton className="h-6 w-36" />
        <Skeleton className="mt-3 h-5 w-full max-w-2xl" />
        <Skeleton className="mt-2 h-5 w-2/3" />
        <Skeleton className="mt-8 h-85 rounded-2xl" />
      </GearDetailsLayout>
    </>
  );
}
