import { CalendarDays, Mail, Phone } from "lucide-react";

import { MemberAvatar } from "@/components/admin/member-avatar";
import { RoleBadge } from "@/components/admin/role-badge";
import { formatDate } from "@/lib/format";
import type { User } from "@/types/user";

export function ProfileCard({ user }: { user: User }) {
  const { name, email, phone, role, createdAt } = user;

  const facts = [
    { icon: Mail, label: "Email", value: email },
    { icon: Phone, label: "Phone", value: phone || "Not added yet" },
    { icon: CalendarDays, label: "Joined", value: formatDate(createdAt) },
  ];

  return (
    <section
      aria-label="Your account"
      className="group rounded-2xl border bg-card p-5 shadow-card sm:p-6"
    >
      <div className="flex items-center gap-4">
        <MemberAvatar name={name} role={role} className="size-16 text-xl" />
        <div className="min-w-0">
          <h2 className="line-clamp-2 text-lg font-semibold wrap-anywhere">
            {name}
          </h2>
          <div className="mt-1.5 flex">
            <RoleBadge role={role} />
          </div>
        </div>
      </div>
      <dl className="mt-5 grid gap-4 border-t pt-5 text-sm sm:grid-cols-3 xl:grid-cols-1">
        {facts.map(({ icon: Icon, label, value }) => (
          <div key={label}>
            <dt className="flex items-center gap-3 text-muted-foreground">
              <Icon className="size-4.5 shrink-0" aria-hidden="true" />
              {label}
            </dt>
            <dd className="mt-0.5 pl-7.5 font-medium wrap-anywhere">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
