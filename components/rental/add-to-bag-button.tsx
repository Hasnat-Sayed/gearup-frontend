"use client";

import { Backpack, Check } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { useRental } from "@/components/rental/rental-provider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function AddToBagButton({
  iconOnly = false,
  className,
}: {
  iconOnly?: boolean;
  className?: string;
}) {
  const router = useRouter();
  const { gear, bagStatus, addToBag } = useRental();

  const isNew = bagStatus === "new";
  const size = iconOnly ? "icon" : "lg";
  const buttonClass = cn("group/bag", iconOnly && "size-12", className);
  const iconClass =
    "transition-[scale] duration-400 ease-in-out group-hover/bag:scale-115 motion-reduce:transition-none size-5";
  const labelClass = iconOnly ? "sr-only" : undefined;

  if (bagStatus === "saved") {
    return (
      <Button asChild variant="outline" size={size} className={buttonClass}>
        <Link href="/bag">
          <Check className={cn(iconClass, "text-available")} />
          <span className={labelClass}>In your bag</span>
        </Link>
      </Button>
    );
  }

  function handleClick() {
    addToBag();
    toast.success(isNew ? "Added to your bag" : "Bag updated", {
      description: gear.name,
      action: { label: "View bag", onClick: () => router.push("/bag") },
    });
  }

  return (
    <Button
      variant="outline"
      size={size}
      className={buttonClass}
      onClick={handleClick}
    >
      <Backpack className={iconClass} />
      <span className={labelClass}>{isNew ? "Add to bag" : "Update bag"}</span>
    </Button>
  );
}
