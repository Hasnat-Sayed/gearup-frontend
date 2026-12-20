import { ChevronLeft } from "lucide-react";
import Link from "next/link";

import { TopoBackground } from "@/components/shared/topo-background";

export default function GearDetailsPageLayout({
  children,
}: LayoutProps<"/gear/[id]">) {
  return (
    <div className="container-page py-5 pb-14 sm:pb-16">
      <TopoBackground pattern="summit" />
      <Link
        href="/gear"
        className="group inline-flex h-11 items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ChevronLeft
          className="size-4 transition-[translate] duration-300 group-hover:-translate-x-1 motion-reduce:transition-none"
          aria-hidden="true"
        />
        All gear
      </Link>
      {children}
    </div>
  );
}
