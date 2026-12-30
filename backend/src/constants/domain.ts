export const CATEGORY_GROUPS = [
  {
    name: "Home & Living",
    categories: [
      "Cooling & AC",
      "Home Cleaning",
      "Plumbing",
      "Electrical",
      "Painting",
      "Handyman",
    ],
  },
  {
    name: "Cars & Auto",
    categories: [
      "Car Wash & Detailing",
      "Auto Repair & Service",
      "Tyres & Battery",
    ],
  },
  {
    name: "Moving & Delivery",
    categories: [
      "Home Moving",
      "Furniture Assembly",
      "Courier & Delivery",
    ],
  },
  {
    name: "Tech & Devices",
    categories: [
      "Phone & Laptop Repair",
      "Smart Home & Wi-Fi",
      "Appliance Repair",
    ],
  },
  {
    name: "Events & Lifestyle",
    categories: ["Photography & Video", "Catering & Chefs"],
  },
  {
    name: "Wellness & Pets",
    categories: ["Pet Care & Grooming", "Home Salon & Grooming"],
  },
] as const;

export type CategoryGroup = (typeof CATEGORY_GROUPS)[number]["name"];

export const CATEGORY_GROUP_NAMES = CATEGORY_GROUPS.map(
  (group) => group.name
) as readonly CategoryGroup[];

export const CATEGORIES = CATEGORY_GROUPS.flatMap(
  (group) => group.categories
) as readonly (typeof CATEGORY_GROUPS)[number]["categories"][number][];

export type Category = (typeof CATEGORIES)[number];

const CATEGORY_TO_GROUP: Record<string, CategoryGroup> = {};
for (const group of CATEGORY_GROUPS) {
  for (const category of group.categories) {
    CATEGORY_TO_GROUP[category] = group.name;
  }
}

export function getGroupForCategory(category: string): CategoryGroup {
  const group = CATEGORY_TO_GROUP[category];
  if (!group) {
    throw new Error(`Unknown category: "${category}"`);
  }
  return group;
}

export const CITIES = [
  "Dubai",
  "Abu Dhabi",
  "Sharjah",
  "Ajman",
  "Ras Al Khaimah",
  "Fujairah",
  "Umm Al Quwain",
  "Al Ain",
] as const;

export type City = (typeof CITIES)[number];

export interface RequestItem {
  id: number;
  title: string;
  category: string;
  categoryGroup: string;
  budgetAed: number;
  city: string;
  quoteCount: number;
  createdAt: string;
}

export interface QuoteItem {
  id: number;
  requestId: number;
  providerName: string;
  amountAed: number;
  message: string;
  createdAt: string;
}

export interface RequestDetail extends RequestItem {
  quotes: QuoteItem[];
}
