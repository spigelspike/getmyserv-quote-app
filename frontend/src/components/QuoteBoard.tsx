"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import {
  CATEGORY_GROUPS,
  fetchRequests,
  getCategoriesForGroup,
  getGroupForCategory,
  type RequestItem,
} from "@/lib/api";
import { DesktopTopNav, MobileBottomNav, type NavTab } from "./AppNav";
import { CategoryHub, type QuoteStatusFilter } from "./CategoryHub";
import {
  AlertCircleIcon,
  ArrowLeftIcon,
  CheckCircleIcon,
  ChevronDownIcon,
  CloseIcon,
  PlusIcon,
  SlidersIcon,
} from "./CategoryIcon";
import { MobileQuoteSheet } from "./MobileQuoteSheet";
import { ONBOARDING_STORAGE_KEY, OnboardingModal } from "./OnboardingModal";
import { ProfileView, type HeroTimePreference } from "./ProfileView";
import { BookmarkIcon, RequestCard } from "./RequestCard";
import { RequestDetailDialog } from "./RequestDetailDialog";
import { RequestForm } from "./RequestForm";

const SAVED_IDS_STORAGE_KEY = "getmyserv_saved_ids";
const PROFILE_NAME_STORAGE_KEY = "getmyserv_profile_name";
const PROFILE_CITY_STORAGE_KEY = "getmyserv_profile_city";

type ViewMode = "hub" | "board" | "saved" | "profile";

interface StatusBanner {
  id: number;
  message: string;
}

function scrollPageToTop() {
  if (typeof window === "undefined") return;
  const prefersReduced = window.matchMedia?.(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  window.scrollTo({
    top: 0,
    behavior: prefersReduced ? "auto" : "smooth",
  });
}

export function QuoteBoard() {
  const filterSelectId = useId();

  const [viewMode, setViewMode] = useState<ViewMode>("hub");
  const [activeGroup, setActiveGroup] = useState<string>("All");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCity, setSelectedCity] = useState<string>("All");
  const [quoteStatus, setQuoteStatus] = useState<QuoteStatusFilter>("all");
  const [savedIds, setSavedIds] = useState<number[]>([]);
  const [displayName, setDisplayName] = useState<string>("Guest User");
  const [heroTimePref, setHeroTimePref] = useState<HeroTimePreference>("auto");

  const [allRequests, setAllRequests] = useState<RequestItem[]>([]);
  const [isLoadingAll, setIsLoadingAll] = useState(true);
  const [errorAll, setErrorAll] = useState<string | null>(null);

  const [boardRequests, setBoardRequests] = useState<RequestItem[]>([]);
  const [isLoadingBoard, setIsLoadingBoard] = useState(false);
  const [errorBoard, setErrorBoard] = useState<string | null>(null);

  const [reloadNonce, setReloadNonce] = useState(0);

  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [activeRequest, setActiveRequest] = useState<RequestItem | null>(null);
  const [banner, setBanner] = useState<StatusBanner | null>(null);
  const [nowMs, setNowMs] = useState<number | null>(null);

  const bannerTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Client-only timestamp, first-visit onboarding, saved bookmarks, and profile hydration
  useEffect(() => {
    const timer = setTimeout(() => {
      setNowMs(Date.now());
      try {
        if (window.localStorage.getItem(ONBOARDING_STORAGE_KEY) !== "1") {
          setIsOnboardingOpen(true);
        }
        const rawSaved = window.localStorage.getItem(SAVED_IDS_STORAGE_KEY);
        if (rawSaved) {
          const parsed: unknown = JSON.parse(rawSaved);
          if (Array.isArray(parsed)) {
            const validIds = Array.from(
              new Set(
                parsed.filter(
                  (id): id is number =>
                    typeof id === "number" && Number.isFinite(id)
                )
              )
            );
            setSavedIds(validIds);
          }
        }
        const storedName = window.localStorage.getItem(PROFILE_NAME_STORAGE_KEY);
        if (storedName && storedName.trim()) {
          setDisplayName(storedName.trim());
        }
        const storedCity = window.localStorage.getItem(PROFILE_CITY_STORAGE_KEY);
        if (storedCity && storedCity.trim()) {
          setSelectedCity(storedCity.trim());
        }
        const urlTime = new URLSearchParams(window.location.search)
          .get("time")
          ?.toLowerCase();
        if (
          urlTime === "morning" ||
          urlTime === "noon" ||
          urlTime === "evening" ||
          urlTime === "night"
        ) {
          setHeroTimePref(urlTime);
        }
      } catch {
        // Ignore storage errors (private mode / restricted contexts)
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Load full list for CategoryHub counts, recent feed, and instant search
  useEffect(() => {
    const controller = new AbortController();

    fetchRequests({ signal: controller.signal })
      .then((items) => {
        setAllRequests(items);
        setErrorAll(null);
        setIsLoadingAll(false);
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setErrorAll(
          error instanceof Error
            ? error.message === "Failed to fetch"
              ? "Could not connect to the GetMyServ API. Please make sure the backend server is running and try again."
              : error.message
            : "Something went wrong while loading service requests."
        );
        setIsLoadingAll(false);
      });

    return () => controller.abort();
  }, [reloadNonce]);

  // Load filtered requests when inside Board view
  useEffect(() => {
    if (viewMode !== "board") return;

    const controller = new AbortController();

    fetchRequests({
      group: activeGroup,
      category: selectedCategory,
      signal: controller.signal,
    })
      .then((items) => {
        setBoardRequests(items);
        setErrorBoard(null);
        setIsLoadingBoard(false);
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setErrorBoard(
          error instanceof Error
            ? error.message === "Failed to fetch"
              ? "Could not connect to the GetMyServ API. Please make sure the backend server is running and try again."
              : error.message
            : "Something went wrong while loading service requests."
        );
        setIsLoadingBoard(false);
      });

    return () => controller.abort();
  }, [viewMode, activeGroup, selectedCategory, reloadNonce]);

  useEffect(() => {
    return () => {
      if (bannerTimerRef.current) {
        clearTimeout(bannerTimerRef.current);
      }
    };
  }, []);

  const showBanner = useCallback((message: string) => {
    if (bannerTimerRef.current) {
      clearTimeout(bannerTimerRef.current);
    }
    setBanner({ id: Date.now(), message });
    bannerTimerRef.current = setTimeout(() => {
      setBanner(null);
    }, 6500);
  }, []);

  const handleCloseOnboarding = useCallback(() => {
    try {
      window.localStorage.setItem(ONBOARDING_STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors
    }
    setIsOnboardingOpen(false);
  }, []);

  const handleOpenOnboarding = useCallback(() => {
    setIsOnboardingOpen(true);
  }, []);

  const handleToggleSave = useCallback((requestId: number) => {
    setSavedIds((prev) => {
      const next = prev.includes(requestId)
        ? prev.filter((id) => id !== requestId)
        : [requestId, ...prev];
      try {
        window.localStorage.setItem(
          SAVED_IDS_STORAGE_KEY,
          JSON.stringify(next)
        );
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const goHomeToHub = useCallback(() => {
    setViewMode("hub");
    scrollPageToTop();
  }, []);

  const handleGoSaved = useCallback(() => {
    setViewMode("saved");
    scrollPageToTop();
  }, []);

  const handleGoProfile = useCallback(() => {
    setViewMode("profile");
    scrollPageToTop();
  }, []);

  const handleCityChange = useCallback((nextCity: string) => {
    setSelectedCity(nextCity);
    try {
      window.localStorage.setItem(PROFILE_CITY_STORAGE_KEY, nextCity);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleUpdateDisplayName = useCallback(
    (name: string) => {
      setDisplayName(name);
      try {
        window.localStorage.setItem(PROFILE_NAME_STORAGE_KEY, name);
      } catch {
        // Ignore storage errors
      }
      showBanner(`Profile name updated to ${name}.`);
    },
    [showBanner]
  );

  const handleHeroTimePrefChange = useCallback(
    (pref: HeroTimePreference) => {
      setHeroTimePref(pref);
      try {
        const url = new URL(window.location.href);
        if (pref === "auto") url.searchParams.delete("time");
        else url.searchParams.set("time", pref);
        window.history.replaceState({}, "", url.toString());
      } catch {
        // Ignore history errors
      }
      showBanner(
        pref === "auto"
          ? "Hero sky set to match your local clock."
          : `Hero sky set to ${pref}.`
      );
    },
    [showBanner]
  );

  const handleSelectGroup = useCallback((groupName: string) => {
    setActiveGroup(groupName);
    setSelectedCategory("All");
    setIsLoadingBoard(true);
    setErrorBoard(null);
    setViewMode("board");
    scrollPageToTop();
  }, []);

  const handleBrowseAll = useCallback(() => {
    if (
      viewMode === "board" &&
      activeGroup === "All" &&
      selectedCategory === "All"
    ) {
      scrollPageToTop();
      return;
    }
    setActiveGroup("All");
    setSelectedCategory("All");
    setIsLoadingBoard(true);
    setErrorBoard(null);
    setViewMode("board");
    scrollPageToTop();
  }, [viewMode, activeGroup, selectedCategory]);

  const handleCategoryChange = useCallback(
    (nextCategory: string) => {
      if (nextCategory === selectedCategory) return;
      setIsLoadingBoard(true);
      setErrorBoard(null);
      setSelectedCategory(nextCategory);
    },
    [selectedCategory]
  );

  const handleRetry = useCallback(() => {
    setIsLoadingAll(true);
    setErrorAll(null);
    if (viewMode === "board") {
      setIsLoadingBoard(true);
      setErrorBoard(null);
    }
    setReloadNonce((n) => n + 1);
  }, [viewMode]);

  const handleRequestSuccess = useCallback(
    (created: RequestItem) => {
      setNowMs(Date.now());
      setErrorAll(null);
      setErrorBoard(null);

      // Keep CategoryHub live counts and feed immediately up to date
      setAllRequests((prev) => [
        created,
        ...prev.filter((item) => item.id !== created.id),
      ]);

      const createdGroup =
        created.categoryGroup || getGroupForCategory(created.category) || "All";

      if (
        viewMode === "hub" ||
        viewMode === "saved" ||
        viewMode === "profile"
      ) {
        showBanner(
          `Your request "${created.title}" is live under ${created.category}.`
        );
        return;
      }

      const matchesGroup = activeGroup === "All" || activeGroup === createdGroup;
      const matchesCategory =
        selectedCategory === "All" || selectedCategory === created.category;

      if (!matchesGroup || !matchesCategory) {
        setBoardRequests((prev) => [
          created,
          ...prev.filter((item) => item.id !== created.id),
        ]);
        setIsLoadingBoard(true);
        setActiveGroup(createdGroup);
        setSelectedCategory("All");
        showBanner(
          `Posted under ${created.category} — showing ${createdGroup} so you can see it.`
        );
      } else {
        setBoardRequests((prev) => [
          created,
          ...prev.filter((item) => item.id !== created.id),
        ]);
        showBanner(`Your request "${created.title}" is live.`);
      }
    },
    [viewMode, activeGroup, selectedCategory, showBanner]
  );

  const handleQuoteAdded = useCallback(
    (requestId: number, quoteCount: number) => {
      setAllRequests((prev) =>
        prev.map((item) =>
          item.id === requestId ? { ...item, quoteCount } : item
        )
      );
      setBoardRequests((prev) =>
        prev.map((item) =>
          item.id === requestId ? { ...item, quoteCount } : item
        )
      );
      setActiveRequest((prev) =>
        prev && prev.id === requestId ? { ...prev, quoteCount } : prev
      );
    },
    []
  );

  const handleClosePostModal = useCallback(() => {
    setIsPostModalOpen(false);
  }, []);

  const handleCloseDetail = useCallback(() => {
    setActiveRequest(null);
  }, []);

  const handleOpenPostModal = useCallback(() => {
    setIsPostModalOpen(true);
  }, []);

  const savedIdSet = useMemo(() => new Set(savedIds), [savedIds]);

  const savedRequests = useMemo(() => {
    if (savedIds.length === 0 || allRequests.length === 0) return [];
    const byId = new Map(allRequests.map((item) => [item.id, item]));
    return savedIds
      .map((id) => byId.get(id))
      .filter((item): item is RequestItem => item !== undefined);
  }, [savedIds, allRequests]);

  const savedCount = savedRequests.length;

  const activeTab: NavTab =
    viewMode === "hub"
      ? "home"
      : viewMode === "saved"
        ? "saved"
        : viewMode === "profile"
          ? "profile"
          : "requests";

  const activeGroupMeta =
    activeGroup !== "All"
      ? CATEGORY_GROUPS.find((g) => g.name === activeGroup)
      : undefined;

  const groupCategories =
    activeGroup !== "All" ? getCategoriesForGroup(activeGroup) : [];

  const defaultFormCategory =
    selectedCategory !== "All"
      ? selectedCategory
      : groupCategories.length > 0
        ? groupCategories[0]
        : "";

  const countLabel =
    boardRequests.length === 1
      ? "1 request"
      : `${boardRequests.length} requests`;

  return (
    <>
      {/* Desktop top navigation bar (hidden on mobile so hub starts with edge-to-edge hero) */}
      <DesktopTopNav
        activeTab={activeTab}
        requestCount={allRequests.length}
        savedCount={savedCount}
        onGoHome={goHomeToHub}
        onGoRequests={handleBrowseAll}
        onGoSaved={handleGoSaved}
        onOpenPost={handleOpenPostModal}
        onGoProfile={handleGoProfile}
      />

      {/* Dismissible polite success banner (floating on mobile so it never clips under hero) */}
      {banner && (
        <div
          className={`fixed inset-x-0 z-40 px-4 lg:static lg:z-auto lg:mx-auto lg:max-w-[1140px] lg:px-8 lg:pt-4 ${
            viewMode === "board" ||
            viewMode === "saved" ||
            viewMode === "profile"
              ? "top-[calc(52px+env(safe-area-inset-top,0px)+0.75rem)]"
              : "top-[max(0.75rem,env(safe-area-inset-top))]"
          }`}
        >
          <div
            key={banner.id}
            role="status"
            aria-live="polite"
            className="banner-enter flex items-center justify-between gap-3 rounded-2xl border border-[#B9E4CC] bg-[#EDF8F2]/95 px-4 py-3 text-[14px] font-medium text-[#1E6B45] shadow-[0_8px_24px_rgba(20,20,19,0.08)] backdrop-blur-md lg:rounded-xl lg:bg-[#EDF8F2] lg:shadow-none lg:backdrop-blur-none"
          >
            <span className="flex items-center gap-2 min-w-0">
              <CheckCircleIcon className="w-4 h-4 shrink-0" />
              <span className="break-words">{banner.message}</span>
            </span>
            <button
              type="button"
              onClick={() => setBanner(null)}
              aria-label="Dismiss notification"
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#1E6B45] hover:bg-[#1E6B45]/10 cursor-pointer"
            >
              <CloseIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {viewMode === "hub" ? (
        <CategoryHub
          requests={allRequests}
          savedIds={savedIds}
          isLoading={isLoadingAll}
          errorMessage={errorAll}
          searchQuery={searchQuery}
          selectedCity={selectedCity}
          quoteStatus={quoteStatus}
          onSearchChange={setSearchQuery}
          onCityChange={handleCityChange}
          onQuoteStatusChange={setQuoteStatus}
          onSelectGroup={handleSelectGroup}
          onBrowseAll={handleBrowseAll}
          onSelectRequest={setActiveRequest}
          onToggleSave={handleToggleSave}
          onOpenPostModal={handleOpenPostModal}
          onRequestCreated={handleRequestSuccess}
          onReplayGuide={handleOpenOnboarding}
          onRetry={handleRetry}
          nowMs={nowMs}
        />
      ) : viewMode === "profile" ? (
        <ProfileView
          displayName={displayName}
          selectedCity={selectedCity}
          requestCount={allRequests.length}
          savedCount={savedCount}
          heroTimePref={heroTimePref}
          onUpdateDisplayName={handleUpdateDisplayName}
          onCityChange={handleCityChange}
          onHeroTimePrefChange={handleHeroTimePrefChange}
          onGoHome={goHomeToHub}
          onGoRequests={handleBrowseAll}
          onGoSaved={handleGoSaved}
          onOpenPost={handleOpenPostModal}
          onReplayGuide={handleOpenOnboarding}
        />
      ) : viewMode === "saved" ? (
        <div className="min-h-dvh bg-[#F4F5F7]">
          {/* Compact iOS-native sticky sub-header for mobile saved view */}
          <div className="lg:hidden sticky top-0 z-20 border-b border-black/[0.07] bg-white/92 pt-[env(safe-area-inset-top)] backdrop-blur-xl">
            <div className="grid h-[52px] grid-cols-[72px_minmax(0,1fr)_72px] items-center gap-2 px-4">
              <button
                type="button"
                onClick={goHomeToHub}
                aria-label="Back to home"
                className="inline-flex min-h-[44px] items-center justify-self-start gap-1 -ml-2 px-2 text-[15px] font-semibold text-[#EC4E14] transition-opacity active:opacity-65 cursor-pointer"
              >
                <ArrowLeftIcon className="h-[18px] w-[18px] shrink-0" />
                <span>Back</span>
              </button>

              <p className="min-w-0 truncate text-center text-[15.5px] font-bold tracking-[-0.02em] text-[#141C2B]">
                Saved
              </p>

              <button
                type="button"
                onClick={handleOpenPostModal}
                aria-label="Post a new request"
                className="inline-flex min-h-[44px] items-center justify-self-end gap-1 -mr-2 px-2 text-[15px] font-semibold text-[#EC4E14] transition-opacity active:opacity-65 cursor-pointer"
              >
                <PlusIcon className="h-[17px] w-[17px] shrink-0" />
                <span>Post</span>
              </button>
            </div>
          </div>

          <main className="mx-auto max-w-[1140px] px-4 pt-5 pb-[calc(6.5rem+env(safe-area-inset-bottom))] sm:px-8 sm:pt-7 lg:pt-8 lg:pb-16">
            <section aria-labelledby="saved-heading" className="min-w-0">
              <button
                type="button"
                onClick={goHomeToHub}
                className="hidden lg:inline-flex mb-3 min-h-[36px] items-center gap-1.5 rounded-lg px-2 -ml-2 text-[14px] font-semibold text-[#535D6E] transition-colors hover:bg-[#E8EBEF]/80 hover:text-[#141C2B] cursor-pointer"
              >
                <ArrowLeftIcon className="w-4 h-4 shrink-0" />
                <span>All categories</span>
              </button>

              <div className="pb-5">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h1
                    id="saved-heading"
                    className="text-[28px] sm:text-[34px] font-extrabold leading-[1.1] tracking-[-0.032em] text-[#141C2B]"
                  >
                    Saved requests
                  </h1>
                  {!isLoadingAll && !errorAll && (
                    <span className="shrink-0 text-[14px] font-medium text-[#687385] tabular-nums">
                      {savedCount === 1 ? "1 saved" : `${savedCount} saved`}
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-[14.5px] leading-[1.45] text-[#535D6E]">
                  Requests you bookmarked for quick comparison and follow-up.
                </p>
              </div>

              {isLoadingAll && savedIds.length > 0 ? (
                <ul
                  aria-label="Loading saved requests"
                  className="overflow-hidden rounded-2xl border border-black/[0.07] bg-white divide-y divide-[#ECEFF3]"
                >
                  {[0, 1, 2].map((idx) => (
                    <li
                      key={idx}
                      className="skeleton-shimmer flex items-center gap-3.5 px-4 py-4 sm:px-5"
                    >
                      <div className="h-[52px] w-[52px] shrink-0 rounded-[14px] bg-[#E8EBEF]" />
                      <div className="min-w-0 flex-1 space-y-2">
                        <div className="h-[18px] w-3/5 max-w-[240px] rounded bg-[#E8EBEF]" />
                        <div className="h-[14px] w-2/5 max-w-[160px] rounded bg-[#F1F3F6]" />
                      </div>
                    </li>
                  ))}
                </ul>
              ) : savedRequests.length === 0 ? (
                <div className="mt-2 rounded-2xl border border-dashed border-[#D5D9E0] bg-white px-6 py-14 text-center">
                  <span
                    aria-hidden="true"
                    className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#FFF0E8] text-[#EC4E14]"
                  >
                    <BookmarkIcon className="h-5 w-5" />
                  </span>
                  <p className="text-[17px] font-bold text-[#141C2B]">
                    No saved requests yet
                  </p>
                  <p className="mx-auto mt-1.5 max-w-[340px] text-[14.5px] leading-[1.45] text-[#535D6E]">
                    Tap the bookmark icon on any request to keep it handy here.
                  </p>
                  <button
                    type="button"
                    onClick={handleBrowseAll}
                    className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#141C2B] px-5 text-[14px] font-bold text-white transition-all duration-150 hover:bg-[#EC4E14] active:scale-[0.98] cursor-pointer"
                  >
                    Browse requests
                  </button>
                </div>
              ) : (
                <ul className="overflow-hidden rounded-2xl border border-black/[0.07] bg-white divide-y divide-[#ECEFF3] shadow-[0_1px_2px_rgba(20,28,43,0.03)]">
                  {savedRequests.map((item) => (
                    <RequestCard
                      key={item.id}
                      request={item}
                      nowMs={nowMs}
                      onSelect={setActiveRequest}
                      isSaved={true}
                      onToggleSave={handleToggleSave}
                    />
                  ))}
                </ul>
              )}
            </section>
          </main>
        </div>
      ) : (
        <div className="min-h-dvh bg-[#F4F5F7]">
          {/* Compact iOS-native sticky sub-header for mobile board view */}
          <div className="lg:hidden sticky top-0 z-20 border-b border-black/[0.07] bg-white/92 pt-[env(safe-area-inset-top)] backdrop-blur-xl">
            <div className="grid h-[52px] grid-cols-[72px_minmax(0,1fr)_72px] items-center gap-2 px-4">
              <button
                type="button"
                onClick={goHomeToHub}
                aria-label="Back to all categories"
                className="inline-flex min-h-[44px] items-center justify-self-start gap-1 -ml-2 px-2 text-[15px] font-semibold text-[#EC4E14] transition-opacity active:opacity-65 cursor-pointer"
              >
                <ArrowLeftIcon className="h-[18px] w-[18px] shrink-0" />
                <span>Back</span>
              </button>

              <p className="min-w-0 truncate text-center text-[15.5px] font-bold tracking-[-0.02em] text-[#141C2B]">
                {activeGroup === "All" ? "Requests" : activeGroup}
              </p>

              <button
                type="button"
                onClick={handleOpenPostModal}
                aria-label="Post a new request"
                className="inline-flex min-h-[44px] items-center justify-self-end gap-1 -mr-2 px-2 text-[15px] font-semibold text-[#EC4E14] transition-opacity active:opacity-65 cursor-pointer"
              >
                <PlusIcon className="h-[17px] w-[17px] shrink-0" />
                <span>Post</span>
              </button>
            </div>
          </div>

          <main className="mx-auto max-w-[1140px] px-4 pt-5 pb-[calc(6.5rem+env(safe-area-inset-bottom))] sm:px-8 sm:pt-7 lg:pt-8 lg:pb-16">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_390px] xl:grid-cols-[minmax(0,1fr)_410px] xl:gap-14">
              {/* Left column: Filtered service requests feed */}
              <section aria-labelledby="requests-heading" className="min-w-0">
                <button
                  type="button"
                  onClick={goHomeToHub}
                  className="hidden lg:inline-flex mb-3 min-h-[36px] items-center gap-1.5 rounded-lg px-2 -ml-2 text-[14px] font-semibold text-[#535D6E] transition-colors hover:bg-[#E8EBEF]/80 hover:text-[#141C2B] cursor-pointer"
                >
                  <ArrowLeftIcon className="w-4 h-4 shrink-0" />
                  <span>All categories</span>
                </button>

                <div className="flex flex-col gap-4 pb-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-5">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h1
                          id="requests-heading"
                          className="text-[28px] sm:text-[34px] font-extrabold leading-[1.1] tracking-[-0.032em] text-[#141C2B]"
                        >
                          {activeGroup === "All"
                            ? "All service requests"
                            : activeGroup}
                        </h1>
                        {!isLoadingBoard && !errorBoard && (
                          <span className="shrink-0 text-[14px] font-medium text-[#687385] tabular-nums">
                            {countLabel}
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 text-[14.5px] leading-[1.45] text-[#535D6E]">
                        {activeGroupMeta
                          ? activeGroupMeta.tagline
                          : "Browse open requests across the UAE or post your own."}
                      </p>
                    </div>

                    {activeGroup === "All" && (
                      <search
                        aria-label="Filter service requests"
                        className="w-full sm:w-auto sm:shrink-0"
                      >
                        <label htmlFor={filterSelectId} className="sr-only">
                          Filter by category
                        </label>
                        <div className="relative w-full sm:w-[230px]">
                          <SlidersIcon className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-[17px] h-[17px] text-[#141C2B]" />
                          <select
                            id={filterSelectId}
                            value={selectedCategory}
                            onChange={(e) =>
                              handleCategoryChange(e.target.value)
                            }
                            className="select-clean min-h-[46px] w-full rounded-[12px] border border-black/[0.09] bg-white pl-10 pr-9 text-[max(1rem,0.9375rem)] sm:text-[14.5px] font-semibold text-[#141C2B] shadow-[0_1px_2px_rgba(20,28,43,0.03)] transition-colors duration-150 hover:border-black/[0.18] cursor-pointer"
                          >
                            <option value="All">All categories</option>
                            {CATEGORY_GROUPS.map((group) => (
                              <optgroup key={group.slug} label={group.name}>
                                {group.categories.map((category) => (
                                  <option key={category} value={category}>
                                    {category}
                                  </option>
                                ))}
                              </optgroup>
                            ))}
                          </select>
                          <ChevronDownIcon className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-[17px] h-[17px] text-[#141C2B]" />
                        </div>
                      </search>
                    )}
                  </div>

                  {/* Horizontally scrollable sub-category chips when inside a group */}
                  {activeGroup !== "All" && groupCategories.length > 0 && (
                    <div
                      role="group"
                      aria-label={`Filter ${activeGroup} sub-categories`}
                      className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 -mx-4 px-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0"
                    >
                      <button
                        type="button"
                        aria-pressed={selectedCategory === "All"}
                        onClick={() => handleCategoryChange("All")}
                        className={`inline-flex min-h-[38px] shrink-0 items-center whitespace-nowrap rounded-full border px-4 text-[13.5px] font-semibold transition-all duration-150 active:scale-[0.97] cursor-pointer ${
                          selectedCategory === "All"
                            ? "border-[#141C2B] bg-[#141C2B] text-white"
                            : "border-black/[0.09] bg-white text-[#535D6E] hover:border-[#EC4E14]/50 hover:text-[#141C2B]"
                        }`}
                      >
                        All
                      </button>
                      {groupCategories.map((category) => {
                        const isSelected = selectedCategory === category;
                        return (
                          <button
                            key={category}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => handleCategoryChange(category)}
                            className={`inline-flex min-h-[38px] shrink-0 items-center whitespace-nowrap rounded-full border px-4 text-[13.5px] font-semibold transition-all duration-150 active:scale-[0.97] cursor-pointer ${
                              isSelected
                                ? "border-[#141C2B] bg-[#141C2B] text-white"
                                : "border-black/[0.09] bg-white text-[#535D6E] hover:border-[#EC4E14]/50 hover:text-[#141C2B]"
                            }`}
                          >
                            {category}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Feed states */}
                {isLoadingBoard ? (
                  <ul
                    aria-label="Loading service requests"
                    className="overflow-hidden rounded-2xl border border-black/[0.07] bg-white divide-y divide-[#ECEFF3]"
                  >
                    {[0, 1, 2, 3, 4].map((idx) => (
                      <li
                        key={idx}
                        className="skeleton-shimmer flex items-center gap-3.5 px-4 py-4 sm:px-5"
                      >
                        <div className="h-[52px] w-[52px] shrink-0 rounded-[14px] bg-[#E8EBEF]" />
                        <div className="min-w-0 flex-1 space-y-2">
                          <div className="h-[18px] w-3/5 max-w-[240px] rounded bg-[#E8EBEF]" />
                          <div className="h-[14px] w-2/5 max-w-[160px] rounded bg-[#F1F3F6]" />
                        </div>
                        <div className="hidden sm:flex shrink-0 items-center gap-3">
                          <div className="h-6 w-20 rounded-full bg-[#E8EBEF]" />
                          <div className="h-[18px] w-20 rounded bg-[#E8EBEF]" />
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : errorBoard ? (
                  <div
                    role="alert"
                    className="mt-2 rounded-2xl border border-[#F3C5C5] bg-[#FDECEC] px-5 py-6"
                  >
                    <div className="flex items-start gap-3">
                      <AlertCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#C53030]" />
                      <div>
                        <h2 className="text-[16px] font-bold text-[#141C2B]">
                          Unable to load requests
                        </h2>
                        <p className="mt-1 text-[14px] leading-[1.5] text-[#535D6E]">
                          {errorBoard}
                        </p>
                        <button
                          type="button"
                          onClick={handleRetry}
                          className="mt-4 inline-flex min-h-[42px] items-center justify-center rounded-xl border border-[#D5D9E0] bg-white px-4 text-[14px] font-bold text-[#141C2B] transition-colors hover:border-[#EC4E14] hover:text-[#EC4E14] cursor-pointer"
                        >
                          Try again
                        </button>
                      </div>
                    </div>
                  </div>
                ) : boardRequests.length === 0 ? (
                  <div className="mt-2 rounded-2xl border border-dashed border-[#D5D9E0] bg-white px-6 py-12 text-center">
                    <p className="text-[17px] font-bold text-[#141C2B]">
                      {selectedCategory !== "All"
                        ? `No ${selectedCategory} requests yet`
                        : activeGroup !== "All"
                          ? `No ${activeGroup} requests yet`
                          : "No service requests yet"}
                    </p>
                    <p className="mt-1.5 text-[14.5px] text-[#535D6E]">
                      {selectedCategory !== "All"
                        ? activeGroup !== "All"
                          ? `Try viewing all requests in ${activeGroup} or post a new one.`
                          : "Try switching back to all categories or post a new request."
                        : "Post the first request to start receiving quotes from local pros."}
                    </p>
                    {selectedCategory !== "All" ? (
                      <button
                        type="button"
                        onClick={() => handleCategoryChange("All")}
                        className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-xl border border-black/[0.09] bg-white px-4 text-[14px] font-bold text-[#141C2B] transition-colors hover:border-[#EC4E14] hover:text-[#EC4E14] cursor-pointer"
                      >
                        {activeGroup !== "All"
                          ? `Show all in ${activeGroup}`
                          : "Show all categories"}
                      </button>
                    ) : (
                      activeGroup !== "All" && (
                        <button
                          type="button"
                          onClick={handleBrowseAll}
                          className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-xl border border-black/[0.09] bg-white px-4 text-[14px] font-bold text-[#141C2B] transition-colors hover:border-[#EC4E14] hover:text-[#EC4E14] cursor-pointer"
                        >
                          Browse all categories
                        </button>
                      )
                    )}
                  </div>
                ) : (
                  <ul className="overflow-hidden rounded-2xl border border-black/[0.07] bg-white divide-y divide-[#ECEFF3] shadow-[0_1px_2px_rgba(20,28,43,0.03)]">
                    {boardRequests.map((item) => (
                      <RequestCard
                        key={item.id}
                        request={item}
                        nowMs={nowMs}
                        onSelect={setActiveRequest}
                        isSaved={savedIdSet.has(item.id)}
                        onToggleSave={handleToggleSave}
                      />
                    ))}
                  </ul>
                )}
              </section>

              {/* Right column: Sticky desktop "Request a quote" card */}
              <aside
                aria-labelledby="desktop-quote-heading"
                className="hidden lg:block sticky top-[92px] rounded-[20px] border border-black/[0.07] bg-white p-6 xl:p-7 shadow-[0_1px_2px_rgba(20,28,43,0.03),0_12px_32px_rgba(20,28,43,0.04)]"
              >
                <div className="mb-5 flex items-center justify-between gap-3">
                  <h2
                    id="desktop-quote-heading"
                    className="text-[30px] xl:text-[32px] font-extrabold leading-[1.06] tracking-[-0.032em] text-[#141C2B]"
                  >
                    Request a
                    <br />
                    quote
                  </h2>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/toolbox.png"
                    alt=""
                    width={112}
                    height={102}
                    className="h-[96px] xl:h-[104px] w-auto shrink-0 object-contain mix-blend-multiply select-none"
                  />
                </div>

                <RequestForm
                  idPrefix="desktop-quote"
                  defaultCategory={defaultFormCategory}
                  onSuccess={handleRequestSuccess}
                />
              </aside>
            </div>
          </main>
        </div>
      )}

      {/* Persistent frosted bottom tab bar on mobile across Hub, Board, and Saved views */}
      <MobileBottomNav
        activeTab={activeTab}
        requestCount={allRequests.length}
        savedCount={savedCount}
        onGoHome={goHomeToHub}
        onGoRequests={handleBrowseAll}
        onGoSaved={handleGoSaved}
        onOpenPost={handleOpenPostModal}
        onGoProfile={handleGoProfile}
      />

      {/* First-visit / replayable Onboarding Modal */}
      <OnboardingModal
        open={isOnboardingOpen}
        onClose={handleCloseOnboarding}
      />

      {/* Reusable native <dialog> quote sheet (bottom sheet on mobile, centered modal on sm+) */}
      <MobileQuoteSheet
        open={isPostModalOpen}
        onClose={handleClosePostModal}
        onSuccess={handleRequestSuccess}
        defaultCategory={
          viewMode === "board" ? defaultFormCategory : undefined
        }
      />

      {/* Native <dialog> request detail + quotes modal */}
      <RequestDetailDialog
        request={activeRequest}
        onClose={handleCloseDetail}
        onQuoteAdded={handleQuoteAdded}
        isSaved={activeRequest ? savedIdSet.has(activeRequest.id) : false}
        onToggleSave={handleToggleSave}
      />
    </>
  );
}
