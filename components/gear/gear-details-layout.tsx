/**
 * Places the parts of the details page. Phones show them one under another.
 * On wide screens the summary stays in view beside the photos.
 */
export function GearDetailsLayout({
  gallery,
  summary,
  children,
}: {
  gallery: React.ReactNode;
  summary: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-3 grid gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-10">
      <div className="min-w-0 rise">{gallery}</div>
      <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <div className="lg:sticky lg:top-23">{summary}</div>
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
