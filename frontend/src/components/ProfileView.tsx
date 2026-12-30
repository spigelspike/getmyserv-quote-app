"use client";

import { useState, type FormEvent } from "react";
import { UAE_CITIES } from "@/lib/api";
import {
  ArrowLeftIcon,
  ChevronRightIcon,
  MapPinIcon,
  PlusIcon,
} from "./CategoryIcon";
import { CityIcon } from "./CityIcon";

export type HeroTimePreference = "auto" | "morning" | "noon" | "evening" | "night";

export interface ProfileViewProps {
  displayName: string;
  selectedCity: string;
  requestCount: number;
  savedCount: number;
  heroTimePref: HeroTimePreference;
  onUpdateDisplayName: (name: string) => void;
  onCityChange: (city: string) => void;
  onHeroTimePrefChange: (pref: HeroTimePreference) => void;
  onGoHome: () => void;
  onGoRequests: () => void;
  onGoSaved: () => void;
  onOpenPost: () => void;
  onReplayGuide: () => void;
}

const TIME_OPTIONS: Array<{ value: HeroTimePreference; label: string }> = [
  { value: "auto", label: "Auto" },
  { value: "morning", label: "Morning" },
  { value: "noon", label: "Noon" },
  { value: "evening", label: "Evening" },
  { value: "night", label: "Night" },
];

function getInitials(name: string): string {
  const cleaned = name.trim();
  if (!cleaned) return "GM";
  const parts = cleaned.split(/\s+/).slice(0, 2);
  return parts.map((p) => p[0]?.toUpperCase() ?? "").join("") || "GM";
}

function BookmarkGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M6.75 4.25h10.5a1.5 1.5 0 0 1 1.5 1.5v14l-6.75-5-6.75 5v-14a1.5 1.5 0 0 1 1.5-1.5Z" />
    </svg>
  );
}

function ListGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="4" y="4" width="16" height="16" rx="2.5" />
      <path d="M8 9h8" />
      <path d="M8 12.5h8" />
      <path d="M8 16h4.5" />
    </svg>
  );
}

function CompassGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="8.75" />
      <path d="M15.4 8.6l-2.05 4.75-4.75 2.05 2.05-4.75 4.75-2.05Z" />
    </svg>
  );
}

export function ProfileView({
  displayName,
  selectedCity,
  requestCount,
  savedCount,
  heroTimePref,
  onUpdateDisplayName,
  onCityChange,
  onHeroTimePrefChange,
  onGoHome,
  onGoRequests,
  onGoSaved,
  onOpenPost,
  onReplayGuide,
}: ProfileViewProps): React.JSX.Element {
  const [isEditingName, setIsEditingName] = useState(false);
  const [draftName, setDraftName] = useState(displayName);

  const cityLabel =
    !selectedCity || selectedCity === "All" ? "All UAE" : selectedCity;

  function handleSaveName(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = draftName.trim();
    onUpdateDisplayName(trimmed || "Guest User");
    setIsEditingName(false);
  }

  return (
    <div className="min-h-dvh bg-[#F4F5F7]">
      {/* Compact iOS-native sticky mobile sub-header */}
      <div className="lg:hidden sticky top-0 z-20 border-b border-black/[0.07] bg-white/92 pt-[env(safe-area-inset-top)] backdrop-blur-xl">
        <div className="grid h-[52px] grid-cols-[72px_minmax(0,1fr)_72px] items-center gap-2 px-4">
          <button
            type="button"
            onClick={onGoHome}
            aria-label="Back to home"
            className="-ml-2 inline-flex min-h-[44px] cursor-pointer items-center justify-self-start gap-1 px-2 text-[15px] font-semibold text-[#EC4E14] transition-opacity active:opacity-65"
          >
            <ArrowLeftIcon className="h-[18px] w-[18px] shrink-0" />
            <span>Back</span>
          </button>

          <p className="min-w-0 truncate text-center text-[15.5px] font-bold tracking-[-0.02em] text-[#141C2B]">
            Profile
          </p>

          <button
            type="button"
            onClick={onOpenPost}
            aria-label="Post a new request"
            className="-mr-2 inline-flex min-h-[44px] cursor-pointer items-center justify-self-end gap-1 px-2 text-[15px] font-semibold text-[#EC4E14] transition-opacity active:opacity-65"
          >
            <PlusIcon className="h-[17px] w-[17px] shrink-0" />
            <span>Post</span>
          </button>
        </div>
      </div>

      <main className="mx-auto max-w-[760px] px-4 pt-5 pb-[calc(6.5rem+env(safe-area-inset-bottom))] sm:px-8 sm:pt-8 lg:pb-16">
        <h1 className="hidden lg:block mb-5 text-[32px] font-extrabold tracking-[-0.032em] text-[#141C2B]">
          Profile
        </h1>

        {/* Identity card */}
        <section className="rounded-2xl border border-black/[0.06] bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
          <div className="flex items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3.5">
              <div
                aria-hidden="true"
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FFF0E8] text-[18px] font-extrabold tracking-[-0.02em] text-[#EC4E14]"
              >
                {getInitials(displayName)}
              </div>
              <div className="min-w-0">
                <p className="truncate text-[18px] font-extrabold tracking-[-0.02em] text-[#141C2B]">
                  {displayName}
                </p>
                <p className="mt-0.5 flex items-center gap-1 text-[13px] font-medium text-[#64748B]">
                  <MapPinIcon className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{cityLabel}</span>
                </p>
              </div>
            </div>

            {!isEditingName && (
              <button
                type="button"
                onClick={() => {
                  setDraftName(displayName);
                  setIsEditingName(true);
                }}
                className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center rounded-full border border-[#DCE1E8] bg-white px-4 text-[13px] font-semibold text-[#141C2B] transition-all hover:border-[#EC4E14] hover:text-[#EC4E14] active:scale-[0.96]"
              >
                Edit
              </button>
            )}
          </div>

          {isEditingName && (
            <form
              onSubmit={handleSaveName}
              className="mt-4 flex flex-col gap-2.5 border-t border-[#ECEFF3] pt-4 sm:flex-row sm:items-center"
            >
              <label htmlFor="profile-display-name" className="sr-only">
                Display name
              </label>
              <input
                id="profile-display-name"
                type="text"
                maxLength={40}
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
                placeholder="Your name"
                className="min-h-[44px] flex-1 rounded-xl border border-[#DCE1E8] bg-[#F7F8FA] px-3.5 text-[max(1rem,0.9375rem)] font-medium text-[#141C2B] focus:border-[#EC4E14] focus:bg-white focus:outline-none"
              />
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditingName(false)}
                  className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center rounded-xl border border-[#DCE1E8] bg-white px-4 text-[13.5px] font-semibold text-[#475569] hover:bg-[#F7F8FA] sm:flex-none"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center rounded-xl bg-[#EC4E14] px-5 text-[13.5px] font-bold text-white transition-colors hover:bg-[#D4420E] active:scale-[0.97] sm:flex-none"
                >
                  Save
                </button>
              </div>
            </form>
          )}

          {/* Compact activity strip */}
          <div className="mt-5 grid grid-cols-3 divide-x divide-[#ECEFF3] rounded-xl bg-[#F7F8FA] py-3 text-center">
            <div>
              <p className="text-[18px] font-extrabold tabular-nums text-[#141C2B]">
                {requestCount}
              </p>
              <p className="text-[11.5px] font-medium text-[#64748B]">
                Live requests
              </p>
            </div>
            <button
              type="button"
              onClick={onGoSaved}
              className="cursor-pointer transition-opacity hover:opacity-75"
            >
              <p className="text-[18px] font-extrabold tabular-nums text-[#141C2B]">
                {savedCount}
              </p>
              <p className="text-[11.5px] font-medium text-[#64748B]">Saved</p>
            </button>
            <div className="px-1">
              <p className="truncate text-[14.5px] font-extrabold text-[#141C2B] leading-[27px]">
                {cityLabel}
              </p>
              <p className="text-[11.5px] font-medium text-[#64748B]">Region</p>
            </div>
          </div>
        </section>

        {/* Preferences */}
        <section className="mt-6">
          <h2 className="mb-2 px-1 text-[12px] font-bold tracking-[0.04em] text-[#64748B] uppercase">
            Preferences
          </h2>
          <div className="overflow-hidden rounded-2xl border border-black/[0.06] bg-white divide-y divide-[#ECEFF3] shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
            {/* Default UAE city */}
            <div className="p-4">
              <p className="text-[14.5px] font-semibold text-[#141C2B]">
                Default UAE city
              </p>
              <p className="mt-0.5 text-[12.5px] text-[#64748B]">
                Filters requests on your home screen automatically.
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {["All", ...UAE_CITIES].map((city) => {
                  const isActive =
                    city === "All"
                      ? !selectedCity || selectedCity === "All"
                      : selectedCity === city;
                  return (
                    <button
                      key={city}
                      type="button"
                      onClick={() => onCityChange(city)}
                      aria-pressed={isActive}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full py-1.5 pl-2 pr-3 text-[12.5px] font-semibold transition-all duration-150 active:scale-[0.96] ${
                        isActive
                          ? "bg-[#141C2B] text-white"
                          : "bg-[#F4F5F7] text-[#475569] hover:bg-[#E7EBEF]"
                      }`}
                    >
                      <CityIcon city={city} size="xs" />
                      <span>{city === "All" ? "All UAE" : city}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Hero scene preview */}
            <div className="p-4">
              <p className="text-[14.5px] font-semibold text-[#141C2B]">
                Hero sky theme
              </p>
              <p className="mt-0.5 text-[12.5px] text-[#64748B]">
                Matches your local clock automatically, or preview any time.
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {TIME_OPTIONS.map((opt) => {
                  const isActive = heroTimePref === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => onHeroTimePrefChange(opt.value)}
                      aria-pressed={isActive}
                      className={`cursor-pointer rounded-full px-3 py-1.5 text-[12.5px] font-semibold transition-all duration-150 active:scale-[0.96] ${
                        isActive
                          ? "bg-[#EC4E14] text-white"
                          : "bg-[#F4F5F7] text-[#475569] hover:bg-[#E7EBEF]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Shortcuts & Help */}
        <section className="mt-6">
          <h2 className="mb-2 px-1 text-[12px] font-bold tracking-[0.04em] text-[#64748B] uppercase">
            Quick links &amp; help
          </h2>
          <div className="overflow-hidden rounded-2xl border border-black/[0.06] bg-white divide-y divide-[#ECEFF3] shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
            <button
              type="button"
              onClick={onGoSaved}
              className="flex min-h-[54px] w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-[#F7F8FA] active:bg-[#EFF1F5]"
            >
              <span className="flex items-center gap-3 text-[14.5px] font-semibold text-[#141C2B]">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF0E8] text-[#EC4E14]">
                  <BookmarkGlyph className="h-[18px] w-[18px]" />
                </span>
                <span>Saved requests</span>
              </span>
              <span className="flex items-center gap-2 text-[13px] font-semibold tabular-nums text-[#64748B]">
                <span>{savedCount}</span>
                <ChevronRightIcon className="h-4 w-4 text-[#94A3B8]" />
              </span>
            </button>

            <button
              type="button"
              onClick={onGoRequests}
              className="flex min-h-[54px] w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-[#F7F8FA] active:bg-[#EFF1F5]"
            >
              <span className="flex items-center gap-3 text-[14.5px] font-semibold text-[#141C2B]">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF2F6] text-[#334155]">
                  <ListGlyph className="h-[18px] w-[18px]" />
                </span>
                <span>Browse all requests</span>
              </span>
              <span className="flex items-center gap-2 text-[13px] font-semibold tabular-nums text-[#64748B]">
                <span>{requestCount}</span>
                <ChevronRightIcon className="h-4 w-4 text-[#94A3B8]" />
              </span>
            </button>

            <button
              type="button"
              onClick={onReplayGuide}
              className="flex min-h-[54px] w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-[#F7F8FA] active:bg-[#EFF1F5]"
            >
              <span className="flex items-center gap-3 text-[14.5px] font-semibold text-[#141C2B]">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#E7F6EC] text-[#17703D]">
                  <CompassGlyph className="h-[18px] w-[18px]" />
                </span>
                <span>How GetMyServ works</span>
              </span>
              <span className="flex items-center gap-1 text-[13px] font-medium text-[#64748B]">
                <span>Replay</span>
                <ChevronRightIcon className="h-4 w-4 text-[#94A3B8]" />
              </span>
            </button>
          </div>
        </section>

        <p className="mt-6 text-center text-[12px] font-medium text-[#94A3B8]">
          GetMyServ · Demo build · Sample data only
        </p>
      </main>
    </div>
  );
}
