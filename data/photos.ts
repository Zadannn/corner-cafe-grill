/**
 * PHOTO SLOTS — which real photo appears where, with alt text and captions.
 *
 * Source: the Corner Cafe & Grill asset kit (Drive, 1 Dec 2026), processed by
 * scripts/optimize-images.mjs into public/images/corner-cafe/.
 *
 * Alt text and captions describe what is actually in each frame. Several kit
 * filenames do not match their contents (e.g. "pastrami-on-rye.jpg" is a pork
 * roll, egg & cheese; "turkey-sub.jpg" is a crispy chicken sandwich), so the
 * keys in photo-files.ts are named after the food in the picture.
 *
 * No stock or generated imagery. Sections without a real photo get none:
 * Bakery & Sides, Local Somerset Series, Triple Deckers, Salads & Sides, and
 * the Breakfast Platters / Party Subs / Salad Bowls catering cards.
 */
import { photoFiles, type PhotoKey } from "./photo-files";

type PhotoText = { alt: string; caption?: string };

const TEXT: Record<PhotoKey, PhotoText> = {
  "logo-mark": { alt: "" }, // decorative: the restaurant name is live text beside it
  "logo-white": { alt: "" }, // decorative: the footer prints the name and phone as text
  storefront: {
    alt: "The Corner Cafe & Grill building on Amwell Road, with the green DELI ENTRANCE sign over the front doors.",
  },
  "storefront-deli-sign": {
    alt: "The Corner Cafe & Grill parking lot and DELI signs, seen from the lot off Amwell Road.",
  },
  "dining-room": {
    alt: "The dining room, with black-and-white checkered tablecloths, sage walls and a Corner Cafe napkin holder.",
  },
  "menu-board": {
    alt: "The original specialty sandwiches menu board, listing the Georgetown, Health Nut, Spooky Brook, Texan and more with prices.",
  },
  "pork-roll-egg-cheese": {
    alt: "Pork roll stacked high with egg and melted cheese on a poppy-seed kaiser roll.",
    caption: "Pork roll, egg & cheese",
  },
  "loaded-breakfast-sandwich": {
    alt: "A breakfast sandwich cut in half, layered with eggs, cheese, meat and a hashbrown on a kaiser roll.",
    caption: "Loaded breakfast sandwich",
  },
  "breakfast-wrap": {
    alt: "A breakfast wrap cut in half, filled with scrambled egg, melted cheese and grilled meat.",
    caption: "Breakfast wrap",
  },
  "eggs-home-fries-platter": {
    alt: "A breakfast platter of home fries, toast, scrambled eggs, bacon and sausage links.",
    caption: "Eggs, home fries & toast",
  },
  "french-toast-bacon-eggs": {
    alt: "French toast dusted with powdered sugar, with crispy bacon and scrambled eggs.",
    caption: "French toast, bacon & eggs",
  },
  "omelette-platter": {
    alt: "A vegetable omelette with home fries, buttered toast and a coffee on a red checkered tablecloth.",
    caption: "Omelette platter",
  },
  "loaded-burger-sub": {
    alt: "A cheeseburger and a steak sandwich piled with french fries, pork roll and melted cheese.",
    caption: "Piled high off the grill",
  },
  "pulled-pork-burger": {
    alt: "A burger topped with pulled pork, coleslaw, onion rings and melted cheese.",
    caption: "Pulled pork, slaw & onion rings",
  },
  "cheeseburger-onion-strings": {
    alt: "A cheeseburger topped with crispy onion strings and roasted peppers, with fries.",
    caption: "Cheeseburger with onion strings",
  },
  "steak-buffalo-chicken-sub": {
    alt: "A sub stuffed with chopped steak, buffalo chicken and coleslaw, wrapped in deli paper.",
    caption: "Steak & buffalo chicken sub",
  },
  "chopped-beef-wrap": {
    alt: "A chopped beef and cheese wrap cut in half, with fries.",
    caption: "Chopped beef wrap",
  },
  "corned-beef-on-rye": {
    alt: "Corned beef piled high with Swiss cheese on rye, cut in half.",
    caption: "Corned beef on rye",
  },
  "italian-cold-cut-sub": {
    alt: "An Italian sub with ham, salami, pepperoni, provolone, tomato and shredded lettuce.",
    caption: "Italian sub",
  },
  "turkey-bacon-sub": {
    alt: "A turkey, bacon and cheddar sub on a hero roll with a bag of chips, on a checkered tablecloth.",
    caption: "Turkey, bacon & cheddar sub",
  },
  "cold-cut-subs-chips": {
    alt: "Two cold-cut subs on hero rolls with a bag of chips, on a green checkered tablecloth.",
    caption: "Subs & chips",
  },
  "buffalo-chicken": {
    alt: "A buffalo chicken sandwich with tomato, ranch and shredded lettuce.",
    caption: "Buffalo chicken",
  },
  "crispy-chicken-slaw": {
    alt: "A crispy chicken sandwich with slaw and spicy mayo on a brioche bun.",
    caption: "Crispy chicken & slaw",
  },
  "fried-chicken-pickles": {
    alt: "A fried chicken sandwich with pickles, mayo and shredded lettuce.",
    caption: "Fried chicken & pickles",
  },
  "bbq-ranch-crispy-chicken": {
    alt: "A crispy chicken sandwich with BBQ sauce, ranch and fried onions on a poppy-seed roll.",
    caption: "BBQ ranch crispy chicken",
  },
  "crispy-chicken-club": {
    alt: "A crispy chicken club with bacon, tomato and lettuce on grilled bread.",
    caption: "Crispy chicken club",
  },
  "burger-fries": {
    alt: "A cheeseburger with lettuce and hot sauce on a poppy-seed bun, with fries.",
    caption: "Cheeseburger & fries",
  },
  "steak-onions-roll": {
    alt: "Sliced steak with grilled onions and melted cheese on a toasted roll.",
    caption: "Steak, onions & cheese",
  },
  "catering-pinwheels": {
    alt: "A tray of pinwheel sandwich wraps in turkey, ham and roast beef, cut and arranged for catering.",
  },
  "catering-sandwich-tray": {
    alt: "A catering tray of cut sandwiches with roast beef, turkey, ham and tuna on assorted breads.",
  },
  "catering-buffet-line": {
    alt: "Guests serving themselves from a hot catering buffet of chafing dishes.",
  },
};

export type Photo = (typeof photoFiles)[PhotoKey] & PhotoText & { key: PhotoKey };

export function photo(key: PhotoKey): Photo {
  return { ...photoFiles[key], ...TEXT[key], key };
}

/** Fixed page slots. */
export const SLOTS = {
  logoMark: "logo-mark",
  logoFooter: "logo-white",
  hero: "storefront",
  visit: "storefront",
  visitMobile: "storefront-deli-sign",
  storyRoom: "dining-room",
  storyBoard: "menu-board",
  cateringHero: "catering-pinwheels",
  streetStrip: "turkey-bacon-sub",
} as const satisfies Record<string, PhotoKey>;

/** Home "What Somerset orders" card photos, keyed by menu category id. */
export const counterPhotos: Partial<Record<string, PhotoKey>> = {
  "breakfast-sandwiches": "pork-roll-egg-cheese",
  subs: "italian-cold-cut-sub",
  "delicious-sandwiches": "corned-beef-on-rye",
};

/** Menu page photo strips, keyed by menu category id. Missing ids = no real photo exists. */
export const menuPhotos: Partial<Record<string, PhotoKey[]>> = {
  "breakfast-sandwiches": ["pork-roll-egg-cheese", "loaded-breakfast-sandwich", "breakfast-wrap"],
  platters: ["eggs-home-fries-platter", "french-toast-bacon-eggs", "omelette-platter"],
  "heart-attack-grill": ["loaded-burger-sub", "pulled-pork-burger", "cheeseburger-onion-strings", "steak-buffalo-chicken-sub"],
  "shanas-corner": ["chopped-beef-wrap"],
  "delicious-sandwiches": ["corned-beef-on-rye"],
  subs: ["italian-cold-cut-sub", "turkey-bacon-sub", "cold-cut-subs-chips"],
  "grilled-chicken": [
    "buffalo-chicken",
    "crispy-chicken-slaw",
    "fried-chicken-pickles",
    "bbq-ranch-crispy-chicken",
    "crispy-chicken-club",
  ],
  "off-the-grill": ["steak-onions-roll", "burger-fries"],
};

/** Catering estimator package photos, keyed by package id (data/catering.ts). */
export const cateringPhotos: Partial<Record<string, PhotoKey>> = {
  "sandwich-trays": "catering-sandwich-tray",
  "hot-lunch": "catering-buffet-line",
};
