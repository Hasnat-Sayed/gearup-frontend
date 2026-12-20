import Link from "next/link";

import { ROLE_LABELS } from "@/components/layout/nav-config";
import { Badge } from "@/components/ui/badge";
import { formatDate, getInitials } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Role, User } from "@/types/user";

const TINTS: Record<Role, string> = {
  CUSTOMER: "bg-tint-sky",
  PROVIDER: "bg-tint-sand",
  ADMIN: "bg-tint-lilac",
};

export function NewestMembers({ users }: { users: User[] }) {
  return (
    <section className="self-start rounded-2xl border bg-card p-5 shadow-card">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="font-semibold">Newest members</h2>
        <Link
          href="/dashboard/admin/users"
          className="animated-underline text-sm font-medium"
        >
          All users
        </Link>
      </div>
      <ul className="mt-5 grid grid-cols-1 gap-4 text-sm">
        {users.map(({ id, name, role, createdAt }) => (
          <li key={id} className="group flex items-center gap-3">
            <span
              aria-hidden="true"
              className={cn(
                "flex size-10 shrink-0 items-center justify-center rounded-full font-semibold transition-[scale] duration-400 ease-in-out group-hover:scale-110 motion-reduce:transition-none",
                TINTS[role],
              )}
            >
              {getInitials(name)}
            </span>
            <span className="min-w-0 flex-1">
              <span title={name} className="block truncate font-medium">
                {name}
              </span>
              <span className="text-muted-foreground">
                Joined {formatDate(createdAt)}
              </span>
            </span>
            <Badge>{ROLE_LABELS[role]}</Badge>
          </li>
        ))}
      </ul>
    </section>
  );
}
