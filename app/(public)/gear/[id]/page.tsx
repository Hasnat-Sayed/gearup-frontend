import { cache, Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { GearDetailsLayout } from "@/components/gear/gear-details-layout";
import { GearGallery } from "@/components/gear/gear-gallery";
import { GearSpecs } from "@/components/gear/gear-specs";
import { GearSummaryPanel } from "@/components/gear/gear-summary-panel";
import {
  SimilarGear,
  SimilarGearSkeleton,
} from "@/components/gear/similar-gear";
import { RentBar } from "@/components/rental/rent-bar";
import { RentalProvider } from "@/components/rental/rental-provider";
import { ReviewsSection } from "@/components/reviews/reviews-section";
import { SignalLost } from "@/components/shared/signal-lost";
import { ApiError } from "@/lib/api/api-error";
import { getGearItem } from "@/services/gear";

const loadGear = cache(async (id: string) => {
  try {
    return await getGearItem(id);
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    if (error.status === 404) notFound();
    return null;
  }
});

export async function generateMetadata({
  params,
}: PageProps<"/gear/[id]">): Promise<Metadata> {
  const gear = await loadGear((await params).id);
  if (!gear) return { title: "Gear" };

  const { name, description, images } = gear;
  return {
    title: name,
    description,
    ...(images[0] && {
      openGraph: { siteName: "GearUp", type: "website", images: images[0] },
    }),
  };
}

export default async function GearDetailsPage({
  params,
  searchParams,
}: PageProps<"/gear/[id]">) {
  const gear = await loadGear((await params).id);

  const reviewsPage = Number((await searchParams).reviews);

  if (!gear) {
    return (
      <div className="mt-3">
        <SignalLost />
      </div>
    );
  }

  return (
    <RentalProvider
      key={gear.id}
      gear={{
        gearId: gear.id,
        name: gear.name,
        image: gear.images[0],
        pricePerDay: Number(gear.pricePerDay),
        unitsFree: gear.quantityAvailable,
        provider: { id: gear.provider.id, name: gear.provider.name },
      }}
    >
      <GearDetailsLayout
        gallery={<GearGallery images={gear.images} name={gear.name} />}
        summary={<GearSummaryPanel gear={gear} />}
      >
        <h2 className="text-lg font-semibold">About this gear</h2>
        <p className="mt-2 max-w-2xl leading-relaxed wrap-anywhere whitespace-pre-line text-muted-foreground">
          {gear.description}
        </p>
        <h2 className="mt-8 mb-3 text-lg font-semibold">Details</h2>
        <GearSpecs gear={gear} />
      </GearDetailsLayout>
      <ReviewsSection
        gear={gear}
        requestedPage={
          Number.isInteger(reviewsPage) && reviewsPage > 0 ? reviewsPage : 1
        }
      />
      <Suspense fallback={<SimilarGearSkeleton />}>
        <SimilarGear gear={gear} />
      </Suspense>
      <RentBar />
    </RentalProvider>
  );
}
