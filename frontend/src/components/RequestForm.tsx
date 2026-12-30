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
import { AlertCircleIcon, ChevronDownIcon, PlusIcon } from "./CategoryIcon";

type FieldName = "title" | "category" | "budgetAed" | "city";

interface FormValues {
  title: string;
  category: string;
  budgetAed: string;
  city: string;
}

type FormErrors = Partial<Record<FieldName, string>>;

interface RequestFormProps {
  onSuccess: (created: RequestItem) => void;
  idPrefix?: string;
  defaultCategory?: string;
}

const INITIAL_VALUES: FormValues = {
  title: "",
  category: "",
  budgetAed: "",
  city: "",
};

const FIELD_ORDER: FieldName[] = ["title", "category", "budgetAed", "city"];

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
      if (!trimmed) return "Enter a short title for your request.";
      if (trimmed.length < 5) return "Title must be at least 5 characters.";
      if (trimmed.length > 120) return "Keep the title under 120 characters.";
      return undefined;
    }
    case "category": {
      if (!values.category) return "Choose a service category.";
      if (!CATEGORIES.includes(values.category as (typeof CATEGORIES)[number])) {
        return "Choose a valid service category.";
      }
      return undefined;
    }
    case "budgetAed": {
      const cleaned = values.budgetAed.replace(/,/g, "").trim();
      if (!cleaned) return "Enter your estimated budget in AED.";
      if (!/^\d+$/.test(cleaned)) {
        return cleaned.includes(".")
          ? "Enter a whole number in AED (no decimals)."
          : "Enter a valid positive whole number (digits only).";
      }
      const parsed = Number(cleaned);
      if (!Number.isSafeInteger(parsed) || parsed <= 0) {
        return "Budget must be greater than AED 0.";
      }
      if (parsed > 1_000_000) {
        return "Budget must be AED 1,000,000 or less.";
      }
      return undefined;
    }
    case "city": {
      if (!values.city) return "Select a UAE city.";
      if (!UAE_CITIES.includes(values.city as (typeof UAE_CITIES)[number])) {
        return "Select a valid UAE city.";
      }
      return undefined;
    }
  }
}

export function RequestForm({
  onSuccess,
  idPrefix,
  defaultCategory,
}: RequestFormProps) {
  const reactId = useId();
  const prefix = idPrefix ?? reactId;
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

  // Sync defaultCategory when switching groups/chips without clobbering user edits
  if (prevDefaultCategory !== validDefaultCategory) {
    setPrevDefaultCategory(validDefaultCategory);
    if (!dirty.category) {
      setValues((prev) => ({ ...prev, category: validDefaultCategory }));
    }
  }

  const titleRef = useRef<HTMLInputElement>(null);
  const categoryRef = useRef<HTMLSelectElement>(null);
  const budgetRef = useRef<HTMLInputElement>(null);
  const cityRef = useRef<HTMLSelectElement>(null);

  const fieldRefs: Record<
    FieldName,
    React.RefObject<HTMLInputElement | HTMLSelectElement | null>
  > = {
    title: titleRef,
    category: categoryRef,
    budgetAed: budgetRef,
    city: cityRef,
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
    // Only show blur error if the user interacted with this field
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
      setDirty({ title: true, category: true, budgetAed: true, city: true });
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
        budgetAed: numericBudget,
        city: values.city,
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
        if (error.fieldErrors.category)
          mappedErrors.category = error.fieldErrors.category;
        if (error.fieldErrors.budgetAed)
          mappedErrors.budgetAed = error.fieldErrors.budgetAed;
        if (error.fieldErrors.budget)
          mappedErrors.budgetAed = error.fieldErrors.budget;
        if (error.fieldErrors.city) mappedErrors.city = error.fieldErrors.city;

        if (Object.keys(mappedErrors).length > 0) {
          setErrors(mappedErrors);
          focusFirstInvalid(mappedErrors);
        } else {
          setFormError(error.message);
        }
      } else if (error instanceof Error) {
        setFormError(
          error.message === "Failed to fetch"
            ? "Could not reach the server. Please check that the API is running and try again."
            : error.message
        );
      } else {
        setFormError("Something went wrong while posting your request.");
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  const titleId = `${prefix}-title`;
  const categoryId = `${prefix}-category`;
  const budgetId = `${prefix}-budget`;
  const cityId = `${prefix}-city`;

  const titleErrId = `${prefix}-title-error`;
  const categoryErrId = `${prefix}-category-error`;
  const budgetErrId = `${prefix}-budget-error`;
  const cityErrId = `${prefix}-city-error`;

  const inputBase =
    "w-full min-h-[48px] rounded-[11px] border bg-white px-3.5 text-[max(1rem,1em)] text-[#141413] placeholder:text-[#8E8A82] transition-colors duration-150";
  const inputNormal = "border-[#DCD9D2] hover:border-[#C2BEB5]";
  const inputError =
    "border-[#C53030] bg-[#FEF8F8] hover:border-[#C53030]";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {/* Request title */}
      <div>
        <label
          htmlFor={titleId}
          className="mb-1.5 block text-[14px] font-bold text-[#141413]"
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
          placeholder="e.g. Service my AC or wash my SUV"
          value={values.title}
          onChange={(e) => handleChange("title", e.target.value)}
          onBlur={() => handleBlur("title")}
          aria-invalid={errors.title ? "true" : "false"}
          aria-describedby={errors.title ? titleErrId : undefined}
          className={`${inputBase} ${errors.title ? inputError : inputNormal}`}
        />
        {errors.title && (
          <p
            id={titleErrId}
            className="mt-1.5 text-[13px] font-medium text-[#C53030]"
          >
            {errors.title}
          </p>
        )}
      </div>

      {/* Category */}
      <div>
        <label
          htmlFor={categoryId}
          className="mb-1.5 block text-[14px] font-bold text-[#141413]"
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
            className={`${inputBase} select-clean pr-10 cursor-pointer ${
              values.category ? "text-[#141413]" : "text-[#5F5D58]"
            } ${errors.category ? inputError : inputNormal}`}
          >
            <option value="">Select category</option>
            {CATEGORY_GROUPS.map((group) => (
              <optgroup key={group.slug} label={group.name}>
                {group.categories.map((category) => (
                  <option
                    key={category}
                    value={category}
                    className="text-[#141413]"
                  >
                    {category}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          <ChevronDownIcon className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-[#5F5D58]" />
        </div>
        {errors.category && (
          <p
            id={categoryErrId}
            className="mt-1.5 text-[13px] font-medium text-[#C53030]"
          >
            {errors.category}
          </p>
        )}
      </div>

      {/* Budget */}
      <div>
        <label
          htmlFor={budgetId}
          className="mb-1.5 block text-[14px] font-bold text-[#141413]"
        >
          Budget
        </label>
        <div
          className={`flex min-h-[48px] w-full items-stretch overflow-hidden rounded-[11px] border bg-white transition-colors duration-150 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#EC4E14] ${
            errors.budgetAed
              ? "border-[#C53030] bg-[#FEF8F8]"
              : "border-[#DCD9D2] hover:border-[#C2BEB5]"
          }`}
        >
          <span
            aria-hidden="true"
            className="inline-flex shrink-0 items-center border-r border-[#DCD9D2] bg-[#F1EFEC] px-3.5 text-[14px] font-bold tracking-[0.01em] text-[#141413] select-none"
          >
            AED
          </span>
          <input
            ref={budgetRef}
            id={budgetId}
            name="budgetAed"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            enterKeyHint="done"
            placeholder="e.g. 350"
            value={values.budgetAed}
            onChange={(e) => handleChange("budgetAed", e.target.value)}
            onBlur={() => handleBlur("budgetAed")}
            aria-invalid={errors.budgetAed ? "true" : "false"}
            aria-describedby={errors.budgetAed ? budgetErrId : undefined}
            className="w-full min-w-0 bg-transparent px-3.5 text-[max(1rem,1em)] text-[#141413] tabular-nums placeholder:text-[#8E8A82] focus:outline-none focus-visible:outline-none"
          />
        </div>
        {errors.budgetAed && (
          <p
            id={budgetErrId}
            className="mt-1.5 text-[13px] font-medium text-[#C53030]"
          >
            {errors.budgetAed}
          </p>
        )}
      </div>

      {/* City */}
      <div>
        <label
          htmlFor={cityId}
          className="mb-1.5 block text-[14px] font-bold text-[#141413]"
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
            className={`${inputBase} select-clean pr-10 cursor-pointer ${
              values.city ? "text-[#141413]" : "text-[#5F5D58]"
            } ${errors.city ? inputError : inputNormal}`}
          >
            <option value="">Select city</option>
            {UAE_CITIES.map((city) => (
              <option key={city} value={city} className="text-[#141413]">
                {city}
              </option>
            ))}
          </select>
          <ChevronDownIcon className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-[#5F5D58]" />
        </div>
        {errors.city && (
          <p
            id={cityErrId}
            className="mt-1.5 text-[13px] font-medium text-[#C53030]"
          >
            {errors.city}
          </p>
        )}
      </div>

      {formError && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-[#F3C5C5] bg-[#FDECEC] px-3.5 py-2.5 text-[13.5px] font-medium text-[#C53030]"
        >
          <AlertCircleIcon className="mt-0.5 w-4 h-4 shrink-0" />
          <span>{formError}</span>
        </div>
      )}

      <div className="pt-1.5">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[#EC4E14] px-5 text-[16px] font-bold text-white transition-colors duration-150 hover:bg-[#D4420E] active:bg-[#B9380B] disabled:cursor-not-allowed disabled:opacity-75 cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <span
                aria-hidden="true"
                className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin"
              />
              <span>Posting request…</span>
            </>
          ) : (
            <>
              <PlusIcon className="w-[18px] h-[18px] shrink-0" />
              <span>Post request</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
