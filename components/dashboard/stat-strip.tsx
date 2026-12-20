import type { LucideIcon } from "lucide-react";
import Link from "next/link";

import { CountUp } from "@/components/dashboard/count-up";
import { IconTile } from "@/components/shared/icon-tile";
import { Skeleton } from "@/components/ui/skeleton";

type Stat = {
  label: string;
  value: number;
  isPrice?: boolean;
  text: string;
  icon: LucideIcon;
  tint: string;
  href: string;
};

const GRID =
  "mt-8 grid gap-px overflow-hidden rounded-2xl border bg-border shadow-card grid-cols-2 xl:grid-cols-4";

export function StatStrip({ stats }: { stats: Stat[] }) {
  return (
    <ul className={GRID}>
      {stats.map(({ label, value, isPrice, text, icon, tint, href }, index) => (
        <li key={label} className="bg-card">
          <Link
            href={href}
            className="group block h-full p-4 sm:p-5 -outline-offset-2 transition-colors duration-300 hover:bg-accent/50"
          >
            <span className="flex flex-col gap-3 text-sm sm:flex-row sm:items-center text-muted-foreground">
              <IconTile icon={icon} className={tint} />
              {label}
            </span>
            <span
              style={
                { "--rise-delay": `${index * 60}ms` } as React.CSSProperties
              }
              className="rise mt-2 block heading text-2xl sm:mt-4 sm:text-3xl"
            >
              <CountUp value={value} isPrice={isPrice} delay={index * 0.06} />
            </span>
            <span className="mt-1.5 hidden text-sm sm:block text-muted-foreground">
              {text}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function StatStripSkeleton() {
  return (
    <div className={GRID}>
      {[1, 2, 3, 4].map((stat) => (
        <div key={stat} className="bg-card p-4 sm:p-5">
          <Skeleton className="h-10 w-10 sm:w-32" />
          <Skeleton className="mt-4 h-8 w-16" />
          <Skeleton className="mt-2 h-4 w-20 sm:w-36" />
        </div>
      ))}
    </div>
  );
}
