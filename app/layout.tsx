import { Suspense } from "react";
import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist } from "next/font/google";

import { PageProgressBar } from "@/components/layout/page-progress-bar";
import { ThemeProvider } from "@/components/shared/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { SITE_URL } from "@/lib/site";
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
  metadataBase: new URL(SITE_URL),
  title: {
    default: "GearUp | Rent outdoor gear by the day",
    template: "%s | GearUp",
  },
  description:
    "Rent kayaks, tents, bikes and gym kit from local providers, by the day.",
  openGraph: { siteName: "GearUp", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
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
