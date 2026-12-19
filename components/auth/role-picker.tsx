"use client";

import { Backpack, Tent } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { UseFormRegisterReturn } from "react-hook-form";

import { cn } from "@/lib/utils";
import type { RegisterValues } from "@/lib/validations/auth";

const roles = [
  {
    value: "CUSTOMER",
    title: "Rent gear",
    description: "Book kit by the day",
    icon: Backpack,
    iconClassName: "bg-tint-sand",
  },
  {
    value: "PROVIDER",
    title: "List my gear",
    description: "Earn as a provider",
    icon: Tent,
    iconClassName: "bg-tint-sage",
  },
] as const;

export function RolePicker({
  value,
  registration,
}: {
  value: RegisterValues["role"];
  registration: UseFormRegisterReturn;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium">I want to</legend>
      <div className="grid grid-cols-2 gap-3">
        {roles.map(
          ({ value: role, title, description, icon: Icon, iconClassName }) => (
            <label
              key={role}
              className={cn(
                "relative flex cursor-pointer flex-col items-start rounded-2xl border bg-card p-4 transition-[translate,box-shadow,border-color] duration-400 ease-in-out hover:-translate-y-1 hover:border-primary/50 hover:shadow-card motion-reduce:hover:translate-y-0 has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-ring",
                // Keeps the sliding frame in front of the other card.
                value === role && "z-10",
              )}
            >
              <input
                type="radio"
                value={role}
                className="sr-only"
                {...registration}
              />
              {value === role && (
                // The orange frame slides from one card to the other.
                <motion.span
                  layoutId="selected-role"
                  className="absolute -inset-px rounded-2xl border-2 border-brand"
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 400, damping: 34 }
                  }
                />
              )}
              <span
                className={cn(
                  "flex size-9 items-center justify-center rounded-lg",
                  iconClassName,
                )}
              >
                <Icon className="size-4.5" />
              </span>
              <span className="mt-3 font-semibold">{title}</span>
              <span className="mt-0.5 text-sm text-muted-foreground">
                {description}
              </span>
            </label>
          ),
        )}
      </div>
    </fieldset>
  );
}
