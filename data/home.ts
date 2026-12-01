/**
 * HOME PAGE + SIGNATURE CONTENT — the copy and featured items that make the
 * site feel like this particular business. Item names must match data/menu.ts.
 * Set a section to null to hide it.
 */

export const hero = {
  /** Handwritten note above the headline. */
  note: "Family-owned · made with love on Amwell Rd",
  /** Any "&" is drawn in the accent colour. */
  title: "Pork roll, egg & cheese.",
  /** Small uppercase line under the title. */
  kicker: "Ranked #12 in all of New Jersey.",
  lede: "Somerset's neighborhood breakfast & lunch deli. Hot off the griddle from 6:30, with sandwiches named after the Franklin Township streets we call home.",
};

/** Rubber stamp on the hero photo. Ring text repeats around the circle. */
export const stamp: { center: string; ring: string } | null = {
  center: "#12",
  ring: "BEST PORK ROLL IN NEW JERSEY ★ ONLYINYOURSTATE ★ ",
};

/** Scrolling ticker under the hero. */
export const ticker = [
  "Taylor pork roll, egg & cheese",
  "Best Subs in Jersey",
  "Cardiac Arrest Burger",
  "Sloppy Joe triple decker",
  "House cheesesteak",
  "Homemade potato & macaroni salad",
  "Corn nuggets",
  "Breakfast from 6:30 AM",
] as const;

/** "At the counter" chalkboard cards: a category, one featured item, a note. */
export const counter = {
  eyebrow: "At the counter",
  title: "What Somerset orders.",
  picks: [
    {
      categoryId: "breakfast-sandwiches",
      item: "Meat, Egg & Cheese",
      note: "Taylor pork roll, bacon, sausage or ham. On a kaiser roll, the Jersey way.",
    },
    { categoryId: "subs", item: "Italian Sub", note: "Half or whole, plain or with THE WORKS. Eighteen ways to build one." },
    // Was Triple Deckers / Sloppy Joe; no real photo of a triple decker exists, so this card
    // features the Carnegie, which the kit's corned-beef-on-rye photo actually shows.
    {
      categoryId: "delicious-sandwiches",
      item: "Carnegie",
      note: "Hot corned beef, Russian dressing, coleslaw and melted Swiss on rye. A deli classic.",
    },
  ],
};

/** Category shown as green street signs (items named after local places). */
export const streetSeries: { categoryId: string; eyebrow: string; title: string; lede: string } | null = {
  categoryId: "local-somerset",
  eyebrow: "The Local Somerset Series",
  title: "Order by street name.",
  lede: "Every specialty sandwich is named for a road, school or neighborhood in Franklin Township. Find your corner.",
};

/** Category shown as a hazard-striped "warning" section (indulgent / challenge items). */
export const warningSeries: {
  categoryId: string;
  label: string;
  title: string;
  /** Use {featured} and {description} to insert the featured item. */
  lede: string;
  featuredItem: string;
  cta: string;
} | null = {
  categoryId: "heart-attack-grill",
  label: "Warning: not for the faint of heart",
  title: "The Heart Attack Grill.",
  lede: "Our signature indulgent creations. Start with the {featured}: {description} Work up to the Quadruple Bypass. Finish with a 2 lb Runny Bucket, if you dare.",
  featuredItem: "Cardiac Arrest Burger",
  cta: "Order if you dare",
};

export const cateringTeaser = {
  title: "Feeding the office? Price it in 30 seconds.",
  text: "Breakfast platters, sandwich trays, party subs and hot lunch for 10 to 150 people. Build your order, get an instant estimate, then call to lock it in. Rated 5.0★ on ezCater.",
  /** Package used for the sample order ticket (id from data/catering.ts). */
  samplePackageId: "sandwich-trays",
  sampleAddOnIds: ["sides", "drinks"] as string[],
};

export const visit = {
  eyebrow: "Find the corner",
  title: "1695 Amwell Road.",
  text: "Free parking lot out front, plus street parking and a wheelchair-accessible entrance.",
};

/** Placeholder in the menu search box. */
export const menuSearchPlaceholder = "Search pork roll, cheesesteak, wraps…";

/** Menu categories that get a signature style on the menu page. */
export const menuVariants: Record<string, "street" | "warning"> = {
  ...(streetSeries ? { [streetSeries.categoryId]: "street" as const } : {}),
  ...(warningSeries ? { [warningSeries.categoryId]: "warning" as const } : {}),
};
