import { Logo } from "@/components/shared/logo";

/** The green panel beside the auth forms. Hidden on phones and tablets. */
export function AuthArt() {
  return (
    // `dark` keeps the light text and mint logo in both themes.
    <aside className="dark relative isolate hidden flex-col justify-between overflow-hidden bg-[#14342b] px-12 py-10 text-foreground lg:flex">
      <div
        aria-hidden="true"
        className="topo-lines absolute inset-0 -z-10 bg-[#3a6f5c]!"
        style={{ "--topo": "url(/topo/summit.svg)" } as React.CSSProperties}
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 500 260"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 -z-10 h-[38%] w-full"
      >
        <path
          d="M0 120L90 30 160 80 250 0 340 70 420 20 500 80V260H0Z"
          fill="#1a4a3b"
        />
        <path
          d="M0 180L100 130 200 170 300 120 400 160 500 140V260H0Z"
          fill="#0f2a21"
        />
      </svg>

      <Logo className="w-fit text-2xl" />

      <div className="max-w-lg">
        <p className="heading text-4xl xl:text-[2.75rem]">
          Your next trip starts with the right kit.
        </p>
        <p className="mt-4 leading-relaxed text-[#bfd3c9]">
          Rent from local providers, or list your own gear and earn from it.
        </p>
      </div>
    </aside>
  );
}
