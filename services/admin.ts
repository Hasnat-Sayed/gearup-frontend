import { toPaginated } from "@/lib/api/paginated";
import { serverFetch } from "@/lib/api/server-fetch";
import type { AdminGearItem } from "@/types/gear";
import type { AdminOrder, OrderQuery } from "@/types/order";
import type { ActiveStatus, Role, User } from "@/types/user";

export async function getUsers(
  query: {
    searchTerm?: string;
    role?: Role;
    activeStatus?: ActiveStatus;
    page?: number;
    limit?: number;
  } = {},
) {
  const result = await serverFetch<User[]>("/admin/users", {
    query,
    auth: true,
  });
  return toPaginated(result);
}

export async function updateUserStatus(id: string, activeStatus: ActiveStatus) {
  const { data } = await serverFetch<User>(
    `/admin/users/${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      body: { activeStatus },
      auth: true,
    },
  );
  return data;
}

export async function getAllGearItems(
  query: { searchTerm?: string; page?: number; limit?: number } = {},
) {
  const result = await serverFetch<AdminGearItem[]>("/admin/gear-items", {
    query,
    auth: true,
  });
  return toPaginated(result);
}

export async function getAllRentals(query: OrderQuery = {}) {
  const result = await serverFetch<AdminOrder[]>("/admin/rentals", {
    query,
    auth: true,
  });
  return toPaginated(result);
}
