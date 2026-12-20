import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { GearForm } from "@/components/provider/gear-form";
import { GearFormSkeleton } from "@/components/provider/gear-form-skeleton";
import { SignalLost } from "@/components/shared/signal-lost";
import { ApiError } from "@/lib/api/api-error";
import { getSession } from "@/lib/auth/get-session";
import { getCategories } from "@/services/categories";
import { getFreshGearItem } from "@/services/gear";

export const metadata: Metadata = { title: "Edit gear | GearUp" };

export default async function EditGearPage({
  params,
}: PageProps<"/dashboard/provider/gear/[id]/edit">) {
  const { id } = await params;

  return (
    <>
      <DashboardHeader
        title="Edit gear"
        text="Change the price, the stock or anything renters read."
      />
      <Suspense fallback={<GearFormSkeleton />}>
        <EditGearForm id={id} />
      </Suspense>
    </>
  );
}

async function EditGearForm({ id }: { id: string }) {
  const [user, gear, categories] = await Promise.all([
    getSession(),
    loadGear(id),
    getCategories().catch(() => null),
  ]);

  if (!gear || !categories) {
    return (
      <div className="mt-7">
        <SignalLost />
      </div>
    );
  }
  if (gear.providerId !== user?.id) notFound();

  return <GearForm categories={categories} gear={gear} />;
}

async function loadGear(id: string) {
  try {
    return await getFreshGearItem(id);
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    if (error.status === 404) notFound();
    return null;
  }
}
