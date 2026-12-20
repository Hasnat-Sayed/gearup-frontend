"use client";

import { PageError } from "@/components/shared/page-error";

export default function RootError({ retry }: { retry: () => void }) {
  return (
    <main className="container-page flex flex-1 flex-col justify-center py-10">
      <PageError retry={retry} />
    </main>
  );
}
