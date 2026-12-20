import Link from "next/link";

import { CompassArt } from "@/components/shared/compass-art";
import { TopoBackground } from "@/components/shared/topo-background";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col">
      <TopoBackground pattern="valley" />
      <div className="container-page flex flex-1 rise flex-col items-center justify-center py-14 text-center sm:py-20">
        <p
          aria-hidden="true"
          className="flex items-center gap-[0.04em] heading text-[clamp(7rem,28vw,13rem)] leading-none"
        >
          4<CompassArt className="size-[0.78em]" />4
        </p>
        <h1 className="mt-6 heading text-3xl sm:text-4xl">Off the trail</h1>
        <p className="mt-3 max-w-sm leading-relaxed text-pretty text-muted-foreground">
          There is no page at this address. The link may be old, or it has a
          typo.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-2.5">
          <Button asChild size="lg">
            <Link href="/gear">Browse gear</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/">Go home</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
