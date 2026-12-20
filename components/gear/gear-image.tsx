"use client";

import { useState } from "react";
import Image from "next/image";

import { MountainArt } from "@/components/gear/mountain-art";
import { cn } from "@/lib/utils";

// Keep this the same as remotePatterns in next.config.ts.
const IMAGE_HOSTS = ["images.unsplash.com", "i.ibb.co"];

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
  preload?: boolean;
  className?: string;
}) {
  const [resizeFailedSrc, setResizeFailedSrc] = useState<string>();
  const [failedSrc, setFailedSrc] = useState<string>();

  if (!src || !URL.canParse(src) || src === failedSrc) {
    return <MountainArt className={cn("size-full", className)} />;
  }

  // A brand new ImgBB photo can be too slow for the Next.js resizer, so it
  // gets a second chance straight from its own address.
  const isResized = canResize(src) && src !== resizeFailedSrc;

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      preload={preload}
      unoptimized={!isResized}
      onError={() => (isResized ? setResizeFailedSrc(src) : setFailedSrc(src))}
      className={cn("object-cover", className)}
    />
  );
}

function canResize(src: string) {
  const { protocol, hostname } = new URL(src);
  return protocol === "https:" && IMAGE_HOSTS.includes(hostname);
}
