/**
 * MENU DATA — source: ChowNow + Google Maps (research dossier, Nov 2026);
 * Delicious Sandwiches and Famous Chicken Grills prices verified on ChowNow (Nov 2026).
 * price: verified USD price. Leave it out when the price is not public;
 * the site then shows "See ChowNow". Never invent prices.
 * fromPrice: true = starting price (e.g. half sub, plain).
 */

export type MenuItem = {
  name: string;
  description?: string;
  price?: number;
  fromPrice?: boolean;
  tag?: string;
  /** Verified dietary labels only (shown as chips, searchable). */
  dietary?: DietaryTag[];
};

export type DietaryTag = "V" | "VG" | "GF" | "DF" | "H" | "SPICY";
export const DIETARY_LABELS: Record<DietaryTag, string> = {
  V: "Vegetarian",
  VG: "Vegan",
  GF: "Gluten-free",
  DF: "Dairy-free",
  H: "Halal",
  SPICY: "Spicy",
};

export type MenuCategory = {
  id: string;
  name: string;
  /** Label for the sticky category tab. */
  short: string;
  note?: string;
  items: MenuItem[];
};

export const menu: MenuCategory[] = [
  {
    "id": "breakfast-sandwiches",
    "name": "Breakfast Sandwiches",
    "short": "Breakfast",
    "note": "On a fresh kaiser or hard roll, served all morning.",
    "items": [
      {
        "name": "Egg & Cheese",
        "description": "Kaiser or hard roll.",
        "price": 4
      },
      {
        "name": "Peppers & Egg",
        "description": "Sautéed peppers, fried egg & cheese on a kaiser roll.",
        "price": 5.5
      },
      {
        "name": "Meat, Egg & Cheese",
        "description": "Taylor pork roll, bacon, sausage or grilled ham with fried egg & cheese.",
        "price": 6,
        "tag": "#12 Pork Roll in NJ"
      },
      {
        "name": "Breakfast Tortilla",
        "description": "Eggs, peppers, onions & potatoes.",
        "price": 6.75
      },
      {
        "name": "Red Special",
        "description": "Taylor pork roll, fried egg, hashbrown & cheese.",
        "tag": "Fan favorite"
      },
      {
        "name": "Double Egg & Cheese / Double Egg White & Cheese"
      },
      {
        "name": "Steak, Egg & Cheese"
      },
      {
        "name": "Dealer's Choice Breakfast",
        "description": "Regular or premium — let the grill decide."
      },
      {
        "name": "Build-Your-Own Breakfast Sandwich"
      }
    ]
  },
  {
    "id": "platters",
    "name": "Platters & Omelettes",
    "short": "Platters",
    "note": "Omelettes come with home fries & toast.",
    "items": [
      {
        "name": "Short Stack",
        "description": "2 pancakes or French toast.",
        "price": 7
      },
      {
        "name": "Pancakes (3)",
        "price": 9
      },
      {
        "name": "French Toast (3)",
        "price": 9
      },
      {
        "name": "2 Eggs with Home Fries & Toast",
        "price": 9
      },
      {
        "name": "Mushroom & Cheese Omelette",
        "price": 6.95
      },
      {
        "name": "Grilled Veggie & Egg White Omelette",
        "price": 7.5
      },
      {
        "name": "Ham & Cheese Omelette",
        "price": 7.5
      },
      {
        "name": "Sausage & Cheese Omelette",
        "price": 7.5
      },
      {
        "name": "Cheese Omelette",
        "price": 9.5
      },
      {
        "name": "Western Omelette",
        "price": 11.5
      }
    ]
  },
  {
    "id": "baked-sides",
    "name": "Baked Goods & Sides",
    "short": "Bakery & Sides",
    "note": "Breakfast extras.",
    "items": [
      {
        "name": "Toast with Butter",
        "price": 2
      },
      {
        "name": "English Muffin",
        "price": 2.5
      },
      {
        "name": "Bagel with Butter",
        "price": 3
      },
      {
        "name": "Bagel with Cream Cheese",
        "price": 3.75
      },
      {
        "name": "Toasted Croissant",
        "price": 4.5
      },
      {
        "name": "Hashbrown",
        "price": 2
      },
      {
        "name": "2 Eggs Any Way",
        "price": 3
      },
      {
        "name": "Home Fries",
        "price": 4
      },
      {
        "name": "Side of Breakfast Meat",
        "price": 4
      }
    ]
  },
  {
    "id": "heart-attack-grill",
    "name": "Heart Attack Grill",
    "short": "Heart Attack Grill",
    "note": "Signature indulgent creations. Bring an appetite.",
    "items": [
      {
        "name": "Cardiac Arrest Burger",
        "description": "Half-pound burger, bacon, 2 eggs, fries & cheese.",
        "tag": "Signature"
      },
      {
        "name": "B.E.L.T.C.H. Sandwich"
      },
      {
        "name": "Fat Doobie Wrap"
      },
      {
        "name": "Fat Pig Sandwich"
      },
      {
        "name": "Grease Trap Sandwich"
      },
      {
        "name": "How Low Can You Go Wrap"
      },
      {
        "name": "Po' Boy"
      },
      {
        "name": "Triple Bypass"
      },
      {
        "name": "Quadruple Bypass"
      },
      {
        "name": "Runny Bucket",
        "description": "A 2 lb bucket."
      },
      {
        "name": "Sleeper Sub"
      }
    ]
  },
  {
    "id": "shanas-corner",
    "name": "Shana's Corner",
    "short": "Shana’s Corner",
    "note": "Specialty wraps & bowls.",
    "items": [
      {
        "name": "Zesty Veggie Wrap"
      },
      {
        "name": "Chipotle Chicken Grill Wrap"
      },
      {
        "name": "Hearty Bowl"
      },
      {
        "name": "Giddy Up",
        "description": "Roast beef, turkey, provolone & horseradish."
      },
      {
        "name": "Spicy Sunrise"
      }
    ]
  },
  {
    "id": "local-somerset",
    "name": "Local Somerset Series",
    "short": "Local Somerset",
    "note": "Specialty sandwiches named for the roads, schools & neighborhoods of Franklin Township.",
    "items": [
      {
        "name": "Spooky Brook",
        "description": "Egg salad wrap.",
        "price": 8
      },
      {
        "name": "Amwell",
        "description": "Turkey, Monterey Jack & Russian dressing.",
        "price": 8.5
      },
      {
        "name": "Cedar Grove",
        "description": "Turkey & smoked mozzarella on rye.",
        "price": 8.5
      },
      {
        "name": "Clyde",
        "description": "Smoked turkey, Swiss & herb mayo.",
        "price": 8.5
      },
      {
        "name": "Middlebush",
        "description": "Roast beef, Swiss & hot peppers.",
        "price": 8.5
      },
      {
        "name": "Demott",
        "description": "Turkey ranch wrap.",
        "price": 9
      },
      {
        "name": "Franklin",
        "description": "Roast beef, turkey, Swiss, coleslaw & Russian.",
        "price": 9
      },
      {
        "name": "Quail Brook",
        "description": "Prosciutto & smoked mozzarella on an Italian roll.",
        "price": 9
      },
      {
        "name": "Somerset",
        "description": "Chicken salad & bacon in a pita.",
        "price": 9
      },
      {
        "name": "Warrior",
        "description": "Tuna salad & cheddar in a pita.",
        "price": 9
      }
    ]
  },
  {
    "id": "delicious-sandwiches",
    "name": "Delicious Sandwiches",
    "short": "Sandwiches",
    "note": "House favorites.",
    "items": [
      {
        "name": "American Classic",
        "description": "Roast beef, lettuce, tomato, mayo and melted American on a kaiser roll.",
        "price": 8.5
      },
      {
        "name": "Health Nut",
        "description": "Turkey breast, light mayo, lettuce, tomato and melted Swiss on whole wheat.",
        "price": 8.5
      },
      {
        "name": "Up In Smoke",
        "description": "Smoked turkey, melted smoked mozzarella, lettuce and herb mayo on rye.",
        "price": 8.5,
        "tag": "Reviewer pick"
      },
      {
        "name": "Wurst Of All",
        "description": "Liverwurst, melted Swiss, coleslaw, onions and spicy mustard on rye.",
        "price": 8.5
      },
      {
        "name": "Carnegie",
        "description": "Hot corned beef, Russian dressing, coleslaw and melted Swiss on rye.",
        "price": 9.0
      },
      {
        "name": "Garden Delight",
        "description": "Tomatoes, cucumbers, squash, zucchini, onions, melted Swiss and balsamic on pita.",
        "price": 9.0
      },
      {
        "name": "Honey",
        "description": "Honey maple turkey, lettuce, tomato, honey mustard and melted Jack on pita.",
        "price": 9.0
      },
      {
        "name": "New Orleans",
        "description": "Roast beef, melted jalapeño cheese, mayo, lettuce and Louisiana hot sauce on a kaiser roll.",
        "price": 9.0
      },
      {
        "name": "Texan",
        "description": "Hot roast beef, BBQ sauce, shredded lettuce and melted sharp cheddar on a hero roll.",
        "price": 9.0
      },
      {
        "name": "Georgetown",
        "description": "Turkey, bacon, Russian dressing, tomato and melted Swiss on rye.",
        "price": 9.5
      },
      {
        "name": "Corner Sandwich",
        "description": "Sliced chicken breast, bacon, melted cheddar, lettuce, tomato and herb mayo on an Italian roll.",
        "price": 10.0,
        "tag": "Best thing on the menu"
      },
      {
        "name": "Meltdown",
        "description": "Chicken salad, shredded lettuce and melted Jack on a toasted croissant.",
        "price": 10.0
      },
      {
        "name": "Tuna Croissant",
        "description": "Tuna salad, tomato and melted American on a toasted croissant.",
        "price": 10.0
      },
      {
        "name": "Virginian",
        "description": "Baked Virginia ham, melted cheddar, herb mayo and lettuce on a toasted croissant.",
        "price": 10.0
      },
      {
        "name": "Build-Your-Own Sandwich"
      }
    ]
  },
  {
    "id": "subs",
    "name": "Best Subs in Jersey",
    "short": "Subs",
    "note": "Half or whole, plain or with THE WORKS. Prices shown are the starting base.",
    "items": [
      {
        "name": "Italian Sub",
        "price": 8,
        "fromPrice": true,
        "tag": "Classic"
      },
      {
        "name": "Prosciutto, Capicola, Salami & Provolone",
        "price": 8,
        "fromPrice": true
      },
      {
        "name": "Ham & Salami",
        "price": 8,
        "fromPrice": true
      },
      {
        "name": "Bologna, Salami & Ham",
        "price": 8,
        "fromPrice": true
      },
      {
        "name": "Pepperoni & Salami",
        "price": 8,
        "fromPrice": true
      },
      {
        "name": "Roast Beef & Turkey",
        "price": 8,
        "fromPrice": true
      },
      {
        "name": "Turkey",
        "price": 8,
        "fromPrice": true
      },
      {
        "name": "Honey Maple Turkey",
        "price": 8,
        "fromPrice": true
      },
      {
        "name": "Smoked Turkey",
        "price": 8,
        "fromPrice": true
      },
      {
        "name": "Bologna",
        "price": 8,
        "fromPrice": true
      },
      {
        "name": "Ham",
        "price": 8,
        "fromPrice": true
      },
      {
        "name": "Sliced Chicken Breast",
        "price": 8,
        "fromPrice": true
      },
      {
        "name": "Tuna",
        "price": 8,
        "fromPrice": true
      },
      {
        "name": "Chicken Salad",
        "price": 8,
        "fromPrice": true
      },
      {
        "name": "All Cheese",
        "price": 8,
        "fromPrice": true
      },
      {
        "name": "Prosciutto & Provolone",
        "price": 9,
        "fromPrice": true
      },
      {
        "name": "Roast Beef & Provolone",
        "price": 9,
        "fromPrice": true
      },
      {
        "name": "Roast Beef, Turkey, Ham & Provolone",
        "price": 9,
        "fromPrice": true
      }
    ]
  },
  {
    "id": "triple-deckers",
    "name": "Triple Deckers",
    "short": "Triple Deckers",
    "note": "Stacked three high.",
    "items": [
      {
        "name": "Pick Your Club / Turkey Club",
        "price": 11.5
      },
      {
        "name": "Sloppy Joe Triple Decker",
        "price": 12,
        "tag": "Reviewer pick"
      },
      {
        "name": "Smokey Joe Triple Decker",
        "price": 12
      },
      {
        "name": "New York, New York Triple Decker",
        "price": 13
      }
    ]
  },
  {
    "id": "grilled-chicken",
    "name": "Famous Chicken Grills",
    "short": "Chicken Grills",
    "note": "Every chicken grill is $10.",
    "items": [
      {
        "name": "Balsamic Chicken Wrap",
        "price": 10.0,
        "tag": "Reviewer pick"
      },
      {
        "name": "Boardwalk Chicken",
        "price": 10.0,
        "description": "On pizza bread."
      },
      {
        "name": "Buffalo Chicken Wrap",
        "price": 10.0
      },
      {
        "name": "Cajun Chicken Grill Sandwich",
        "price": 10.0
      },
      {
        "name": "Chicken Caesar Sandwich",
        "price": 10.0
      },
      {
        "name": "Chicken Fajitas",
        "price": 10.0
      },
      {
        "name": "Chicken Quesadilla",
        "price": 10.0
      },
      {
        "name": "Chicken Tenders (5) with Fries",
        "price": 10.0
      },
      {
        "name": "Chicken Veggie Grill Sandwich",
        "price": 10.0
      },
      {
        "name": "Healthy Choice Chicken",
        "price": 10.0
      },
      {
        "name": "Healthy Has",
        "price": 10.0,
        "description": "Grilled Cajun chicken, sautéed spinach, peppers, onions and pepper jack."
      },
      {
        "name": "Marinated Chicken Tortilla",
        "price": 10.0
      },
      {
        "name": "Ranch Chicken Grill Sandwich",
        "price": 10.0
      },
      {
        "name": "Rhode Island Red Sandwich",
        "price": 10.0
      },
      {
        "name": "Wise Guy Wrap",
        "price": 10.0
      }
    ]
  },
  {
    "id": "off-the-grill",
    "name": "Off the Grill",
    "short": "Off the Grill",
    "note": "Hot sandwiches, burgers & cheesesteaks.",
    "items": [
      {
        "name": "Grilled Cheese",
        "description": "Add bacon or ham — $8.50.",
        "price": 6
      },
      {
        "name": "Old Fashioned Hot Dogs",
        "price": 7
      },
      {
        "name": "House Ham & Cheese / Monte Cristo",
        "price": 7.95
      },
      {
        "name": "Italian Hot Dogs",
        "price": 8
      },
      {
        "name": "Very Veggie",
        "price": 8.5
      },
      {
        "name": "BLT / Tuna Melt",
        "price": 9
      },
      {
        "name": "California Cheeseburger / Patty Melt",
        "price": 9.5
      },
      {
        "name": "Classic, Pastrami or Turkey Reuben",
        "price": 10
      },
      {
        "name": "Philly or Cali Cheesesteak",
        "price": 10
      },
      {
        "name": "Bacon or Pork Roll Cheeseburger",
        "price": 11.5
      },
      {
        "name": "House Cheesesteak",
        "price": 12
      },
      {
        "name": "The G.O.A.T. Burger"
      },
      {
        "name": "Chopped Cheese"
      },
      {
        "name": "Chicken Fingers & Fries"
      },
      {
        "name": "Dealer's Choice Lunch"
      }
    ]
  },
  {
    "id": "salads-sides",
    "name": "Salads, Sides & Drinks",
    "short": "Salads & Sides",
    "note": "Homemade sides by the pound.",
    "items": [
      {
        "name": "Caesar or Tossed Salad",
        "price": 7
      },
      {
        "name": "Grilled Chicken Caesar",
        "price": 10
      },
      {
        "name": "Balsamic Chicken Salad",
        "price": 10.5
      },
      {
        "name": "Chef's Salad",
        "price": 11.5
      },
      {
        "name": "Home Fries",
        "price": 3.5
      },
      {
        "name": "French Fries or Tater Tots",
        "description": "Cheese fries — $6.00.",
        "price": 4
      },
      {
        "name": "Corn Nuggets (12 pc)",
        "price": 5,
        "tag": "Reviewer pick"
      },
      {
        "name": "Homemade Macaroni or Potato Salad (1 lb)",
        "price": 3
      },
      {
        "name": "Cole Slaw (1 lb)",
        "price": 4.5
      },
      {
        "name": "Pickles",
        "description": "Half $1.00 / whole $1.75.",
        "price": 1
      }
    ]
  }
];

export const menuItemCount = menu.reduce((n, c) => n + c.items.length, 0);

export function formatPrice(item: MenuItem) {
  if (item.price === undefined) return null;
  return `${item.fromPrice ? "from " : ""}$${item.price.toFixed(2)}`;
}
