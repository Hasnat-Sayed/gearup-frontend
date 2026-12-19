"use client";

import {
  Backpack,
  CreditCard,
  type LucideIcon,
  MessageCircle,
  Tent,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { UseFormRegisterReturn } from "react-hook-form";

import { CONTACT_TOPICS, type ContactValues } from "@/lib/validations/contact";

type Topic = ContactValues["topic"];

const ICONS: Record<Topic, LucideIcon> = {
  "Renting gear": Backpack,
  "Listing my gear": Tent,
  Payments: CreditCard,
  "Something else": MessageCircle,
};

export function TopicPicker({
  value,
  registration,
}: {
  value: Topic;
  registration: UseFormRegisterReturn;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium">What is it about?</legend>
      <div className="grid grid-cols-2 gap-2.5">
        {CONTACT_TOPICS.map((topic) => {
          const Icon = ICONS[topic];

          return (
            <label
              key={topic}
              className="group relative isolate flex min-h-12 cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2 text-sm font-medium transition-colors duration-300 hover:border-primary/50 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring"
            >
              <input
                type="radio"
                value={topic}
                className="sr-only"
                {...registration}
              />
              {value === topic && (
                // The highlight slides from one topic to the other.
                <motion.span
                  layoutId="selected-topic"
                  className="absolute -inset-px -z-10 rounded-xl border-2 border-primary bg-accent"
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 400, damping: 34 }
                  }
                />
              )}
              <Icon
                aria-hidden="true"
                className="size-4.5 shrink-0 transition-[scale] duration-300 ease-in-out group-hover:scale-110 motion-reduce:transition-none"
              />
              {topic}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
