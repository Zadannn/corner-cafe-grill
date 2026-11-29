// Downloads every photo in IMAGES (src/config/siteConfig.ts) into public/images/,
// so the live site no longer depends on another site's CDN.
// Usage: node scripts/fetch-images.mjs   then set each IMAGES.*.src to "/images/<key>.<ext>".
import { mkdir, readFile, writeFile } from "node:fs/promises";

const cfg = await readFile(new URL("../src/config/siteConfig.ts", import.meta.url), "utf8");
const block = cfg.slice(cfg.indexOf("export const IMAGES"), cfg.indexOf("} as const;", cfg.indexOf("export const IMAGES")));
const entries = [...block.matchAll(/(\w+):\s*\{[^}]*?src:\s*"([^"]+)"/gs)];
await mkdir(new URL("../public/images/", import.meta.url), { recursive: true });
for (const [, key, src] of entries) {
  if (src.startsWith("/")) continue;
  const res = await fetch(src);
  if (!res.ok) {
    console.error(`✗ ${key}: HTTP ${res.status}`);
    continue;
  }
  const type = res.headers.get("content-type") ?? "";
  const ext = type.includes("png") ? "png" : type.includes("webp") ? "webp" : type.includes("avif") ? "avif" : "jpg";
  await writeFile(new URL(`../public/images/${key}.${ext}`, import.meta.url), Buffer.from(await res.arrayBuffer()));
  console.log(`✓ ${key} → /images/${key}.${ext}`);
}
