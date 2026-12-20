"use server";

import { updateTag } from "next/cache";

import { parseInput } from "@/lib/actions/parse-input";
import { runAction } from "@/lib/actions/run-action";
import { ApiError } from "@/lib/api/api-error";
import { CACHE_TAGS } from "@/lib/api/cache-tags";
import {
  categorySchema,
  type CategoryValues,
} from "@/lib/validations/category";
import { idSchema } from "@/lib/validations/id";
import {
  createCategory,
  deleteCategory,
  getCategories,
} from "@/services/categories";

export async function createCategoryAction(input: CategoryValues) {
  return runAction(async () => {
    const { name } = parseInput(categorySchema, input);

    // The backend would accept "camping" next to " Camping".
    const categories = await getCategories();
    const isTaken = categories.some(
      (category) => category.name.trim().toLowerCase() === name.toLowerCase(),
    );
    if (isTaken) throw new ApiError(400, "This category already exists.");

    try {
      await createCategory(name);
    } finally {
      updateTag(CACHE_TAGS.categories);
    }
  });
}

export async function deleteCategoryAction(categoryId: string) {
  return runAction(async () => {
    const id = parseInput(idSchema, categoryId);

    try {
      await deleteCategory(id);
    } finally {
      // Also updates the list when the category was already gone.
      updateTag(CACHE_TAGS.categories);
    }
  });
}
