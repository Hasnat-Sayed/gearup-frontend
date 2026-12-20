import type { Metadata } from "next";

import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { SectionCards } from "@/components/dashboard/section-cards";

export const metadata: Metadata = { title: "Rental desk | GearUp" };

export default function ProviderDashboardPage() {
  return (
    <>
      <DashboardHeader
        title="Your rental desk"
        text="Confirm requests, hand gear over and keep your stock up to date."
      />
      <SectionCards role="PROVIDER" />
    </>
  );
}
