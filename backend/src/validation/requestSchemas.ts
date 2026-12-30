import { z } from "zod";
import { CATEGORIES, CATEGORY_GROUP_NAMES, CITIES } from "../constants/domain";

const MAX_PG_INT = 2_147_483_647;
const MIN_AED = 1;
const MAX_AED = 1_000_000;

function strictAedAmountSchema(fieldLabel: string) {
  const message = `${fieldLabel} must be a whole number between AED 1 and AED 1,000,000`;
  return z
    .number({
      required_error: message,
      invalid_type_error: message,
    })
    .finite(message)
    .int(message)
    .min(MIN_AED, message)
    .max(MAX_AED, message);
}

export const createRequestSchema = z.object({
  title: z
    .string({
      required_error: "Title is required",
      invalid_type_error: "Title must be a string",
    })
    .trim()
    .min(5, "Title must be at least 5 characters")
    .max(120, "Title must be 120 characters or fewer"),
  category: z
    .string({
      required_error: "Category is required",
      invalid_type_error: "Category must be a string",
    })
    .trim()
    .refine(
      (value) => (CATEGORIES as readonly string[]).includes(value),
      `Category must be one of: ${CATEGORIES.join(", ")}`
    ),
  budgetAed: strictAedAmountSchema("Budget"),
  city: z
    .string({
      required_error: "City is required",
      invalid_type_error: "City must be a string",
    })
    .trim()
    .refine(
      (value) => (CITIES as readonly string[]).includes(value),
      `City must be one of: ${CITIES.join(", ")}`
    ),
});

export type CreateRequestInput = z.infer<typeof createRequestSchema>;

export const createQuoteSchema = z.object({
  providerName: z
    .string({
      required_error: "Provider name is required",
      invalid_type_error: "Provider name must be a string",
    })
    .trim()
    .min(2, "Provider name must be at least 2 characters")
    .max(80, "Provider name must be 80 characters or fewer"),
  amountAed: strictAedAmountSchema("Quote amount"),
  message: z
    .string({
      required_error: "Message is required",
      invalid_type_error: "Message must be a string",
    })
    .trim()
    .min(5, "Message must be at least 5 characters")
    .max(500, "Message must be 500 characters or fewer"),
});

export type CreateQuoteInput = z.infer<typeof createQuoteSchema>;

export function parsePositiveIntId(raw: string): number | null {
  if (!/^\d+$/.test(raw)) {
    return null;
  }
  const parsed = Number(raw);
  if (!Number.isSafeInteger(parsed) || parsed <= 0 || parsed > MAX_PG_INT) {
    return null;
  }
  return parsed;
}

export function parseCategoryFilter(
  raw: unknown
): { ok: true; category: string | null } | { ok: false; message: string } {
  if (raw === undefined) {
    return { ok: true, category: null };
  }
  if (typeof raw !== "string") {
    return {
      ok: false,
      message: `Category filter must be one of: ${CATEGORIES.join(", ")}`,
    };
  }
  const trimmed = raw.trim();
  if (trimmed === "" || trimmed.toLowerCase() === "all") {
    return { ok: true, category: null };
  }
  if (!(CATEGORIES as readonly string[]).includes(trimmed)) {
    return {
      ok: false,
      message: `Invalid category "${trimmed}". Must be one of: ${CATEGORIES.join(", ")}`,
    };
  }
  return { ok: true, category: trimmed };
}

export function parseGroupFilter(
  raw: unknown
): { ok: true; group: string | null } | { ok: false; message: string } {
  if (raw === undefined) {
    return { ok: true, group: null };
  }
  if (typeof raw !== "string") {
    return {
      ok: false,
      message: `Category group must be one of: ${CATEGORY_GROUP_NAMES.join(", ")}`,
    };
  }
  const trimmed = raw.trim();
  if (trimmed === "" || trimmed.toLowerCase() === "all") {
    return { ok: true, group: null };
  }
  if (!(CATEGORY_GROUP_NAMES as readonly string[]).includes(trimmed)) {
    return {
      ok: false,
      message: `Invalid category group "${trimmed}". Must be one of: ${CATEGORY_GROUP_NAMES.join(", ")}`,
    };
  }
  return { ok: true, group: trimmed };
}

export function parseSearchQuery(raw: unknown): string | null {
  if (typeof raw !== "string") {
    return null;
  }
  const trimmed = raw.trim();
  if (trimmed === "") {
    return null;
  }
  return trimmed.slice(0, 80);
}

export function formatZodFieldErrors(error: z.ZodError): Record<string, string> {
  const fieldErrors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.length > 0 ? issue.path.join(".") : "_root";
    if (!(key in fieldErrors)) {
      fieldErrors[key] = issue.message;
    }
  }
  return fieldErrors;
}
