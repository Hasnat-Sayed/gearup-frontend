import {
  CalendarCheck,
  CreditCard,
  LayoutDashboard,
  type LucideIcon,
  Plus,
  Shapes,
  Tent,
  UserRound,
  UsersRound,
} from "lucide-react";

import type { Role } from "@/types/user";

type DashboardLink = {
  href: string;
  label: string;
  icon: LucideIcon;
  exact?: boolean;
};

const profile: DashboardLink = {
  href: "/dashboard/profile",
  label: "Profile",
  icon: UserRound,
};

export const DASHBOARD_LINKS: Record<Role, DashboardLink[]> = {
  CUSTOMER: [
    {
      href: "/dashboard/customer",
      label: "Overview",
      icon: LayoutDashboard,
      exact: true,
    },
    {
      href: "/dashboard/customer/orders",
      label: "My rentals",
      icon: CalendarCheck,
    },
    {
      href: "/dashboard/customer/payments",
      label: "Payments",
      icon: CreditCard,
    },
    profile,
  ],
  PROVIDER: [
    {
      href: "/dashboard/provider",
      label: "Overview",
      icon: LayoutDashboard,
      exact: true,
    },
    {
      href: "/dashboard/provider/gear",
      label: "Inventory",
      icon: Tent,
    },
    {
      href: "/dashboard/provider/gear/new",
      label: "Add gear",
      icon: Plus,
    },
    {
      href: "/dashboard/provider/orders",
      label: "Orders",
      icon: CalendarCheck,
    },
    {
      href: "/dashboard/provider/payments",
      label: "Payments",
      icon: CreditCard,
    },
    profile,
  ],
  ADMIN: [
    {
      href: "/dashboard/admin",
      label: "Overview",
      icon: LayoutDashboard,
      exact: true,
    },
    {
      href: "/dashboard/admin/users",
      label: "Users",
      icon: UsersRound,
    },
    {
      href: "/dashboard/admin/gear",
      label: "Gear listings",
      icon: Tent,
    },
    {
      href: "/dashboard/admin/rentals",
      label: "Rentals",
      icon: CalendarCheck,
    },
    {
      href: "/dashboard/admin/categories",
      label: "Categories",
      icon: Shapes,
    },
    {
      href: "/dashboard/admin/payments",
      label: "Payments",
      icon: CreditCard,
    },
    profile,
  ],
};
