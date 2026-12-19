"use client";

import * as React from "react";
import { Switch as SwitchPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";

function Switch({
  className,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "inline-flex h-6 w-10.5 shrink-0 cursor-pointer items-center rounded-full bg-input p-0.75 transition-colors duration-300 data-[state=checked]:bg-primary",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb className="block size-4.5 rounded-full bg-card shadow-sm transition-[translate] dark:data-[state=unchecked]:bg-muted-foreground duration-300 ease-in-out data-[state=checked]:translate-x-4.5 motion-reduce:transition-none" />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
