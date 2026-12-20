import { Plus } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";

export function AddGearButton() {
  return (
    <Button variant="brand" className="group" asChild>
      <Link href="/dashboard/provider/gear/new">
        <Plus className="transition-[scale] duration-400 ease-in-out group-hover:scale-125 motion-reduce:transition-none" />
        Add gear
      </Link>
    </Button>
  );
}
