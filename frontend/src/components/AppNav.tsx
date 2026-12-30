import type React from "react";
import { BrandLogo } from "./BrandLogo";
import { MapPinIcon } from "./CategoryIcon";

export type NavTab = "home" | "requests" | "saved" | "profile";

export interface AppNavProps {
  activeTab: NavTab;
  requestCount?: number;
  savedCount?: number;
  onGoHome: () => void;
  onGoRequests: () => void;
  onGoSaved: () => void;
  onOpenPost: () => void;
  onGoProfile: () => void;
}

function HomeTabIcon({ active }: { active: boolean }) {
  if (active) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="h-[22px] w-[22px] shrink-0"
      >
        <path
          d="M11.36 3.18a1 1 0 0 1 1.28 0l8 6.67c.23.19.36.47.36.77V19a2 2 0 0 1-2 2h-4a1 1 0 0 1-1-1v-4.25a2 2 0 1 0-4 0V20a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2v-8.38c0-.3.13-.58.36-.77l8-6.67Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-[22px] w-[22px] shrink-0"
    >
      <path d="M3.75 10.62a1 1 0 0 1 .36-.77l7.25-6.04a1 1 0 0 1 1.28 0l7.25 6.04c.23.19.36.47.36.77V19a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5v-8.38Z" />
      <path d="M9.75 20.5v-4.75a2.25 2.25 0 0 1 4.5 0v4.75" />
    </svg>
  );
}

function RequestsTabIcon({ active }: { active: boolean }) {
  if (active) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="h-[22px] w-[22px] shrink-0"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M6.25 3.5A2.75 2.75 0 0 0 3.5 6.25v11.5a2.75 2.75 0 0 0 2.75 2.75h11.5a2.75 2.75 0 0 0 2.75-2.75V6.25a2.75 2.75 0 0 0-2.75-2.75H6.25Zm1.75 4.6a.9.9 0 0 0 0 1.8h8a.9.9 0 0 0 0-1.8H8Zm0 3.5a.9.9 0 0 0 0 1.8h8a.9.9 0 0 0 0-1.8H8Zm0 3.5a.9.9 0 0 0 0 1.8h4.75a.9.9 0 0 0 0-1.8H8Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-[22px] w-[22px] shrink-0"
    >
      <rect x="4" y="4" width="16" height="16" rx="2.5" />
      <path d="M8 9h8" />
      <path d="M8 12.5h8" />
      <path d="M8 16h4.5" />
    </svg>
  );
}

function PostPlusIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-[26px] w-[26px] shrink-0"
    >
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </svg>
  );
}

function SavedTabIcon({ active }: { active: boolean }) {
  if (active) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="h-[22px] w-[22px] shrink-0"
      >
        <path
          d="M6.75 3.5A2.25 2.25 0 0 0 4.5 5.75v14.5a.75.75 0 0 0 1.22.58L12 15.8l6.28 5.03a.75.75 0 0 0 1.22-.58V5.75a2.25 2.25 0 0 0-2.25-2.25H6.75Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-[22px] w-[22px] shrink-0"
    >
      <path d="M6.75 4.25h10.5a1.5 1.5 0 0 1 1.5 1.5v14l-6.75-5-6.75 5v-14a1.5 1.5 0 0 1 1.5-1.5Z" />
    </svg>
  );
}

function ProfileTabIcon({ active }: { active: boolean }) {
  if (active) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="h-[22px] w-[22px] shrink-0"
      >
        <circle cx="12" cy="8.25" r="4" fill="currentColor" />
        <path
          d="M4.75 19.25a7.25 7.25 0 0 1 14.5 0 .75.75 0 0 1-.75.75h-13a.75.75 0 0 1-.75-.75Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-[22px] w-[22px] shrink-0"
    >
      <circle cx="12" cy="8.25" r="3.75" />
      <path d="M5 19.5a7 7 0 0 1 14 0" />
    </svg>
  );
}

export function DesktopTopNav({
  activeTab,
  requestCount,
  savedCount,
  onGoHome,
  onGoRequests,
  onGoSaved,
  onOpenPost,
  onGoProfile,
}: AppNavProps): React.JSX.Element {
  const hasRequestCount = typeof requestCount === "number" && requestCount > 0;
  const hasSavedCount = typeof savedCount === "number" && savedCount > 0;

  return (
    <header className="hidden lg:block sticky top-0 z-30 border-b border-black/[0.06] bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[64px] max-w-[1140px] items-center justify-between px-8">
        <button
          type="button"
          onClick={onGoHome}
          aria-label="GetMyServ home"
          className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center rounded-lg transition-[opacity,transform] duration-[180ms] hover:opacity-90 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EC4E14]/40 focus-visible:ring-offset-2"
        >
          <BrandLogo />
        </button>

        <nav aria-label="Main navigation" className="flex h-full items-center gap-8">
          <button
            type="button"
            onClick={onGoHome}
            aria-current={activeTab === "home" ? "page" : undefined}
            className={`relative inline-flex h-full min-h-[44px] cursor-pointer items-center px-1 text-[14.5px] transition-[color,transform] duration-[180ms] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EC4E14]/40 focus-visible:ring-offset-2 rounded-sm ${
              activeTab === "home"
                ? "font-semibold text-[#131B2B]"
                : "font-medium text-[#64748B] hover:text-[#131B2B]"
            }`}
          >
            <span>Home</span>
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#EC4E14] transition-[opacity,transform] duration-[180ms] ${
                activeTab === "home" ? "scale-x-100 opacity-100" : "scale-x-50 opacity-0"
              }`}
            />
          </button>

          <button
            type="button"
            onClick={onGoRequests}
            aria-current={activeTab === "requests" ? "page" : undefined}
            className={`relative inline-flex h-full min-h-[44px] cursor-pointer items-center gap-1.5 px-1 text-[14.5px] transition-[color,transform] duration-[180ms] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EC4E14]/40 focus-visible:ring-offset-2 rounded-sm ${
              activeTab === "requests"
                ? "font-semibold text-[#131B2B]"
                : "font-medium text-[#64748B] hover:text-[#131B2B]"
            }`}
          >
            <span>Requests</span>
            {hasRequestCount && (
              <span className="inline-flex items-center justify-center rounded-full bg-[#EEF0F3] px-1.5 py-0.5 text-[11.5px] font-semibold leading-none tabular-nums text-[#475569]">
                {requestCount}
              </span>
            )}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#EC4E14] transition-[opacity,transform] duration-[180ms] ${
                activeTab === "requests" ? "scale-x-100 opacity-100" : "scale-x-50 opacity-0"
              }`}
            />
          </button>

          <button
            type="button"
            onClick={onGoSaved}
            aria-current={activeTab === "saved" ? "page" : undefined}
            className={`relative inline-flex h-full min-h-[44px] cursor-pointer items-center gap-1.5 px-1 text-[14.5px] transition-[color,transform] duration-[180ms] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EC4E14]/40 focus-visible:ring-offset-2 rounded-sm ${
              activeTab === "saved"
                ? "font-semibold text-[#131B2B]"
                : "font-medium text-[#64748B] hover:text-[#131B2B]"
            }`}
          >
            <span>Saved</span>
            {hasSavedCount && (
              <span className="inline-flex items-center justify-center rounded-full bg-[#EEF0F3] px-1.5 py-0.5 text-[11.5px] font-semibold leading-none tabular-nums text-[#475569]">
                {savedCount}
              </span>
            )}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#EC4E14] transition-[opacity,transform] duration-[180ms] ${
                activeTab === "saved" ? "scale-x-100 opacity-100" : "scale-x-50 opacity-0"
              }`}
            />
          </button>

          <button
            type="button"
            onClick={onGoProfile}
            aria-current={activeTab === "profile" ? "page" : undefined}
            className={`relative inline-flex h-full min-h-[44px] cursor-pointer items-center px-1 text-[14.5px] transition-[color,transform] duration-[180ms] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EC4E14]/40 focus-visible:ring-offset-2 rounded-sm ${
              activeTab === "profile"
                ? "font-semibold text-[#131B2B]"
                : "font-medium text-[#64748B] hover:text-[#131B2B]"
            }`}
          >
            <span>Profile</span>
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#EC4E14] transition-[opacity,transform] duration-[180ms] ${
                activeTab === "profile" ? "scale-x-100 opacity-100" : "scale-x-50 opacity-0"
              }`}
            />
          </button>
        </nav>

        <div className="flex shrink-0 items-center gap-4">
          <span className="inline-flex select-none items-center gap-1.5 text-[13px] font-medium text-[#475569]">
            <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-[#64748B]" />
            <span>UAE</span>
          </span>

          <button
            type="button"
            onClick={onOpenPost}
            className="inline-flex min-h-[38px] cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#131B2B] px-4 text-[13px] font-semibold text-white transition-colors duration-200 hover:bg-[#EC4E14] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EC4E14]/40 focus-visible:ring-offset-2"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="h-3.5 w-3.5 shrink-0"
            >
              <path d="M12 5v14" />
              <path d="M5 12h14" />
            </svg>
            <span>Post a request</span>
          </button>
        </div>
      </div>
    </header>
  );
}

export function MobileBottomNav({
  activeTab,
  requestCount,
  savedCount,
  onGoHome,
  onGoRequests,
  onGoSaved,
  onOpenPost,
  onGoProfile,
}: AppNavProps): React.JSX.Element {
  const isHome = activeTab === "home";
  const isRequests = activeTab === "requests";
  const isSaved = activeTab === "saved";
  const isProfile = activeTab === "profile";
  const hasSaved = typeof savedCount === "number" && savedCount > 0;
  const requestsLabel =
    typeof requestCount === "number" && requestCount > 0
      ? `Requests (${requestCount})`
      : "Requests";
  const savedLabel = hasSaved ? `Saved (${savedCount})` : "Saved";

  return (
    <div className="lg:hidden fixed inset-x-0 bottom-0 z-30 border-t border-black/[0.07] bg-white/95 backdrop-blur-xl pb-[env(safe-area-inset-bottom)]">
      <nav
        aria-label="Bottom navigation"
        className="grid h-[64px] grid-cols-5 items-end pb-1.5 px-1"
      >
        <button
          type="button"
          onClick={onGoHome}
          aria-current={isHome ? "page" : undefined}
          className={`flex min-h-[44px] w-full cursor-pointer flex-col items-center justify-end gap-1 rounded-xl px-1 pb-0.5 transition-[color,transform] duration-[180ms] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EC4E14]/40 ${
            isHome ? "text-[#EC4E14]" : "text-[#64748B] hover:text-[#131B2B]"
          }`}
        >
          <HomeTabIcon active={isHome} />
          <span className="whitespace-nowrap text-[10.5px] font-semibold leading-none tracking-tight">
            Home
          </span>
        </button>

        <button
          type="button"
          onClick={onGoRequests}
          aria-label={requestsLabel}
          aria-current={isRequests ? "page" : undefined}
          className={`flex min-h-[44px] w-full cursor-pointer flex-col items-center justify-end gap-1 rounded-xl px-1 pb-0.5 transition-[color,transform] duration-[180ms] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EC4E14]/40 ${
            isRequests ? "text-[#EC4E14]" : "text-[#64748B] hover:text-[#131B2B]"
          }`}
        >
          <RequestsTabIcon active={isRequests} />
          <span className="whitespace-nowrap text-[10.5px] font-semibold leading-none tracking-tight">
            Requests
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenPost}
          aria-label="Post a request"
          className="group flex min-h-[44px] w-full cursor-pointer flex-col items-center justify-end rounded-xl pb-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EC4E14]/40"
        >
          <span className="relative z-10 -mt-7 flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full bg-[#EC4E14] text-white ring-4 ring-white shadow-[0_6px_20px_rgba(236,78,20,0.34)] transition-transform duration-150 group-active:scale-[0.94] hover:bg-[#D4420E]">
            <PostPlusIcon />
          </span>
          <span className="relative mt-1.5 whitespace-nowrap text-[10.5px] font-semibold leading-none tracking-tight text-[#EC4E14]">
            Post
          </span>
        </button>

        <button
          type="button"
          onClick={onGoSaved}
          aria-label={savedLabel}
          aria-current={isSaved ? "page" : undefined}
          className={`flex min-h-[44px] w-full cursor-pointer flex-col items-center justify-end gap-1 rounded-xl px-1 pb-0.5 transition-[color,transform] duration-[180ms] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EC4E14]/40 ${
            isSaved ? "text-[#EC4E14]" : "text-[#64748B] hover:text-[#131B2B]"
          }`}
        >
          <span className="relative inline-flex">
            <SavedTabIcon active={isSaved} />
            {hasSaved && !isSaved && (
              <span
                aria-hidden="true"
                className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-[#EC4E14] ring-2 ring-white"
              />
            )}
          </span>
          <span className="whitespace-nowrap text-[10.5px] font-semibold leading-none tracking-tight">
            Saved
          </span>
        </button>

        <button
          type="button"
          onClick={onGoProfile}
          aria-current={isProfile ? "page" : undefined}
          className={`flex min-h-[44px] w-full cursor-pointer flex-col items-center justify-end gap-1 rounded-xl px-1 pb-0.5 transition-[color,transform] duration-[180ms] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EC4E14]/40 ${
            isProfile ? "text-[#EC4E14]" : "text-[#64748B] hover:text-[#131B2B]"
          }`}
        >
          <ProfileTabIcon active={isProfile} />
          <span className="whitespace-nowrap text-[10.5px] font-semibold leading-none tracking-tight">
            Profile
          </span>
        </button>
      </nav>
    </div>
  );
}
