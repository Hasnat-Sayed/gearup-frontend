"use client";

import { createContext, useContext } from "react";

import type { SessionUser } from "@/utils/jwt";

const SessionContext = createContext<SessionUser | null>(null);

export function SessionProvider({
  user,
  children,
}: {
  user: SessionUser | null;
  children: React.ReactNode;
}) {
  return <SessionContext value={user}>{children}</SessionContext>;
}

export function useSession() {
  return useContext(SessionContext);
}
