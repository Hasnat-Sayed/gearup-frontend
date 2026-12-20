"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { GearImage } from "@/components/gear/gear-image";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * All photos of one gear item. The photos sit side by side in a row that
 * scrolls, so phones can swipe it. The arrows and small photos scroll it too.
 */
export function GearGallery({
  images,
  name,
}: {
  images: string[];
  name: string;
}) {
  const row = useRef<HTMLUListElement>(null);
  // The photo a click is scrolling to. Photos on the way there are skipped.
  const target = useRef<number | null>(null);
  const [active, setActive] = useState(0);

  // With no photos, GearImage draws the mountains instead.
  const photos = images.length > 0 ? images : [undefined];
  const hasMany = photos.length > 1;

  function goTo(index: number) {
    if (!row.current || index < 0 || index >= photos.length) return;
    target.current = index;
    setActive(index);
    row.current.scrollTo({ left: index * row.current.clientWidth });
  }

  function handleScroll() {
    if (!row.current) return;
    const { scrollLeft, clientWidth } = row.current;
    const index = Math.round(scrollLeft / clientWidth);

    if (target.current !== null && target.current !== index) return;
    target.current = null;
    setActive(index);
  }

  function handleSwipe() {
    target.current = null;
  }

  return (
    <section aria-label="Photos">
      <div className="relative overflow-hidden rounded-2xl shadow-card sm:rounded-3xl">
        <ul
          ref={row}
          onScroll={handleScroll}
          onPointerDown={handleSwipe}
          onWheel={handleSwipe}
          className="flex aspect-4/3 snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto overflow-y-hidden scroll-smooth motion-reduce:scroll-auto"
        >
          {photos.map((src, index) => (
            <li
              key={index}
              className="group relative size-full shrink-0 snap-center snap-always overflow-hidden"
            >
              <GearImage
                src={src}
                alt={hasMany ? `${name}, photo ${index + 1}` : name}
                sizes="(min-width: 1280px) 46rem, (min-width: 1024px) 58vw, 100vw"
                preload={index === 0}
                className="transition-[scale] duration-700 ease-in-out group-hover:scale-103 motion-reduce:transition-none"
              />
            </li>
          ))}
        </ul>

        {hasMany && (
          <>
            <p
              className="absolute top-4 right-4 rounded-full bg-white/92 px-2.5 py-1 text-xs font-medium text-[#14342b] shadow-sm"
              aria-live="polite"
            >
              {active + 1} of {photos.length}
            </p>
            <div className="absolute right-4 bottom-4 flex gap-2">
              <ArrowButton
                label="Previous photo"
                isLast={active === 0}
                onClick={() => goTo(active - 1)}
              >
                <ChevronLeft />
              </ArrowButton>
              <ArrowButton
                label="Next photo"
                isLast={active === photos.length - 1}
                onClick={() => goTo(active + 1)}
              >
                <ChevronRight />
              </ArrowButton>
            </div>
          </>
        )}
      </div>

      {hasMany && (
        <ul className="mt-2 flex flex-wrap gap-2.5 py-1">
          {photos.map((src, index) => (
            <li key={index}>
              <button
                type="button"
                aria-label={`Show photo ${index + 1}`}
                aria-current={index === active}
                onClick={() => goTo(index)}
                className={cn(
                  "group relative block h-14 w-18 cursor-pointer overflow-hidden rounded-xl ring-2 ring-offset-2 ring-offset-background transition-[box-shadow,opacity] duration-300 sm:h-16 sm:w-21",
                  index === active
                    ? "ring-brand"
                    : "opacity-70 ring-transparent hover:opacity-100",
                )}
              >
                <GearImage
                  src={src}
                  alt=""
                  sizes="84px"
                  className="transition-[scale] duration-400 ease-in-out group-hover:scale-108 motion-reduce:transition-none"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function ArrowButton({
  label,
  isLast,
  onClick,
  children,
}: {
  label: string;
  /** There is no photo further this way. */
  isLast: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Button
      size="icon"
      aria-label={label}
      // Not `disabled`, because that would drop the keyboard focus.
      aria-disabled={isLast}
      onClick={onClick}
      className="rounded-full bg-white/92 text-[#14342b] shadow-sm hover:bg-white aria-disabled:cursor-default aria-disabled:opacity-50 [&_svg]:size-5"
    >
      {children}
    </Button>
  );
}
