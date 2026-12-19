import { Suspense } from "react";

import { HeroSearch } from "@/components/home/hero-search";
import { HeroShowcase } from "@/components/home/hero-showcase";
import { ReadyCount } from "@/components/home/ready-count";
import { TopoBackground } from "@/components/shared/topo-background";

/** The headline and search show at once. The live parts stream in after. */
export function Hero() {
  return (
    <section className="relative isolate">
      <TopoBackground pattern="hero" className="mask-b-from-75%" />

      <div className="container-page grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:py-20">
        <div>
          <div className="h-8">
            <Suspense>
              <ReadyCount />
            </Suspense>
          </div>
          <h1 className="rise mt-5 max-w-2xl heading text-[2.875rem] sm:text-7xl xl:text-[5.25rem]">
            Gear up for the weekend, not the warehouse.
          </h1>
          <p className="rise mt-5 max-w-lg leading-relaxed text-muted-foreground [--rise-delay:80ms] sm:text-lg">
            Kayaks, tents, bikes and gym kit from local providers. Book by the
            day and hand it back when you&apos;re done.
          </p>
          <div className="rise mt-7 max-w-150 [--rise-delay:160ms]">
            <HeroSearch />
          </div>
        </div>

        <div className="hidden h-105 lg:block">
          <HeroShowcase />
        </div>
      </div>
    </section>
  );
}
