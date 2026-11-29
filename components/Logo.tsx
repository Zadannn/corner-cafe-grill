"use client";

import { useState } from "react";
import { IMAGES, LOGO_CROP, WORDMARK } from "@/data/site";

/**
 * Official logo, cropped to the top LOGO_CROP of the artwork so the typo'd phone
 * line baked into the bottom of the image never shows. The verified number is
 * rendered as HTML wherever the logo appears. Falls back to a text wordmark if
 * the image fails to load.
 */
export function Logo({ className = "" }: { className?: string }) {
  const [failed, setFailed] = useState(false);
  const { src, width, height, alt } = IMAGES.logo;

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
      className={`logo-crop ${className}`}
      style={{ aspectRatio: `${width} / ${Math.round(height * LOGO_CROP)}` }}
    >
      <img src={src} alt={alt} width={width} height={height} onError={() => setFailed(true)} decoding="async" />
    </span>
  );
}
