import { formatPrice } from "@/lib/format";
import type { GearQuery } from "@/types/gear";

export const SORT_OPTIONS = {
  newest: {
    label: "Newest first",
    query: { sortBy: "createdAt", sortOrder: "desc" },
  },
  "price-low": {
    label: "Price, low to high",
    query: { sortBy: "pricePerDay", sortOrder: "asc" },
  },
  "price-high": {
    label: "Price, high to low",
    query: { sortBy: "pricePerDay", sortOrder: "desc" },
  },
  name: {
    label: "Name, A to Z",
    query: { sortBy: "name", sortOrder: "asc" },
  },
} as const satisfies Record<string, { label: string; query: GearQuery }>;

export type SortOption = keyof typeof SORT_OPTIONS;

/** What the browse page is showing. It is stored in the URL. */
export type GearFilters = {
  search: string;
  category: string;
  brand: string;
  minPrice?: number;
  maxPrice?: number;
  availableOnly: boolean;
  sort: SortOption;
  page: number;
};

type SearchParams = Record<string, string | string[] | undefined>;

const PAGE_SIZE = 12;
const MAX_PAGE = 1000;
const MAX_SEARCH_LENGTH = 100;
const MAX_PRICE = 100_000;

/** Every filter in the filter card, switched off. */
export const NO_FILTERS = {
  category: "",
  brand: "",
  minPrice: undefined,
  maxPrice: undefined,
  availableOnly: false,
} satisfies Partial<GearFilters>;

/**
 * Reads the filters from the URL. Anyone can type anything there, and the
 * backend fails on bad values, so those fall back to the defaults.
 */
export function parseGearFilters(params: SearchParams): GearFilters {
  const read = (name: string) => {
    const value = params[name];
    return (Array.isArray(value) ? value[0] : value) ?? "";
  };

  const sort = read("sort");
  const page = Number(read("page"));
  const [minPrice, maxPrice] = orderPrices(
    parsePrice(read("minPrice")),
    parsePrice(read("maxPrice")),
  );

  return {
    search: read("search").trim().slice(0, MAX_SEARCH_LENGTH),
    // Not trimmed, because the backend needs the exact category name.
    category: read("category"),
    brand: read("brand").trim(),
    minPrice,
    maxPrice,
    availableOnly: read("availableOnly") === "true",
    sort: isSortOption(sort) ? sort : "newest",
    page: Number.isInteger(page) && page > 0 ? Math.min(page, MAX_PAGE) : 1,
  };
}

/** The browse page's address for these filters. Defaults are left out. */
export function getGearHref(filters: Partial<GearFilters>) {
  const { search, category, brand, minPrice, maxPrice } = filters;
  const { availableOnly, sort, page } = filters;
  const params = new URLSearchParams();

  if (search) params.set("search", search);
  if (category) params.set("category", category);
  if (brand) params.set("brand", brand);
  if (minPrice) params.set("minPrice", String(minPrice));
  if (maxPrice) params.set("maxPrice", String(maxPrice));
  if (availableOnly) params.set("availableOnly", "true");
  if (sort && sort !== "newest") params.set("sort", sort);
  if (page && page > 1) params.set("page", String(page));

  const query = params.toString();
  return query ? `/gear?${query}` : "/gear";
}

/** Turns the filters into what the backend expects. */
export function toGearQuery(filters: GearFilters): GearQuery {
  return {
    searchTerm: filters.search,
    category: filters.category,
    brand: filters.brand,
    minPrice: filters.minPrice,
    maxPrice: filters.maxPrice,
    availableOnly: filters.availableOnly || undefined,
    ...SORT_OPTIONS[filters.sort].query,
    page: filters.page,
    limit: PAGE_SIZE,
  };
}

/** Reads a typed price. Anything that isn't a price above 0 means no limit. */
export function parsePrice(text: string) {
  const price = Math.round(Number(text) * 100) / 100;
  return price > 0 ? Math.min(price, MAX_PRICE) : undefined;
}

/** Swaps the two prices if the lowest one is above the highest one. */
export function orderPrices(min?: number, max?: number) {
  return min && max && min > max ? [max, min] : [min, max];
}

/** For example "$5 to $40", or an empty text without a price filter. */
export function getPriceLabel({ minPrice, maxPrice }: GearFilters) {
  if (minPrice && maxPrice) {
    return `${formatPrice(minPrice)} to ${formatPrice(maxPrice)}`;
  }
  if (minPrice) return `From ${formatPrice(minPrice)}`;
  if (maxPrice) return `Up to ${formatPrice(maxPrice)}`;
  return "";
}

/** How many filters of the filter card are on. The search isn't in it. */
export function countFilters(filters: GearFilters) {
  return [
    filters.category,
    filters.brand,
    filters.minPrice || filters.maxPrice,
    filters.availableOnly,
  ].filter(Boolean).length;
}

function isSortOption(value: string): value is SortOption {
  return Object.hasOwn(SORT_OPTIONS, value);
}
