import type { ApiSuccess, Paginated } from "@/lib/api/types";

export function toPaginated<T>({ data, meta }: ApiSuccess<T[]>): Paginated<T> {
  return {
    items: data,
    meta: meta ?? {
      page: 1,
      limit: data.length,
      total: data.length,
      totalPages: 1,
    },
  };
}
