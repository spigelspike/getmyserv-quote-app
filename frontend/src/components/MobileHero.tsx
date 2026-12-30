"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { UAE_CITIES } from "@/lib/api";

export interface MobileHeroProps {
  selectedCity: string;
  onCityChange: (city: string) => void;
  onReplayGuide: () => void;
}

type DayPeriod = "morning" | "noon" | "evening" | "night";

interface HeroScene {
  period: DayPeriod;
  image: string;
  alt: string;
  greeting: string;
  subtitle: string;
  bgFallback: string;
  scrimClass: string;
}

const HERO_SCENES: Record<DayPeriod, HeroScene> = {
  morning: {
    period: "morning",
    image: "/hub/hero-uae.png",
    alt: "Sunny morning over a UAE neighborhood",
    greeting: "Good morning",
    subtitle: "Fresh start — find trusted pros today",
    bgFallback: "#5AA7E8",
    scrimClass:
      "from-[#0E2942]/45 via-[#0E2942]/18 to-transparent",
  },
  noon: {
    period: "noon",
    image: "/hub/hero-uae-noon.png",
    alt: "Bright midday sky over a UAE neighborhood",
    greeting: "Good afternoon",
    subtitle: "Need a hand around the house today?",
    bgFallback: "#3494E6",
    scrimClass:
      "from-[#0B2C4D]/46 via-[#0B2C4D]/18 to-transparent",
  },
  evening: {
    period: "evening",
    image: "/hub/hero-uae-evening.png",
    alt: "Golden sunset over a UAE neighborhood",
    greeting: "Good evening",
    subtitle: "Wrap up today\u2019s errands with ease",
    bgFallback: "#8E576E",
    scrimClass:
      "from-[#1F1733]/48 via-[#1F1733]/18 to-transparent",
  },
  night: {
    period: "night",
    image: "/hub/hero-uae-night.png",
    alt: "Starry night sky over a UAE neighborhood",
    greeting: "Good night",
    subtitle: "Schedule trusted help for tomorrow",
    bgFallback: "#1A274A",
    scrimClass:
      "from-[#091124]/45 via-[#091124]/10 to-transparent",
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
  if (raw === "morning" || raw === "noon" || raw === "evening" || raw === "night") {
    return raw;
  }
  return null;
}

function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M8 14.2s4.75-4.12 4.75-7.45a4.75 4.75 0 1 0-9.5 0C3.25 10.08 8 14.2 8 14.2Z"
        fill="currentColor"
        fillOpacity={0.22}
        stroke="currentColor"
        strokeWidth={1.45}
        strokeLinejoin="round"
      />
      <circle cx="8" cy="6.75" r="1.55" fill="currentColor" />
    </svg>
  );
}

function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4.25 6.25 8 10l3.75-3.75"
        stroke="currentColor"
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HelpGlyphIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M6.85 6.85a2.25 2.25 0 1 1 3.72 1.7c-.68.58-1.57 1.05-1.57 2.1v.35"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="9" cy="13.5" r="0.95" fill="currentColor" />
    </svg>
  );
}

export function MobileHero({
  selectedCity,
  onCityChange,
  onReplayGuide,
}: MobileHeroProps): React.JSX.Element {
  const [period, setPeriod] = useState<DayPeriod>("morning");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const syncPeriod = () => {
      const override = getOverridePeriod();
      setPeriod(override ?? getDayPeriodForHour(new Date().getHours()));
      setMounted(true);
    };

    const initialTimer = window.setTimeout(syncPeriod, 0);
    const interval = window.setInterval(syncPeriod, 60_000);
    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(interval);
    };
  }, []);

  const scene = HERO_SCENES[period];
  const isAllCities =
    !selectedCity || selectedCity === "All" || selectedCity === "All UAE";
  const displayCity = isAllCities ? "All UAE" : selectedCity;
  const selectValue = isAllCities ? "All" : selectedCity;

  return (
    <section
      aria-label="Welcome"
      style={{ backgroundColor: scene.bgFallback }}
      className="relative h-[218px] w-full overflow-hidden transition-colors duration-700 lg:hidden"
    >
      {/* Crossfade only the active time-of-day image over morning base for instant SSR paint */}
      <Image
        src={HERO_SCENES.morning.image}
        alt={period === "morning" ? scene.alt : ""}
        fill
        priority
        sizes="100vw"
        className={`pointer-events-none select-none object-cover object-[center_64%] transition-opacity duration-700 ${
          period === "morning" ? "opacity-100" : "opacity-0"
        }`}
      />
      {(["noon", "evening", "night"] as const).map((key) => {
        const isActive = period === key;
        const item = HERO_SCENES[key];
        return (
          <Image
            key={key}
            src={item.image}
            alt={isActive ? item.alt : ""}
            fill
            sizes="100vw"
            priority={isActive}
            aria-hidden={!isActive}
            className={`pointer-events-none select-none object-cover object-[center_64%] transition-opacity duration-700 ${
              isActive ? "opacity-100" : "opacity-0"
            }`}
          />
        );
      })}

      {/* Time-tuned upper-sky scrim keeping text crisp while letting lights/stars glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[144px] bg-gradient-to-b transition-colors duration-700 ${scene.scrimClass}`}
      />

      {/* Top controls row */}
      <div className="relative z-10 flex items-center justify-between px-4 pt-[max(0.875rem,env(safe-area-inset-top))]">
        <label className="relative inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/30 bg-white/22 px-2.5 py-1.5 text-[12.5px] font-semibold leading-none text-white shadow-[0_2px_10px_rgba(14,41,66,0.18)] backdrop-blur-md transition-colors hover:bg-white/30 active:scale-[0.97] focus-within:ring-2 focus-within:ring-white/85">
          <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-white" />
          <span className="max-w-[132px] truncate">{displayCity}</span>
          <ChevronDownIcon className="h-3 w-3 shrink-0 text-white/90" />
          <select
            aria-label="Select city"
            value={selectValue}
            onChange={(event) => onCityChange(event.target.value)}
            className="select-clean absolute inset-0 h-full w-full cursor-pointer rounded-full opacity-0"
          >
            <option value="All" className="text-[#141413]">
              All UAE
            </option>
            {UAE_CITIES.map((city) => (
              <option key={city} value={city} className="text-[#141413]">
                {city}
              </option>
            ))}
          </select>
        </label>

        <button
          type="button"
          onClick={onReplayGuide}
          aria-label="How GetMyServ works"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-white/22 text-white shadow-[0_2px_10px_rgba(14,41,66,0.18)] backdrop-blur-md transition-colors hover:bg-white/30 active:scale-[0.95] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/85"
        >
          <HelpGlyphIcon className="h-[18px] w-[18px]" />
        </button>
      </div>

      {/* Dynamic time-of-day greeting positioned cleanly in upper sky */}
      <div className="relative z-10 mt-2.5 px-5 text-center">
        <p className="text-[21px] font-bold leading-[1.15] tracking-[-0.02em] text-white drop-shadow-[0_1px_8px_rgba(9,17,36,0.45)]">
          {mounted ? scene.greeting : "Welcome"}
        </p>
        <p className="mt-1 text-[13px] font-medium leading-[1.3] text-white/92 drop-shadow-[0_1px_8px_rgba(9,17,36,0.45)]">
          {mounted ? scene.subtitle : "Find trusted pros near you"}
        </p>
      </div>

      {/* Smooth bottom curved arch transitioning cleanly into white canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-px h-6 rounded-t-[26px] bg-[#FFFFFF]"
      />
    </section>
  );
}
