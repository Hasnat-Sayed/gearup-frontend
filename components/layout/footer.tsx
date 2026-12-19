import Link from "next/link";

import { Logo } from "@/components/shared/logo";

const footerSections = [
  {
    title: "Rent",
    links: [
      { href: "/gear", label: "Browse all gear" },
      { href: "/gear?availableOnly=true", label: "Available now" },
      { href: "/#how", label: "How renting works" },
    ],
  },
  {
    title: "Providers",
    links: [
      { href: "/auth/register?role=provider", label: "List your gear" },
      { href: "/auth/login", label: "Provider log in" },
    ],
  },
  {
    title: "GearUp",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-3 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div className="sm:col-span-3 lg:col-span-1">
          <Logo className="w-fit" />
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Kayaks, tents, bikes and gym kit from local providers. Rent by the
            day, return when you&apos;re done.
          </p>
        </div>

        {footerSections.map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <h2 className="text-sm font-semibold">{title}</h2>
            <ul className="mt-2 text-sm">
              {links.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="inline-flex min-h-10 items-center text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t">
        <p className="container-page py-5 text-xs text-muted-foreground">
          © {new Date().getFullYear()} GearUp. Payments are processed by Stripe
          in test mode.
        </p>
      </div>
    </footer>
  );
}
