import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = { title: "Page not found | GearUp" };

// Without this route, a wrong address would lose the navbar and footer.
export default function MissingPage() {
  notFound();
}
