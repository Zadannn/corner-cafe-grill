import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { MobileActionBar } from "@/components/MobileActionBar";
import { OrderDrawer } from "@/components/OrderDrawer";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { AGENCY_NAME, CONCEPT_MODE, IMAGES, RESTAURANT_NAME, restaurantJsonLd, SITE_URL } from "@/data/site";
import "./globals.css";

const inter = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  display: "swap",
  weight: "100 900",
});

const fraunces = localFont({
  src: [
    { path: "../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-wght-normal.woff2", style: "normal", weight: "100 900" },
    { path: "../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-wght-italic.woff2", style: "italic", weight: "100 900" },
  ],
  variable: "--font-fraunces",
  display: "swap",
});

const title = `${RESTAURANT_NAME} | Breakfast & Lunch Deli in Somerset, NJ`;
const description =
  "Family-owned breakfast & lunch deli on Amwell Road in Somerset, NJ. Taylor pork roll, Best Subs in Jersey, Local Somerset sandwiches and corporate catering. Order pickup on ChowNow.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s | ${RESTAURANT_NAME}` },
  description,
  robots: CONCEPT_MODE ? { index: false, follow: false } : { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
  alternates: { canonical: "/" },
  openGraph: { title, description, type: "website", locale: "en_US", siteName: RESTAURANT_NAME, images: [IMAGES.cover.src] },
};

export const viewport: Viewport = { themeColor: "#1C1917" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body>
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        {CONCEPT_MODE ? (
          <p className="concept-banner" role="note">
            Concept preview by {AGENCY_NAME}. Not yet the official {RESTAURANT_NAME} website.
          </p>
        ) : null}
        <SiteHeader />
        <main id="content">{children}</main>
        <SiteFooter />
        <MobileActionBar />
        <OrderDrawer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }} />
      </body>
    </html>
  );
}
