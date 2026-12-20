import type { Metadata } from "next";

import { BagView } from "@/components/bag/bag-view";
import { TopoBackground } from "@/components/shared/topo-background";

export const metadata: Metadata = {
  title: "Rental bag | GearUp",
  robots: { index: false },
};

export default function BagPage() {
  return (
    <div className="container-page py-10 sm:py-12">
      <TopoBackground pattern="summit" />
      <BagView />
    </div>
  );
}
