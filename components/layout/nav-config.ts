import type { Role } from "@/types/user";

type NavLink = { href: string; label: string };

/** The links in the navbar, the same for everyone. */
export const MAIN_LINKS: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/gear", label: "Browse gear" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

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
