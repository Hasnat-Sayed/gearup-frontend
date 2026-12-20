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
  text: string;
  exact?: boolean;
};

const profile: DashboardLink = {
  href: "/dashboard/profile",
  label: "Profile",
  icon: UserRound,
  text: "Keep your name and phone up to date.",
};

export const DASHBOARD_LINKS: Record<Role, DashboardLink[]> = {
  CUSTOMER: [
    {
      href: "/dashboard/customer",
      label: "Overview",
      icon: LayoutDashboard,
      text: "",
      exact: true,
    },
    {
      href: "/dashboard/customer/orders",
      label: "My rentals",
      icon: CalendarCheck,
      text: "Follow each order, pay for it or cancel it.",
    },
    {
      href: "/dashboard/customer/payments",
      label: "Payments",
      icon: CreditCard,
      text: "See what you paid and when.",
    },
    profile,
  ],
  PROVIDER: [
    {
      href: "/dashboard/provider",
      label: "Overview",
      icon: LayoutDashboard,
      text: "",
      exact: true,
    },
    {
      href: "/dashboard/provider/gear",
      label: "Inventory",
      icon: Tent,
      text: "Add gear, change prices and keep stock right.",
    },
    {
      href: "/dashboard/provider/gear/new",
      label: "Add gear",
      icon: Plus,
      text: "List something new for renters.",
    },
    {
      href: "/dashboard/provider/orders",
      label: "Orders",
      icon: CalendarCheck,
      text: "Confirm requests and track what is out.",
    },
    {
      href: "/dashboard/provider/payments",
      label: "Payments",
      icon: CreditCard,
      text: "See what renters paid for your gear.",
    },
    profile,
  ],
  ADMIN: [
    {
      href: "/dashboard/admin",
      label: "Overview",
      icon: LayoutDashboard,
      text: "",
      exact: true,
    },
    {
      href: "/dashboard/admin/users",
      label: "Users",
      icon: UsersRound,
      text: "Find members and suspend or activate them.",
    },
    {
      href: "/dashboard/admin/gear",
      label: "Gear listings",
      icon: Tent,
      text: "Check every listing on GearUp.",
    },
    {
      href: "/dashboard/admin/rentals",
      label: "Rentals",
      icon: CalendarCheck,
      text: "Follow rentals across all providers.",
    },
    {
      href: "/dashboard/admin/categories",
      label: "Categories",
      icon: Shapes,
      text: "Add or remove the activities people browse.",
    },
    {
      href: "/dashboard/admin/payments",
      label: "Payments",
      icon: CreditCard,
      text: "See every payment made through Stripe.",
    },
    profile,
  ],
};
