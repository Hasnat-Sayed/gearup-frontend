// Temporary page that shows the theme. 

const colors = [
  { name: "Primary", className: "bg-primary" },
  { name: "Brand", className: "bg-brand" },
  { name: "Sage", className: "bg-tint-sage" },
  { name: "Sky", className: "bg-tint-sky" },
  { name: "Sand", className: "bg-tint-sand" },
  { name: "Lilac", className: "bg-tint-lilac" },
  { name: "Blush", className: "bg-tint-blush" },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-5 py-16">
      <h1 className="heading text-5xl sm:text-7xl">
        Gear up for the weekend, not the warehouse.
      </h1>
      <p className="mt-5 max-w-lg text-lg text-muted-foreground">
        Kayaks, tents, bikes and gym kit from local providers, booked by the
        day.
      </p>

      <ul className="mt-10 grid grid-cols-2 gap-4 rounded-2xl border bg-card p-5 shadow-card sm:grid-cols-4">
        {colors.map((color) => (
          <li key={color.name} className="text-sm">
            <span
              className={`mb-2 block h-14 rounded-lg border ${color.className}`}
            />
            {color.name}
          </li>
        ))}
      </ul>
    </main>
  );
}
