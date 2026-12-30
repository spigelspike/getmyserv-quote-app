"use client";

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";
import {
  CATEGORY_GROUPS,
  formatAed,
  formatQuoteCount,
  formatRelativeTime,
  getGroupForCategory,
  type CategoryGroup,
  type RequestItem,
} from "@/lib/api";
import {
  AlertCircleIcon,
  ArrowRightIcon,
  CategoryGroupIcon,
  ChevronRightIcon,
  CloseIcon,
  MapPinIcon,
  PlusIcon,
  SearchIcon,
  SlidersIcon,
} from "./CategoryIcon";
import { CategoryStrip } from "./CategoryStrip";
import { DesktopHero } from "./DesktopHero";
import { FilterSheet, type QuoteStatusFilter } from "./FilterSheet";
import { HubQuoteCard } from "./HubQuoteCard";
import { MobileHero } from "./MobileHero";
import { ServiceIcon } from "./ServiceIcon";

export type { QuoteStatusFilter } from "./FilterSheet";

export interface CategoryHubProps {
  requests: RequestItem[];
  savedIds: number[];
  isLoading: boolean;
  errorMessage: string | null;
  searchQuery: string;
  selectedCity: string;
  quoteStatus: QuoteStatusFilter;
  onSearchChange: (q: string) => void;
  onCityChange: (city: string) => void;
  onQuoteStatusChange: (status: QuoteStatusFilter) => void;
  onSelectGroup: (group: CategoryGroup) => void;
  onBrowseAll: () => void;
  onSelectRequest: (req: RequestItem) => void;
  onToggleSave: (requestId: number) => void;
  onOpenPostModal: () => void;
  onRequestCreated?: (created: RequestItem) => void;
  onReplayGuide: () => void;
  onRetry: () => void;
  nowMs: number | null;
}

const QUOTE_STATUS_LABELS: Record<Exclude<QuoteStatusFilter, "all">, string> = {
  quoted: "Has quotes",
  open: "Open only",
};

function sortByNewest(items: RequestItem[]): RequestItem[] {
  return [...items].sort((a, b) => {
    const timeA = Date.parse(a.createdAt);
    const timeB = Date.parse(b.createdAt);
    const validA = Number.isNaN(timeA) ? 0 : timeA;
    const validB = Number.isNaN(timeB) ? 0 : timeB;
    if (validB !== validA) return validB - validA;
    return b.id - a.id;
  });
}

function resolveRequestGroup(req: RequestItem): string {
  if (
    req.categoryGroup &&
    CATEGORY_GROUPS.some((g) => g.name === req.categoryGroup)
  ) {
    return req.categoryGroup;
  }
  return getGroupForCategory(req.category) ?? req.categoryGroup;
}

function matchesQuoteStatus(
  req: RequestItem,
  quoteStatus: QuoteStatusFilter
): boolean {
  if (quoteStatus === "quoted") return req.quoteCount > 0;
  if (quoteStatus === "open") return req.quoteCount === 0;
  return true;
}

function BookmarkIcon({
  filled,
  className = "h-[18px] w-[18px]",
}: {
  filled: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M6.5 4.75A1.75 1.75 0 0 1 8.25 3h7.5a1.75 1.75 0 0 1 1.75 1.75v15.44a.55.55 0 0 1-.86.45L12 17.25l-4.64 3.39a.55.55 0 0 1-.86-.45V4.75Z" />
    </svg>
  );
}

function QuoteStatusPill({ quoteCount }: { quoteCount: number }) {
  if (quoteCount > 0) {
    return (
      <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full bg-[#E7F6EC] px-2 py-0.5 text-[11.5px] font-semibold tabular-nums text-[#17703D]">
        {formatQuoteCount(quoteCount)}
      </span>
    );
  }
  return (
    <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full bg-[#F1F5F9] px-2 py-0.5 text-[11.5px] font-semibold text-[#64748B]">
      Open
    </span>
  );
}

function RequestListRow({
  request,
  isSaved,
  onSelect,
  onToggleSave,
  showExtraMeta = false,
  nowMs = null,
}: {
  request: RequestItem;
  isSaved: boolean;
  onSelect: (req: RequestItem) => void;
  onToggleSave: (requestId: number) => void;
  showExtraMeta?: boolean;
  nowMs?: number | null;
}) {
  const relativeTime =
    showExtraMeta && nowMs !== null
      ? formatRelativeTime(request.createdAt, nowMs)
      : "";

  return (
    <li className="relative bg-white transition-colors duration-150 hover:bg-[#FAFBFD] lg:flex lg:items-center lg:gap-1.5 lg:pr-3">
      <button
        type="button"
        onClick={() => onSelect(request)}
        className="group flex w-full min-w-0 cursor-pointer items-center gap-3.5 px-4 py-3.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#EC4E14] lg:flex-1 lg:gap-4 lg:px-5 lg:py-4"
      >
        <ServiceIcon
          title={request.title}
          category={request.category}
          categoryGroup={request.categoryGroup}
          size="md"
        />

        {/* Mobile (< lg): stacked 2-line spec with top-right bookmark & bottom-right AED */}
        <div className="min-w-0 flex-1 lg:hidden">
          <div className="flex items-start justify-between gap-2 pr-8">
            <span className="truncate text-[15px] leading-[1.28] font-bold tracking-[-0.015em] text-[#141C2B] transition-colors group-hover:text-[#D4420E]">
              {request.title}
            </span>
          </div>

          <div className="mt-1.5 flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <span className="inline-flex min-w-0 items-center gap-1 text-[12.5px] font-medium text-[#64748B]">
                <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-[#94A3B8]" />
                <span className="truncate">{request.city}</span>
              </span>
              <QuoteStatusPill quoteCount={request.quoteCount} />
            </div>
            <span className="shrink-0 whitespace-nowrap text-[14.5px] font-extrabold tabular-nums tracking-[-0.015em] text-[#141C2B]">
              {formatAed(request.budgetAed)}
            </span>
          </div>
        </div>

        {/* Desktop (lg+): crisp horizontal alignment matching reference */}
        <div className="hidden min-w-0 flex-1 items-center gap-4 lg:flex">
          <div className="min-w-0 flex-1">
            <div className="truncate text-[15px] leading-[1.3] font-bold tracking-[-0.015em] text-[#141C2B] transition-colors group-hover:text-[#D4420E]">
              {request.title}
            </div>
            <div className="mt-1 flex items-center gap-2 text-[12.5px] font-medium text-[#64748B]">
              <span className="inline-flex min-w-0 items-center gap-1">
                <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-[#94A3B8]" />
                <span className="truncate">{request.city}</span>
              </span>
              {showExtraMeta ? (
                <>
                  <span aria-hidden="true" className="text-[#CBD5E1]">
                    ·
                  </span>
                  <span className="truncate text-[#64748B]">
                    {request.category}
                  </span>
                </>
              ) : null}
              {relativeTime ? (
                <>
                  <span aria-hidden="true" className="text-[#CBD5E1]">
                    ·
                  </span>
                  <time
                    dateTime={request.createdAt}
                    className="shrink-0 text-[#64748B]"
                  >
                    {relativeTime}
                  </time>
                </>
              ) : null}
            </div>
          </div>

          <QuoteStatusPill quoteCount={request.quoteCount} />

          <span className="w-[88px] shrink-0 text-right text-[14.5px] font-extrabold whitespace-nowrap tabular-nums tracking-[-0.015em] text-[#141C2B]">
            {formatAed(request.budgetAed)}
          </span>
        </div>
      </button>

      {/* Bookmark toggle: absolute top-right on mobile, clean inline right column on desktop */}
      <button
        type="button"
        aria-pressed={isSaved}
        aria-label={isSaved ? "Remove saved request" : "Save request"}
        onClick={(e) => {
          e.stopPropagation();
          onToggleSave(request.id);
        }}
        className={`absolute top-2.5 right-2.5 z-10 inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full transition-all duration-150 hover:bg-[#F1F5F9] active:scale-90 lg:static lg:h-9 lg:w-9 ${
          isSaved ? "text-[#EC4E14]" : "text-[#94A3B8] hover:text-[#475569]"
        }`}
      >
        <BookmarkIcon filled={isSaved} className="h-[17px] w-[17px]" />
      </button>
    </li>
  );
}

function RequestListSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div
      className="divide-y divide-[#EFEEEA] overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04)]"
      aria-busy="true"
      aria-label="Loading open requests"
    >
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="skeleton-shimmer flex items-center gap-3.5 px-4 py-3.5 lg:gap-4 lg:px-5 lg:py-4"
        >
          <span className="h-[52px] w-[52px] shrink-0 rounded-[14px] bg-[#F1F5F9]" />
          <div className="min-w-0 flex-1 space-y-2">
            <div className="h-4 w-4/5 max-w-[260px] rounded-md bg-[#E2E8F0]" />
            <div className="h-3.5 w-2/5 max-w-[140px] rounded-md bg-[#F1F5F9]" />
          </div>
          <div className="flex shrink-0 items-center gap-2.5">
            <span className="hidden h-5 w-16 rounded-full bg-[#E7F6EC] lg:inline-block" />
            <span className="h-4 w-16 rounded-md bg-[#E2E8F0]" />
            <span className="hidden h-5 w-5 rounded-md bg-[#F1F5F9] lg:inline-block" />
          </div>
        </div>
      ))}
    </div>
  );
}

function ErrorStateCard({
  errorMessage,
  onRetry,
}: {
  errorMessage: string;
  onRetry: () => void;
}) {
  return (
    <div className="flex flex-col items-start gap-3 rounded-2xl border border-[#F3CACA] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-2.5 text-[14px] font-medium text-[#C53030]">
        <AlertCircleIcon className="mt-0.5 h-[18px] w-[18px] shrink-0" />
        <span>{errorMessage}</span>
      </div>
      <button
        type="button"
        onClick={onRetry}
        className="min-h-[40px] shrink-0 cursor-pointer rounded-full border border-black/[0.12] bg-white px-5 text-[13.5px] font-semibold text-[#141C2B] transition-colors hover:bg-[#F4F5F7]"
      >
        Try again
      </button>
    </div>
  );
}

export function CategoryHub({
  requests,
  savedIds,
  isLoading,
  errorMessage,
  searchQuery,
  selectedCity,
  quoteStatus,
  onSearchChange,
  onCityChange,
  onQuoteStatusChange,
  onSelectGroup,
  onBrowseAll,
  onSelectRequest,
  onToggleSave,
  onOpenPostModal,
  onRequestCreated,
  onReplayGuide,
  onRetry,
  nowMs,
}: CategoryHubProps): React.JSX.Element {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isSearchStuck, setIsSearchStuck] = useState(false);

  const mobileSearchInputId = useId();
  const openRequestsHeadingId = useId();
  const matchingCategoriesHeadingId = useId();
  const matchingRequestsHeadingId = useId();

  const mobileSearchInputRef = useRef<HTMLInputElement>(null);
  const stickySentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sentinel = stickySentinelRef.current;
    if (!sentinel || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setIsSearchStuck(
          !entry.isIntersecting && entry.boundingClientRect.top < 0
        );
      },
      { threshold: 0 }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  const savedIdSet = useMemo(() => new Set(savedIds), [savedIds]);

  const trimmedQuery = searchQuery.trim();
  const normalizedQuery = trimmedQuery.toLowerCase();
  const isSearching = normalizedQuery.length > 0;
  const isCityFiltered = selectedCity !== "" && selectedCity !== "All";
  const isStatusFiltered = quoteStatus !== "all";
  const hasActiveFilters = isCityFiltered || isStatusFiltered;

  const filteredForCounts = useMemo(() => {
    return requests.filter((req) => {
      if (isCityFiltered && req.city !== selectedCity) return false;
      if (!matchesQuoteStatus(req, quoteStatus)) return false;
      return true;
    });
  }, [isCityFiltered, quoteStatus, requests, selectedCity]);

  const { countsByGroup, sortedFilteredRequests, openRequests } =
    useMemo(() => {
      const counts = new Map<string, number>();
      for (const req of filteredForCounts) {
        const groupName = resolveRequestGroup(req);
        counts.set(groupName, (counts.get(groupName) ?? 0) + 1);
      }
      const sorted = sortByNewest(filteredForCounts);
      return {
        countsByGroup: counts,
        sortedFilteredRequests: sorted,
        openRequests: sorted.slice(0, 6),
      };
    }, [filteredForCounts]);

  const { matchingGroups, matchingRequests } = useMemo(() => {
    if (!normalizedQuery) {
      return {
        matchingGroups: [] as Array<{
          group: (typeof CATEGORY_GROUPS)[number];
          matchedCategories: string[];
        }>,
        matchingRequests: [] as RequestItem[],
      };
    }

    const groups: Array<{
      group: (typeof CATEGORY_GROUPS)[number];
      matchedCategories: string[];
    }> = [];

    for (const group of CATEGORY_GROUPS) {
      const groupMatches =
        group.name.toLowerCase().includes(normalizedQuery) ||
        group.tagline.toLowerCase().includes(normalizedQuery);
      const matchedCategories: string[] = group.categories.filter((cat) =>
        cat.toLowerCase().includes(normalizedQuery)
      );
      if (groupMatches || matchedCategories.length > 0) {
        groups.push({ group, matchedCategories });
      }
    }

    const matchedReqs = sortedFilteredRequests.filter((req) => {
      const groupName = resolveRequestGroup(req);
      return (
        req.title.toLowerCase().includes(normalizedQuery) ||
        req.category.toLowerCase().includes(normalizedQuery) ||
        groupName.toLowerCase().includes(normalizedQuery) ||
        req.city.toLowerCase().includes(normalizedQuery)
      );
    });

    return {
      matchingGroups: groups,
      matchingRequests: matchedReqs,
    };
  }, [normalizedQuery, sortedFilteredRequests]);

  const handleClearSearch = () => {
    onSearchChange("");
    if (
      mobileSearchInputRef.current &&
      mobileSearchInputRef.current.offsetParent !== null
    ) {
      mobileSearchInputRef.current.focus();
    }
  };

  const handleResetFilters = () => {
    onCityChange("All");
    onQuoteStatusChange("all");
  };

  const handleMobileSearchSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!trimmedQuery) {
      mobileSearchInputRef.current?.focus();
    }
  };

  const handleHubCreate = (created: RequestItem) => {
    if (onRequestCreated) {
      onRequestCreated(created);
    } else {
      onRetry();
    }
  };

  const activeStatusLabel = isStatusFiltered
    ? QUOTE_STATUS_LABELS[quoteStatus]
    : null;
  const openCount = sortedFilteredRequests.length;
  const showOpenCount = !isLoading || requests.length > 0;

  return (
    <div className="bg-[#F4F5F7]">
      {/* A. Mobile Top (< lg): Time-of-day hero + sticky search bar + white category strip */}
      <div className="lg:hidden">
        <MobileHero
          selectedCity={selectedCity}
          onCityChange={onCityChange}
          onReplayGuide={onReplayGuide}
        />

        {/* 1px sentinel triggers sticky frosted background cleanly once scrolled past hero */}
        <div ref={stickySentinelRef} aria-hidden="true" className="h-px w-full" />
      </div>

      <search
        aria-label="Search services and requests"
        className={`sticky top-0 z-20 -mt-[34px] block px-4 py-2.5 transition-colors duration-200 lg:hidden ${
          isSearchStuck
            ? "border-b border-black/[0.06] bg-white/95 backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <form
          onSubmit={handleMobileSearchSubmit}
          className="flex min-h-[50px] items-center rounded-2xl border border-black/[0.06] bg-white shadow-[0_6px_24px_rgba(15,23,42,0.10)] transition-shadow focus-within:border-[#EC4E14]/55 focus-within:ring-2 focus-within:ring-[#EC4E14]/15"
        >
          <label htmlFor={mobileSearchInputId} className="visually-hidden">
            Search services and requests
          </label>
          <SearchIcon className="ml-4 h-[18px] w-[18px] shrink-0 text-[#64748B]" />
          <input
            ref={mobileSearchInputRef}
            id={mobileSearchInputId}
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape" && searchQuery.length > 0) {
                e.preventDefault();
                onSearchChange("");
              }
            }}
            placeholder="Search AC repair, moving..."
            autoComplete="off"
            className="min-h-[50px] min-w-0 flex-1 bg-transparent px-3 text-[max(1rem,1em)] font-medium text-[#141C2B] placeholder:text-[#64748B] focus:outline-none focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          {searchQuery.length > 0 ? (
            <button
              type="button"
              onClick={handleClearSearch}
              aria-label="Clear search"
              className="mr-1 inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl text-[#64748B] transition-colors hover:bg-[#F1F5F9] hover:text-[#141C2B]"
            >
              <CloseIcon className="h-[17px] w-[17px]" />
            </button>
          ) : null}

          <span
            aria-hidden="true"
            className="h-6 w-px shrink-0 bg-black/[0.08]"
          />

          <button
            type="button"
            onClick={() => setIsFilterOpen(true)}
            aria-label={
              hasActiveFilters ? "Open filters (active)" : "Open filters"
            }
            aria-haspopup="dialog"
            className="relative mr-1 inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl text-[#141C2B] transition-colors hover:bg-[#F1F5F9] active:scale-95"
          >
            <SlidersIcon className="h-[19px] w-[19px]" />
            {hasActiveFilters ? (
              <span
                aria-hidden="true"
                className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-[#EC4E14] ring-2 ring-white"
              />
            ) : null}
          </button>
        </form>
      </search>

      {!isSearching ? (
        <div className="border-b border-black/[0.05] bg-white px-4 pt-3 pb-4 lg:hidden">
          <CategoryStrip
            id="hub-categories-mobile"
            requests={filteredForCounts}
            onSelectGroup={onSelectGroup}
          />
        </div>
      ) : null}

      {/* B. Desktop Top (lg+): Full-width time-of-day hero + crisp white 6-across category strip */}
      <DesktopHero
        searchQuery={searchQuery}
        selectedCity={selectedCity}
        hasActiveFilters={hasActiveFilters}
        onSearchChange={onSearchChange}
        onCityChange={onCityChange}
        onOpenFilters={() => setIsFilterOpen(true)}
        onSubmitSearch={() => {
          /* instant filtering is already live */
        }}
      />

      {!isSearching ? (
        <div className="hidden border-b border-black/[0.06] bg-white lg:block">
          <div className="mx-auto max-w-[1140px] px-8 py-3">
            <CategoryStrip
              id="hub-categories-desktop"
              requests={filteredForCounts}
              onSelectGroup={onSelectGroup}
            />
          </div>
        </div>
      ) : null}

      {/* Polite live announcement for search & filter changes */}
      <p className="visually-hidden" aria-live="polite">
        {isSearching
          ? `${matchingGroups.length} ${
              matchingGroups.length === 1 ? "category" : "categories"
            } and ${matchingRequests.length} ${
              matchingRequests.length === 1 ? "request" : "requests"
            } matching ${trimmedQuery}${
              isCityFiltered ? ` in ${selectedCity}` : ""
            }${activeStatusLabel ? ` (${activeStatusLabel})` : ""}`
          : hasActiveFilters
            ? `Showing ${sortedFilteredRequests.length} ${
                sortedFilteredRequests.length === 1 ? "request" : "requests"
              }${isCityFiltered ? ` in ${selectedCity}` : ""}${
                activeStatusLabel ? ` (${activeStatusLabel})` : ""
              }`
            : ""}
      </p>

      {/* C. Main Hub Content on calm #F4F5F7 neutral canvas */}
      <div className="bg-[#F4F5F7]">
        <div className="mx-auto max-w-[1140px] px-4 pt-4 pb-28 sm:px-6 lg:px-8 lg:py-7">
          {isSearching ? (
            /* Instant Search Results Mode */
            <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_370px] lg:items-start lg:gap-7">
              <div className="min-w-0">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-[14px] font-medium text-[#64748B]">
                    Results for{" "}
                    <span className="font-bold text-[#141C2B]">
                      &ldquo;{trimmedQuery}&rdquo;
                    </span>
                    {isCityFiltered ? (
                      <span>
                        {" "}
                        in{" "}
                        <span className="font-semibold text-[#141C2B]">
                          {selectedCity}
                        </span>
                      </span>
                    ) : null}
                    {activeStatusLabel ? (
                      <span className="ml-2 inline-flex items-center rounded-full bg-[#FFF0E8] px-2.5 py-0.5 text-[12px] font-semibold text-[#C9410E]">
                        {activeStatusLabel}
                      </span>
                    ) : null}
                  </p>

                  <div className="flex flex-wrap items-center gap-2">
                    {hasActiveFilters ? (
                      <button
                        type="button"
                        onClick={handleResetFilters}
                        className="inline-flex min-h-[36px] cursor-pointer items-center rounded-full border border-black/[0.1] bg-white px-3.5 text-[13px] font-semibold text-[#141C2B] transition-colors hover:bg-[#F8FAFC]"
                      >
                        Reset filters
                      </button>
                    ) : null}
                    <button
                      type="button"
                      onClick={handleClearSearch}
                      className="inline-flex min-h-[36px] cursor-pointer items-center rounded-full border border-black/[0.1] bg-white px-3.5 text-[13px] font-semibold text-[#141C2B] transition-colors hover:bg-[#F8FAFC]"
                    >
                      Clear search
                    </button>
                  </div>
                </div>

                {matchingGroups.length > 0 ? (
                  <section
                    aria-labelledby={matchingCategoriesHeadingId}
                    className="mb-7"
                  >
                    <h2
                      id={matchingCategoriesHeadingId}
                      className="mb-3 text-[17px] font-bold tracking-[-0.02em] text-[#141C2B]"
                    >
                      Matching categories
                    </h2>
                    <ul
                      role="list"
                      className="grid grid-cols-1 gap-3 sm:grid-cols-2"
                    >
                      {matchingGroups.map(({ group, matchedCategories }) => {
                        const groupCount = countsByGroup.get(group.name) ?? 0;
                        return (
                          <li key={group.name}>
                            <button
                              type="button"
                              onClick={() => onSelectGroup(group.name)}
                              className="group flex h-full w-full cursor-pointer items-center gap-3.5 rounded-2xl border border-black/[0.06] bg-white p-4 text-left shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-all duration-150 hover:border-black/[0.14] hover:shadow-[0_6px_18px_rgba(15,23,42,0.06)]"
                            >
                              <CategoryGroupIcon group={group.name} size="md" />
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="truncate text-[15px] font-bold tracking-[-0.015em] text-[#141C2B] transition-colors group-hover:text-[#D4420E]">
                                    {group.name}
                                  </span>
                                  <ChevronRightIcon className="h-4 w-4 shrink-0 text-[#94A3B8] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#EC4E14]" />
                                </div>
                                <p className="mt-0.5 truncate text-[12.5px] text-[#64748B]">
                                  {matchedCategories.length > 0
                                    ? matchedCategories.join(" · ")
                                    : group.tagline}
                                </p>
                                {groupCount > 0 ? (
                                  <p className="mt-1 text-[12px] font-semibold tabular-nums text-[#64748B]">
                                    {groupCount === 1
                                      ? "1 live request"
                                      : `${groupCount} live requests`}
                                  </p>
                                ) : null}
                              </div>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                ) : null}

                <section aria-labelledby={matchingRequestsHeadingId}>
                  <div className="mb-3 flex items-center gap-2">
                    <h2
                      id={matchingRequestsHeadingId}
                      className="text-[18px] font-bold tracking-[-0.02em] text-[#141C2B]"
                    >
                      Matching requests
                    </h2>
                    {!isLoading && matchingRequests.length > 0 ? (
                      <span className="rounded-full bg-[#E6E8EC] px-2 py-0.5 text-[12.5px] font-semibold tabular-nums text-[#475569]">
                        {matchingRequests.length}
                      </span>
                    ) : null}
                  </div>

                  {isLoading && requests.length === 0 ? (
                    <RequestListSkeleton count={4} />
                  ) : errorMessage && requests.length === 0 ? (
                    <ErrorStateCard
                      errorMessage={errorMessage}
                      onRetry={onRetry}
                    />
                  ) : matchingRequests.length > 0 ? (
                    <ul
                      role="list"
                      className="divide-y divide-[#EFEEEA] overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04)]"
                    >
                      {matchingRequests.map((req) => (
                        <RequestListRow
                          key={req.id}
                          request={req}
                          isSaved={savedIdSet.has(req.id)}
                          onSelect={onSelectRequest}
                          onToggleSave={onToggleSave}
                          showExtraMeta
                          nowMs={nowMs}
                        />
                      ))}
                    </ul>
                  ) : matchingGroups.length === 0 ? (
                    <div className="rounded-2xl border border-black/[0.06] bg-white px-6 py-10 text-center shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
                      <h3 className="text-[18px] font-bold tracking-[-0.02em] text-[#141C2B]">
                        No matches for &ldquo;{trimmedQuery}&rdquo;
                        {isCityFiltered ? ` in ${selectedCity}` : ""}
                      </h3>
                      <p className="mx-auto mt-1.5 max-w-[44ch] text-[14px] text-[#64748B]">
                        {hasActiveFilters
                          ? "Try clearing your filters or searching another service — or post a request so local pros can quote you."
                          : "Try searching for AC, car wash, moving, or laptop — or post a request so local pros can quote you."}
                      </p>
                      <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                        {hasActiveFilters ? (
                          <button
                            type="button"
                            onClick={handleResetFilters}
                            className="min-h-[40px] cursor-pointer rounded-full border border-black/[0.12] bg-white px-5 text-[13.5px] font-semibold text-[#141C2B] transition-colors hover:bg-[#F8FAFC]"
                          >
                            Reset filters
                          </button>
                        ) : null}
                        <button
                          type="button"
                          onClick={handleClearSearch}
                          className="min-h-[40px] cursor-pointer rounded-full border border-black/[0.12] bg-white px-5 text-[13.5px] font-semibold text-[#141C2B] transition-colors hover:bg-[#F8FAFC]"
                        >
                          Clear search
                        </button>
                        <button
                          type="button"
                          onClick={onOpenPostModal}
                          className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full bg-[#EC4E14] px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#D4420E]"
                        >
                          <PlusIcon className="h-4 w-4" />
                          <span>Post a request</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-black/[0.06] bg-white px-5 py-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)] sm:flex-row sm:items-center">
                      <p className="text-[14px] text-[#64748B]">
                        No live requests match &ldquo;{trimmedQuery}&rdquo;
                        {isCityFiltered ? ` in ${selectedCity}` : ""} yet.
                        Explore a category above or post yours to get quotes.
                      </p>
                      <div className="flex shrink-0 flex-wrap items-center gap-2">
                        {hasActiveFilters ? (
                          <button
                            type="button"
                            onClick={handleResetFilters}
                            className="min-h-[38px] cursor-pointer rounded-full border border-black/[0.12] bg-white px-4 text-[13px] font-semibold text-[#141C2B] transition-colors hover:bg-[#F8FAFC]"
                          >
                            Reset filters
                          </button>
                        ) : null}
                        <button
                          type="button"
                          onClick={onOpenPostModal}
                          className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full bg-[#EC4E14] px-4 text-[13px] font-semibold text-white transition-colors hover:bg-[#D4420E]"
                        >
                          <PlusIcon className="h-4 w-4" />
                          <span>Post a request</span>
                        </button>
                      </div>
                    </div>
                  )}
                </section>
              </div>

              <aside className="hidden lg:sticky lg:top-[84px] lg:block">
                <HubQuoteCard onSuccess={handleHubCreate} />
              </aside>
            </div>
          ) : (
            /* Default Hub Mode: Stacked on mobile, crisp 2-col with inline HubQuoteCard on desktop */
            <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_370px] lg:items-start lg:gap-7">
              <section
                aria-labelledby={openRequestsHeadingId}
                className="min-w-0"
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
                    <h2
                      id={openRequestsHeadingId}
                      className="text-[19px] font-extrabold tracking-[-0.025em] text-[#141C2B] lg:text-[21px]"
                    >
                      Open requests
                    </h2>

                    {showOpenCount ? (
                      <span className="rounded-full bg-[#E6E8EC] px-2 py-0.5 text-[12.5px] font-semibold tabular-nums text-[#475569]">
                        {openCount}
                      </span>
                    ) : null}

                    {isCityFiltered ? (
                      <span className="text-[13px] font-medium text-[#64748B]">
                        · {selectedCity}
                      </span>
                    ) : null}

                    {activeStatusLabel ? (
                      <button
                        type="button"
                        onClick={() => onQuoteStatusChange("all")}
                        aria-label={`Clear ${activeStatusLabel} filter`}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#FFF0E8] px-2.5 py-0.5 text-[12px] font-semibold text-[#C9410E] transition-colors hover:bg-[#FDE6DA]"
                      >
                        <span>{activeStatusLabel}</span>
                        <CloseIcon className="h-3 w-3" />
                      </button>
                    ) : null}
                  </div>

                  <button
                    type="button"
                    onClick={onBrowseAll}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1 text-[13.5px] font-semibold text-[#EC4E14] transition-colors hover:text-[#D4420E]"
                  >
                    <span className="lg:hidden">See all</span>
                    <span className="hidden lg:inline">View all</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </button>
                </div>

                {isLoading && requests.length === 0 ? (
                  <RequestListSkeleton count={6} />
                ) : errorMessage && requests.length === 0 ? (
                  <ErrorStateCard
                    errorMessage={errorMessage}
                    onRetry={onRetry}
                  />
                ) : openRequests.length === 0 ? (
                  <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-black/[0.06] bg-white px-5 py-6 shadow-[0_1px_3px_rgba(15,23,42,0.04)] sm:flex-row sm:items-center">
                    <div>
                      <h3 className="text-[15.5px] font-bold tracking-[-0.015em] text-[#141C2B]">
                        {hasActiveFilters
                          ? "No matching requests"
                          : "No requests posted yet"}
                      </h3>
                      <p className="mt-1 text-[14px] text-[#64748B]">
                        {hasActiveFilters
                          ? "Try resetting your filters or be the first to post a matching request."
                          : "Be the first to ask for quotes across the UAE."}
                      </p>
                    </div>
                    <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                      {hasActiveFilters ? (
                        <button
                          type="button"
                          onClick={handleResetFilters}
                          className="min-h-[40px] cursor-pointer rounded-full border border-black/[0.12] bg-white px-4 text-[13.5px] font-semibold text-[#141C2B] transition-colors hover:bg-[#F8FAFC]"
                        >
                          Reset filters
                        </button>
                      ) : null}
                      <button
                        type="button"
                        onClick={onOpenPostModal}
                        className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full bg-[#EC4E14] px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#D4420E]"
                      >
                        <PlusIcon className="h-4 w-4" />
                        <span>Post a request</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <ul
                    role="list"
                    className="divide-y divide-[#EFEEEA] overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04)]"
                  >
                    {openRequests.map((req) => (
                      <RequestListRow
                        key={req.id}
                        request={req}
                        isSaved={savedIdSet.has(req.id)}
                        onSelect={onSelectRequest}
                        onToggleSave={onToggleSave}
                      />
                    ))}
                  </ul>
                )}
              </section>

              {/* Desktop inline sticky quote form card */}
              <aside className="hidden lg:sticky lg:top-[84px] lg:block">
                <HubQuoteCard onSuccess={handleHubCreate} />
              </aside>
            </div>
          )}
        </div>
      </div>

      <FilterSheet
        open={isFilterOpen}
        selectedCity={selectedCity}
        quoteStatus={quoteStatus}
        onCityChange={onCityChange}
        onQuoteStatusChange={onQuoteStatusChange}
        onReset={handleResetFilters}
        onClose={() => setIsFilterOpen(false)}
      />
    </div>
  );
}
