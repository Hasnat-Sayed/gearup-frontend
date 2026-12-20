import Link from "next/link";

import { cn } from "@/lib/utils";

export function TextLink({
  className,
  ...props
}: React.ComponentProps<typeof Link>) {
  return (
    <Link
      className={cn(
        "animated-underline font-semibold text-foreground",
        className,
      )}
      {...props}
    />
  );
}
