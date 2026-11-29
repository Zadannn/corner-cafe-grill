/**
 * BUSINESS CONFIG — every client-specific fact lives here.
 * To reuse this codebase for another restaurant, rewrite this file,
 * src/data/menuData.ts and src/data/cateringData.ts, then the THEME block below. Components read only from these files.
 *
 * Source: "Corner Cafe Grill - Website Research Dossier" + master build prompt
 * (Google Drive, November 2026).
 */

/**
 * CONCEPT_MODE = true while this is a pitch the owner has not approved:
 * shows a "concept preview" banner, sets noindex and blocks crawlers.
 * Flip to false only once the owner signs off and the site goes on their domain.
 */
export const CONCEPT_MODE = true;
export const AGENCY_NAME = "Northstar";

export const RESTAURANT_NAME = "Corner Cafe & Grill";
export const SHORT_NAME = "Corner Cafe";
/** Header logo: bold slab part + handwritten script part. */
export const WORDMARK = { main: "Corner Cafe", script: "& Grill" };
/** One line under the name in the footer. */
export const FOOTER_BLURB = "Family-owned breakfast & lunch, made with love on Amwell Road.";
export const TAGLINE = "Breakfast & Lunch Deli · Somerset, NJ";
export const SITE_URL = "https://www.cornercafegrill.com";

export const ADDRESS = {
  street: "1695 Amwell Road",
  locality: "Somerset",
  region: "NJ",
  postalCode: "08873",
  country: "US",
  area: "Franklin Township, Somerset County",
} as const;
export const ADDRESS_LINES = [ADDRESS.street, `${ADDRESS.locality}, ${ADDRESS.region} ${ADDRESS.postalCode}`] as const;
export const ADDRESS_ONE_LINE = `${ADDRESS.street}, ${ADDRESS.locality}, ${ADDRESS.region} ${ADDRESS.postalCode}`;

export const PHONE_DISPLAY = "(732) 873-3799";
export const PHONE_TEL = "tel:+17328733799";
export const PHONE_E164 = "+1-732-873-3799";
export const PHONE_SMS = "sms:+17328733799";
/** No public email yet — ask the owner before launch. */
export const EMAIL: string | null = null;

export const TIME_ZONE = "America/New_York";

/** day: 0 = Sunday … 6 = Saturday. open/close in 24h "HH:MM". null = closed. */
export const HOURS: { day: number; label: string; open: string | null; close: string | null }[] = [
  { day: 1, label: "Monday", open: "06:30", close: "16:00" },
  { day: 2, label: "Tuesday", open: "06:30", close: "16:00" },
  { day: 3, label: "Wednesday", open: "06:30", close: "16:00" },
  { day: 4, label: "Thursday", open: "06:30", close: "16:00" },
  { day: 5, label: "Friday", open: "06:30", close: "16:00" },
  { day: 6, label: "Saturday", open: "07:00", close: "15:00" },
  { day: 0, label: "Sunday", open: null, close: null },
];
/** Shown under hours. Birdeye lists a 3 PM weekday close; confirm with the owner. */
export const HOURS_NOTE = "Hours can change on holidays. Call ahead for big orders.";

export const ORDER = {
  /** Primary: lowest commission for the restaurant. */
  primary: {
    name: "ChowNow",
    url: "https://www.chownow.com/order/27017/locations/40002",
    pitch: "Pickup or delivery straight from our kitchen. Ordering here costs us the least in fees.",
  },
  secondary: {
    name: "DoorDash",
    url: "https://www.doordash.com/store/corner-cafe-&-grill-franklin-township-29699081/",
    pitch: "Prefer DoorDash? We're there too, rated 4.6★ by 500+ customers.",
  },
  catering: {
    name: "ezCater",
    url: "https://www.ezcater.com/catering/cuisine/nj/somerset-county/sandwiches",
  },
} as const;

export const MAPS_URL = "https://www.google.com/maps/place/?q=place_id:ChIJM4GoERXBw4kR1Ag5eWsuUP4";
export const MAPS_DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  `${RESTAURANT_NAME}, ${ADDRESS_ONE_LINE}`,
)}`;
export const MAPS_EMBED = `https://maps.google.com/maps?q=${encodeURIComponent(
  `${RESTAURANT_NAME} ${ADDRESS_ONE_LINE}`,
)}&z=16&output=embed`;

/** url: null = show the handle as a label only (no unverified links). */
export const SOCIAL: { label: string; url: string | null; handle: string }[] = [
  { label: "Instagram", url: "https://www.instagram.com/cornerdeli/?hl=en", handle: "@cornerdeli" },
  { label: "Facebook", url: "https://www.facebook.com/cornercafegrill/", handle: "cornercafegrill" },
  { label: "TikTok", url: null, handle: "@CornerDeli" },
];

/** The first entry feeds the JSON-LD aggregateRating; its detail must contain the review count. */
export const RATINGS = [
  { source: "Google", score: "4.6", detail: "344 reviews", url: MAPS_URL },
  { source: "DoorDash", score: "4.6", detail: "500+ ratings", url: ORDER.secondary.url },
  { source: "ezCater", score: "5.0", detail: "Catering", url: ORDER.catering.url },
] as const;

export const ACCOLADE = {
  title: "#12 Best Pork Roll Sandwich in New Jersey",
  source: "OnlyInYourState, via Bridgewater Patch",
  url: "https://patch.com/new-jersey/bridgewater/bridgewater-deli-serves-one-best-pork-roll-sandwiches-0",
  /** Short form for the rating strip: big label + two-line text. */
  badge: "#12",
  badgeLine1: "Best Pork Roll",
  badgeLine2: "in New Jersey",
};

export const TESTIMONIAL = {
  quote:
    "Just had the best experience here with a super sweet kid named Chris when I ordered breakfast to go — the vibes were nice, the price was right and the food was delicious!",
  source: "Google review, March 2026",
};

export const COMMUNITY = [
  {
    title: "D&R Canal parkrun",
    text: "Our Saturday post-run breakfast spot for the Delaware & Raritan Canal parkrun crew.",
    url: "https://www.parkrun.us/delawareandraritancanal/news/2018/08/",
  },
  {
    title: "FLAG of Somerset",
    text: "We helped feed frontline workers alongside FLAG of Somerset.",
    url: "https://flagofsomerset.godaddysites.com/restaurants-%26-sponsors",
  },
  {
    title: "Franklin Township Restaurant Week",
    text: "A proud participant in Franklin Township Restaurant Week.",
    url: "https://www.franklintwpnj.org/departments/special-projects/restaurant-week/participating-restaurants",
  },
] as const;

export const AMENITIES = [
  "Dine-in",
  "Takeout & pickup",
  "Delivery",
  "Catering",
  "Free parking lot",
  "Street parking",
  "Wheelchair-accessible entrance, parking & restroom",
  "Cards & tap-to-pay",
] as const;

/**
 * Photos from the restaurant's own website and ordering pages. Hot-linked; download
 * them into /public/images before launch and switch these to local paths.
 * Photos need the owner's OK before going public.
 */
export const IMAGES = {
  /** Official logo. The bottom line of the artwork has a phone typo ("873 - 3779"),
   *  so the Logo component crops to the top LOGO_CROP of the image's real height
   *  (measured on load; the CDN's proportions may differ from the URL's w/h hints). */
  logo: {
    src: "https://static.wixstatic.com/media/2c8013_dc28c7144ff64c8db142093698a7094f~mv2.jpg/v1/fit/w_2500,h_1330,al_c/2c8013_dc28c7144ff64c8db142093698a7094f~mv2.jpg",
    width: 2500,
    height: 1330,
    alt: "Corner Cafe & Grill",
  },
  storefront: {
    src: "https://static.wixstatic.com/media/2c8013_6f170b07759c4db7ac5ef16c716f1b28~mv2.jpg/v1/fill/w_1960,h_1262,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/2c8013_6f170b07759c4db7ac5ef16c716f1b28~mv2.jpg",
    width: 1960,
    height: 1262,
    alt: "The Corner Cafe & Grill storefront and deli sign on Amwell Road in Somerset, NJ.",
  },
  interior: {
    src: "https://static.wixstatic.com/media/2c8013_b56bac4bde6943a890cf99adb9cab7e2~mv2.jpg/v1/fill/w_2254,h_1768,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/2c8013_b56bac4bde6943a890cf99adb9cab7e2~mv2.jpg",
    width: 2254,
    height: 1768,
    alt: "Inside the Corner Cafe & Grill dining room, with checkered tablecloths and sage walls.",
  },
  menuBoard: {
    src: "https://static.wixstatic.com/media/2c8013_b011897dae794d558bd7e47e5b005439f003.jpg/v1/fit/w_976,h_549,q_90,enc_avif,quality_auto/2c8013_b011897dae794d558bd7e47e5b005439f003.jpg",
    width: 976,
    height: 549,
    alt: "The original Corner Cafe & Grill specialty sandwiches menu board.",
  },
  food: {
    src: "https://menuimages.chownowcdn.com/image-resizing?image=02926b7f-0805-4ad0-b46f-f80c91079072.jpg&left=0&top=43&right=0&bottom=13&width=800&quality=85&fit=contain&format=webp",
    width: 800,
    height: 600,
    alt: "A Corner Cafe & Grill sandwich, fresh off the grill.",
  },
  catering: {
    src: "https://static.wixstatic.com/media/2c8013_b86c814e807d44b9bc2e703352639b23~mv2.jpg/v1/fit/w_976,h_549,q_90,enc_avif,quality_auto/2c8013_b86c814e807d44b9bc2e703352639b23~mv2.jpg",
    width: 976,
    height: 549,
    alt: "A Corner Cafe & Grill catering spread of sandwich platters.",
  },
} as const;

/** Fraction of the logo height to show (hides the typo'd phone line at the bottom). */
export const LOGO_CROP = 0.72;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/menu/", label: "Menu" },
  { href: "/catering/", label: "Catering" },
  { href: "/story/", label: "Our Story" },
  { href: "/order/", label: "Order Online" },
  { href: "/visit/", label: "Visit" },
] as const;


/**
 * THEME — brand colours, radius and shadows, written onto :root as CSS variables
 * by app/layout.tsx. Swap these values per client; every component reads them.
 * Fonts are loaded in app/layout.tsx (next/font needs static file paths).
 */
export const THEME = {
  "ink": "#141414", // chalkboard / logo black: text, boards, nav, footer
  "board": "#1e1e1e", // elevated dark cards
  "board-line": "#333333",
  "ink-soft": "#3b3530", // 11:1 on --bg
  "muted": "#5c4a3e", // rustic wood: secondary text (8.4:1 on --bg)
  "bg": "#faf9f6", // chalk / paper white
  "paper": "#ffffff",
  "kraft": "#e7efe8", // dining-room sage tint for hero / headers
  "sand": "#e7efe8",
  "line": "#d6d1c7", // wood-neutral borders
  "accent": "#1f5e3b", // deli-sign green: CTAs (7.6:1 with white)
  "accent-hover": "#17472c",
  "accent-deep": "#0d2b1a", // pressable button edge
  "gold": "#6e8570", // sage: decoration only (not for small text)
  "gold-text": "#5c4a3e", // wood for small-caps kickers
  "gold-soft": "#e7efe8", // soft sage badges / alternating backgrounds
  "sage-light": "#a9c2ab", // sage on dark surfaces (8.5:1 on --ink)
  "street": "#1f5e3b",
  "on-dark": "#faf9f6",
  "on-dark-soft": "#cfcac2",
  "radius": "12px",
  "radius-sm": "8px",
  "shadow": "0 1px 2px rgb(20 20 20 / 6%), 0 8px 24px -12px rgb(20 20 20 / 22%)",
  "shadow-lift": "0 2px 4px rgb(20 20 20 / 8%), 0 22px 40px -16px rgb(20 20 20 / 35%)",
} as const;
/** Browser UI colour on mobile (address bar). */
export const THEME_COLOR = THEME.ink;

export const SCHEMA = {
  description:
    "Family-owned breakfast and lunch deli in Somerset, NJ, with specialty sandwiches named after Franklin Township roads and neighborhoods.",
  priceRange: "$",
  servesCuisine: ["Breakfast", "Deli", "Sandwiches", "American"],
  acceptsReservations: false,
};

function toSchemaDay(day: number) {
  return ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][day];
}

export const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: RESTAURANT_NAME,
  description: SCHEMA.description,
  url: SITE_URL,
  image: IMAGES.storefront.src,
  logo: IMAGES.logo.src,
  telephone: PHONE_E164,
  priceRange: SCHEMA.priceRange,
  servesCuisine: SCHEMA.servesCuisine,
  hasMenu: `${SITE_URL}/menu/`,
  acceptsReservations: SCHEMA.acceptsReservations,
  address: {
    "@type": "PostalAddress",
    streetAddress: ADDRESS.street,
    addressLocality: ADDRESS.locality,
    addressRegion: ADDRESS.region,
    postalCode: ADDRESS.postalCode,
    addressCountry: ADDRESS.country,
  },
  openingHoursSpecification: HOURS.filter((h) => h.open).map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: toSchemaDay(h.day),
    opens: h.open,
    closes: h.close,
  })),
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: RATINGS[0].score,
    reviewCount: RATINGS[0].detail.replace(/\D/g, ""),
    bestRating: "5",
  },
  potentialAction: [ORDER.primary, ORDER.secondary].map((o) => ({
    "@type": "OrderAction",
    name: `Order on ${o.name}`,
    target: { "@type": "EntryPoint", urlTemplate: o.url, actionPlatform: ["https://schema.org/DesktopWebPlatform", "https://schema.org/MobileWebPlatform"] },
    deliveryMethod: ["http://purl.org/goodrelations/v1#DeliveryModePickUp", "http://purl.org/goodrelations/v1#DeliveryModeOwnFleet"],
  })),
  sameAs: [...SOCIAL.filter((s) => s.url).map((s) => s.url), ORDER.secondary.url],
};
