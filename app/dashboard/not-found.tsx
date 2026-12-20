import Link from "next/link";

import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";

export default function DashboardNotFound() {
  return (
    <EmptyState
      as="h1"
      title="Off the trail"
      text="There is no page at this address. Head back and pick another way."
    >
      <Button asChild>
        <Link href="/dashboard">Go to your dashboard</Link>
      </Button>
    </EmptyState>
  );
}
