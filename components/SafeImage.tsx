"use client";

import { useEffect, useRef, useState } from "react";

type Img = { src: string; alt: string; width: number; height: number };

/**
 * Photo with lazy loading by default and a branded fallback if the file fails
 * (hot-linked CDN photos can disappear). Pass priority for the hero image.
 */
export function SafeImage({ image, priority = false, className }: { image: Img; priority?: boolean; className?: string }) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  // An image can fail before React hydrates and attaches onError; catch that case.
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, []);
  if (failed) {
    return (
      <div
        className={`img-fallback ${className ?? ""}`}
        role="img"
        aria-label={image.alt}
        style={{ aspectRatio: `${image.width} / ${image.height}` }}
      />
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      className={className}
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
      onError={() => setFailed(true)}
    />
  );
}
