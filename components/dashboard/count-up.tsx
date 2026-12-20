"use client";

import { useEffect, useRef } from "react";
import { animate, useReducedMotion } from "motion/react";

import { formatPrice } from "@/lib/format";

type CountUpProps = { value: number; delay?: number; isPrice?: boolean };

export function CountUp({ value, delay = 0, isPrice }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const show = (number: number) => {
      shown.current = number;
      if (ref.current) {
        ref.current.textContent = isPrice
          ? formatPrice(number)
          : String(number);
      }
    };

    if (reduceMotion) {
      show(value);
      return;
    }

    const animation = animate(shown.current, value, {
      duration: 1.2,
      delay,
      ease: "easeOut",
      onUpdate: (latest) => show(Math.round(latest)),
      onComplete: () => show(value),
    });
    return () => animation.stop();
  }, [value, delay, isPrice, reduceMotion]);

  return (
    <>
      <span className="sr-only">{isPrice ? formatPrice(value) : value}</span>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {isPrice ? formatPrice(0) : 0}
      </span>
    </>
  );
}
