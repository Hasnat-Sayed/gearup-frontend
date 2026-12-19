"use client";

import { createContext, useContext } from "react";

import type { SessionUser } from "@/utils/jwt";

const SessionContext = createContext<SessionUser | null>(null);

/** Shares the logged-in user with every client component below it. */
export function SessionProvider({
  user,
  children,
}: {
  user: SessionUser | null;
  children: React.ReactNode;
}) {
  return <SessionContext value={user}>{children}</SessionContext>;
}

/** The logged-in user, or null for a visitor. */
export function useSession() {
  return useContext(SessionContext);
}
