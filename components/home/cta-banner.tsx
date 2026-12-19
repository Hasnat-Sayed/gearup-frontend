import Link from "next/link";

import { Button } from "@/components/ui/button";
import { getSession } from "@/lib/auth/get-session";

// Everyone sees the banner, with a next step that fits them.
const banners = {
  VISITOR: {
    title: "Your spare gear is someone's next adventure.",
    text: "List it on GearUp, set a daily price and approve each request yourself. Payments land through Stripe.",
    href: "/auth/register?role=provider",
    action: "Start listing",
  },
  CUSTOMER: {
    title: "Pack light. Rent the rest.",
    text: "Pick your dates, send a request and pay only once the provider confirms.",
    href: "/gear",
    action: "Find your gear",
  },
  PROVIDER: {
    title: "Good gear belongs outside, not on a shelf.",
    text: "Keep your listings fresh and your stock up to date, so renters can find you before the weekend.",
    href: "/dashboard/provider/gear",
    action: "Open your inventory",
  },
  ADMIN: {
    title: "Every good trip starts with a well-kept trail.",
    text: "Check on new members, listings and rentals across GearUp.",
    href: "/dashboard/admin",
    action: "Open the dashboard",
  },
};

export async function CtaBanner() {
  const user = await getSession();
  const { title, text, href, action } = banners[user?.role ?? "VISITOR"];

  return (
    <section className="container-page pt-4 pb-16">
      <div className="relative isolate overflow-hidden rounded-3xl bg-[#14342b] px-6 py-9 text-center text-[#eef4f0] sm:px-11 sm:py-12">
        <div
          aria-hidden="true"
          style={{ "--topo": "url(/topo/ridge.svg)" } as React.CSSProperties}
          className="absolute inset-0 -z-10 topo-lines bg-[#2b5c4c]"
        />
        <h2 className="mx-auto max-w-2xl heading text-3xl sm:text-[2.5rem]">
          {title}
        </h2>
        <p className="mx-auto mt-3.5 max-w-lg text-balance leading-relaxed text-[#bfd3c9]">
          {text}
        </p>
        <Button asChild variant="brand" className="mt-6">
          <Link href={href}>{action}</Link>
        </Button>
      </div>
    </section>
  );
}
