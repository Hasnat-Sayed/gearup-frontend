"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

// next-themes sets the theme with an inline script before the first paint.
// In the browser the script has already run, so marking it as plain text
// stops React's "script tag" warning.
const scriptProps =
  typeof window === "undefined" ? undefined : { type: "text/plain" };

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      scriptProps={scriptProps}
    >
      {children}
    </NextThemesProvider>
  );
}
