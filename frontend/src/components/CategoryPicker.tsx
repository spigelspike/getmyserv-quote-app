"use client";

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type RefObject,
} from "react";
import { CATEGORY_GROUPS } from "@/lib/api";
import {
  attachDialogLightDismiss,
  closeDialogSmoothly,
} from "@/lib/dialog";
import {
  ChevronDownIcon,
  CloseIcon,
  SearchIcon,
} from "./CategoryIcon";
import { ServiceIcon } from "./ServiceIcon";

export interface CategoryPickerProps {
  id: string;
  value: string;
  onChange: (category: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  error?: string;
  describedBy?: string;
  compact?: boolean;
  triggerRef?: RefObject<HTMLButtonElement | null>;
}

const GROUP_SHORT_LABELS: Record<string, string> = {
  home: "Home",
  cars: "Cars",
  moving: "Moving",
  tech: "Tech",
  events: "Events",
  wellness: "Pets",
};

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M4.5 10.5 8.2 14.2 15.5 6.5" />
    </svg>
  );
}

export function CategoryPicker({
  id,
  value,
  onChange,
  onBlur,
  placeholder = "Select category",
  error,
  describedBy,
  compact = false,
  triggerRef,
}: CategoryPickerProps): React.JSX.Element {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [activeGroupSlug, setActiveGroupSlug] = useState<string>("all");

  const dialogRef = useRef<HTMLDialogElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const titleId = useId();
  const searchId = useId();
  const closedByAttr = { closedby: "any" } as Record<string, string>;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      setIsOpen(false);
      setSearch("");
      setActiveGroupSlug("all");
      onBlur?.();
    };

    const detach = attachDialogLightDismiss(dialog, () => {
      void closeDialogSmoothly(dialog);
    });
    dialog.addEventListener("close", handleClose);

    return () => {
      detach();
      dialog.removeEventListener("close", handleClose);
    };
  }, [onBlur]);

  function openPicker() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.removeAttribute("data-closing");
    setIsOpen(true);
    dialog.showModal();
  }

  function closePicker() {
    void closeDialogSmoothly(dialogRef.current);
  }

  function handleSelect(category: string) {
    onChange(category);
    closePicker();
  }

  const trimmedQuery = search.trim().toLowerCase();

  const filteredGroups = useMemo(() => {
    return CATEGORY_GROUPS.filter(
      (group) =>
        trimmedQuery.length > 0 ||
        activeGroupSlug === "all" ||
        group.slug === activeGroupSlug
    )
      .map((group) => {
        if (!trimmedQuery) return group;
        const groupMatches = group.name.toLowerCase().includes(trimmedQuery);
        const matchingCategories = group.categories.filter(
          (cat) =>
            groupMatches ||
            cat.toLowerCase().includes(trimmedQuery) ||
            group.tagline.toLowerCase().includes(trimmedQuery)
        );
        return { ...group, categories: matchingCategories };
      })
      .filter((group) => group.categories.length > 0);
  }, [trimmedQuery, activeGroupSlug]);

  const totalMatches = filteredGroups.reduce(
    (sum, g) => sum + g.categories.length,
    0
  );

  const selectedGroupName = useMemo(() => {
    if (!value) return undefined;
    return CATEGORY_GROUPS.find((g) =>
      (g.categories as readonly string[]).includes(value)
    )?.name;
  }, [value]);

  const triggerClasses = compact
    ? `flex min-h-[40px] w-full cursor-pointer items-center justify-between gap-1.5 rounded-[10px] border bg-white px-2.5 text-left text-[13.5px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EC4E14]/35 ${
        error
          ? "border-[#C53030] bg-[#FEF8F8] hover:border-[#C53030]"
          : "border-[#E9D5C9] hover:border-[#D9BBA9]"
      }`
    : `flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-2.5 rounded-[11px] border bg-white px-3 text-left text-[max(1rem,1em)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EC4E14]/35 ${
        error
          ? "border-[#C53030] bg-[#FEF8F8] hover:border-[#C53030]"
          : "border-[#DCD9D2] hover:border-[#C2BEB5]"
      }`;

  return (
    <>
      <button
        ref={triggerRef}
        id={id}
        type="button"
        onClick={openPicker}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-describedby={describedBy}
        className={triggerClasses}
      >
        <span className="flex min-w-0 flex-1 items-center gap-2">
          {value ? (
            <>
              {!compact && (
                <ServiceIcon
                  category={value}
                  categoryGroup={selectedGroupName}
                  size="sm"
                  className="h-7 w-7 rounded-[8px] shrink-0"
                />
              )}
              <span className="truncate font-semibold text-[#141C2B]">
                {value}
              </span>
            </>
          ) : (
            <span className="truncate text-[#64748B]">{placeholder}</span>
          )}
        </span>
        <ChevronDownIcon
          className={`shrink-0 text-[#64748B] transition-transform duration-150 ${
            compact ? "h-3.5 w-3.5" : "h-[18px] w-[18px]"
          } ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      <dialog
        ref={dialogRef}
        {...closedByAttr}
        aria-labelledby={titleId}
        className="app-dialog sheet-dialog sm:max-w-[500px] sm:rounded-[22px] sm:border sm:border-black/[0.08]"
      >
        <div className="flex max-h-[82dvh] flex-col bg-white sm:max-h-[78dvh] sm:rounded-[22px]">
          {/* Mobile grab handle */}
          <div className="mx-auto mt-2.5 mb-1 h-1 w-10 shrink-0 rounded-full bg-[#D8DCE2] sm:hidden" />

          {/* Header */}
          <div className="flex shrink-0 items-center justify-between border-b border-[#ECEFF3] px-5 pt-3 pb-3.5 sm:pt-4">
            <div>
              <h2
                id={titleId}
                className="text-[18px] font-extrabold tracking-[-0.025em] text-[#141C2B]"
              >
                Select category
              </h2>
              <p className="mt-0.5 text-[12.5px] font-medium text-[#64748B]">
                Choose the service that best matches your job
              </p>
            </div>
            <button
              type="button"
              onClick={closePicker}
              aria-label="Close category picker"
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#F4F5F7] text-[#475569] transition-all duration-150 hover:bg-[#E8EBEF] hover:text-[#141C2B] active:scale-90"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>

          {/* Search bar */}
          <div className="shrink-0 border-b border-[#F1F3F6] px-5 py-3">
            <label htmlFor={searchId} className="sr-only">
              Search categories
            </label>
            <div className="relative flex items-center">
              <SearchIcon className="pointer-events-none absolute left-3.5 h-[17px] w-[17px] text-[#64748B]" />
              <input
                ref={searchInputRef}
                id={searchId}
                type="search"
                autoComplete="off"
                placeholder="Search AC, plumbing, car wash, laptop..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-[#DCE1E8] bg-[#F7F8FA] pr-10 pl-10 text-[max(1rem,0.9375rem)] font-medium text-[#141C2B] placeholder:text-[#7B8494] transition-colors focus:border-[#EC4E14] focus:bg-white focus:outline-none [&::-webkit-search-cancel-button]:hidden"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    searchInputRef.current?.focus();
                  }}
                  aria-label="Clear category search"
                  className="absolute right-2 inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#64748B] hover:bg-[#E5E7EB] hover:text-[#141C2B]"
                >
                  <CloseIcon className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Quick group pills when not actively searching */}
            {!trimmedQuery && (
              <div className="no-scrollbar mt-2.5 flex items-center gap-1.5 overflow-x-auto pb-0.5">
                <button
                  type="button"
                  onClick={() => setActiveGroupSlug("all")}
                  aria-pressed={activeGroupSlug === "all"}
                  className={`shrink-0 cursor-pointer rounded-full px-3 py-1.5 text-[12.5px] font-semibold transition-all duration-150 active:scale-[0.96] ${
                    activeGroupSlug === "all"
                      ? "bg-[#141C2B] text-white"
                      : "bg-[#F1F3F6] text-[#475569] hover:bg-[#E5E8EE]"
                  }`}
                >
                  All
                </button>
                {CATEGORY_GROUPS.map((group) => {
                  const isActive = activeGroupSlug === group.slug;
                  return (
                    <button
                      key={group.slug}
                      type="button"
                      onClick={() => setActiveGroupSlug(group.slug)}
                      aria-pressed={isActive}
                      className={`shrink-0 cursor-pointer rounded-full px-3 py-1.5 text-[12.5px] font-semibold transition-all duration-150 active:scale-[0.96] ${
                        isActive
                          ? "bg-[#141C2B] text-white"
                          : "bg-[#F1F3F6] text-[#475569] hover:bg-[#E5E8EE]"
                      }`}
                    >
                      {GROUP_SHORT_LABELS[group.slug] ?? group.name}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Scrollable categorized light list */}
          <div className="min-h-0 flex-1 overflow-y-auto px-4 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
            {filteredGroups.length === 0 ? (
              <div className="py-10 text-center">
                <p className="text-[15px] font-bold text-[#141C2B]">
                  No categories match &ldquo;{search.trim()}&rdquo;
                </p>
                <p className="mt-1 text-[13px] text-[#64748B]">
                  Try searching for AC, cleaning, car wash, or moving.
                </p>
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="mt-4 inline-flex min-h-[38px] cursor-pointer items-center rounded-full border border-[#DCE1E8] bg-white px-4 text-[13px] font-semibold text-[#141C2B] hover:border-[#EC4E14] hover:text-[#EC4E14]"
                >
                  Show all categories
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredGroups.map((group) => (
                  <div key={group.slug}>
                    <p className="mb-1.5 px-2 text-[11.5px] font-bold tracking-[0.04em] text-[#64748B] uppercase">
                      {group.name}
                    </p>
                    <ul className="overflow-hidden rounded-2xl border border-black/[0.06] bg-white divide-y divide-[#F0F2F5]">
                      {group.categories.map((category) => {
                        const isSelected = value === category;
                        return (
                          <li key={category}>
                            <button
                              type="button"
                              onClick={() => handleSelect(category)}
                              aria-pressed={isSelected}
                              className={`flex min-h-[54px] w-full cursor-pointer items-center justify-between gap-3 px-3 py-2 text-left transition-colors duration-150 active:scale-[0.99] ${
                                isSelected
                                  ? "bg-[#FFF5EE]"
                                  : "hover:bg-[#F7F8FA]"
                              }`}
                            >
                              <span className="flex min-w-0 items-center gap-3">
                                <ServiceIcon
                                  category={category}
                                  categoryGroup={group.name}
                                  size="sm"
                                  className="h-9 w-9 rounded-[10px]"
                                />
                                <span
                                  className={`truncate text-[14.5px] ${
                                    isSelected
                                      ? "font-bold text-[#C2410C]"
                                      : "font-semibold text-[#141C2B]"
                                  }`}
                                >
                                  {category}
                                </span>
                              </span>

                              <span
                                aria-hidden="true"
                                className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-all duration-150 ${
                                  isSelected
                                    ? "bg-[#EC4E14] text-white"
                                    : "border border-[#CBD5E1] bg-white"
                                }`}
                              >
                                {isSelected && <CheckIcon className="h-3.5 w-3.5" />}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            <p className="sr-only" aria-live="polite">
              {totalMatches} categories available
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}
