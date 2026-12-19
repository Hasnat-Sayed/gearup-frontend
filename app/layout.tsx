import { Suspense } from "react";
import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist } from "next/font/google";

import { PageProgressBar } from "@/components/layout/page-progress-bar";
import { ThemeProvider } from "@/components/shared/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz"],
});

export const metadata: Metadata = {
  title: "GearUp",
  description:
    "Rent kayaks, tents, bikes and gym kit from local providers, by the day.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // New pages open at the top at once. Only #links scroll smoothly.
      data-scroll-behavior="smooth"
      className={`${geist.variable} ${bricolage.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <Suspense>
          <PageProgressBar />
        </Suspense>
        <ThemeProvider>
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
