import { CACHE_TAGS } from "@/lib/api/cache-tags";
import { serverFetch } from "@/lib/api/server-fetch";
import type { Category } from "@/types/gear";

export async function getCategories() {
  const { data } = await serverFetch<Category[]>("/categories", {
    revalidate: 300,
    tags: [CACHE_TAGS.categories],
  });
  return data;
}

export async function createCategory(name: string) {
  const { data } = await serverFetch<Category>("/categories", {
    method: "POST",
    body: { name },
    auth: true,
  });
  return data;
}

export async function deleteCategory(id: string) {
  await serverFetch<null>(`/categories/${encodeURIComponent(id)}`, {
    method: "DELETE",
    auth: true,
  });
}
