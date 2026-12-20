import Link from "next/link";

import { MemberAvatar } from "@/components/admin/member-avatar";
import { RoleBadge } from "@/components/admin/role-badge";
import { formatDate } from "@/lib/format";
import type { User } from "@/types/user";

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
            <MemberAvatar name={name} role={role} />
            <span className="min-w-0 flex-1">
              <span title={name} className="block truncate font-medium">
                {name}
              </span>
              <span className="text-muted-foreground">
                Joined {formatDate(createdAt)}
              </span>
            </span>
            <RoleBadge role={role} />
          </li>
        ))}
      </ul>
    </section>
  );
}
