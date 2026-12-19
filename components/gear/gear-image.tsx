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
  className,
}: {
  src: string | undefined;
  alt: string;
  sizes: string;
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
      // Providers can paste any link. Unknown hosts load without resizing.
      unoptimized={!IMAGE_HOSTS.includes(new URL(src).hostname)}
      onError={() => setFailedSrc(src)}
      className={cn("object-cover", className)}
    />
  );
}
