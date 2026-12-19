import type { Role } from "@/types/user";

const DASHBOARD_PATHS: Record<Role, string> = {
  CUSTOMER: "/dashboard/customer",
  PROVIDER: "/dashboard/provider",
  ADMIN: "/dashboard/admin",
};

export function getDashboardPath(role: Role) {
  return DASHBOARD_PATHS[role];
}

/**
 * Returns the path only if it stays on this site, so a crafted login link
 * can't send someone to another website after they log in.
 */
export function getSafeRedirect(path: string | null | undefined) {
  if (!path?.startsWith("/")) return null;

  const site = "http://gearup.local";
  const url = URL.canParse(path, site) ? new URL(path, site) : null;
  return url?.origin === site ? url.pathname + url.search + url.hash : null;
}
