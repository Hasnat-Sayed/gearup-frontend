import { Suspense } from "react";
import Image from "next/image";

import { JustListedCard } from "@/components/home/just-listed-card";
import heroPhoto from "@/public/images/hero-hikers.jpg";

/** A fixed photo, with the newest gear from the backend on a small card. */
export function HeroShowcase() {
  return (
    <div className="rise relative size-full [--rise-delay:160ms]">
      <div className="absolute inset-0 right-10 bottom-14 overflow-hidden rounded-3xl shadow-card">
        <Image
          src={heroPhoto}
          alt="Two hikers with backpacks on a trail below snowy mountains"
          fill
          sizes="28rem"
          placeholder="blur"
          className="object-cover"
        />
      </div>
      <Suspense>
        <JustListedCard />
      </Suspense>
    </div>
  );
}
