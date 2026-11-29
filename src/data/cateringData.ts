/**
 * CATERING DATA powering the quote estimator.
 *
 * The restaurant publishes no catering prices. These per-person ranges are
 * planning estimates built from the verified menu prices in src/data/menuData.ts
 * (e.g. Local Somerset sandwiches $8.00–$9.00, breakfast sandwiches
 * $4.00–$6.75, salads $7.00–$11.50) plus a side. They are shown to visitors
 * as an estimate only. CONFIRM WITH THE OWNER before launch and edit here.
 */

export type CateringPackage = {
  id: string;
  name: string;
  description: string;
  /** Estimated USD per guest, [low, high]. */
  perPerson: [number, number];
};

export const cateringPackages: CateringPackage[] = [
  {
    id: "breakfast",
    name: "Breakfast Platters",
    description: "Pork roll, bacon & sausage egg sandwiches, breakfast tortillas, bagels & croissants, with hashbrowns.",
    perPerson: [7, 10],
  },
  {
    id: "sandwich-trays",
    name: "Sandwich & Wrap Trays",
    description: "Local Somerset Series favorites, grilled chicken wraps and deli classics, cut and arranged.",
    perPerson: [10, 13],
  },
  {
    id: "subs",
    name: "Party Subs",
    description: "Best Subs in Jersey, Italian, turkey, roast beef and more, made with THE WORKS on request.",
    perPerson: [9, 12],
  },
  {
    id: "hot-lunch",
    name: "Hot Lunch from the Grill",
    description: "Cheesesteaks, burgers, Reubens and chicken fingers, packed hot.",
    perPerson: [11, 14],
  },
  {
    id: "salads",
    name: "Salad Bowls",
    description: "Caesar, tossed, chef's and balsamic chicken salads.",
    perPerson: [7, 11],
  },
];

export type CateringAddOn = { id: string; name: string; short: string; perPerson: [number, number] };

export const cateringAddOns: CateringAddOn[] = [
  { id: "sides", name: "Homemade macaroni, potato salad or cole slaw", short: "Homemade sides", perPerson: [1.5, 2.5] },
  { id: "fries", name: "Fries, tater tots or corn nuggets", short: "Fries & tots", perPerson: [2, 3] },
  { id: "drinks", name: "Drinks (juice, soda, water)", short: "Drinks", perPerson: [1.5, 2.5] },
];

/** Package pre-selected when the estimator opens (id from cateringPackages). */
export const DEFAULT_PACKAGE_ID = "sandwich-trays";

export const GUESTS = { min: 10, max: 150, step: 5, initial: 25 } as const;

/** Lead time in days before an event date can be picked. */
export const CATERING_LEAD_DAYS = 1;

export const DELIVERY_NOTE = "Delivery fee depends on distance and is confirmed with your quote.";
export const ESTIMATE_DISCLAIMER =
  "This is a planning estimate, not a final price. We'll confirm your quote by phone.";
