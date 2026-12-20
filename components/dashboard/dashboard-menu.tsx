"use client";

import { useState } from "react";
import { Menu } from "lucide-react";

import { DashboardNav } from "@/components/dashboard/dashboard-nav";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { Role } from "@/types/user";

export function DashboardMenu({ role }: { role: Role }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="-ml-2.5 lg:hidden"
          aria-label="Open dashboard menu"
        >
          <Menu className="size-5.5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>Dashboard</SheetTitle>
          <SheetDescription className="sr-only">
            Links to the dashboard pages
          </SheetDescription>
        </SheetHeader>
        <DashboardNav role={role} onNavigate={() => setIsOpen(false)} />
      </SheetContent>
    </Sheet>
  );
}
