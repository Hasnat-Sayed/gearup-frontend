import { Suspense } from "react";
import type { Metadata } from "next";

import { CategoryForm } from "@/components/admin/category-form";
import {
  CategoryList,
  CategoryListSkeleton,
} from "@/components/admin/category-list";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { EmptyState } from "@/components/shared/empty-state";
import { SignalLost } from "@/components/shared/signal-lost";
import { getAllGearItems } from "@/services/admin";
import { getCategories } from "@/services/categories";

export const metadata: Metadata = { title: "Categories | GearUp" };

const EVERYTHING = 1000;

export default function CategoriesPage() {
  return (
    <>
      <DashboardHeader
        title="Categories"
        text="The activities people browse by. You can delete one once it has no gear."
      />
      <div className="mt-7 grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]">
        <CategoryForm />
        <Suspense fallback={<CategoryListSkeleton />}>
          <Categories />
        </Suspense>
      </div>
    </>
  );
}

async function Categories() {
  const [categories, gear] = await Promise.all([
    getCategories().catch(() => null),
    getAllGearItems({ limit: EVERYTHING }).catch(() => null),
  ]);
  if (!categories) return <SignalLost />;

  if (categories.length === 0) {
    return (
      <EmptyState
        title="No categories yet"
        text="Add the first one, so providers can list their gear in it."
      />
    );
  }

  const gearCounts = new Map<string, number>();
  for (const { categoryId } of gear?.items ?? []) {
    gearCounts.set(categoryId, (gearCounts.get(categoryId) ?? 0) + 1);
  }

  return (
    <CategoryList
      categories={categories.toSorted((a, b) =>
        a.name.trim().localeCompare(b.name.trim()),
      )}
      gearCounts={gear ? gearCounts : undefined}
    />
  );
}
