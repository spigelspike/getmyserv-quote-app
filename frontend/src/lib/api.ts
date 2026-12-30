export const CATEGORY_GROUPS = [
  {
    name: "Home & Living",
    slug: "home",
    tagline: "AC, cleaning, plumbing & repairs",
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
    slug: "cars",
    tagline: "Wash, servicing, tyres & battery",
    categories: [
      "Car Wash & Detailing",
      "Auto Repair & Service",
      "Tyres & Battery",
    ],
  },
  {
    name: "Moving & Delivery",
    slug: "moving",
    tagline: "Relocation, assembly & couriers",
    categories: [
      "Home Moving",
      "Furniture Assembly",
      "Courier & Delivery",
    ],
  },
  {
    name: "Tech & Devices",
    slug: "tech",
    tagline: "Phones, laptops, Wi-Fi & appliances",
    categories: [
      "Phone & Laptop Repair",
      "Smart Home & Wi-Fi",
      "Appliance Repair",
    ],
  },
  {
    name: "Events & Lifestyle",
    slug: "events",
    tagline: "Photography, catering & setups",
    categories: ["Photography & Video", "Catering & Chefs"],
  },
  {
    name: "Wellness & Pets",
    slug: "wellness",
    tagline: "Grooming, salon & pet care",
    categories: ["Pet Care & Grooming", "Home Salon & Grooming"],
  },
] as const;

export type CategoryGroup = (typeof CATEGORY_GROUPS)[number]["name"];
export type CategoryGroupSlug = (typeof CATEGORY_GROUPS)[number]["slug"];
export type Category = (typeof CATEGORY_GROUPS)[number]["categories"][number];

export const CATEGORIES: readonly Category[] = CATEGORY_GROUPS.flatMap(
  (g) => g.categories
);

export const CATEGORY_GROUP_NAMES: readonly CategoryGroup[] =
  CATEGORY_GROUPS.map((g) => g.name);

export function getGroupForCategory(category: string): CategoryGroup | null {
  for (const group of CATEGORY_GROUPS) {
    if ((group.categories as readonly string[]).includes(category)) {
      return group.name;
    }
  }
  return null;
}

export function getCategoriesForGroup(
  groupName: string
): readonly Category[] {
  const match = CATEGORY_GROUPS.find((g) => g.name === groupName);
  return match ? match.categories : [];
}

export const UAE_CITIES = [
  "Dubai",
  "Abu Dhabi",
  "Sharjah",
  "Ajman",
  "Ras Al Khaimah",
  "Fujairah",
  "Umm Al Quwain",
  "Al Ain",
] as const;

export type UaeCity = (typeof UAE_CITIES)[number];

export interface RequestItem {
  id: number;
  title: string;
  categoryGroup: CategoryGroup | string;
  category: Category | string;
  budgetAed: number;
  city: UaeCity | string;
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

export interface CreateRequestPayload {
  title: string;
  category: string;
  budgetAed: number;
  city: string;
}

export interface CreateQuotePayload {
  providerName: string;
  amountAed: number;
  message: string;
}

export interface ApiErrorBody {
  error?: string;
  fieldErrors?: Record<string, string>;
}

export class ApiError extends Error {
  status: number;
  fieldErrors?: Record<string, string>;

  constructor(
    message: string,
    status: number,
    fieldErrors?: Record<string, string>
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"
).replace(/\/+$/, "");

async function parseJsonSafe(response: Response): Promise<unknown> {
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return null;
  }
}

function toApiError(response: Response, payload: unknown): ApiError {
  if (payload && typeof payload === "object") {
    const body = payload as ApiErrorBody;
    return new ApiError(
      body.error || `Request failed with status ${response.status}`,
      response.status,
      body.fieldErrors
    );
  }
  return new ApiError(
    `Request failed with status ${response.status}`,
    response.status
  );
}

export interface FetchRequestsFilters {
  group?: string;
  category?: string;
  q?: string;
  signal?: AbortSignal;
}

export async function fetchRequests(
  filters: FetchRequestsFilters = {}
): Promise<RequestItem[]> {
  const params = new URLSearchParams();
  if (filters.group && filters.group !== "All") {
    params.set("group", filters.group);
  }
  if (filters.category && filters.category !== "All") {
    params.set("category", filters.category);
  }
  if (filters.q && filters.q.trim()) {
    params.set("q", filters.q.trim());
  }
  const qs = params.toString();
  const url = `${API_BASE_URL}/api/requests${qs ? `?${qs}` : ""}`;

  const response = await fetch(url, {
    method: "GET",
    cache: "no-store",
    signal: filters.signal,
  });
  const payload = await parseJsonSafe(response);
  if (!response.ok) {
    throw toApiError(response, payload);
  }
  if (payload && typeof payload === "object" && "data" in payload) {
    return (payload as { data: RequestItem[] }).data;
  }
  return [];
}

export async function fetchRequestDetail(
  id: number,
  signal?: AbortSignal
): Promise<RequestDetail> {
  const response = await fetch(`${API_BASE_URL}/api/requests/${id}`, {
    method: "GET",
    cache: "no-store",
    signal,
  });
  const payload = await parseJsonSafe(response);
  if (!response.ok) {
    throw toApiError(response, payload);
  }
  return (payload as { data: RequestDetail }).data;
}

export async function createRequest(
  data: CreateRequestPayload
): Promise<RequestItem> {
  const response = await fetch(`${API_BASE_URL}/api/requests`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const payload = await parseJsonSafe(response);
  if (!response.ok) {
    throw toApiError(response, payload);
  }
  return (payload as { data: RequestItem }).data;
}

export async function createQuote(
  requestId: number,
  data: CreateQuotePayload
): Promise<{ quote: QuoteItem; quoteCount: number }> {
  const response = await fetch(
    `${API_BASE_URL}/api/requests/${requestId}/quotes`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }
  );
  const payload = await parseJsonSafe(response);
  if (!response.ok) {
    throw toApiError(response, payload);
  }
  const body = payload as { data: QuoteItem; quoteCount: number };
  return { quote: body.data, quoteCount: body.quoteCount };
}

const aedFormatter = new Intl.NumberFormat("en-AE", {
  maximumFractionDigits: 0,
});

export function formatAed(amount: number): string {
  return `AED ${aedFormatter.format(amount)}`;
}

export function formatQuoteCount(count: number): string {
  return count === 1 ? "1 quote" : `${count} quotes`;
}

export function formatRelativeTime(isoDate: string, nowMs: number): string {
  const createdMs = Date.parse(isoDate);
  if (Number.isNaN(createdMs)) return "";

  const diffSeconds = Math.max(0, Math.floor((nowMs - createdMs) / 1000));
  if (diffSeconds < 60) return "Just now";

  const diffMinutes = Math.floor(diffSeconds / 60);
  if (diffMinutes < 60) return `${diffMinutes}m ago`;

  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours}h ago`;

  const diffDays = Math.floor(diffHours / 24);
  if (diffDays === 1) return "1d ago";
  if (diffDays < 30) return `${diffDays}d ago`;

  const diffMonths = Math.floor(diffDays / 30);
  return `${diffMonths}mo ago`;
}

export function formatShortDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}
