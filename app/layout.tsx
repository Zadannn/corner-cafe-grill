import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { MobileActionBar } from "@/components/MobileActionBar";
import { OrderDrawer } from "@/components/OrderDrawer";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { AGENCY_NAME, CONCEPT_MODE, THEME, THEME_COLOR, IMAGES, RESTAURANT_NAME, restaurantJsonLd, SITE_URL } from "@/config/siteConfig";
import { pages } from "@/config/content";
import "./globals.css";

const inter = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--nf-inter",
  display: "swap",
  weight: "100 900",
});

/** Condensed uppercase headings, echoing the CORNER CAFE wordmark. */
const oswald = localFont({
  src: "../node_modules/@fontsource-variable/oswald/files/oswald-latin-wght-normal.woff2",
  variable: "--nf-display",
  display: "swap",
  weight: "200 700",
});

/** Script accent, echoing the "& Grill" in the logo. Use sparingly. */
const pacifico = localFont({
  src: "../node_modules/@fontsource/pacifico/files/pacifico-latin-400-normal.woff2",
  variable: "--nf-script",
  display: "swap",
});

/** Order-ticket typewriter face. */
const courier = localFont({
  src: [
    { path: "../node_modules/@fontsource/courier-prime/files/courier-prime-latin-400-normal.woff2", weight: "400" },
    { path: "../node_modules/@fontsource/courier-prime/files/courier-prime-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--nf-ticket",
  display: "swap",
});

const title = pages.home.metaTitle;
const description = pages.home.metaDescription;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s | ${RESTAURANT_NAME}` },
  description,
  robots: CONCEPT_MODE ? { index: false, follow: false } : { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
  alternates: { canonical: "/" },
  openGraph: { title, description, type: "website", locale: "en_US", siteName: RESTAURANT_NAME, images: [IMAGES.storefront.src] },
};

export const viewport: Viewport = { themeColor: THEME_COLOR };

const themeCss = `:root{${Object.entries(THEME)
  .map(([k, v]) => `--${k}:${v}`)
  .join(";")}}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${oswald.variable} ${pacifico.variable} ${courier.variable}`}>
      <head>
        <style id="theme" dangerouslySetInnerHTML={{ __html: themeCss }} />
      </head>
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
