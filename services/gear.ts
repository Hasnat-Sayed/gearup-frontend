import { CACHE_TAGS } from "@/lib/api/cache-tags";
import { toPaginated } from "@/lib/api/paginated";
import { serverFetch } from "@/lib/api/server-fetch";
import type {
  GearDetails,
  GearInput,
  GearItem,
  GearListItem,
  GearQuery,
  InventoryItem,
} from "@/types/gear";

const ONE_MINUTE = 60;

export async function getGearItems(query: GearQuery = {}) {
  const result = await serverFetch<GearListItem[]>("/gear-items", {
    query,
    revalidate: ONE_MINUTE,
    tags: [CACHE_TAGS.gear],
  });
  return toPaginated(result);
}

export async function getGearItem(id: string) {
  const { data } = await serverFetch<GearDetails>(
    `/gear-items/${encodeURIComponent(id)}`,
    {
      revalidate: ONE_MINUTE,
      tags: [CACHE_TAGS.gear, CACHE_TAGS.reviews],
    },
  );
  return data;
}

export async function getMyGearItems(
  query: { page?: number; limit?: number } = {},
) {
  const result = await serverFetch<InventoryItem[]>("/gear-items/my-items", {
    query,
    auth: true,
  });
  return toPaginated(result);
}

export async function createGearItem(input: GearInput) {
  const { data } = await serverFetch<InventoryItem>("/gear-items", {
    method: "POST",
    body: input,
    auth: true,
  });
  return data;
}

export async function updateGearItem(id: string, input: Partial<GearInput>) {
  const { data } = await serverFetch<GearItem>(
    `/gear-items/${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      body: input,
      auth: true,
    },
  );
  return data;
}

export async function deleteGearItem(id: string) {
  await serverFetch<null>(`/gear-items/${encodeURIComponent(id)}`, {
    method: "DELETE",
    auth: true,
  });
}
