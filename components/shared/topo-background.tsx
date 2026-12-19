import { cn } from "@/lib/utils";

type TopoPattern = "hero" | "ridge" | "valley" | "basin" | "summit";

// Where the two soft glows sit, so pages don't all look the same.
const glowPositions: Record<TopoPattern, { sky: string; sand: string }> = {
  hero: { sky: "top-[-15rem] right-[-9rem]", sand: "bottom-0 left-1/3" },
  ridge: { sky: "top-[5%] right-[-10rem]", sand: "bottom-0 left-[20%]" },
  valley: { sky: "top-[10%] right-[-8rem]", sand: "bottom-[10%] right-[10%]" },
  basin: { sky: "top-[10%] right-[-5rem]", sand: "bottom-0 left-[5%]" },
  summit: {
    sky: "top-[-10rem] right-[5%]",
    sand: "bottom-[-8rem] left-[-8rem]",
  },
};

/**
 * Map contour lines and two soft glows behind a page or section.
 * The parent needs `relative isolate`.
 */
export function TopoBackground({
  pattern,
  className,
}: {
  pattern: TopoPattern;
  className?: string;
}) {
  const { sky, sand } = glowPositions[pattern];

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 overflow-hidden",
        className,
      )}
    >
      {/* <div
        className={cn(
          "absolute size-160 rounded-full bg-radial from-glow-sky to-transparent to-65%",
          sky,
        )}
      /> */}
      {/* <div
        className={cn(
          "absolute size-140 rounded-full bg-radial from-glow-sand to-transparent to-65%",
          sand,
        )}
      /> */}
      <div
        className="topo-lines absolute inset-0"
        style={{ "--topo": `url(/topo/${pattern}.svg)` } as React.CSSProperties}
      />
    </div>
  );
}
