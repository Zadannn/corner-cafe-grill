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
| Menu (12 categories, 128 items, verified prices only) | `data/menu.ts` |
| Catering estimator packages and per-person ranges | `data/catering.ts` |
| Colours, radius, fonts (design tokens) | top of `app/globals.css` |

## Design: "Jersey corner deli"

Built to feel like the shop itself, not a generic cafe template:

- **Type:** Alfa Slab One (deli-counter signage) for headlines, Overpass (descended from US highway-sign lettering) for labels and street signs, Caveat for hand-written chalkboard notes, Courier Prime for order tickets, Inter for body text.
- **Colour:** espresso `#1C1917`, parchment `#FAF8F5`, butcher-paper kraft, mustard `#D97706`, griddle red `#B91C1C` for CTAs, street-sign green `#00653A` only for the Local Somerset Series.
- **Signature pieces:** rotating "#12 Best Pork Roll in NJ" rubber stamp; mustard ticker; chalkboard cards; green street signs on poles for sandwiches named after Franklin Township roads; hazard-striped Heart Attack Grill section with an EKG trace and sticker tags; taped-on handwritten review; catering estimate printed as a zig-zag order ticket; menu board with dotted price leaders; gingham footer strip.
- **Feel:** chunky press-down buttons, hard offset shadows, 3px ink rules between sections, grain texture on paper surfaces. All motion respects `prefers-reduced-motion`.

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
- [ ] Instagram handle and exact TikTok URL
- [ ] Weekday close: 4:00 PM (site/Google) vs 3:00 PM (Birdeye); no dinner banner
- [ ] Catering per-person ranges in `data/catering.ts` (estimates derived from menu prices)
- [ ] Prices for items currently showing "See ChowNow"
- [ ] Download photos into `public/images/` and point `IMAGES` at them (currently hot-linked)
- [ ] Photo usage approval
