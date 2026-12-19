"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

import { TextField } from "@/components/shared/text-field";

export function PasswordField(
  props: Omit<React.ComponentProps<typeof TextField>, "type" | "children">,
) {
  const [isVisible, setIsVisible] = useState(false);
  const Icon = isVisible ? EyeOff : Eye;

  return (
    <TextField {...props} type={isVisible ? "text" : "password"}>
      <button
        type="button"
        onClick={() => setIsVisible(!isVisible)}
        aria-label={isVisible ? "Hide password" : "Show password"}
        className="absolute inset-y-0 right-0 flex w-11 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground"
      >
        <Icon className="size-4.5" />
      </button>
    </TextField>
  );
}
