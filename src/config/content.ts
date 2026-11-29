/**
 * HOME PAGE + SIGNATURE CONTENT — the copy and featured items that make the
 * site feel like this particular business. Item names must match src/data/menuData.ts.
 * Set a section to null to hide it.
 */

export const hero = {
  /** Handwritten note above the headline. */
  note: "Family-owned · made with love on Amwell Rd",
  /** Any "&" is drawn in the accent colour. */
  title: "Somerset's Neighborhood Breakfast & Lunch Deli.",
  /** Small uppercase line under the title. */
  kicker: "Home of NJ's #12 pork roll, egg & cheese.",
  lede: "Hot off the griddle from 6:30 AM, with sandwiches named after the Franklin Township streets we call home.",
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
    { categoryId: "triple-deckers", item: "Sloppy Joe Triple Decker", note: "The North Jersey deli classic, stacked three high." },
  ],
};

/** Category shown as green street signs (items named after local places). */
export const streetSeries: { categoryId: string; eyebrow: string; title: string; lede: string; menuLabel: string } | null = {
  categoryId: "local-somerset",
  /** Small label above this category on the menu page. */
  menuLabel: "Named for Franklin Township",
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
  menuLabel: string;
} | null = {
  categoryId: "heart-attack-grill",
  /** Small label above this category on the menu page. */
  menuLabel: "Not for the faint of heart",
  label: "Warning: not for the faint of heart",
  title: "The Heart Attack Grill.",
  lede: "Our signature indulgent creations. Start with the {featured}: {description} Work up to the Quadruple Bypass. Finish with a 2 lb Runny Bucket, if you dare.",
  featuredItem: "Cardiac Arrest Burger",
  cta: "Order if you dare",
};

/** Live status pill wording. */
export const statusLabels = { open: "Open now", pending: "Checking hours…" };

export const cateringTeaser = {
  title: "Feeding the office? Price it in 30 seconds.",
  text: "Breakfast platters, sandwich trays, party subs and hot lunch for 10 to 150 people. Build your order, get an instant estimate, then call to lock it in. Rated 5.0★ on ezCater.",
  /** Package used for the sample order ticket (id from src/data/cateringData.ts). */
  samplePackageId: "sandwich-trays",
  sampleAddOnIds: ["sides", "drinks"] as string[],
};

export const visit = {
  eyebrow: "Find the corner",
  title: "1695 Amwell Road.",
  text: "Free parking lot out front, plus street parking and a wheelchair-accessible entrance.",
  /** Caption under the storefront photo on the Visit page. */
  photoCaption: "Look for the green DELI sign.",
};

/** Placeholder in the menu search box. */
export const menuSearchPlaceholder = "Search pork roll, cheesesteak, wraps…";

/** Menu categories that get a signature style on the menu page. */
export const menuVariants: Record<string, "street" | "warning"> = {
  ...(streetSeries ? { [streetSeries.categoryId]: "street" as const } : {}),
  ...(warningSeries ? { [warningSeries.categoryId]: "warning" as const } : {}),
};

/**
 * PAGE COPY — <title>, meta description and page header per route.
 * {count} and {categories} are filled in from the menu data.
 */
export const pages = {
  home: {
    metaTitle: "Corner Cafe & Grill | Breakfast & Lunch Deli in Somerset, NJ",
    metaDescription:
      "Family-owned breakfast & lunch deli on Amwell Road in Somerset, NJ. Taylor pork roll, Best Subs in Jersey, Local Somerset sandwiches and corporate catering. Order pickup on ChowNow.",
  },
  menu: {
    metaTitle: "Menu",
    metaDescription:
      "The full Corner Cafe & Grill menu: breakfast sandwiches with Taylor pork roll, omelettes, Heart Attack Grill, Local Somerset Series sandwiches, Best Subs in Jersey, triple deckers, cheesesteaks and more.",
    eyebrow: "Menu",
    title: "Breakfast, lunch & everything off the grill.",
    lede: "{count} items across {categories} categories. Prices shown are verified from our online menu; items marked “See ChowNow” are priced at checkout.",
  },
  catering: {
    metaTitle: "Corporate Catering",
    metaDescription:
      "Office breakfast and lunch catering in Somerset & Franklin Township, NJ. Sandwich trays, party subs, breakfast platters and hot lunch for 10–150 guests. Get an instant estimate.",
    eyebrow: "Catering",
    title: "Office breakfasts & lunches, handled.",
    lede: "From a 10-person team meeting to a 150-person company lunch. Build your order below for an instant estimate, then call us to confirm.",
  },
  visit: {
    metaTitle: "Visit & Contact",
    metaDescription:
      "Corner Cafe & Grill, 1695 Amwell Road, Somerset, NJ 08873. Open Mon–Fri 6:30 AM–4 PM, Sat 7 AM–3 PM. Call (732) 873-3799. Free parking.",
    eyebrow: "Visit & contact",
    title: "Come see us on Amwell Road.",
    lede: "Franklin Township, Somerset County. Free parking out front.",
  },
  order: {
    metaTitle: "Order Online",
    metaDescription: "Order Corner Cafe & Grill for pickup or delivery. Ordering on ChowNow goes straight to our kitchen.",
    eyebrow: "Order online",
    title: "Hungry? We'll have it ready.",
    lede: "Ordering on ChowNow goes straight to our kitchen and saves us the big delivery-app fees, which keeps our prices fair. Thank you for ordering direct.",
  },
  story: {
    metaTitle: "Our Story",
    metaDescription:
      "Corner Cafe & Grill is a family-owned breakfast and lunch deli in Somerset, NJ, with sandwiches named after Franklin Township roads and neighborhoods.",
    eyebrow: "Our story",
    title: "A neighborhood deli, made with love.",
    lede: "Corner Cafe & Grill is family-owned and operated, a warm corner of Franklin Township where breakfast starts at 6:30 and the regulars know each other by name.",
  },
};

/** Our Story page body. Set accoladeHeading to null to hide the accolade paragraph. */
export const story = {
  seriesHeading: "Named after home",
  seriesText:
    "Walk through our specialty sandwiches and you'll take a tour of the neighborhood. Each one is named for a road, school or neighborhood in Franklin Township and Somerset County.",
  accoladeHeading: "Recognized for our pork roll" as string | null,
  /** Text before the linked accolade title. */
  accoladeIntro: "Our Taylor pork roll, egg & cheese was ranked",
  interiorCaption: "Our dining room on Amwell Road.",
  boardCaption: "Where it started: the original specialty sandwich board.",
  communityEyebrow: "In the community",
  communityTitle: "Part of the neighborhood.",
};
