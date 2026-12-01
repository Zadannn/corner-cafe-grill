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
| Business facts, hours, links, ratings, photos, `CONCEPT_MODE` | `data/site.ts` |
| Menu (12 categories, 131 items, verified prices only) | `data/menu.ts` |
| Home page copy, featured dishes, signature sections | `data/home.ts` |
| Which photo goes where, alt text and captions | `data/photos.ts` |
| Generated image sizes (do not edit) | `data/photo-files.ts` |
| Catering estimator packages and per-person ranges | `data/catering.ts` |
| Colours, radius, fonts (design tokens) | top of `app/globals.css` |

## Design: true to the shop

Taken from Corner Cafe & Grill's own logo, dark menu boards, green DELI sign, sage dining-room walls and checkered tablecloths:

- **Colour:** chalkboard black `#141414` / `#1E1E1E`, chalk white `#FAF9F6` / `#FFFFFF`, deli-sign green `#1F5E3B` (hover `#17472C`) for CTAs, dining-room sage `#E7EFE8` / `#6E8570`, rustic wood `#5C4A3E` / `#D6D1C7`. One red (`#B42318`) is used only for the "Closed" status dot.
- **Type:** Oswald (condensed uppercase, echoing the CORNER CAFE wordmark) for headings, tabs and buttons; Pacifico script used sparingly (taglines, photo captions); Inter for body and menu descriptions; Courier Prime on the catering order ticket.
- **Menu:** a digital take on their dark menu boards. Dark sticky search and tab bar, dark category header bars, and full dark-board treatment for the Local Somerset Series (green street signs) and the Heart Attack Grill.
- **Deli details:** thin black-and-white checker trim under the header, under the menu bar, around the Heart Attack Grill and above the footer.
- **Logo:** `components/Logo.tsx` shows the official logo cropped to its top 72% (`LOGO_CROP`), because the artwork's bottom line has a phone typo ("873 - 3779"). The verified (732) 873-3799 is always rendered as HTML beside it. If the image fails to load, a text wordmark is shown instead.

## Photos

All photos are the restaurant's own (Wix library, Google Business Profile, Instagram, ChowNow), from the asset kit in Drive. To rebuild them, download the kit's original files into a folder and run:

```bash
node scripts/optimize-images.mjs <kit-folder>
```

That writes resized WebP files to `public/images/corner-cafe/` and regenerates `data/photo-files.ts`. Every `<img>` gets a `srcset`, width and height, and lazy loading below the fold.

- The original logo file prints the wrong phone number (873 - 3779) and is never used. The header uses the mark only, with the name as live text; the footer uses the white logo with the corrected number.
- Alt text describes what is actually in each frame. Several kit filenames don't match their contents, so keys in `data/photos.ts` are named after the food shown.
- Not used: two images that look AI-generated or stock (`club-sandwich-cutting-board`, `patty-melt-cutting-board`), one dish that isn't on the menu (`chicken-salad-sandwich`, which shows crab-cake-style patties), a rolled cold-cut platter (`ham-and-turkey-sub`), meal-prep bowls (`catering-spread-overhead`), the catering price flyer and the alternate wrap platter.
- Still missing (owner to shoot): Bakery & Sides, Local Somerset Series, Triple Deckers, Salads & Sides, and the Breakfast Platters, Party Subs and Salad Bowls catering trays.

## Features

- Crawlable HTML menu with sticky category tabs, scroll-spy and instant search
- Catering quote estimator (10–150 guests, packages, add-ons, pickup/delivery, copyable summary)
- Order routing drawer: ChowNow first, DoorDash second, phone third
- Live "Open now / Closed · opens tomorrow" pill in America/New_York time
- Restaurant JSON-LD with hours and rating, sitemap and robots
- Mobile bottom bar (Order Pickup | Call Now), scroll reveals, reduced-motion support

## Before launch (confirm with the owner)

- [ ] Set `CONCEPT_MODE = false` in `data/site.ts` (removes banner, enables indexing)
- [ ] Public email → `EMAIL` in `data/site.ts` (enables "Email this quote")
- [ ] Exact TikTok URL (currently shown as a label only)
- [ ] Weekday close: 4:00 PM (site/Google) vs 3:00 PM (Birdeye); no dinner banner
- [ ] Catering per-person ranges in `data/catering.ts` (estimates derived from menu prices)
- [ ] Prices for items currently showing "See ChowNow"
- [ ] Download photos into `public/images/` and point `IMAGES` at them (currently hot-linked)
- [ ] Photo usage approval
