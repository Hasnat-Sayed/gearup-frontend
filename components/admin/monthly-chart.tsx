"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

import { CountUp } from "@/components/dashboard/count-up";
import { formatMonth, formatPrice, formatShortPrice } from "@/lib/format";
import type { MonthTotals } from "@/lib/monthly-totals";

const METRICS = {
  paid: { label: "Money paid", text: "paid by renters in the last 6 months" },
  rentals: { label: "Rentals", text: "rentals placed in the last 6 months" },
} as const;

type Metric = keyof typeof METRICS;

export function MonthlyChart({ months }: { months: MonthTotals[] }) {
  const [metric, setMetric] = useState<Metric>("paid");
  const isPrice = metric === "paid";
  const values = months.map((month) => month[metric]);
  const total = values.reduce((sum, value) => sum + value, 0);
  const highest = Math.max(...values, 1);

  return (
    <section className="trail-scene flex flex-col rounded-2xl border bg-card p-5 shadow-card">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-semibold">Month by month</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            <span className="mr-2 heading text-2xl text-foreground">
              <CountUp key={metric} value={total} isPrice={isPrice} />
            </span>
            {METRICS[metric].text}
          </p>
        </div>
        <MetricSwitch value={metric} onChange={setMetric} />
      </div>

      <ol className="group/bars mt-5 flex h-48 gap-1.5 xl:h-auto xl:min-h-0 xl:flex-1 text-xs sm:gap-4 sm:text-sm">
        {months.map(({ month }, index) => {
          const value = values[index];

          return (
            <li
              key={month}
              className="flex min-w-0 flex-1 flex-col text-center transition-opacity duration-300 group-hover/bars:opacity-45 hover:opacity-100!"
            >
              <span className="sr-only">
                {formatMonth(month, "long")}:{" "}
                {isPrice ? formatPrice(value) : value}
              </span>
              <span
                aria-hidden="true"
                className="flex min-h-0 flex-1 flex-col justify-end border-b"
              >
                <span className="mb-1.5 font-medium">
                  {isPrice ? formatShortPrice(value) : value}
                </span>
                <span
                  className="mx-auto w-full max-w-12 transition-[height] duration-700 ease-in-out motion-reduce:transition-none"
                  style={{ height: `${(value / highest) * 78}%` }}
                >
                  <span
                    className="grow-up block h-full rounded-t bg-available"
                    style={{ "--stop-at": index * 0.08 } as React.CSSProperties}
                  />
                </span>
              </span>
              <span aria-hidden="true" className="mt-2 text-muted-foreground">
                {formatMonth(month)}
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function MetricSwitch({
  value,
  onChange,
}: {
  value: Metric;
  onChange: (metric: Metric) => void;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <div
      role="group"
      aria-label="What to show"
      className="flex rounded-full bg-muted p-1 text-sm font-medium"
    >
      {(Object.keys(METRICS) as Metric[]).map((metric) => (
        <button
          key={metric}
          type="button"
          aria-pressed={value === metric}
          onClick={() => onChange(metric)}
          className="relative isolate min-h-9 cursor-pointer rounded-full px-3.5 text-muted-foreground transition-colors duration-300 hover:text-foreground aria-pressed:text-foreground"
        >
          {value === metric && (
            <motion.span
              layoutId="selected-metric"
              className="absolute inset-0 -z-10 rounded-full border bg-card"
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 400, damping: 34 }
              }
            />
          )}
          {METRICS[metric].label}
        </button>
      ))}
    </div>
  );
}
