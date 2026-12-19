import type { Metadata } from "next";
import { CreditCard, RotateCcw, Tent } from "lucide-react";

import { ContactForm } from "@/components/contact/contact-form";
import { EmailCard } from "@/components/contact/email-card";
import { IconTile } from "@/components/shared/icon-tile";
import { TextLink } from "@/components/shared/text-link";
import { TopoBackground } from "@/components/shared/topo-background";
import { getSession } from "@/lib/auth/get-session";

export const metadata: Metadata = {
  title: "Contact | GearUp",
  description: "Questions about renting or listing gear? Write to GearUp.",
};

const quickAnswers = [
  {
    icon: Tent,
    tint: "bg-tint-sage",
    question: "How do I rent something?",
    answer: "Five steps, from your dates to the return.",
    href: "/#how",
    link: "See how renting works",
  },
  {
    icon: CreditCard,
    tint: "bg-tint-sky",
    question: "When do I pay?",
    answer:
      "After the provider confirms your request. The pay button then appears on your order.",
  },
  {
    icon: RotateCcw,
    tint: "bg-tint-lilac",
    question: "Can I cancel?",
    answer: "Yes, until the provider confirms the order.",
  },
];

export default async function ContactPage() {
  const user = await getSession();

  return (
    <div className="container-page grid gap-12 py-12 sm:py-16 lg:grid-cols-2 lg:gap-16">
      <TopoBackground pattern="basin" />

      <div>
        <h1 className="rise heading text-[2.625rem] sm:text-6xl">Talk to us</h1>
        <p className="rise mt-4 max-w-md leading-relaxed text-muted-foreground [--rise-delay:80ms] sm:text-lg">
          Stuck on a booking, or thinking about listing your gear? Send a
          message, or write to us yourself.
        </p>
        <div className="rise mt-6 [--rise-delay:140ms]">
          <EmailCard />
        </div>

        <h2 className="rise mt-10 text-lg font-semibold [--rise-delay:200ms]">
          Quick answers
        </h2>
        <ul className="mt-3 grid gap-3">
          {quickAnswers.map(
            ({ icon, tint, question, answer, href, link }, index) => (
              <li
                key={question}
                className="rise"
                style={
                  {
                    "--rise-delay": `${240 + index * 80}ms`,
                  } as React.CSSProperties
                }
              >
                <div className="group flex gap-4 rounded-2xl border bg-card p-4 transition-[translate,box-shadow,border-color] duration-400 ease-in-out hover:-translate-y-1 hover:border-primary/40 hover:shadow-card motion-reduce:hover:translate-y-0">
                  <IconTile icon={icon} className={tint} />
                  <div>
                    <h3 className="font-semibold">{question}</h3>
                    <p className="mt-0.5 leading-relaxed text-muted-foreground">
                      {answer} {href && <TextLink href={href}>{link}</TextLink>}
                    </p>
                  </div>
                </div>
              </li>
            ),
          )}
        </ul>
      </div>

      {/* As tall as the left column. The message box takes the extra space. */}
      <div className="rise flex flex-col rounded-2xl border bg-card p-5 shadow-card [--rise-delay:160ms] sm:p-8">
        <h2 className="text-lg font-semibold">Send a message</h2>
        <p className="mt-1 mb-6 text-sm text-muted-foreground">
          This opens your email app with everything filled in.
        </p>
        <ContactForm defaultName={user?.name ?? ""} />
      </div>
    </div>
  );
}
