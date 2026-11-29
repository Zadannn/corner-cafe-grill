"use client";

import { useState } from "react";
import { IMAGES, LOGO_CROP, WORDMARK } from "@/config/siteConfig";

/** Shave a hair off the crop so sub-pixel rounding never reveals the line below it. */
const CROP = LOGO_CROP - 0.006;

/**
 * Official logo, cropped to the top LOGO_CROP of the artwork so the typo'd phone
 * line baked into the bottom of the image never shows. The verified number is
 * rendered as HTML wherever the logo appears.
 *
 * The crop is computed from the image's real (natural) size once it loads, because
 * the CDN may return different proportions than the URL's w/h hints. The box is
 * sized by height (CSS), so its width follows the cropped aspect ratio.
 * Falls back to a text wordmark if the image fails to load.
 */
export function Logo({ className = "" }: { className?: string }) {
  const [failed, setFailed] = useState(false);
  const [ratio, setRatio] = useState<number | null>(null);
  const { src, alt } = IMAGES.logo;

  if (failed) {
    return (
      <span className={`logo-fallback ${className}`}>
        <strong>{WORDMARK.main}</strong>
        {WORDMARK.script ? <em>{WORDMARK.script}</em> : null}
      </span>
    );
  }

  return (
    <span
      className={`logo-crop ${ratio ? "is-ready" : ""} ${className}`}
      style={ratio ? { aspectRatio: String(ratio) } : undefined}
    >
      <img
        src={src}
        alt={alt}
        decoding="async"
        ref={(img) => {
          // Cached images can finish loading before React attaches onLoad.
          if (img?.complete && img.naturalWidth && !ratio) setRatio(img.naturalWidth / (img.naturalHeight * CROP));
        }}
        onLoad={(e) => {
          const img = e.currentTarget;
          if (img.naturalWidth) setRatio(img.naturalWidth / (img.naturalHeight * CROP));
        }}
        onError={() => setFailed(true)}
      />
    </span>
  );
}
