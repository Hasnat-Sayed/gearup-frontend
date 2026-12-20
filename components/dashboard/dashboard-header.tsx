export function DashboardHeader({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex rise flex-wrap items-end justify-between gap-x-6 gap-y-5">
      <div className="min-w-0">
        <h1 className="heading text-3xl wrap-anywhere sm:text-4xl">{title}</h1>
        <p className="mt-2.5 text-muted-foreground">{text}</p>
      </div>
      {children}
    </div>
  );
}
