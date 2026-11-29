# Corner Cafe & Grill — website

Next.js static site for Corner Cafe & Grill, 1695 Amwell Road, Somerset, NJ.
Built on the Northstar restaurant template (derived from `cafe-alfredos-site`).

```bash
npm ci
npm run dev      # local preview
npm run build    # static files in out/
```

## Where things live

| What | File |
| --- | --- |
| Business facts, hours, links, ratings, photos, `CONCEPT_MODE` | `src/config/siteConfig.ts` |
| Menu (12 categories, 131 items, verified prices only) | `src/data/menuData.ts` |
| Home page copy, featured dishes, signature sections | `src/config/content.ts` |
| Catering estimator packages and per-person ranges | `src/data/cateringData.ts` |
| Colours, radius, fonts (design tokens) | top of `app/globals.css` |

## Design: true to the shop

Taken from Corner Cafe & Grill's own logo, dark menu boards, green DELI sign, sage dining-room walls and checkered tablecloths:

- **Colour:** chalkboard black `#141414` / `#1E1E1E`, chalk white `#FAF9F6` / `#FFFFFF`, deli-sign green `#1F5E3B` (hover `#17472C`) for CTAs, dining-room sage `#E7EFE8` / `#6E8570`, rustic wood `#5C4A3E` / `#D6D1C7`. One red (`#B42318`) is used only for the "Closed" status dot.
- **Type:** Oswald (condensed uppercase, echoing the CORNER CAFE wordmark) for headings, tabs and buttons; Pacifico script used sparingly (taglines, photo captions); Inter for body and menu descriptions; Courier Prime on the catering order ticket.
- **Menu:** a digital take on their dark menu boards. Dark sticky search and tab bar, dark category header bars, and full dark-board treatment for the Local Somerset Series (green street signs) and the Heart Attack Grill.
- **Deli details:** thin black-and-white checker trim under the header, under the menu bar, around the Heart Attack Grill and above the footer.
- **Logo:** `components/Logo.tsx` shows the official logo cropped to its top 72% (`LOGO_CROP`), because the artwork's bottom line has a phone typo ("873 - 3779"). The verified (732) 873-3799 is always rendered as HTML beside it. If the image fails to load, a text wordmark is shown instead.

## Features

- Crawlable HTML menu with sticky category tabs, scroll-spy and instant search
- Catering quote estimator (10–150 guests, packages, add-ons, pickup/delivery, copyable summary)
- Order routing drawer: ChowNow first, DoorDash second, phone third
- Live "Open now / Closed · opens tomorrow" pill in America/New_York time
- Restaurant JSON-LD with hours and rating, sitemap and robots
- Mobile bottom bar (Order Pickup | Call Now), scroll reveals, reduced-motion support

## Before launch (confirm with the owner)

- [ ] Set `CONCEPT_MODE = false` in `src/config/siteConfig.ts` (removes banner, enables indexing)
- [ ] Public email → `EMAIL` in `src/config/siteConfig.ts` (enables "Email this quote")
- [ ] Exact TikTok URL (currently shown as a label only)
- [ ] Weekday close: 4:00 PM (site/Google) vs 3:00 PM (Birdeye); no dinner banner
- [ ] Catering per-person ranges in `src/data/cateringData.ts` (estimates derived from menu prices)
- [ ] Prices for items currently showing "See ChowNow"
- [ ] Download photos into `public/images/` and point `IMAGES` at them (currently hot-linked)
- [ ] Photo usage approval
