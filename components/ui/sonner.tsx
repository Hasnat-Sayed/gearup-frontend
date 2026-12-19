"use client";

import {
  CircleAlert,
  CircleCheck,
  Info,
  LoaderCircle,
  TriangleAlert,
} from "lucide-react";
import { useTheme } from "next-themes";
import { Toaster as Sonner, type ToasterProps } from "sonner";

export function Toaster(props: ToasterProps) {
  const { resolvedTheme } = useTheme();

  return (
    <Sonner
      theme={resolvedTheme === "dark" ? "dark" : "light"}
      position="top-right"
      // Sits below the navbar.
      offset={{ top: 84, right: 24 }}
      mobileOffset={{ top: 76 }}
      closeButton
      className="font-sans!"
      icons={{
        success: <CircleCheck className="size-5 text-primary" />,
        error: <CircleAlert className="size-5 text-destructive" />,
        warning: <TriangleAlert className="size-5 text-brand" />,
        info: <Info className="size-5 text-primary" />,
        loading: (
          <LoaderCircle className="size-5 animate-spin text-muted-foreground" />
        ),
      }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
          "--border-radius": "var(--radius-xl)",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast: "shadow-card! gap-3! text-sm!",
          title: "font-semibold!",
          description: "text-muted-foreground!",
          actionButton: "bg-primary! text-primary-foreground!",
        },
      }}
      {...props}
    />
  );
}
