import type { Metadata } from "next";

import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { SectionCards } from "@/components/dashboard/section-cards";

export const metadata: Metadata = { title: "Platform overview | GearUp" };

export default function AdminDashboardPage() {
  return (
    <>
      <DashboardHeader
        title="Platform overview"
        text="Accounts, listings and rentals across GearUp."
      />
      <SectionCards role="ADMIN" />
    </>
  );
}
