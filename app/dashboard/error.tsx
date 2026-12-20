"use client";

import { PageError } from "@/components/shared/page-error";

export default function DashboardError({ retry }: { retry: () => void }) {
  return (
    <PageError
      retry={retry}
      home={{ href: "/dashboard", label: "Go to your dashboard" }}
    />
  );
}
