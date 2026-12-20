"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { DayPicker } from "react-day-picker";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navButton = cn(
  buttonVariants({ variant: "ghost", size: "icon-sm" }),
  "aria-disabled:pointer-events-none aria-disabled:opacity-35",
);

function Calendar({
  className,
  classNames,
  ...props
}: React.ComponentProps<typeof DayPicker>) {
  return (
    <DayPicker
      className={cn("w-fit", className)}
      classNames={{
        months: "relative",
        month_caption: "flex h-10 items-center justify-center",
        caption_label: "font-semibold",
        nav: "absolute inset-x-0 top-0 flex justify-between",
        button_previous: navButton,
        button_next: navButton,
        month_grid: "mt-2 border-collapse",
        weekday: "h-8 w-10 text-xs font-medium text-muted-foreground",
        day: "group/day size-10 p-0 py-0.5 text-center text-sm",
        day_button:
          "flex size-full cursor-pointer items-center justify-center rounded-lg transition-colors hover:bg-accent disabled:pointer-events-none group-data-[today]/day:font-semibold group-data-[today]/day:underline group-data-[today]/day:decoration-brand group-data-[today]/day:decoration-2 group-data-[today]/day:underline-offset-4",
        disabled: "text-muted-foreground/45",
        outside: "invisible",
        hidden: "invisible",
        range_start:
          "[&>button]:bg-primary [&>button]:text-primary-foreground [&>button]:hover:bg-primary",
        range_end:
          "[&>button]:bg-primary [&>button]:text-primary-foreground [&>button]:hover:bg-primary",
        range_middle: "bg-tint-sage first:rounded-l-lg last:rounded-r-lg",
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation }) =>
          orientation === "left" ? <ChevronLeft /> : <ChevronRight />,
      }}
      {...props}
    />
  );
}

export { Calendar };
