"use client";

import { PageError } from "@/components/shared/page-error";

export default function PublicError({ retry }: { retry: () => void }) {
  return (
    <div className="container-page py-10 sm:py-16">
      <PageError retry={retry} />
    </div>
  );
}
