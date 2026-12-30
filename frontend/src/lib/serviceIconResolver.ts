import { getGroupForCategory, type CategoryGroup } from "./api";

/**
 * Local 3D raster assets verified on disk under `/public/icons/services/`.
 * Whenever a new bespoke 3D `.webp` is added (e.g. `plumbing.webp`), drop it
 * in `public/icons/services/` and add its key to `AVAILABLE_ASSET_KEYS`.
 */
const AVAILABLE_ASSET_KEYS = new Set<string>([
  "ac-repair",
  "birthday-decoration",
  "car-repair",
  "car-wash",
  "cars",
  "cleaning",
  "electrical",
  "home",
  "packing",
  "painting",
  "pet-care",
  "plumbing",
  "tech",
  "tyre-replacement",
]);

export type ServiceGroupKey =
  | "home"
  | "cars"
  | "moving"
  | "tech"
  | "events"
  | "pets";

export interface ServiceIconDefinition {
  /** Canonical service slug across the 44-service GetMyServ catalog */
  key: string;
  /** Human-readable label for accessibility */
  label: string;
  /** Top-level category group used for safe fallback */
  group: ServiceGroupKey;
  /** Match priority (higher wins over generic category matches) */
  priority: number;
  /** Case-insensitive keywords, synonyms, and alternate spellings */
  keywords: readonly string[];
  /** Soft pastel background tone matching our 3D icon art direction */
  surfaceBg: string;
}

export interface ResolvedServiceIcon {
  /** Canonical matched service key (e.g. "ac-repair", "plumbing") */
  serviceKey: string;
  /** Accessible alt / label text */
  label: string;
  /** Guaranteed-existing local raster WebP path */
  src: string;
  /** Safe category-level raster fallback path */
  fallbackSrc: string;
  /** Whether a bespoke asset exists for this exact service slug */
  isExactAsset: boolean;
  /** Matching pastel rounded-square tint */
  surfaceBg: string;
}

const GROUP_FALLBACK_ASSET: Record<ServiceGroupKey, string> = {
  home: "home",
  cars: "cars",
  moving: "packing",
  tech: "tech",
  events: "birthday-decoration",
  pets: "pet-care",
};

/**
 * Comprehensive 44-service catalog covering Home, Cars, Moving, Tech, Events, and Pets.
 * All keyword matching runs locally with zero external API calls.
 */
export const SERVICE_ICON_CATALOG: readonly ServiceIconDefinition[] = [
  // ── HOME (11) ────────────────────────────────────────────────────────────
  {
    key: "ac-repair",
    label: "AC repair & cooling",
    group: "home",
    priority: 100,
    keywords: [
      "ac repair",
      "a/c",
      "aircon",
      "air conditioner",
      "air conditioning",
      "ac duct",
      "ac service",
      "ac gas",
      "ac leak",
      "hvac",
      "cooling",
      "thermostat",
      "chiller",
      "split ac",
      "central ac",
      " ac ",
      "ac ",
      " ac",
    ],
    surfaceBg: "#EEF5FC",
  },
  {
    key: "cleaning",
    label: "Home cleaning",
    group: "home",
    priority: 95,
    keywords: [
      "deep clean",
      "home cleaning",
      "house cleaning",
      "apartment clean",
      "villa clean",
      "sofa clean",
      "carpet clean",
      "mattress clean",
      "steam clean",
      "maid",
      "clean",
      "sanitiz",
      "sanitis",
      "janitor",
    ],
    surfaceBg: "#FFF6E8",
  },
  {
    key: "plumbing",
    label: "Plumbing",
    group: "home",
    priority: 95,
    keywords: [
      "plumb",
      "leaking",
      "leak",
      "tap",
      "faucet",
      "sink",
      "drain",
      "pipe",
      "toilet",
      "flush",
      "water heater",
      "geyser",
      "shower",
      "bidet",
      "bathtub",
      "clog",
      "blockage",
    ],
    surfaceBg: "#EEF5FC",
  },
  {
    key: "electrical",
    label: "Electrical",
    group: "home",
    priority: 95,
    keywords: [
      "electric",
      "pendant light",
      "chandelier",
      "light",
      "lamp",
      "bulb",
      "socket",
      "outlet",
      "switch",
      "breaker",
      "db box",
      "wiring",
      "rewire",
      "ceiling fan",
      "short circuit",
      "power trip",
      "plug",
    ],
    surfaceBg: "#FEF8E6",
  },
  {
    key: "painting",
    label: "Painting",
    group: "home",
    priority: 95,
    keywords: [
      "repaint",
      "paint",
      "painter",
      "wall color",
      "wall colour",
      "interior paint",
      "exterior paint",
      "touch up",
      "primer",
      "wallpaper",
    ],
    surfaceBg: "#FFF2E8",
  },
  {
    key: "carpentry",
    label: "Carpentry",
    group: "home",
    priority: 90,
    keywords: [
      "carpent",
      "wood",
      "wooden",
      "door lock",
      "hinge",
      "cabinet",
      "cupboard",
      "drawer",
      "shelf",
      "shelves",
      "parquet",
      "skirting",
      "decking",
    ],
    surfaceBg: "#FAF0E4",
  },
  {
    key: "pest-control",
    label: "Pest control",
    group: "home",
    priority: 95,
    keywords: [
      "pest",
      "cockroach",
      "roach",
      "ant",
      "ants",
      "termite",
      "bedbug",
      "bed bug",
      "mosquito",
      "rodent",
      "rat",
      "mice",
      "fumigat",
      "spray control",
    ],
    surfaceBg: "#EEF6EE",
  },
  {
    key: "gardening",
    label: "Gardening & landscaping",
    group: "home",
    priority: 90,
    keywords: [
      "garden",
      "landscap",
      "lawn",
      "grass",
      "hedge",
      "trim tree",
      "palm tree",
      "plant",
      "balcony plant",
      "irrigation",
      "artificial turf",
    ],
    surfaceBg: "#ECF7EF",
  },
  {
    key: "appliance-repair",
    label: "Appliance repair",
    group: "home",
    priority: 92,
    keywords: [
      "washing machine",
      "washer",
      "dryer",
      "dishwasher",
      "fridge",
      "refrigerator",
      "freezer",
      "oven",
      "stove",
      "cooker",
      "microwave",
      "appliance",
    ],
    surfaceBg: "#F1F5FA",
  },
  {
    key: "furniture-assembly",
    label: "Furniture assembly",
    group: "moving",
    priority: 92,
    keywords: [
      "furniture assembly",
      "assemble",
      "assembly",
      "ikea",
      "wardrobe",
      "study desk",
      "bed frame",
      "bookshelf",
      "flat pack",
      "flat-pack",
    ],
    surfaceBg: "#FAF3E6",
  },
  {
    key: "handyman",
    label: "Handyman & repairs",
    group: "home",
    priority: 70,
    keywords: [
      "handyman",
      "drill",
      "mount",
      "curtain",
      "blinds",
      "mirror",
      "picture frame",
      "bracket",
      "fix door",
      "minor repair",
      "maintenance",
      "toolbox",
    ],
    surfaceBg: "#FFF1E6",
  },

  // ── CARS (7) ─────────────────────────────────────────────────────────────
  {
    key: "car-wash",
    label: "Car wash",
    group: "cars",
    priority: 98,
    keywords: [
      "car wash",
      "wash my car",
      "wash my suv",
      "wash suv",
      "steam wash",
      "exterior wash",
      "interior & exterior",
      "interior wash",
      "foam wash",
      "car cleaning",
    ],
    surfaceBg: "#EAF4FD",
  },
  {
    key: "car-detailing",
    label: "Car detailing",
    group: "cars",
    priority: 98,
    keywords: [
      "detailing",
      "car detail",
      "polish",
      "ceramic coating",
      "wax",
      "tint",
      "tinting",
      "paint protection",
      "ppf",
    ],
    surfaceBg: "#EAF4FD",
  },
  {
    key: "oil-change",
    label: "Oil change",
    group: "cars",
    priority: 98,
    keywords: [
      "oil change",
      "engine oil",
      "oil filter",
      "synthetic oil",
      "lube",
      "fluid change",
    ],
    surfaceBg: "#FFF4E5",
  },
  {
    key: "tyre-replacement",
    label: "Tyre replacement",
    group: "cars",
    priority: 98,
    keywords: [
      "tyre",
      "tire",
      "puncture",
      "flat tyre",
      "flat tire",
      "wheel alignment",
      "wheel balance",
      "rim",
    ],
    surfaceBg: "#F1F3F6",
  },
  {
    key: "battery-replacement",
    label: "Battery replacement",
    group: "cars",
    priority: 98,
    keywords: [
      "battery",
      "jump start",
      "jumpstart",
      "dead battery",
      "suv battery",
      "car battery",
    ],
    surfaceBg: "#FFF5E6",
  },
  {
    key: "towing",
    label: "Towing & recovery",
    group: "cars",
    priority: 98,
    keywords: [
      "tow",
      "towing",
      "recovery",
      "roadside",
      "flatbed",
      "breakdown",
    ],
    surfaceBg: "#FEF0EC",
  },
  {
    key: "car-repair",
    label: "Car repair & servicing",
    group: "cars",
    priority: 85,
    keywords: [
      "brake pad",
      "brake",
      "auto repair",
      "car repair",
      "car service",
      "car servicing",
      "mechanic",
      "garage",
      "engine",
      "gearbox",
      "transmission",
      "suspension",
      "radiator",
      "car ac",
      "inspection",
    ],
    surfaceBg: "#F0F4FA",
  },

  // ── MOVING (5) ───────────────────────────────────────────────────────────
  {
    key: "furniture-moving",
    label: "Furniture moving",
    group: "moving",
    priority: 96,
    keywords: [
      "furniture moving",
      "move sofa",
      "move couch",
      "move bed",
      "move furniture",
      "studio apartment furniture",
      "heavy lifting",
      "relocate sofa",
    ],
    surfaceBg: "#FAF3E6",
  },
  {
    key: "house-moving",
    label: "House moving",
    group: "moving",
    priority: 92,
    keywords: [
      "house moving",
      "home moving",
      "apartment moving",
      "villa moving",
      "movers",
      "relocat",
      "moving truck",
      "shift home",
      "office move",
      "move studio",
    ],
    surfaceBg: "#FAF3E6",
  },
  {
    key: "delivery",
    label: "Courier & delivery",
    group: "moving",
    priority: 94,
    keywords: [
      "courier",
      "delivery",
      "deliver",
      "parcel",
      "pickup",
      "pick up",
      "drop off",
      "package",
      "errand",
    ],
    surfaceBg: "#FFF4E8",
  },
  {
    key: "storage",
    label: "Storage unit",
    group: "moving",
    priority: 94,
    keywords: [
      "storage",
      "self storage",
      "warehouse",
      "store boxes",
      "short term storage",
    ],
    surfaceBg: "#F4F2EE",
  },
  {
    key: "packing",
    label: "Packing & boxes",
    group: "moving",
    priority: 82,
    keywords: ["pack", "packing", "boxes", "cardboard", "bubble wrap", "crate"],
    surfaceBg: "#FDF4E6",
  },

  // ── TECH (8) ─────────────────────────────────────────────────────────────
  {
    key: "mobile-repair",
    label: "Mobile repair",
    group: "tech",
    priority: 99,
    keywords: [
      "iphone",
      "android",
      "samsung",
      "pixel",
      "huawei",
      "xiaomi",
      "mobile repair",
      "phone screen",
      "phone repair",
      "smartphone",
      "cracked phone",
      "charging port",
      "ipad",
      "tablet",
    ],
    surfaceBg: "#F1F1FA",
  },
  {
    key: "laptop-repair",
    label: "Laptop repair",
    group: "tech",
    priority: 99,
    keywords: [
      "laptop",
      "macbook",
      "notebook",
      "cracked laptop",
      "laptop screen",
      "laptop keyboard",
      "hinge repair",
    ],
    surfaceBg: "#F1F1FA",
  },
  {
    key: "wifi-setup",
    label: "Wi-Fi & smart home",
    group: "tech",
    priority: 98,
    keywords: [
      "wi-fi",
      "wifi",
      "mesh",
      "router",
      "modem",
      "internet",
      "network",
      "ethernet",
      "smart home",
      "alexa",
      "google home",
      "smart lock",
    ],
    surfaceBg: "#EEF3FC",
  },
  {
    key: "cctv",
    label: "CCTV & security camera",
    group: "tech",
    priority: 98,
    keywords: [
      "cctv",
      "security camera",
      "camera install",
      "surveillance",
      "ring doorbell",
      "doorbell cam",
      "intercom",
      "nvr",
      "dvr",
    ],
    surfaceBg: "#F2F4F8",
  },
  {
    key: "tv-installation",
    label: "TV installation",
    group: "tech",
    priority: 97,
    keywords: [
      "tv install",
      "tv mount",
      "mount tv",
      "wall mount",
      "television",
      "65-inch",
      "55-inch",
      "75-inch",
      "soundbar",
      "projector",
    ],
    surfaceBg: "#F2F3F9",
  },
  {
    key: "printer-repair",
    label: "Printer repair",
    group: "tech",
    priority: 97,
    keywords: ["printer", "scanner", "toner", "cartridge", "paper jam"],
    surfaceBg: "#F3F4F6",
  },
  {
    key: "computer-repair",
    label: "Computer repair",
    group: "tech",
    priority: 94,
    keywords: [
      "desktop",
      "pc repair",
      "imac",
      "computer",
      "gpu",
      "ram upgrade",
      "ssd",
      "motherboard",
    ],
    surfaceBg: "#F1F1FA",
  },
  {
    key: "software-support",
    label: "Software & IT support",
    group: "tech",
    priority: 90,
    keywords: [
      "software",
      "windows install",
      "macos",
      "virus",
      "malware",
      "data recovery",
      "backup",
      "it support",
      "email setup",
      "office 365",
    ],
    surfaceBg: "#EEF2FA",
  },

  // ── EVENTS (7) ───────────────────────────────────────────────────────────
  {
    key: "photography",
    label: "Photography & video",
    group: "events",
    priority: 97,
    keywords: [
      "photograph",
      "photo shoot",
      "photoshoot",
      "videograph",
      "video shoot",
      "event camera",
      "portrait",
      "drone video",
      "reel shoot",
    ],
    surfaceBg: "#FAF0F3",
  },
  {
    key: "catering",
    label: "Catering & chefs",
    group: "events",
    priority: 96,
    keywords: [
      "cater",
      "chef",
      "buffet",
      "bbq",
      "barbecue",
      "dinner party",
      "lunch box",
      "private cook",
    ],
    surfaceBg: "#FFF3EC",
  },
  {
    key: "wedding-planning",
    label: "Wedding planning",
    group: "events",
    priority: 96,
    keywords: [
      "wedding",
      "nikah",
      "engagement",
      "bridal",
      "reception",
      "anniversary",
    ],
    surfaceBg: "#FCF0F4",
  },
  {
    key: "dj-services",
    label: "DJ & sound",
    group: "events",
    priority: 96,
    keywords: [
      "dj",
      "sound system",
      "speaker rental",
      "music",
      "karaoke",
      "audio setup",
    ],
    surfaceBg: "#F4F0FA",
  },
  {
    key: "flower-decoration",
    label: "Flower decoration",
    group: "events",
    priority: 95,
    keywords: [
      "flower",
      "floral",
      "bouquet",
      "garland",
      "rose arrangement",
      "florist",
    ],
    surfaceBg: "#FEF0F3",
  },
  {
    key: "cake-ordering",
    label: "Cake ordering",
    group: "events",
    priority: 95,
    keywords: ["cake", "cupcake", "pastry", "dessert table", "custom cake"],
    surfaceBg: "#FFF1F2",
  },
  {
    key: "birthday-decoration",
    label: "Birthday & event decor",
    group: "events",
    priority: 85,
    keywords: [
      "birthday",
      "balloon",
      "decor",
      "decoration",
      "party",
      "baby shower",
      "event setup",
    ],
    surfaceBg: "#FDF0F2",
  },

  // ── PETS (6) ─────────────────────────────────────────────────────────────
  {
    key: "pet-grooming",
    label: "Pet grooming",
    group: "pets",
    priority: 98,
    keywords: [
      "dog grooming",
      "cat grooming",
      "pet grooming",
      "grooming",
      "nail trim",
      "pet bath",
      "fur trim",
      "golden retriever",
      "mobile dog",
    ],
    surfaceBg: "#EAF7F1",
  },
  {
    key: "dog-walking",
    label: "Dog walking",
    group: "pets",
    priority: 98,
    keywords: ["dog walk", "walk my dog", "dog walker", "leash", "daily walk"],
    surfaceBg: "#EAF7F1",
  },
  {
    key: "pet-sitting",
    label: "Pet sitting",
    group: "pets",
    priority: 97,
    keywords: [
      "pet sit",
      "dog sit",
      "cat sit",
      "puppy care",
      "pet nanny",
      "feed cat",
    ],
    surfaceBg: "#ECF7F2",
  },
  {
    key: "veterinary",
    label: "Veterinary services",
    group: "pets",
    priority: 98,
    keywords: [
      "vet",
      "veterinar",
      "pet clinic",
      "vaccination",
      "deworm",
      "microchip",
      "checkup",
    ],
    surfaceBg: "#EDF7F5",
  },
  {
    key: "pet-boarding",
    label: "Pet boarding",
    group: "pets",
    priority: 97,
    keywords: [
      "boarding",
      "kennel",
      "pet hotel",
      "cat hotel",
      "overnight pet",
      "daycare",
    ],
    surfaceBg: "#EDF6F0",
  },
  {
    key: "pet-training",
    label: "Pet training",
    group: "pets",
    priority: 97,
    keywords: [
      "pet train",
      "dog train",
      "puppy train",
      "obedience",
      "behaviorist",
      "behaviourist",
    ],
    surfaceBg: "#ECF7F0",
  },
];

function mapGroupNameToKey(
  categoryGroup?: string | null,
  category?: string | null
): ServiceGroupKey {
  const raw = (
    categoryGroup ||
    (category ? getGroupForCategory(category) : null) ||
    ""
  )
    .trim()
    .toLowerCase();

  if (raw.includes("car") || raw.includes("auto")) return "cars";
  if (raw.includes("mov") || raw.includes("deliver")) return "moving";
  if (raw.includes("tech") || raw.includes("device")) return "tech";
  if (raw.includes("event") || raw.includes("lifestyle")) return "events";
  if (raw.includes("pet") || raw.includes("wellness")) return "pets";
  return "home";
}

const ASSET_ALIASES: Record<string, string> = {
  "battery-replacement": "tyre-replacement",
};

function getAssetPathForKey(key: string, group: ServiceGroupKey): {
  src: string;
  fallbackSrc: string;
  isExactAsset: boolean;
} {
  const fallbackKey = GROUP_FALLBACK_ASSET[group];
  const fallbackSrc = `/icons/services/${fallbackKey}.webp`;
  const resolvedAssetKey = ASSET_ALIASES[key] ?? key;

  if (AVAILABLE_ASSET_KEYS.has(resolvedAssetKey)) {
    return {
      src: `/icons/services/${resolvedAssetKey}.webp`,
      fallbackSrc,
      isExactAsset: true,
    };
  }
  return {
    src: fallbackSrc,
    fallbackSrc,
    isExactAsset: false,
  };
}

function normalizeText(value?: string | null): string {
  return ` ${(value ?? "")
    .toLowerCase()
    .replace(/[^\w\s/&'-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()} `;
}

function scoreDefinitionMatch(
  def: ServiceIconDefinition,
  normalizedTitle: string,
  normalizedCategory: string
): number {
  let best = 0;

  for (const kw of def.keywords) {
    const cleanKw = kw.toLowerCase();
    const isPadded = cleanKw.startsWith(" ") || cleanKw.endsWith(" ");
    const token = isPadded ? cleanKw : cleanKw.trim();

    if (normalizedTitle.includes(token)) {
      // Title match gets full priority + slight length bonus for more specific phrases
      best = Math.max(best, def.priority * 10 + token.length);
    } else if (normalizedCategory.includes(token)) {
      // Category match acts as clean fallback below explicit title intent
      best = Math.max(best, def.priority * 5 + token.length);
    }
  }

  return best;
}

/**
 * Automatically resolves the best matching 3D service illustration for any request
 * using case-insensitive keyword matching, synonyms, and specific-over-generic priority.
 */
export function resolveServiceIcon(input: {
  title?: string | null;
  category?: string | null;
  categoryGroup?: CategoryGroup | string | null;
}): ResolvedServiceIcon {
  const normalizedTitle = normalizeText(input.title);
  const normalizedCategory = normalizeText(input.category);

  let bestDef: ServiceIconDefinition | null = null;
  let bestScore = 0;

  for (const def of SERVICE_ICON_CATALOG) {
    const score = scoreDefinitionMatch(def, normalizedTitle, normalizedCategory);
    if (score > bestScore) {
      bestScore = score;
      bestDef = def;
    }
  }

  const resolvedGroup = bestDef
    ? bestDef.group
    : mapGroupNameToKey(input.categoryGroup, input.category);

  if (bestDef) {
    const asset = getAssetPathForKey(bestDef.key, resolvedGroup);
    return {
      serviceKey: bestDef.key,
      label: bestDef.label,
      src: asset.src,
      fallbackSrc: asset.fallbackSrc,
      isExactAsset: asset.isExactAsset,
      surfaceBg: bestDef.surfaceBg,
    };
  }

  const fallbackKey = GROUP_FALLBACK_ASSET[resolvedGroup];
  const fallbackSrc = `/icons/services/${fallbackKey}.webp`;
  return {
    serviceKey: fallbackKey,
    label: input.category || input.categoryGroup || "Service request",
    src: fallbackSrc,
    fallbackSrc,
    isExactAsset: false,
    surfaceBg: "#F4F5F7",
  };
}
