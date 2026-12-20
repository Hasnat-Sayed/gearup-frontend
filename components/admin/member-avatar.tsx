import { getInitials } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Role } from "@/types/user";

const TINTS: Record<Role, string> = {
  CUSTOMER: "bg-tint-sky",
  PROVIDER: "bg-tint-sand",
  ADMIN: "bg-tint-lilac",
};

/** Grows a little when its "group" parent is hovered. */
export function MemberAvatar({
  name,
  role,
  className,
}: {
  name: string;
  role: Role;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-[scale] duration-400 ease-in-out group-hover:scale-110 motion-reduce:transition-none",
        TINTS[role],
        className,
      )}
    >
      {getInitials(name)}
    </span>
  );
}
