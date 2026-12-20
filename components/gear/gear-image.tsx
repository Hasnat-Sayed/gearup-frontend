"use client";

import { useState } from "react";
import Image from "next/image";

import { MountainArt } from "@/components/gear/mountain-art";
import { cn } from "@/lib/utils";

// Keep this the same as remotePatterns in next.config.ts.
const IMAGE_HOSTS = ["images.unsplash.com", "i.ibb.co"];

/** A gear photo that fills its parent, or mountain art if there is none. */
export function GearImage({
  src,
  alt,
  sizes,
  preload,
  className,
}: {
  src: string | undefined;
  alt: string;
  sizes: string;
  /** For the main photo of a page, so it loads first. */
  preload?: boolean;
  className?: string;
}) {
  const [failedSrc, setFailedSrc] = useState<string>();

  if (!src || !URL.canParse(src) || src === failedSrc) {
    return <MountainArt className={cn("size-full", className)} />;
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      preload={preload}
      // Providers can paste any link. Unknown hosts load without resizing.
      unoptimized={!canResize(src)}
      onError={() => setFailedSrc(src)}
      className={cn("object-cover", className)}
    />
  );
}

function canResize(src: string) {
  const { protocol, hostname } = new URL(src);
  return protocol === "https:" && IMAGE_HOSTS.includes(hostname);
}
