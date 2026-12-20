import { Suspense } from "react";
import type { Metadata } from "next";

import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { ProfileCard } from "@/components/profile/profile-card";
import { ProfileForm } from "@/components/profile/profile-form";
import { SignalLost } from "@/components/shared/signal-lost";
import { Skeleton } from "@/components/ui/skeleton";
import { getMyProfile } from "@/services/users";

export const metadata: Metadata = { title: "Profile | GearUp" };

const GRID = "grid grid-cols-1 gap-6 xl:grid-cols-[20rem_minmax(0,1fr)]";

export default function ProfilePage() {
  return (
    <>
      <DashboardHeader
        title="Profile"
        text="Your details, and how people you rent with can reach you."
      />
      <div className="mt-7">
        <Suspense fallback={<ProfileSkeleton />}>
          <Profile />
        </Suspense>
      </div>
    </>
  );
}

async function Profile() {
  const user = await getMyProfile().catch(() => null);
  if (!user) return <SignalLost />;

  return (
    <div className={`${GRID} rise`}>
      <ProfileCard user={user} />
      <ProfileForm
        defaultValues={{ name: user.name, phone: user.phone ?? "" }}
        email={user.email}
      />
    </div>
  );
}

function ProfileSkeleton() {
  return (
    <div role="status" aria-label="Loading your profile" className={GRID}>
      <Skeleton className="h-72 rounded-2xl" />
      <Skeleton className="h-80 rounded-2xl" />
    </div>
  );
}
