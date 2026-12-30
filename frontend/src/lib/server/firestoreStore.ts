import { getApps, initializeApp } from "firebase-admin/app";
import { getFirestore, type Firestore } from "firebase-admin/firestore";
import {
  CATEGORIES,
  CATEGORY_GROUP_NAMES,
  UAE_CITIES,
  getGroupForCategory,
  type QuoteItem,
  type RequestDetail,
  type RequestItem,
} from "../api";

const PROJECT_ID =
  process.env.GOOGLE_CLOUD_PROJECT ||
  process.env.GCLOUD_PROJECT ||
  "jumping-quiz-ntpdm";
const DATABASE_ID = process.env.FIRESTORE_DATABASE_ID || "getmyserv-db";

const REQUESTS_COL = "requests";
const QUOTES_COL = "quotes";
const META_COL = "_meta";

declare global {
  var __getmyservFirestore: Firestore | undefined;
  var __getmyservSeedPromise: Promise<void> | undefined;
}

export function getDb(): Firestore {
  if (!globalThis.__getmyservFirestore) {
    if (getApps().length === 0) {
      initializeApp({ projectId: PROJECT_ID });
    }
    globalThis.__getmyservFirestore = getFirestore(DATABASE_ID);
  }
  return globalThis.__getmyservFirestore;
}

interface SeedEntry {
  title: string;
  category: string;
  city: string;
  budgetAed: number;
  hoursAgo: number;
  quotes: Array<{ providerName: string; amountAed: number; message: string }>;
}

const SEED_REQUESTS: SeedEntry[] = [
  {
    title: "AC repair for apartment",
    category: "Cooling & AC",
    city: "Dubai",
    budgetAed: 350,
    hoursAgo: 2,
    quotes: [
      {
        providerName: "CoolBreeze Technical Services",
        amountAed: 320,
        message: "Full diagnostic, gas pressure check, and filter cleaning included. Available today.",
      },
      {
        providerName: "DesertChill HVAC Dubai",
        amountAed: 350,
        message: "Licensed technicians with a 90-day warranty on all cooling repairs and parts.",
      },
      {
        providerName: "Oasis Air Solutions",
        amountAed: 295,
        message: "Can inspect within 2 hours and fix minor thermostat or coil issues on the spot.",
      },
    ],
  },
  {
    title: "Deep clean a 2BR flat",
    category: "Home Cleaning",
    city: "Abu Dhabi",
    budgetAed: 500,
    hoursAgo: 5,
    quotes: [
      {
        providerName: "GulfSpark Cleaning",
        amountAed: 480,
        message: "Team of 3 cleaners with eco-friendly supplies, kitchen degreaser, and balcony wash.",
      },
      {
        providerName: "PearlShine Home Care",
        amountAed: 500,
        message: "5-hour deep clean covering bathrooms, kitchen cabinets, windows, and floors.",
      },
      {
        providerName: "Al Majaz Cleaners",
        amountAed: 440,
        message: "Available tomorrow morning at 9 AM. Bring our own steam cleaner.",
      },
      {
        providerName: "NeatNest UAE",
        amountAed: 520,
        message: "Includes mattress vacuuming, inside oven, and fridge sanitization.",
      },
      {
        providerName: "MarinaFresh Crew",
        amountAed: 460,
        message: "Rated 4.9/5 in Abu Dhabi. Same-week flexible scheduling.",
      },
    ],
  },
  {
    title: "Fix leaking kitchen tap",
    category: "Plumbing",
    city: "Sharjah",
    budgetAed: 150,
    hoursAgo: 8,
    quotes: [],
  },
  {
    title: "Repaint living room walls",
    category: "Painting",
    city: "Dubai",
    budgetAed: 1200,
    hoursAgo: 11,
    quotes: [
      {
        providerName: "Al Noor Interiors",
        amountAed: 1150,
        message: "Two coats of Jotun Fenomastic washable paint, furniture masking, and full cleanup.",
      },
      {
        providerName: "TrueCoat Painters",
        amountAed: 1200,
        message: "Includes minor crack filling, priming, and completion in 1 day.",
      },
    ],
  },
  {
    title: "Install pendant lights",
    category: "Electrical",
    city: "Ajman",
    budgetAed: 250,
    hoursAgo: 14,
    quotes: [
      {
        providerName: "BrightLine Electrical",
        amountAed: 230,
        message: "Certified electrician to mount, wire, and test up to 3 pendant fixtures safely.",
      },
    ],
  },
  {
    title: "Full interior & exterior car wash",
    category: "Car Wash & Detailing",
    city: "Dubai",
    budgetAed: 180,
    hoursAgo: 17,
    quotes: [
      {
        providerName: "ShineDrive Mobile Wash",
        amountAed: 160,
        message: "We come to your parking spot with foam wash, vacuum, and dashboard conditioning.",
      },
      {
        providerName: "AutoGlow Detailing",
        amountAed: 180,
        message: "Includes rim cleaning, tyre dressing, and microfiber hand dry.",
      },
      {
        providerName: "AquaFleet UAE",
        amountAed: 150,
        message: "Waterless eco wash available across Dubai Marina, JLT, and Downtown.",
      },
    ],
  },
  {
    title: "Replace SUV battery in parking",
    category: "Tyres & Battery",
    city: "Abu Dhabi",
    budgetAed: 420,
    hoursAgo: 20,
    quotes: [
      {
        providerName: "VoltRescue Auto",
        amountAed: 395,
        message: "On-site Amaron battery replacement with 18-month warranty and alternator check.",
      },
      {
        providerName: "Capital RoadAssist",
        amountAed: 420,
        message: "Express 30-minute dispatch in Abu Dhabi city. Old battery recycled free.",
      },
    ],
  },
  {
    title: "Brake pad inspection & service",
    category: "Auto Repair & Service",
    city: "Sharjah",
    budgetAed: 650,
    hoursAgo: 23,
    quotes: [
      {
        providerName: "Apex Auto Garage",
        amountAed: 610,
        message: "OEM front and rear brake pad replacement plus rotor inspection.",
      },
    ],
  },
  {
    title: "Move studio apartment furniture",
    category: "Home Moving",
    city: "Dubai",
    budgetAed: 900,
    hoursAgo: 28,
    quotes: [
      {
        providerName: "SwiftMove UAE",
        amountAed: 850,
        message: "Closed truck, 3 movers, bubble wrap, dismantling, and reassembly included.",
      },
      {
        providerName: "EasyRelocate Dubai",
        amountAed: 900,
        message: "Insured studio move completed in 3–4 hours with zero hidden fees.",
      },
    ],
  },
  {
    title: "Assemble wardrobe & study desk",
    category: "Furniture Assembly",
    city: "Al Ain",
    budgetAed: 260,
    hoursAgo: 32,
    quotes: [],
  },
  {
    title: "Fix cracked laptop screen",
    category: "Phone & Laptop Repair",
    city: "Dubai",
    budgetAed: 780,
    hoursAgo: 36,
    quotes: [
      {
        providerName: "TechBench Repairs",
        amountAed: 740,
        message: "Original LCD replacement with free pickup/drop-off and 6-month warranty.",
      },
      {
        providerName: "QuickByte Service Hub",
        amountAed: 780,
        message: "Same-day repair once screen model is confirmed via WhatsApp.",
      },
    ],
  },
  {
    title: "Setup mesh Wi-Fi in 3BR villa",
    category: "Smart Home & Wi-Fi",
    city: "Ras Al Khaimah",
    budgetAed: 380,
    hoursAgo: 40,
    quotes: [
      {
        providerName: "NetEase Smart Homes",
        amountAed: 350,
        message: "Full signal heatmap, 3-node mesh configuration, and speed testing in every room.",
      },
    ],
  },
  {
    title: "Birthday party photographer (4 hrs)",
    category: "Photography & Video",
    city: "Dubai",
    budgetAed: 1100,
    hoursAgo: 45,
    quotes: [
      {
        providerName: "FrameCraft Studio",
        amountAed: 1050,
        message: "150+ edited high-res photos delivered within 48 hours via online gallery.",
      },
      {
        providerName: "LensStory Events",
        amountAed: 1100,
        message: "Includes candid family coverage and a 60-second highlight reel.",
      },
    ],
  },
  {
    title: "Mobile dog grooming for golden retriever",
    category: "Pet Care & Grooming",
    city: "Abu Dhabi",
    budgetAed: 290,
    hoursAgo: 50,
    quotes: [
      {
        providerName: "Pawfect Mobile Spa",
        amountAed: 275,
        message: "Air-conditioned grooming van with bath, blow dry, de-shedding, and nail trim.",
      },
    ],
  },
];

async function runSeedIfNeeded(): Promise<void> {
  const db = getDb();
  const markerRef = db.collection(META_COL).doc("seed_v1");
  const markerSnap = await markerRef.get();
  if (markerSnap.exists) return;

  const existing = await db.collection(REQUESTS_COL).limit(1).get();
  if (!existing.empty) {
    await markerRef.set({ done: true, seededAt: new Date().toISOString() });
    return;
  }

  const now = Date.now();
  const batch = db.batch();
  let nextReqId = 1;
  let nextQuoteId = 1;

  for (const entry of SEED_REQUESTS) {
    const reqId = nextReqId++;
    const createdAt = new Date(now - entry.hoursAgo * 3600_000).toISOString();
    const categoryGroup = getGroupForCategory(entry.category) || "Home & Living";

    const reqRef = db.collection(REQUESTS_COL).doc(String(reqId));
    batch.set(reqRef, {
      id: reqId,
      title: entry.title,
      categoryGroup,
      category: entry.category,
      budgetAed: entry.budgetAed,
      city: entry.city,
      quoteCount: entry.quotes.length,
      createdAt,
    });

    entry.quotes.forEach((q, idx) => {
      const qId = nextQuoteId++;
      const qRef = db.collection(QUOTES_COL).doc(String(qId));
      batch.set(qRef, {
        id: qId,
        requestId: reqId,
        providerName: q.providerName,
        amountAed: q.amountAed,
        message: q.message,
        createdAt: new Date(
          now - Math.max(0.1, entry.hoursAgo - (idx + 1) * 0.25) * 3600_000
        ).toISOString(),
      });
    });
  }

  batch.set(db.collection(META_COL).doc("counters"), {
    nextRequestId: nextReqId,
    nextQuoteId: nextQuoteId,
  });
  batch.set(markerRef, {
    done: true,
    requests: nextReqId - 1,
    quotes: nextQuoteId - 1,
    seededAt: new Date().toISOString(),
  });

  await batch.commit();
}

export async function ensureSeeded(): Promise<void> {
  if (!globalThis.__getmyservSeedPromise) {
    globalThis.__getmyservSeedPromise = runSeedIfNeeded().catch((err) => {
      globalThis.__getmyservSeedPromise = undefined;
      throw err;
    });
  }
  await globalThis.__getmyservSeedPromise;
}

export async function listRequests(filters: {
  group?: string | null;
  category?: string | null;
  q?: string | null;
}): Promise<RequestItem[]> {
  await ensureSeeded();
  const db = getDb();
  const snap = await db.collection(REQUESTS_COL).get();
  let items = snap.docs.map((doc) => doc.data() as RequestItem);

  if (filters.group) {
    items = items.filter((item) => item.categoryGroup === filters.group);
  }
  if (filters.category) {
    items = items.filter((item) => item.category === filters.category);
  }
  if (filters.q) {
    const needle = filters.q.toLowerCase();
    items = items.filter(
      (item) =>
        item.title.toLowerCase().includes(needle) ||
        item.category.toLowerCase().includes(needle) ||
        item.categoryGroup.toLowerCase().includes(needle) ||
        item.city.toLowerCase().includes(needle)
    );
  }

  items.sort((a, b) => {
    const tDiff = Date.parse(b.createdAt) - Date.parse(a.createdAt);
    return tDiff !== 0 ? tDiff : b.id - a.id;
  });

  return items;
}

export async function getRequestDetail(id: number): Promise<RequestDetail | null> {
  await ensureSeeded();
  const db = getDb();
  const doc = await db.collection(REQUESTS_COL).doc(String(id)).get();
  if (!doc.exists) return null;

  const item = doc.data() as RequestItem;
  const quotesSnap = await db
    .collection(QUOTES_COL)
    .where("requestId", "==", id)
    .get();
  const quotes = quotesSnap.docs
    .map((q) => q.data() as QuoteItem)
    .sort((a, b) => {
      const tDiff = Date.parse(b.createdAt) - Date.parse(a.createdAt);
      return tDiff !== 0 ? tDiff : b.id - a.id;
    });

  return {
    ...item,
    quoteCount: quotes.length,
    quotes,
  };
}

export async function createRequestDoc(input: {
  title: string;
  category: string;
  budgetAed: number;
  city: string;
}): Promise<RequestItem> {
  await ensureSeeded();
  const db = getDb();
  const counterRef = db.collection(META_COL).doc("counters");
  const categoryGroup = getGroupForCategory(input.category) || "Home & Living";

  return db.runTransaction(async (tx) => {
    const counterSnap = await tx.get(counterRef);
    const current = counterSnap.exists
      ? ((counterSnap.data()?.nextRequestId as number) ?? 1)
      : 1;
    const id = current;

    const item: RequestItem = {
      id,
      title: input.title,
      categoryGroup,
      category: input.category,
      budgetAed: input.budgetAed,
      city: input.city,
      quoteCount: 0,
      createdAt: new Date().toISOString(),
    };

    tx.set(db.collection(REQUESTS_COL).doc(String(id)), item);
    tx.set(counterRef, { nextRequestId: id + 1 }, { merge: true });
    return item;
  });
}

export async function createQuoteDoc(
  requestId: number,
  input: {
    providerName: string;
    amountAed: number;
    message: string;
  }
): Promise<{ quote: QuoteItem; quoteCount: number } | null> {
  await ensureSeeded();
  const db = getDb();
  const reqRef = db.collection(REQUESTS_COL).doc(String(requestId));
  const counterRef = db.collection(META_COL).doc("counters");

  return db.runTransaction(async (tx) => {
    const reqSnap = await tx.get(reqRef);
    if (!reqSnap.exists) return null;

    const counterSnap = await tx.get(counterRef);
    const qId = counterSnap.exists
      ? ((counterSnap.data()?.nextQuoteId as number) ?? 1)
      : 1;
    const prevCount = ((reqSnap.data() as RequestItem).quoteCount ?? 0);
    const nextCount = prevCount + 1;

    const quote: QuoteItem = {
      id: qId,
      requestId,
      providerName: input.providerName,
      amountAed: input.amountAed,
      message: input.message,
      createdAt: new Date().toISOString(),
    };

    tx.set(db.collection(QUOTES_COL).doc(String(qId)), quote);
    tx.update(reqRef, { quoteCount: nextCount });
    tx.set(counterRef, { nextQuoteId: qId + 1 }, { merge: true });

    return { quote, quoteCount: nextCount };
  });
}

export function validatePositiveIntId(raw: string): number | null {
  if (!/^\d+$/.test(raw)) return null;
  const parsed = Number(raw);
  if (!Number.isSafeInteger(parsed) || parsed <= 0 || parsed > 2_147_483_647) {
    return null;
  }
  return parsed;
}

export function validateGroupFilter(
  raw: string | null
): { ok: true; value: string | null } | { ok: false; message: string } {
  if (raw === null) return { ok: true, value: null };
  const trimmed = raw.trim();
  if (!trimmed || trimmed.toLowerCase() === "all") {
    return { ok: true, value: null };
  }
  if (!(CATEGORY_GROUP_NAMES as readonly string[]).includes(trimmed)) {
    return {
      ok: false,
      message: `Invalid category group "${trimmed}". Must be one of: ${CATEGORY_GROUP_NAMES.join(", ")}`,
    };
  }
  return { ok: true, value: trimmed };
}

export function validateCategoryFilter(
  raw: string | null
): { ok: true; value: string | null } | { ok: false; message: string } {
  if (raw === null) return { ok: true, value: null };
  const trimmed = raw.trim();
  if (!trimmed || trimmed.toLowerCase() === "all") {
    return { ok: true, value: null };
  }
  if (!(CATEGORIES as readonly string[]).includes(trimmed)) {
    return {
      ok: false,
      message: `Invalid category "${trimmed}". Must be one of: ${CATEGORIES.join(", ")}`,
    };
  }
  return { ok: true, value: trimmed };
}

export function validateCreateRequestBody(body: unknown): {
  ok: true;
  data: { title: string; category: string; budgetAed: number; city: string };
} | {
  ok: false;
  fieldErrors: Record<string, string>;
} {
  const obj = (body && typeof body === "object" ? body : {}) as Record<
    string,
    unknown
  >;
  const fieldErrors: Record<string, string> = {};

  const title = typeof obj.title === "string" ? obj.title.trim() : "";
  if (!title) fieldErrors.title = "Title is required";
  else if (title.length < 5) fieldErrors.title = "Title must be at least 5 characters";
  else if (title.length > 120) fieldErrors.title = "Title must be 120 characters or fewer";

  const category = typeof obj.category === "string" ? obj.category.trim() : "";
  if (!category || !(CATEGORIES as readonly string[]).includes(category)) {
    fieldErrors.category = `Category must be one of: ${CATEGORIES.join(", ")}`;
  }

  const budgetRaw = obj.budgetAed;
  const budgetOk =
    typeof budgetRaw === "number" &&
    Number.isFinite(budgetRaw) &&
    Number.isInteger(budgetRaw) &&
    budgetRaw >= 1 &&
    budgetRaw <= 1_000_000;
  if (!budgetOk) {
    fieldErrors.budgetAed =
      "Budget must be a whole number between AED 1 and AED 1,000,000";
  }

  const city = typeof obj.city === "string" ? obj.city.trim() : "";
  if (!city || !(UAE_CITIES as readonly string[]).includes(city)) {
    fieldErrors.city = `City must be one of: ${UAE_CITIES.join(", ")}`;
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, fieldErrors };
  }
  return {
    ok: true,
    data: { title, category, budgetAed: budgetRaw as number, city },
  };
}

export function validateCreateQuoteBody(body: unknown): {
  ok: true;
  data: { providerName: string; amountAed: number; message: string };
} | {
  ok: false;
  fieldErrors: Record<string, string>;
} {
  const obj = (body && typeof body === "object" ? body : {}) as Record<
    string,
    unknown
  >;
  const fieldErrors: Record<string, string> = {};

  const providerName =
    typeof obj.providerName === "string" ? obj.providerName.trim() : "";
  if (providerName.length < 2) {
    fieldErrors.providerName = "Provider name must be at least 2 characters";
  } else if (providerName.length > 80) {
    fieldErrors.providerName = "Provider name must be 80 characters or fewer";
  }

  const amountRaw = obj.amountAed;
  const amountOk =
    typeof amountRaw === "number" &&
    Number.isFinite(amountRaw) &&
    Number.isInteger(amountRaw) &&
    amountRaw >= 1 &&
    amountRaw <= 1_000_000;
  if (!amountOk) {
    fieldErrors.amountAed =
      "Quote amount must be a whole number between AED 1 and AED 1,000,000";
  }

  const message = typeof obj.message === "string" ? obj.message.trim() : "";
  if (message.length < 5) {
    fieldErrors.message = "Message must be at least 5 characters";
  } else if (message.length > 500) {
    fieldErrors.message = "Message must be 500 characters or fewer";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, fieldErrors };
  }
  return {
    ok: true,
    data: { providerName, amountAed: amountRaw as number, message },
  };
}
