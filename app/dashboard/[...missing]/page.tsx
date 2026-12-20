import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = { title: "Page not found | GearUp" };

// Without this route, a wrong dashboard address would lose the sidebar.
export default function MissingDashboardPage() {
  notFound();
}
