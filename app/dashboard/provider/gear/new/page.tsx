import { Suspense } from "react";
import type { Metadata } from "next";

import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { GearForm } from "@/components/provider/gear-form";
import { GearFormSkeleton } from "@/components/provider/gear-form-skeleton";
import { SignalLost } from "@/components/shared/signal-lost";
import { getCategories } from "@/services/categories";

export const metadata: Metadata = { title: "Add gear | GearUp" };

export default function AddGearPage() {
  return (
    <>
      <DashboardHeader
        title="Add gear"
        text="Renters see this listing as soon as you publish it."
      />
      <Suspense fallback={<GearFormSkeleton />}>
        <NewGearForm />
      </Suspense>
    </>
  );
}

async function NewGearForm() {
  const categories = await getCategories().catch(() => null);

  return categories ? (
    <GearForm categories={categories} />
  ) : (
    <div className="mt-7">
      <SignalLost />
    </div>
  );
}
