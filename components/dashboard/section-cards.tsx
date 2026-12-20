import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { DASHBOARD_LINKS } from "@/components/dashboard/dashboard-links";
import { IconTile } from "@/components/shared/icon-tile";
import type { Role } from "@/types/user";

const TINTS = ["bg-tint-sage", "bg-tint-sky", "bg-tint-sand", "bg-tint-lilac"];

export function SectionCards({ role }: { role: Role }) {
  const sections = DASHBOARD_LINKS[role].filter(({ exact }) => !exact);

  return (
    <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {sections.map(({ href, label, icon, text }, index) => (
        <li
          key={href}
          style={
            { "--rise-delay": `${(index + 1) * 60}ms` } as React.CSSProperties
          }
          className="rise"
        >
          <Link
            href={href}
            className="group flex h-full flex-col rounded-2xl border bg-card p-5 transition-[translate,box-shadow] duration-400 ease-in-out hover:-translate-y-1 hover:shadow-card motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <div className="flex items-center justify-between">
              <IconTile icon={icon} className={TINTS[index % TINTS.length]} />
              <ArrowRight
                className="size-4.5 text-muted-foreground transition-[translate,color] duration-400 ease-in-out group-hover:translate-x-1 group-hover:text-foreground motion-reduce:transition-none"
                aria-hidden="true"
              />
            </div>
            <h2 className="mt-5 font-semibold">{label}</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {text}
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
