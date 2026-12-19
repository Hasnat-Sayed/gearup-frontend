"use client";

import * as React from "react";
import { Slider as SliderPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";

/** A slider with two handles, for picking a range. */
function RangeSlider({
  className,
  thumbLabels,
  ...props
}: React.ComponentProps<typeof SliderPrimitive.Root> & {
  thumbLabels: [string, string];
}) {
  return (
    <SliderPrimitive.Root
      data-slot="slider"
      className={cn(
        "relative flex h-6 w-full cursor-pointer touch-none items-center select-none",
        className,
      )}
      {...props}
    >
      <SliderPrimitive.Track className="relative h-1 grow rounded-full bg-border">
        <SliderPrimitive.Range className="absolute h-full rounded-full bg-linear-to-r from-primary to-brand" />
      </SliderPrimitive.Track>
      {thumbLabels.map((label, index) => (
        <SliderPrimitive.Thumb
          key={label}
          aria-label={label}
          className={cn(
            // The ::after makes the handle easier to grab with a finger.
            "relative block size-5 cursor-grab rounded-full border-2 bg-card transition-[scale] duration-200 ease-out after:absolute after:-inset-2.5 hover:scale-115 active:scale-115 active:cursor-grabbing motion-reduce:transition-none",
            index === 0 ? "border-primary" : "border-brand",
          )}
        />
      ))}
    </SliderPrimitive.Root>
  );
}

export { RangeSlider };
