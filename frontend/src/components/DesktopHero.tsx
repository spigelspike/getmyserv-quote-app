"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { UAE_CITIES } from "@/lib/api";
import {
  ChevronDownIcon,
  CloseIcon,
  MapPinIcon,
  SearchIcon,
  SlidersIcon,
} from "./CategoryIcon";

export interface DesktopHeroProps {
  searchQuery: string;
  selectedCity: string;
  hasActiveFilters: boolean;
  onSearchChange: (q: string) => void;
  onCityChange: (city: string) => void;
  onOpenFilters: () => void;
  onSubmitSearch: () => void;
}

type DayPeriod = "morning" | "noon" | "evening" | "night";

interface DesktopHeroScene {
  period: DayPeriod;
  image: string;
  alt: string;
  bgColor: string;
  imageMaskGradient: string;
  bannerScrimGradient: string;
  isDark: boolean;
}

const DESKTOP_HERO_SCENES: Record<DayPeriod, DesktopHeroScene> = {
  morning: {
    period: "morning",
    image: "/hub/hero-uae.png",
    alt: "Sunny morning over a UAE villa neighborhood with Burj skyline",
    bgColor: "#EFF6FC",
    imageMaskGradient:
      "linear-gradient(90deg, #EFF6FC 0%, rgba(239,246,252,0.92) 14%, rgba(239,246,252,0.48) 32%, rgba(239,246,252,0) 56%)",
    bannerScrimGradient:
      "linear-gradient(90deg, #EFF6FC 0%, rgba(239,246,252,0.92) 32%, rgba(239,246,252,0.46) 49%, rgba(239,246,252,0) 62%)",
    isDark: false,
  },
  noon: {
    period: "noon",
    image: "/hub/hero-uae-noon.png",
    alt: "Bright midday sky over a UAE villa neighborhood with Burj skyline",
    bgColor: "#F5FAFF",
    imageMaskGradient:
      "linear-gradient(90deg, #F5FAFF 0%, rgba(245,250,255,0.92) 14%, rgba(245,250,255,0.48) 32%, rgba(245,250,255,0) 56%)",
    bannerScrimGradient:
      "linear-gradient(90deg, #F5FAFF 0%, rgba(245,250,255,0.92) 32%, rgba(245,250,255,0.46) 49%, rgba(245,250,255,0) 62%)",
    isDark: false,
  },
  evening: {
    period: "evening",
    image: "/hub/hero-uae-evening.png",
    alt: "Golden sunset over a UAE villa neighborhood with Burj skyline",
    bgColor: "#FFF6F0",
    imageMaskGradient:
      "linear-gradient(90deg, #FFF6F0 0%, rgba(255,246,240,0.9) 14%, rgba(253,238,230,0.46) 32%, rgba(253,238,230,0) 56%)",
    bannerScrimGradient:
      "linear-gradient(90deg, rgba(255,246,240,0.96) 0%, rgba(255,246,240,0.88) 33%, rgba(253,238,230,0.45) 50%, rgba(253,238,230,0) 63%)",
    isDark: false,
  },
  night: {
    period: "night",
    image: "/hub/hero-uae-night.png",
    alt: "Starry night sky over a UAE villa neighborhood with Burj skyline",
    bgColor: "#111B36",
    imageMaskGradient:
      "linear-gradient(90deg, #111B36 0%, rgba(17,27,54,0.92) 15%, rgba(22,34,68,0.52) 34%, rgba(22,34,68,0) 58%)",
    bannerScrimGradient:
      "linear-gradient(90deg, rgba(17,27,54,0.95) 0%, rgba(22,34,68,0.70) 42%, rgba(22,34,68,0.22) 57%, rgba(22,34,68,0) 68%)",
    isDark: true,
  },
};

function getDayPeriodForHour(hour: number): DayPeriod {
  if (hour >= 5 && hour < 12) return "morning";
  if (hour >= 12 && hour < 17) return "noon";
  if (hour >= 17 && hour < 20) return "evening";
  return "night";
}

function getOverridePeriod(): DayPeriod | null {
  if (typeof window === "undefined") return null;
  const raw = new URLSearchParams(window.location.search)
    .get("time")
    ?.trim()
    .toLowerCase();
  if (raw === "afternoon") return "noon";
  if (
    raw === "morning" ||
    raw === "noon" ||
    raw === "evening" ||
    raw === "night"
  ) {
    return raw;
  }
  return null;
}

export function DesktopHero({
  searchQuery,
  selectedCity,
  hasActiveFilters,
  onSearchChange,
  onCityChange,
  onOpenFilters,
  onSubmitSearch,
}: DesktopHeroProps): React.JSX.Element {
  const [period, setPeriod] = useState<DayPeriod>("morning");
  const searchInputId = useId();
  const citySelectId = useId();
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const syncPeriod = () => {
      const override = getOverridePeriod();
      setPeriod(override ?? getDayPeriodForHour(new Date().getHours()));
    };

    const initialTimer = window.setTimeout(syncPeriod, 0);
    const interval = window.setInterval(syncPeriod, 60_000);
    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(interval);
    };
  }, []);

  const scene = DESKTOP_HERO_SCENES[period];
  const isAllCities =
    !selectedCity || selectedCity === "All" || selectedCity === "All UAE";
  const selectValue = isAllCities ? "All" : selectedCity;

  const handleClearSearch = () => {
    onSearchChange("");
    searchInputRef.current?.focus();
  };

  const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmitSearch();
    if (!searchQuery.trim()) {
      searchInputRef.current?.focus();
    }
  };

  return (
    <section
      aria-label="Find trusted pros across the UAE"
      style={{ backgroundColor: scene.bgColor }}
      className={`relative hidden w-full overflow-hidden border-b transition-colors duration-700 lg:block ${
        scene.isDark ? "border-white/[0.08]" : "border-black/[0.06]"
      }`}
    >
      {/* Right-anchored UAE villa/skyline scene so villa, orange car, palms & Burj sit richly on right 55% */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-[64%] min-w-[680px] max-w-[1040px] select-none"
      >
        <Image
          src={DESKTOP_HERO_SCENES.morning.image}
          alt={period === "morning" ? scene.alt : ""}
          fill
          priority
          sizes="(min-width: 1024px) 64vw, 0px"
          className={`object-cover object-[right_bottom] transition-opacity duration-700 ${
            period === "morning" ? "opacity-100" : "opacity-0"
          }`}
        />
        {(["noon", "evening", "night"] as const).map((key) => {
          const isActive = period === key;
          const item = DESKTOP_HERO_SCENES[key];
          return (
            <Image
              key={key}
              src={item.image}
              alt={isActive ? item.alt : ""}
              fill
              priority={isActive}
              sizes="(min-width: 1024px) 64vw, 0px"
              aria-hidden={!isActive}
              className={`object-cover object-[right_bottom] transition-opacity duration-700 ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
            />
          );
        })}

        {/* Local left-edge dissolve eliminates any seam across wide/ultrawide screens */}
        <div
          style={{ background: scene.imageMaskGradient }}
          className="absolute inset-0 transition-opacity duration-700"
        />
      </div>

      {/* Full-width left-to-right gradient scrim for effortless headline contrast */}
      <div
        aria-hidden="true"
        style={{ background: scene.bannerScrimGradient }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-700"
      />

      {/* Foreground hero content */}
      <div className="relative z-10 mx-auto max-w-[1140px] px-8 py-12 xl:py-14">
        <h1
          className={`max-w-[520px] text-[42px] font-extrabold leading-[1.06] tracking-[-0.035em] transition-colors duration-500 xl:text-[46px] ${
            scene.isDark ? "text-white" : "text-[#0F172A]"
          }`}
        >
          Find trusted pros
          <br />
          across the{" "}
          <span className="relative inline-block">
            UAE.
            <svg
              viewBox="0 0 112 12"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-1 left-0 h-[10px] w-full text-[#EC4E14]"
            >
              <path
                d="M3 8.5C29 3.1 72 2.2 109 6.4"
                stroke="currentColor"
                strokeWidth="4.2"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>

        <p
          className={`mt-3 max-w-[46ch] text-[15.5px] font-medium leading-[1.5] transition-colors duration-500 ${
            scene.isDark ? "text-[#E2E8F0]" : "text-[#475569]"
          }`}
        >
          Post a request for free and compare quotes from local pros.
        </p>

        {/* Integrated white search bar */}
        <search
          aria-label="Search services and requests"
          className="mt-7 block max-w-[630px]"
        >
          <form
            onSubmit={handleFormSubmit}
            className="flex items-center rounded-[14px] border border-black/[0.08] bg-white p-1.5 shadow-[0_10px_30px_rgba(15,23,42,0.08)] transition-shadow focus-within:border-[#EC4E14]/55 focus-within:shadow-[0_12px_34px_rgba(15,23,42,0.12)]"
          >
            <div className="flex min-w-0 flex-1 items-center pl-3">
              <SearchIcon className="h-[18px] w-[18px] shrink-0 text-[#64748B]" />
              <label htmlFor={searchInputId} className="visually-hidden">
                Search services and requests
              </label>
              <input
                ref={searchInputRef}
                id={searchInputId}
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape" && searchQuery.length > 0) {
                    e.preventDefault();
                    onSearchChange("");
                  }
                }}
                placeholder="What do you need help with?"
                autoComplete="off"
                className="min-h-[42px] min-w-0 flex-1 bg-transparent px-2.5 text-[15px] font-medium text-[#0F172A] placeholder:text-[#64748B] focus:outline-none focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden"
              />
              {searchQuery.length > 0 ? (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  aria-label="Clear search"
                  className="mr-1 inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#64748B] transition-colors hover:bg-[#F1F5F9] hover:text-[#0F172A]"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              ) : null}
            </div>

            <span
              aria-hidden="true"
              className="mx-1 h-6 w-px shrink-0 bg-black/[0.08]"
            />

            <div className="relative flex shrink-0 items-center">
              <MapPinIcon className="pointer-events-none absolute left-2.5 h-4 w-4 text-[#64748B]" />
              <label htmlFor={citySelectId} className="visually-hidden">
                Filter by city
              </label>
              <select
                id={citySelectId}
                value={selectValue}
                onChange={(e) => onCityChange(e.target.value)}
                className="select-clean min-h-[42px] min-w-[122px] cursor-pointer rounded-[10px] bg-transparent pr-7 pl-8 text-[14px] font-semibold text-[#0F172A] transition-colors hover:bg-[#F4F5F7]"
              >
                <option value="All">All UAE</option>
                {UAE_CITIES.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
              <ChevronDownIcon className="pointer-events-none absolute right-2.5 h-3.5 w-3.5 text-[#64748B]" />
            </div>

            <span
              aria-hidden="true"
              className="mx-1 h-6 w-px shrink-0 bg-black/[0.08]"
            />

            <button
              type="button"
              onClick={onOpenFilters}
              aria-label={
                hasActiveFilters ? "Open filters (active)" : "Open filters"
              }
              aria-haspopup="dialog"
              title="Filters"
              className="relative inline-flex h-[42px] w-[42px] shrink-0 cursor-pointer items-center justify-center rounded-[10px] text-[#0F172A] transition-colors hover:bg-[#F4F5F7] active:scale-[0.96]"
            >
              <SlidersIcon className="h-[18px] w-[18px]" />
              {hasActiveFilters ? (
                <span
                  aria-hidden="true"
                  className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-[#EC4E14] ring-2 ring-white"
                />
              ) : null}
            </button>

            <button
              type="submit"
              className="ml-1.5 min-h-[42px] shrink-0 cursor-pointer rounded-[10px] bg-[#EC4E14] px-5 text-[14.5px] font-semibold text-white transition-all hover:bg-[#D4420E] active:scale-[0.96]"
            >
              Search
            </button>
          </form>
        </search>
      </div>
    </section>
  );
}
