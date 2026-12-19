import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

/** An icon on a tinted square. It grows when its parent `group` is hovered. */
export function IconTile({
  icon: Icon,
  size = "default",
  className,
}: {
  icon: LucideIcon;
  size?: "default" | "lg";
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex shrink-0 items-center justify-center rounded-xl transition-[scale] duration-400 ease-in-out group-hover:scale-110 motion-reduce:transition-none",
        size === "lg" ? "size-12 [&_svg]:size-6" : "size-10 [&_svg]:size-5",
        className,
      )}
    >
      <Icon />
    </span>
  );
}
