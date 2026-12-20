import Link from "next/link";

import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";

export default function GearNotFound() {
  return (
    <div className="mt-3">
      <EmptyState
        as="h1"
        title="This gear isn't here"
        text="Its provider may have taken it down, or the link is wrong. There is more to look through."
      >
        <Button asChild>
          <Link href="/gear">See all gear</Link>
        </Button>
      </EmptyState>
    </div>
  );
}
