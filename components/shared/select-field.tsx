import * as React from "react";

import { Label } from "@/components/ui/label";
import { NativeSelect } from "@/components/ui/native-select";
import { cn } from "@/lib/utils";

export function SelectField({
  label,
  error,
  className,
  id,
  ...selectProps
}: React.ComponentProps<typeof NativeSelect> & {
  label: string;
  error?: string;
}) {
  const generatedId = React.useId();
  const selectId = id ?? generatedId;
  const errorId = `${selectId}-error`;

  return (
    <div className={cn("grid content-start gap-2", className)}>
      <Label htmlFor={selectId}>{label}</Label>
      <NativeSelect
        id={selectId}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...selectProps}
      />
      {error && (
        <p id={errorId} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
