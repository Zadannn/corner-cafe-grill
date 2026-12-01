import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));

/** Same switch as `CONCEPT_MODE` in data/site.ts (banner, meta robots, robots.txt). */
function conceptModeEnabled() {
  const source = readFileSync(new URL("./data/site.ts", import.meta.url), "utf8");
  const match = source.match(/export const CONCEPT_MODE\s*=\s*(true|false)\s*;/);
  if (!match) throw new Error("Could not read CONCEPT_MODE from data/site.ts");
  return match[1] === "true";
}

const conceptMode = conceptModeEnabled();

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  outputFileTracingRoot: root,
  images: { unoptimized: true },
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    if (!conceptMode) return [];
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
