import { ROLE_LABELS } from "@/components/layout/nav-config";
import { parsePage } from "@/lib/list-filters";
import { USER_STATUS } from "@/lib/user-status";
import type { ActiveStatus, Role } from "@/types/user";

export type UserFilters = {
  search: string;
  role: Role | "";
  status: ActiveStatus | "";
  page: number;
};

// The backend fails on an unknown role or status, so a wrong one is ignored.
export function parseUserFilters(
  params: Record<string, string | string[] | undefined>,
): UserFilters {
  const role = String(params.role ?? "");
  const status = String(params.status ?? "");

  return {
    search: String(params.search ?? "")
      .trim()
      .slice(0, 100),
    role: isKeyOf(ROLE_LABELS, role) ? role : "",
    status: isKeyOf(USER_STATUS, status) ? status : "",
    page: parsePage(params.page),
  };
}

export function getUsersHref({
  search,
  role,
  status,
  page = 1,
}: Partial<UserFilters> = {}) {
  const params = new URLSearchParams();
  if (search) params.set("search", search);
  if (role) params.set("role", role);
  if (status) params.set("status", status);
  if (page > 1) params.set("page", String(page));

  const query = params.toString();
  return `/dashboard/admin/users${query ? `?${query}` : ""}`;
}

function isKeyOf<Key extends string>(
  labels: Record<Key, unknown>,
  value: string,
): value is Key {
  return Object.hasOwn(labels, value);
}
