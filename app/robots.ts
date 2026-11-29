import type { MetadataRoute } from "next";
import { CONCEPT_MODE, SITE_URL } from "@/config/siteConfig";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  if (CONCEPT_MODE) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE_URL}/sitemap.xml` };
}
