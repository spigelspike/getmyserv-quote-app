"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import {
  ApiError,
  CATEGORIES,
  CATEGORY_GROUPS,
  UAE_CITIES,
  createRequest,
  type RequestItem,
} from "@/lib/api";
import { AlertCircleIcon, ArrowRightIcon, ChevronDownIcon } from "./CategoryIcon";

export interface HubQuoteCardProps {
  onSuccess: (created: RequestItem) => void;
  defaultCategory?: string;
}

type FieldName = "title" | "category" | "city" | "budgetAed";

interface FormValues {
  title: string;
  category: string;
  city: string;
  budgetAed: string;
}

type FormErrors = Partial<Record<FieldName, string>>;

const INITIAL_VALUES: FormValues = {
  title: "",
  category: "",
  city: "",
  budgetAed: "",
};

const FIELD_ORDER: FieldName[] = ["title", "category", "city", "budgetAed"];

function resolveValidCategory(category?: string): string {
  if (
    category &&
    CATEGORIES.includes(category as (typeof CATEGORIES)[number])
  ) {
    return category;
  }
  return "";
}

function validateField(name: FieldName, values: FormValues): string | undefined {
  switch (name) {
    case "title": {
      const trimmed = values.title.trim();
      if (!trimmed) return "Enter a short title.";
      if (trimmed.length < 5) return "At least 5 characters.";
      if (trimmed.length > 120) return "Under 120 characters.";
      return undefined;
    }
    case "category": {
      if (!values.category) return "Choose category.";
      if (
        !CATEGORIES.includes(values.category as (typeof CATEGORIES)[number])
      ) {
        return "Invalid category.";
      }
      return undefined;
    }
    case "city": {
      if (!values.city) return "Choose city.";
      if (!UAE_CITIES.includes(values.city as (typeof UAE_CITIES)[number])) {
        return "Invalid city.";
      }
      return undefined;
    }
    case "budgetAed": {
      const cleaned = values.budgetAed.replace(/,/g, "").trim();
      if (!cleaned) return "Enter AED.";
      if (!/^\d+$/.test(cleaned)) {
        return cleaned.includes(".") ? "Whole AED only." : "Digits only.";
      }
      const parsed = Number(cleaned);
      if (!Number.isSafeInteger(parsed) || parsed <= 0) {
        return "Must be > 0.";
      }
      if (parsed > 1_000_000) {
        return "Max 1,000,000.";
      }
      return undefined;
    }
  }
}

function PaperPlaneAccent() {
  return (
    <svg
      viewBox="0 0 88 52"
      fill="none"
      aria-hidden="true"
      className="h-[46px] w-[78px] shrink-0 select-none"
    >
      {/* Soft dotted flight trail */}
      <path
        d="M4 39c10-12 22-14 34-8"
        stroke="#F0B598"
        strokeWidth="1.6"
        strokeDasharray="2.5 4"
        strokeLinecap="round"
      />
      {/* Shadow wing */}
      <path d="M51 31L79 11L58 43L51 31Z" fill="#FDE0D0" />
      {/* Inner fold */}
      <path d="M44 26L79 11L51 31L44 26Z" fill="#D4420E" />
      {/* Top crisp orange wing */}
      <path d="M35 23L79 11L49 30L35 23Z" fill="#EC4E14" />
      {/* Lower crisp orange wing */}
      <path d="M51 31L79 11L63 41L51 31Z" fill="#F97336" />
      {/* Tiny paper fold underside */}
      <path d="M51 31L54.5 39.5L59 35.5L51 31Z" fill="#B9380B" />
    </svg>
  );
}

export function HubQuoteCard({
  onSuccess,
  defaultCategory,
}: HubQuoteCardProps): React.JSX.Element {
  const prefix = useId();
  const validDefaultCategory = resolveValidCategory(defaultCategory);

  const [values, setValues] = useState<FormValues>(() => ({
    ...INITIAL_VALUES,
    category: validDefaultCategory,
  }));
  const [prevDefaultCategory, setPrevDefaultCategory] =
    useState(validDefaultCategory);
  const [errors, setErrors] = useState<FormErrors>({});
  const [dirty, setDirty] = useState<Partial<Record<FieldName, boolean>>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (prevDefaultCategory !== validDefaultCategory) {
    setPrevDefaultCategory(validDefaultCategory);
    if (!dirty.category) {
      setValues((prev) => ({ ...prev, category: validDefaultCategory }));
    }
  }

  const titleRef = useRef<HTMLInputElement>(null);
  const categoryRef = useRef<HTMLSelectElement>(null);
  const cityRef = useRef<HTMLSelectElement>(null);
  const budgetRef = useRef<HTMLInputElement>(null);

  const fieldRefs: Record<
    FieldName,
    React.RefObject<HTMLInputElement | HTMLSelectElement | null>
  > = {
    title: titleRef,
    category: categoryRef,
    city: cityRef,
    budgetAed: budgetRef,
  };

  function clearFieldError(name: FieldName) {
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
    if (formError) setFormError(null);
  }

  function handleChange(name: FieldName, value: string) {
    setValues((prev) => ({ ...prev, [name]: value }));
    setDirty((prev) => ({ ...prev, [name]: true }));
    clearFieldError(name);
  }

  function handleBlur(name: FieldName) {
    if (!dirty[name]) return;
    const error = validateField(name, values);
    setErrors((prev) => {
      if (!error) {
        if (!prev[name]) return prev;
        const next = { ...prev };
        delete next[name];
        return next;
      }
      return { ...prev, [name]: error };
    });
  }

  function focusFirstInvalid(nextErrors: FormErrors) {
    for (const field of FIELD_ORDER) {
      if (nextErrors[field]) {
        fieldRefs[field].current?.focus();
        break;
      }
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const nextErrors: FormErrors = {};
    for (const field of FIELD_ORDER) {
      const error = validateField(field, values);
      if (error) nextErrors[field] = error;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setDirty({ title: true, category: true, city: true, budgetAed: true });
      setFormError(null);
      focusFirstInvalid(nextErrors);
      return;
    }

    setErrors({});
    setFormError(null);
    setIsSubmitting(true);

    try {
      const numericBudget = Number(values.budgetAed.replace(/,/g, "").trim());
      const created = await createRequest({
        title: values.title.trim(),
        category: values.category,
        city: values.city,
        budgetAed: numericBudget,
      });

      setValues({
        ...INITIAL_VALUES,
        category: validDefaultCategory,
      });
      setDirty({});
      setErrors({});
      setFormError(null);
      onSuccess(created);
    } catch (error) {
      if (error instanceof ApiError && error.fieldErrors) {
        const mappedErrors: FormErrors = {};
        if (error.fieldErrors.title) mappedErrors.title = error.fieldErrors.title;
        if (error.fieldErrors.category) {
          mappedErrors.category = error.fieldErrors.category;
        }
        if (error.fieldErrors.city) mappedErrors.city = error.fieldErrors.city;
        if (error.fieldErrors.budgetAed) {
          mappedErrors.budgetAed = error.fieldErrors.budgetAed;
        }
        if (error.fieldErrors.budget) {
          mappedErrors.budgetAed = error.fieldErrors.budget;
        }

        if (Object.keys(mappedErrors).length > 0) {
          setErrors(mappedErrors);
          focusFirstInvalid(mappedErrors);
        } else {
          setFormError(error.message);
        }
      } else if (error instanceof Error) {
        setFormError(
          error.message === "Failed to fetch"
            ? "Could not reach the server. Please try again."
            : error.message
        );
      } else {
        setFormError("Something went wrong while posting your request.");
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  const headingId = `${prefix}-hub-quote-heading`;
  const titleId = `${prefix}-title`;
  const categoryId = `${prefix}-category`;
  const cityId = `${prefix}-city`;
  const budgetId = `${prefix}-budget`;

  const titleErrId = `${prefix}-title-error`;
  const categoryErrId = `${prefix}-category-error`;
  const cityErrId = `${prefix}-city-error`;
  const budgetErrId = `${prefix}-budget-error`;

  const inputBase =
    "w-full min-h-[40px] rounded-[10px] border bg-white text-[13.5px] font-medium text-[#141C2B] placeholder:text-[#94A3B8] transition-colors duration-150";
  const inputNormal = "border-[#E9D5C9] hover:border-[#D9BBA9]";
  const inputError = "border-[#C53030] bg-[#FEF8F8] hover:border-[#C53030]";

  return (
    <section
      aria-labelledby={headingId}
      className="rounded-2xl border border-[#F5DDD0] bg-[#FFF7F2] p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)]"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h2
            id={headingId}
            className="text-[22px] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#141C2B]"
          >
            Get free quotes
          </h2>
          <p className="mt-1 text-[13px] font-medium text-[#64748B]">
            Tell local pros what you need.
          </p>
        </div>
        <PaperPlaneAccent />
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-3">
        <div>
          <label
            htmlFor={titleId}
            className="mb-1 block text-[12.5px] font-semibold text-[#141C2B]"
          >
            Request title
          </label>
          <input
            ref={titleRef}
            id={titleId}
            name="title"
            type="text"
            maxLength={120}
            enterKeyHint="next"
            placeholder="e.g. Repair my apartment AC"
            value={values.title}
            onChange={(e) => handleChange("title", e.target.value)}
            onBlur={() => handleBlur("title")}
            aria-invalid={errors.title ? "true" : "false"}
            aria-describedby={errors.title ? titleErrId : undefined}
            className={`${inputBase} px-3 ${errors.title ? inputError : inputNormal}`}
          />
          {errors.title ? (
            <p
              id={titleErrId}
              className="mt-1 text-[11.5px] font-medium text-[#C53030]"
            >
              {errors.title}
            </p>
          ) : null}
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)_98px] items-start gap-2.5">
          <div className="min-w-0">
            <label
              htmlFor={categoryId}
              className="mb-1 block text-[12.5px] font-semibold text-[#141C2B]"
            >
              Category
            </label>
            <div className="relative">
              <select
                ref={categoryRef}
                id={categoryId}
                name="category"
                value={values.category}
                onChange={(e) => handleChange("category", e.target.value)}
                onBlur={() => handleBlur("category")}
                aria-invalid={errors.category ? "true" : "false"}
                aria-describedby={errors.category ? categoryErrId : undefined}
                className={`${inputBase} select-clean cursor-pointer truncate pr-7 pl-2.5 ${
                  values.category ? "text-[#141C2B]" : "text-[#64748B]"
                } ${errors.category ? inputError : inputNormal}`}
              >
                <option value="">Select</option>
                {CATEGORY_GROUPS.map((group) => (
                  <optgroup key={group.slug} label={group.name}>
                    {group.categories.map((category) => (
                      <option
                        key={category}
                        value={category}
                        className="text-[#141C2B]"
                      >
                        {category}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
              <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-2 h-3.5 w-3.5 -translate-y-1/2 text-[#64748B]" />
            </div>
            {errors.category ? (
              <p
                id={categoryErrId}
                className="mt-1 text-[11px] leading-tight font-medium text-[#C53030]"
              >
                {errors.category}
              </p>
            ) : null}
          </div>

          <div className="min-w-0">
            <label
              htmlFor={cityId}
              className="mb-1 block text-[12.5px] font-semibold text-[#141C2B]"
            >
              City
            </label>
            <div className="relative">
              <select
                ref={cityRef}
                id={cityId}
                name="city"
                value={values.city}
                onChange={(e) => handleChange("city", e.target.value)}
                onBlur={() => handleBlur("city")}
                aria-invalid={errors.city ? "true" : "false"}
                aria-describedby={errors.city ? cityErrId : undefined}
                className={`${inputBase} select-clean cursor-pointer truncate pr-7 pl-2.5 ${
                  values.city ? "text-[#141C2B]" : "text-[#64748B]"
                } ${errors.city ? inputError : inputNormal}`}
              >
                <option value="">Select</option>
                {UAE_CITIES.map((city) => (
                  <option key={city} value={city} className="text-[#141C2B]">
                    {city}
                  </option>
                ))}
              </select>
              <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-2 h-3.5 w-3.5 -translate-y-1/2 text-[#64748B]" />
            </div>
            {errors.city ? (
              <p
                id={cityErrId}
                className="mt-1 text-[11px] leading-tight font-medium text-[#C53030]"
              >
                {errors.city}
              </p>
            ) : null}
          </div>

          <div className="min-w-0">
            <label
              htmlFor={budgetId}
              className="mb-1 block whitespace-nowrap text-[12.5px] font-semibold text-[#141C2B]"
            >
              Budget (AED)
            </label>
            <input
              ref={budgetRef}
              id={budgetId}
              name="budgetAed"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              enterKeyHint="done"
              placeholder="350"
              value={values.budgetAed}
              onChange={(e) => handleChange("budgetAed", e.target.value)}
              onBlur={() => handleBlur("budgetAed")}
              aria-invalid={errors.budgetAed ? "true" : "false"}
              aria-describedby={errors.budgetAed ? budgetErrId : undefined}
              className={`${inputBase} px-2.5 tabular-nums ${
                errors.budgetAed ? inputError : inputNormal
              }`}
            />
            {errors.budgetAed ? (
              <p
                id={budgetErrId}
                className="mt-1 text-[11px] leading-tight font-medium text-[#C53030]"
              >
                {errors.budgetAed}
              </p>
            ) : null}
          </div>
        </div>

        {formError ? (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-xl border border-[#F3C5C5] bg-[#FDECEC] px-3 py-2 text-[12.5px] font-medium text-[#C53030]"
          >
            <AlertCircleIcon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span>{formError}</span>
          </div>
        ) : null}

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-1 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-[11px] bg-[#EC4E14] px-4 text-[14.5px] font-bold text-white transition-all hover:bg-[#D4420E] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-75"
        >
          {isSubmitting ? (
            <>
              <span
                aria-hidden="true"
                className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
              />
              <span>Posting…</span>
            </>
          ) : (
            <>
              <span>Post a request</span>
              <ArrowRightIcon className="h-4 w-4 shrink-0" />
            </>
          )}
        </button>
      </form>

      <p className="mt-2.5 text-center text-[12px] text-[#6B7280]">
        Free to post. Choose who you hire.
      </p>
    </section>
  );
}
