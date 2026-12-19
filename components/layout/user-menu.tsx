"use client";

import { useTransition } from "react";
import { LogOut } from "lucide-react";
import Link from "next/link";

import { logoutAction } from "@/actions/auth";
import { ROLE_LABELS, USER_LINKS } from "@/components/layout/nav-config";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { callAction } from "@/lib/actions/call-action";
import { showActionError } from "@/lib/actions/show-action-error";
import { getInitials } from "@/lib/format";
import type { SessionUser } from "@/utils/jwt";

export function UserMenu({ user }: { user: SessionUser }) {
  const [isLoggingOut, startLogout] = useTransition();

  function handleLogout() {
    startLogout(async () => {
      // On success the action opens the home page, so only failures return.
      const result = await callAction(logoutAction);
      if (result && !result.ok) showActionError(result);
    });
  }

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        aria-label={`Account menu for ${user.name}`}
        aria-busy={isLoggingOut}
        className="flex size-11 cursor-pointer items-center justify-center rounded-full border-2 border-transparent bg-tint-lilac text-sm font-semibold transition-colors hover:border-primary/40 aria-busy:opacity-60 data-[state=open]:border-primary/40"
      >
        {getInitials(user.name)}
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel>
          <span className="flex items-center justify-between gap-2">
            <span className="truncate font-semibold">{user.name}</span>
            <Badge>{ROLE_LABELS[user.role]}</Badge>
          </span>
          <span className="mt-1 block truncate text-muted-foreground">
            {user.email}
          </span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {USER_LINKS[user.role].map(({ href, label }) => (
          <DropdownMenuItem key={href} asChild>
            <Link href={href}>{label}</Link>
          </DropdownMenuItem>
        ))}
        <DropdownMenuItem asChild>
          <Link href="/dashboard/profile">Profile</Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onSelect={handleLogout}
          disabled={isLoggingOut}
          className="font-medium text-destructive data-highlighted:bg-[#b4321f] data-highlighted:text-white"
        >
          <LogOut />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
