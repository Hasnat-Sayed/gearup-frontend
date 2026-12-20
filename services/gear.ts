import { CACHE_TAGS } from "@/lib/api/cache-tags";
import { toPaginated } from "@/lib/api/paginated";
import { serverFetch } from "@/lib/api/server-fetch";
import { getCategories } from "@/services/categories";
import type {
  GearDetails,
  GearFilterOptions,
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

/**
 * The choices in the filter card. The backend has no list of brands, so they
 * come from the newest gear. A part that can't load is left empty.
 */
export async function getGearFilterOptions(): Promise<GearFilterOptions> {
  const [categories, newest, dearest] = await Promise.all([
    getCategories().catch(() => []),
    getGearItems({ limit: 100 }).catch(() => null),
    getGearItems({
      sortBy: "pricePerDay",
      sortOrder: "desc",
      limit: 1,
    }).catch(() => null),
  ]);

  const brands = newest?.items.map(({ brand }) => brand?.trim() ?? "") ?? [];

  return {
    categories: categories.map(({ name }) => name),
    brands: [...new Set(brands.filter(Boolean))].sort((a, b) =>
      a.localeCompare(b),
    ),
    highestPrice: Math.ceil(Number(dearest?.items[0]?.pricePerDay ?? 0)),
  };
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

/** Skips the cache, so an edit never starts from an old price or stock. */
export async function getFreshGearItem(id: string) {
  const { data } = await serverFetch<GearDetails>(
    `/gear-items/${encodeURIComponent(id)}`,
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
