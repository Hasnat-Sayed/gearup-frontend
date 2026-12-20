"use client";

import { useId, useState } from "react";
import { Star } from "lucide-react";

import { cn } from "@/lib/utils";

const RATING_WORDS = ["", "Poor", "Not great", "Okay", "Good", "Excellent"];

export function StarPicker({
  value,
  onChange,
  error,
  disabled,
}: {
  value: number;
  onChange: (rating: number) => void;
  error?: string;
  disabled?: boolean;
}) {
  const id = useId();
  const [hovered, setHovered] = useState(0);
  const shown = hovered || value;

  return (
    <fieldset
      disabled={disabled}
      aria-describedby={error ? `${id}-error` : undefined}
    >
      <legend className="text-sm font-medium">Your rating</legend>
      <div className="mt-2 flex items-center gap-3">
        <div className="-ml-1.5 flex" onMouseLeave={() => setHovered(0)}>
          {[1, 2, 3, 4, 5].map((star) => (
            <label
              key={star}
              onMouseEnter={() => setHovered(star)}
              className="group cursor-pointer rounded-lg p-1.5 outline-offset-0 has-focus-visible:outline-2 has-focus-visible:outline-ring"
            >
              <input
                type="radio"
                name={id}
                value={star}
                checked={value === star}
                onChange={() => onChange(star)}
                className="sr-only"
              />
              <Star
                aria-hidden="true"
                strokeWidth={0}
                className={cn(
                  "size-8 fill-current transition-[color,scale] duration-300 ease-in-out group-hover:scale-115 motion-reduce:transition-none",
                  star <= shown ? "text-brand" : "text-foreground/15",
                )}
              />
              <span className="sr-only">
                {star} {star === 1 ? "star" : "stars"}, {RATING_WORDS[star]}
              </span>
            </label>
          ))}
        </div>
        <span aria-hidden="true" className="text-sm text-muted-foreground">
          {RATING_WORDS[shown]}
        </span>
      </div>
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 text-sm text-destructive"
        >
          {error}
        </p>
      )}
    </fieldset>
  );
}
