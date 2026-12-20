import { notFound } from "next/navigation";

// Without this route, a wrong dashboard address would lose the sidebar.
export default function MissingDashboardPage() {
  notFound();
}
