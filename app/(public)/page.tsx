import { Suspense } from "react";

import { ActivityLinks } from "@/components/home/activity-links";
import { CtaBanner } from "@/components/home/cta-banner";
import { FreshGear, FreshGearSkeleton } from "@/components/home/fresh-gear";
import { Hero } from "@/components/home/hero";
import { HowRentingWorks } from "@/components/home/how-renting-works";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Suspense fallback={<div className="h-27" />}>
        <ActivityLinks />
      </Suspense>
      <Suspense fallback={<FreshGearSkeleton />}>
        <FreshGear />
      </Suspense>
      <HowRentingWorks />
      <CtaBanner />
    </>
  );
}
