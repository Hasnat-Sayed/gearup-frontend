import * as React from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

/** An input with its label and error message, linked for screen readers. */
export function TextField({
  label,
  error,
  className,
  id,
  children,
  ...inputProps
}: React.ComponentProps<typeof Input> & {
  label: string;
  error?: string;
  /** Shown inside the right edge of the input, e.g. a button. */
  children?: React.ReactNode;
}) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;

  return (
    <div className={cn("grid content-start gap-2", className)}>
      <Label htmlFor={inputId}>{label}</Label>
      <div className="relative">
        <Input
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={cn(Boolean(children) && "pr-12")}
          {...inputProps}
        />
        {children}
      </div>
      {error && (
        <p id={errorId} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
