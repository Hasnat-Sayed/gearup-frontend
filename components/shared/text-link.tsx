import Link from "next/link";

import { cn } from "@/lib/utils";

/** A link inside a sentence. An orange line draws under it on hover. */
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
