import { MemberAvatar } from "@/components/admin/member-avatar";
import { RoleBadge } from "@/components/admin/role-badge";
import { UserStatusButton } from "@/components/admin/user-status-button";
import { UserStatusBadge } from "@/components/shared/status-badge";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDate } from "@/lib/format";
import type { User } from "@/types/user";

const CARD =
  "@container overflow-hidden rounded-2xl border bg-card shadow-card";

export function UserList({ users, myId }: { users: User[]; myId?: string }) {
  return (
    <div className={CARD}>
      <div
        aria-hidden="true"
        className="hidden gap-4 border-b bg-secondary/60 px-5 py-3 text-sm font-medium text-muted-foreground @3xl:flex"
      >
        <span className="flex-1">User</span>
        <span className="w-20">Role</span>
        <span className="w-26">Joined</span>
        <span className="w-26">Status</span>
        <span className="w-28 text-center">Action</span>
      </div>
      <ul className="divide-y">
        {users.map((user, index) => (
          <li
            key={user.id}
            style={{ "--rise-delay": `${index * 45}ms` } as React.CSSProperties}
            className="group rise flex gap-4 p-4 transition-colors duration-300 [--rise-time:450ms] hover:bg-accent/50 sm:px-5 @3xl:items-center"
          >
            <UserRow user={user} isMe={user.id === myId} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function UserRow({ user, isMe }: { user: User; isMe: boolean }) {
  const { name, email, role, activeStatus, createdAt } = user;

  return (
    <>
      <MemberAvatar name={name} role={role} />
      <div className="flex min-w-0 flex-1 flex-col gap-x-4 gap-y-3 @3xl:flex-row @3xl:items-center">
        <div className="min-w-0 flex-1">
          <p className="font-semibold wrap-anywhere">
            {name}
            {isMe && (
              <span className="font-normal text-muted-foreground"> (you)</span>
            )}
          </p>
          <p className="mt-0.5 text-sm text-muted-foreground wrap-anywhere">
            {email}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          <span className="@3xl:w-20">
            <RoleBadge role={role} />
          </span>
          <span className="order-last w-full text-muted-foreground @3xl:order-none @3xl:w-26">
            <span className="@3xl:sr-only">Joined </span>
            {formatDate(createdAt)}
          </span>
          <span className="@3xl:w-26">
            <UserStatusBadge status={activeStatus} />
          </span>
        </div>
        <div className="text-sm @3xl:w-28 @3xl:text-center">
          {role === "ADMIN" ? (
            <span className="text-muted-foreground">Can&apos;t suspend</span>
          ) : (
            <UserStatusButton user={user} />
          )}
        </div>
      </div>
    </>
  );
}

export function UserListSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading users"
      className={`${CARD} divide-y`}
    >
      {[1, 2, 3, 4, 5].map((row) => (
        <div key={row} className="flex items-center gap-4 p-4 sm:px-5">
          <Skeleton className="size-10 rounded-full" />
          <div className="flex-1">
            <Skeleton className="h-4 w-36" />
            <Skeleton className="mt-2.5 h-3.5 w-48 max-w-full" />
          </div>
          <Skeleton className="hidden h-9 w-28 sm:block" />
        </div>
      ))}
    </div>
  );
}
