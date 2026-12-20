import Link from "next/link";

import { DeleteCategoryButton } from "@/components/admin/delete-category-button";
import { IconTile } from "@/components/shared/icon-tile";
import { Skeleton } from "@/components/ui/skeleton";
import { getCategoryIcon } from "@/lib/category-icon";
import type { Category } from "@/types/gear";

const TINTS = [
  "bg-tint-sky",
  "bg-tint-sage",
  "bg-tint-sand",
  "bg-tint-lilac",
  "bg-tint-blush",
];

const GRID = "grid gap-4 sm:grid-cols-2";

/** Without gearCounts (they couldn't load), the backend still refuses to delete a category in use. */
export function CategoryList({
  categories,
  gearCounts,
}: {
  categories: Category[];
  gearCounts?: Map<string, number>;
}) {
  return (
    <ul className={GRID}>
      {categories.map(({ id, name }, index) => {
        const count = gearCounts?.get(id) ?? 0;

        return (
          <li
            key={id}
            style={{ "--rise-delay": `${index * 45}ms` } as React.CSSProperties}
            className="group rise flex items-center gap-3.5 rounded-2xl border bg-card p-4 shadow-card [--rise-time:450ms]"
          >
            <IconTile
              icon={getCategoryIcon(name)}
              className={TINTS[index % TINTS.length]}
            />
            <div className="min-w-0 flex-1">
              <Link
                href={{ pathname: "/gear", query: { category: name } }}
                className="line-clamp-2 font-semibold wrap-anywhere underline-offset-4 hover:underline"
              >
                {name.trim()}
              </Link>
              {gearCounts && (
                <p className="text-sm text-muted-foreground">
                  {count === 0
                    ? "No gear yet"
                    : `${count} ${count === 1 ? "listing" : "listings"}, so it can't be deleted`}
                </p>
              )}
            </div>
            <DeleteCategoryButton
              id={id}
              name={name.trim()}
              isInUse={count > 0}
            />
          </li>
        );
      })}
    </ul>
  );
}

export function CategoryListSkeleton() {
  return (
    <div role="status" aria-label="Loading categories" className={GRID}>
      {[1, 2, 3, 4, 5, 6].map((card) => (
        <Skeleton key={card} className="h-19 rounded-2xl" />
      ))}
    </div>
  );
}
