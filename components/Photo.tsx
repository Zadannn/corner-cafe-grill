import { photo as getPhoto, type Photo as PhotoData } from "@/data/photos";
import type { PhotoKey } from "@/data/photo-files";

/**
 * Responsive local photo: WebP srcSet, intrinsic width/height (no layout shift),
 * lazy by default. Pass `priority` for the one above-the-fold image per page.
 * `mobile` swaps in a different photo below 700px (e.g. a portrait shot).
 */
export function Photo({
  name,
  sizes,
  className,
  priority = false,
  mobile,
  alt,
}: {
  name: PhotoKey;
  sizes: string;
  className?: string;
  priority?: boolean;
  mobile?: PhotoKey;
  /** Override the default alt text from data/photos.ts. */
  alt?: string;
}) {
  const p: PhotoData = getPhoto(name);
  const img = (
    <img
      className={className}
      src={p.src}
      srcSet={p.srcSet}
      sizes={sizes}
      width={p.width}
      height={p.height}
      alt={alt ?? p.alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
  if (!mobile) return img;
  const m = getPhoto(mobile);
  return (
    <picture>
      <source media="(max-width: 699px)" srcSet={m.srcSet} sizes="100vw" width={m.width} height={m.height} />
      {img}
    </picture>
  );
}
