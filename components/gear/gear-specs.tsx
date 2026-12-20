import {
  CalendarDays,
  CircleCheck,
  type LucideIcon,
  Package,
  Store,
  Tag,
} from "lucide-react";

import { IconTile } from "@/components/shared/icon-tile";
import { TextLink } from "@/components/shared/text-link";
import { getCategoryIcon } from "@/lib/category-icon";
import { formatDate } from "@/lib/format";
import { getGearHref } from "@/lib/gear-filters";
import { cn } from "@/lib/utils";
import type { GearDetails } from "@/types/gear";

type Spec = {
  icon: LucideIcon;
  tint: string;
  label: string;
  value: React.ReactNode;
};

/** The facts about one gear item. Brand and activity open similar gear. */
export function GearSpecs({ gear }: { gear: GearDetails }) {
  const { brand, category, provider, quantityAvailable, quantityTotal } = gear;

  const specs: Spec[] = [
    {
      icon: Tag,
      tint: "bg-tint-blush",
      label: "Brand",
      value: brand ? (
        <TextLink href={getGearHref({ brand })}>{brand}</TextLink>
      ) : (
        "Not given"
      ),
    },
    {
      icon: getCategoryIcon(category.name),
      tint: "bg-tint-sand",
      label: "Activity",
      value: (
        <TextLink href={getGearHref({ category: category.name })}>
          {category.name.trim()}
        </TextLink>
      ),
    },
    {
      icon: Package,
      tint: "bg-tint-sky",
      label: "Units in total",
      value: quantityTotal,
    },
    {
      icon: CircleCheck,
      tint: "bg-tint-sage",
      label: "Free right now",
      value: quantityAvailable > 0 ? quantityAvailable : "None",
    },
    {
      icon: Store,
      tint: "bg-tint-lilac",
      label: "Provider",
      value: provider.name,
    },
    {
      icon: CalendarDays,
      tint: "bg-tint-sky",
      label: "Listed on",
      value: formatDate(gear.createdAt),
    },
  ];

  return (
    <dl className="divide-y overflow-hidden rounded-2xl border bg-card text-sm shadow-card">
      {specs.map(({ icon, tint, label, value }) => (
        <div
          key={label}
          className="group grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-4 px-4 py-2.5 transition-colors duration-300 hover:bg-accent/50 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:px-5"
        >
          <dt className="flex items-center gap-3 text-muted-foreground">
            <IconTile
              icon={icon}
              className={cn("size-9 [&_svg]:size-4.5", tint)}
            />
            {label}
          </dt>
          <dd className="font-medium wrap-anywhere">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
