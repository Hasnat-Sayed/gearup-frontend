import { CompassArt } from "@/components/shared/compass-art";

export function EmptyState({
  as: Heading = "h2",
  title,
  text,
  children,
}: {
  as?: "h1" | "h2";
  title: string;
  text: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex rise flex-col items-center rounded-3xl border border-dashed bg-card/70 px-6 py-12 text-center sm:py-16">
      <CompassArt className="size-32" />
      <Heading className="mt-6 heading text-2xl sm:text-3xl">{title}</Heading>
      <p className="mt-3 max-w-sm leading-relaxed text-pretty text-muted-foreground">
        {text}
      </p>
      {children && (
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          {children}
        </div>
      )}
    </div>
  );
}
