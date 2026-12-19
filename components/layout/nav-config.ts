import type { Role } from "@/types/user";

type NavLink = { href: string; label: string };

/** The links in the navbar. Only visitors are invited to list their gear. */
export function getMainLinks(role: Role | undefined): NavLink[] {
  const links = [
    { href: "/gear", label: "Browse gear" },
    { href: "/#how", label: "How renting works" },
  ];
  if (!role) {
    links.push({
      href: "/auth/register?role=provider",
      label: "List your gear",
    });
  }
  return links;
}

/** The links in the user menu. */
export const USER_LINKS: Record<Role, NavLink[]> = {
  CUSTOMER: [
    { href: "/dashboard/customer", label: "Dashboard" },
    { href: "/dashboard/customer/payments", label: "Payments" },
  ],
  PROVIDER: [
    { href: "/dashboard/provider", label: "Dashboard" },
    { href: "/dashboard/provider/gear", label: "Inventory" },
    { href: "/dashboard/provider/orders", label: "Orders" },
  ],
  ADMIN: [
    { href: "/dashboard/admin", label: "Dashboard" },
    { href: "/dashboard/admin/users", label: "Users" },
  ],
};

export const ROLE_LABELS: Record<Role, string> = {
  CUSTOMER: "Renter",
  PROVIDER: "Provider",
  ADMIN: "Admin",
};
