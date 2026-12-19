import { getReadyGear } from "@/components/home/get-ready-gear";

export async function ReadyCount() {
  const { total } = await getReadyGear();
  if (total === 0) return null;

  return (
    <p className="rise inline-flex h-8 items-center gap-2 rounded-full bg-tint-sage px-3 text-sm font-medium">
      <span className="size-1.75 rounded-full bg-available" />
      {total} {total === 1 ? "listing" : "listings"} ready to rent today
    </p>
  );
}
