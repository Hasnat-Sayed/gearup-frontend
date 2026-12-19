import {
  Bike,
  Camera,
  Dumbbell,
  type LucideIcon,
  Mountain,
  Tent,
  Volleyball,
  Waves,
} from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { getCategories } from "@/services/categories";

// Admins can add any category, so unknown names get the mountain icon.
const ICONS: Record<string, LucideIcon> = {
  "water sports": Waves,
  camping: Tent,
  cycling: Bike,
  gym: Dumbbell,
  sports: Volleyball,
  tech: Camera,
};

const TINTS = [
  "bg-tint-sky",
  "bg-tint-sage",
  "bg-tint-sand",
  "bg-tint-lilac",
  "bg-tint-blush",
];

/** One link per category. Shows nothing if the categories can't load. */
export async function ActivityLinks() {
  const categories = await getCategories().catch(() => []);
  if (categories.length === 0) return null;

  return (
    <section className="container-page pt-4 pb-6">
      <h2 className="font-semibold">Shop by activity</h2>
      {/* Phones scroll this row sideways. Wider screens wrap it. */}
      <ul className="-mx-5 mt-3 flex [scrollbar-width:none] gap-2.5 overflow-x-auto px-5 py-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
        {categories.map(({ id, name }, index) => {
          const Icon = ICONS[name.trim().toLowerCase()] ?? Mountain;

          return (
            <li key={id}>
              <Link
                href={{ pathname: "/gear", query: { category: name } }}
                className="flex h-11 items-center gap-2.5 rounded-full border bg-card pr-4 pl-2 text-sm font-medium whitespace-nowrap transition-colors duration-300 hover:border-primary/40 hover:bg-accent"
              >
                <span
                  className={cn(
                    "flex size-7 items-center justify-center rounded-full",
                    TINTS[index % TINTS.length],
                  )}
                >
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                {name.trim()}
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
