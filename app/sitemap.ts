import type { MetadataRoute } from "next";
import { nav, SITE_URL } from "@/config/siteConfig";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return nav.map((item) => ({ url: `${SITE_URL}${item.href}`, changeFrequency: "monthly", priority: item.href === "/" ? 1 : 0.7 }));
}
