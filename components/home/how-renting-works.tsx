import { TrailScene } from "@/components/home/trail-scene";

const steps = [
  {
    title: "Request your dates",
    text: "Pick the gear, a pick-up day and a return day.",
  },
  {
    title: "Provider confirms",
    text: "They check the kit and accept your request.",
  },
  {
    title: "Pay with Stripe",
    text: "Card payment opens once the order is confirmed.",
  },
  {
    title: "Pick it up",
    text: "Collect from the provider on your start date.",
  },
  {
    title: "Return and review",
    text: "Bring it back, then rate it for the next renter.",
  },
];

export function HowRentingWorks() {
  return (
    <section id="how" className="container-page py-10 sm:py-12">
      <h2 className="heading text-3xl sm:text-4xl">How renting works</h2>
      <p className="mt-2 text-muted-foreground">
        You only pay after the provider confirms your gear is ready.
      </p>

      {/* overflow-clip, because overflow-hidden would stop the trail scrolling. */}
      <div className="mt-6 overflow-clip rounded-3xl bg-card shadow-card">
        <TrailScene />
        <ol className="grid gap-6 px-5 py-7 md:grid-cols-5 md:gap-0 md:px-0 md:text-center">
          {steps.map(({ title, text }, index) => (
            <li key={title} className="flex gap-3.5 md:block md:px-4">
              <span
                aria-hidden="true"
                className="flex size-7.5 shrink-0 items-center justify-center rounded-full border-[2.5px] border-brand text-sm font-semibold md:hidden"
              >
                {index + 1}
              </span>
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
