import type { Metadata } from "next";
import {
  Banknote,
  Bike,
  CalendarDays,
  CircleCheck,
  Compass,
  Eye,
  Route,
  ShieldCheck,
  SlidersHorizontal,
  Star,
  Tent,
  Waves,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { CtaBanner } from "@/components/home/cta-banner";
import { IconTile } from "@/components/shared/icon-tile";
import { TopoBackground } from "@/components/shared/topo-background";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import aboutPhoto from "@/public/images/about-tent.jpg";

export const metadata: Metadata = {
  title: "About | GearUp",
  description:
    "GearUp connects people who own outdoor and sports gear with people who need it for a few days.",
};

const sides = [
  {
    title: "If you rent",
    tint: "bg-tint-sage",
    points: [
      {
        icon: Compass,
        text: "Try a sport before you spend money on your own kit.",
      },
      { icon: CalendarDays, text: "Pay by the day, for the days you need." },
      { icon: Eye, text: "See how many are free before you ask." },
    ],
  },
  {
    title: "If you own gear",
    tint: "bg-tint-sand",
    points: [
      { icon: Banknote, text: "Earn from things that mostly sit in storage." },
      {
        icon: SlidersHorizontal,
        text: "Set your own daily price and stock.",
      },
      {
        icon: CircleCheck,
        text: "Nobody pays or picks up until you confirm.",
      },
    ],
  },
];

const promises = [
  {
    icon: ShieldCheck,
    tint: "bg-tint-sage",
    title: "No payment before a yes",
    text: "You send your dates first. Card payment only opens once the provider confirms the gear is ready.",
  },
  {
    icon: Route,
    tint: "bg-tint-sky",
    title: "Clear steps, start to finish",
    text: "Every rental moves from placed to returned, and both sides always see where it stands.",
  },
  {
    icon: Star,
    tint: "bg-tint-sand",
    title: "Reviews from real rentals",
    text: "Only someone who rented the item and returned it can review it.",
  },
];

/** The icons floating on the edges of the photo. */
const floatingIcons = [
  { icon: Tent, className: "-top-5 left-8 bg-tint-sage" },
  { icon: Waves, className: "top-1/3 -right-4 bg-tint-sky [--bob-delay:-2s]" },
  {
    icon: Bike,
    className: "-bottom-5 left-1/4 bg-tint-sand [--bob-delay:-3.5s]",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="container-page grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-2 lg:gap-16">
        <TopoBackground pattern="summit" />
        <div>
          <h1 className="rise heading text-[2.625rem] sm:text-6xl">
            A great trip shouldn&apos;t need a full garage.
          </h1>
          <p className="rise mt-5 max-w-lg leading-relaxed text-muted-foreground [--rise-delay:80ms] sm:text-lg">
            A kayak you use twice a year takes up space all year. GearUp lets
            the people who own good gear lend it to the people who need it this
            weekend.
          </p>
          <div className="rise mt-7 [--rise-delay:160ms]">
            <Button asChild size="lg">
              <Link href="/gear">Browse gear</Link>
            </Button>
          </div>
        </div>

        <div className="rise relative [--rise-delay:160ms]">
          <div className="group relative aspect-4/3 overflow-hidden rounded-3xl shadow-card">
            <Image
              src={aboutPhoto}
              alt="An orange tent on a green hill with mountains behind it"
              fill
              sizes="(min-width: 1024px) 34rem, 100vw"
              placeholder="blur"
              className="object-cover transition-[scale] duration-1000 ease-out group-hover:scale-105 motion-reduce:transition-none"
            />
          </div>
          {floatingIcons.map(({ icon: Icon, className }, index) => (
            <span
              key={index}
              aria-hidden="true"
              className={cn(
                "absolute flex size-13 bob items-center justify-center rounded-2xl border-4 border-background shadow-card",
                className,
              )}
            >
              <Icon className="size-5.5" />
            </span>
          ))}
        </div>
      </section>

      <section className="container-page py-8">
        <h2 className="heading text-3xl sm:text-4xl">Good for both sides</h2>
        <div className="mt-6 grid gap-5 trail-scene md:grid-cols-2">
          {sides.map(({ title, tint, points }, side) => (
            <div
              key={title}
              className={cn("rounded-2xl p-6 shadow-card sm:p-8", tint)}
            >
              <h3 className="text-xl font-semibold">{title}</h3>
              <ul className="mt-4">
                {points.map(({ icon: Icon, text }, index) => (
                  <li
                    key={text}
                    className="group scroll-rise flex items-center gap-3.5 border-t border-foreground/15 py-3.5 last:pb-0"
                    style={
                      {
                        "--stop-at": side * 0.1 + index * 0.12,
                      } as React.CSSProperties
                    }
                  >
                    <Icon
                      aria-hidden="true"
                      className="size-5 shrink-0 transition-[scale] duration-400 ease-in-out group-hover:scale-125 motion-reduce:transition-none"
                    />
                    <p className="leading-snug transition-[translate] duration-400 ease-in-out group-hover:translate-x-1 motion-reduce:transition-none">
                      {text}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page py-10 sm:py-12">
        <h2 className="heading text-3xl sm:text-4xl">What you can count on</h2>
        <ul className="mt-6 grid gap-5 trail-scene md:grid-cols-3">
          {promises.map(({ icon, tint, title, text }, index) => (
            <li
              key={title}
              className="scroll-rise"
              style={{ "--stop-at": index * 0.15 } as React.CSSProperties}
            >
              <div className="group h-full rounded-2xl border bg-card p-5 transition-[translate,box-shadow,border-color] duration-400 ease-in-out hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-card motion-reduce:hover:translate-y-0 sm:p-6">
                <IconTile icon={icon} size="lg" className={tint} />
                <h3 className="mt-4 font-semibold">{title}</h3>
                <p className="mt-1.5 leading-relaxed text-muted-foreground">
                  {text}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <CtaBanner />
    </>
  );
}
