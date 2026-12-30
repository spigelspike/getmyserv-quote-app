"use client";

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type RefObject,
} from "react";
import {
  ALL_UAE_CITY_META,
  UAE_CITY_LIST,
  getCityMeta,
  type CityMeta,
} from "@/lib/cityIcons";
import {
  attachDialogLightDismiss,
  closeDialogSmoothly,
} from "@/lib/dialog";
import {
  ChevronDownIcon,
  CloseIcon,
  MapPinIcon,
  SearchIcon,
} from "./CategoryIcon";
import { CityIcon } from "./CityIcon";

export interface CityPickerProps {
  id?: string;
  value: string;
  onChange: (city: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  error?: string;
  describedBy?: string;
  includeAllOption?: boolean;
  variant?: "form" | "compact" | "hero-pill" | "hero-inline";
  triggerRef?: RefObject<HTMLButtonElement | null>;
}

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

export function CityPicker({
  id,
  value,
  onChange,
  onBlur,
  placeholder = "Select city",
  error,
  describedBy,
  includeAllOption = false,
  variant = "form",
  triggerRef,
}: CityPickerProps): React.JSX.Element {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");

  const dialogRef = useRef<HTMLDialogElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const generatedId = useId();
  const triggerId = id ?? generatedId;
  const titleId = useId();
  const searchId = useId();
  const closedByAttr = { closedby: "any" } as Record<string, string>;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      setIsOpen(false);
      setSearch("");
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

  function handleSelect(cityName: string) {
    onChange(cityName);
    closePicker();
  }

  const allCities: CityMeta[] = useMemo(() => {
    return includeAllOption
      ? [ALL_UAE_CITY_META, ...UAE_CITY_LIST]
      : UAE_CITY_LIST;
  }, [includeAllOption]);

  const filteredCities = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return allCities;
    return allCities.filter((item) => {
      return (
        item.label.toLowerCase().includes(q) ||
        item.landmark.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.includes(q))
      );
    });
  }, [allCities, search]);

  const isAllSelected =
    includeAllOption && (!value || value === "All" || value === "All UAE");
  const selectedMeta = isAllSelected
    ? ALL_UAE_CITY_META
    : value
      ? getCityMeta(value)
      : null;

  const displayLabel = selectedMeta ? selectedMeta.label : placeholder;

  return (
    <>
      {variant === "hero-pill" ? (
        <button
          ref={triggerRef}
          id={triggerId}
          type="button"
          onClick={openPicker}
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          aria-label={`Select city, currently ${displayLabel}`}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/30 bg-white/22 px-2.5 py-1.5 text-[12.5px] font-semibold leading-none text-white shadow-[0_2px_10px_rgba(14,41,66,0.18)] backdrop-blur-md transition-all hover:bg-white/30 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/85"
        >
          <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-white" />
          <span className="max-w-[132px] truncate">{displayLabel}</span>
          <ChevronDownIcon className="h-3 w-3 shrink-0 text-white/90" />
        </button>
      ) : variant === "hero-inline" ? (
        <button
          ref={triggerRef}
          id={triggerId}
          type="button"
          onClick={openPicker}
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          aria-label={`Filter by city, currently ${displayLabel}`}
          className="inline-flex min-h-[42px] min-w-[138px] cursor-pointer items-center gap-2 rounded-[10px] bg-transparent px-2.5 text-[14px] font-semibold text-[#0F172A] transition-colors hover:bg-[#F4F5F7] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141C2B]/20"
        >
          <CityIcon city={selectedMeta?.name ?? "All"} size="xs" />
          <span className="truncate">{displayLabel}</span>
          <ChevronDownIcon className="ml-auto h-3.5 w-3.5 shrink-0 text-[#64748B]" />
        </button>
      ) : variant === "compact" ? (
        <button
          ref={triggerRef}
          id={triggerId}
          type="button"
          onClick={openPicker}
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          aria-describedby={describedBy}
          className={`flex h-10 w-full cursor-pointer items-center justify-between gap-1.5 rounded-[10px] border bg-[#F4F5F7] px-2 text-left text-[13px] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141C2B]/20 active:scale-[0.98] ${
            error
              ? "border-[#D9383A] bg-[#FEF2F2]"
              : "border-transparent hover:border-black/[0.12] focus-visible:border-[#141C2B]/40 focus-visible:bg-white"
          }`}
        >
          <span className="flex min-w-0 items-center gap-1.5">
            {selectedMeta ? (
              <>
                <CityIcon city={selectedMeta.name} size="xs" />
                <span className="truncate font-semibold text-[#141C2B]">
                  {selectedMeta.label}
                </span>
              </>
            ) : (
              <span className="truncate text-[#64748B]">{placeholder}</span>
            )}
          </span>
          <ChevronDownIcon className="h-3.5 w-3.5 shrink-0 text-[#64748B]" />
        </button>
      ) : (
        <button
          ref={triggerRef}
          id={triggerId}
          type="button"
          onClick={openPicker}
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          aria-describedby={describedBy}
          className={`flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-3 rounded-xl border bg-white px-3.5 text-left text-[max(1rem,1em)] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85B1C]/25 active:scale-[0.99] ${
            error
              ? "border-[#C53030] ring-1 ring-[#C53030]/20"
              : "border-black/[0.14] hover:border-black/[0.26] focus-visible:border-[#E85B1C]"
          }`}
        >
          <span className="flex min-w-0 items-center gap-2.5">
            {selectedMeta ? (
              <>
                <CityIcon city={selectedMeta.name} size="sm" />
                <span className="truncate font-semibold text-[#141C2B]">
                  {selectedMeta.label}
                </span>
              </>
            ) : (
              <span className="flex items-center gap-2 truncate text-[#5F5D58]">
                <MapPinIcon className="h-4 w-4 shrink-0 text-[#8E8A82]" />
                <span>{placeholder}</span>
              </span>
            )}
          </span>
          <ChevronDownIcon className="h-[18px] w-[18px] shrink-0 text-[#5F5D58]" />
        </button>
      )}

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        {...closedByAttr}
        className="dialog-sheet m-0 mt-auto w-full max-w-none overflow-hidden rounded-t-[24px] bg-white p-0 text-[#141C2B] shadow-[0_-8px_40px_rgba(20,28,43,0.18)] backdrop:bg-[#0B1220]/45 backdrop:backdrop-blur-[2px] sm:m-auto sm:max-h-[82vh] sm:max-w-[440px] sm:rounded-[24px] sm:shadow-[0_24px_64px_rgba(20,28,43,0.22)]"
      >
        <div className="flex max-h-[84dvh] flex-col bg-white sm:max-h-[80vh]">
          {/* Grab handle on mobile */}
          <div className="flex justify-center pt-2.5 pb-1 sm:hidden">
            <span
              aria-hidden="true"
              className="h-1 w-10 rounded-full bg-black/[0.14]"
            />
          </div>

          {/* Header */}
          <div className="flex items-center justify-between border-b border-black/[0.06] px-5 pt-2 pb-3.5 sm:pt-4">
            <div>
              <h2
                id={titleId}
                className="text-[18px] font-bold tracking-[-0.02em] text-[#141C2B]"
              >
                {includeAllOption ? "Choose location" : "Select city"}
              </h2>
              <p className="mt-0.5 text-[13px] text-[#64748B]">
                Pick an emirate across the UAE
              </p>
            </div>
            <button
              type="button"
              onClick={closePicker}
              aria-label="Close city picker"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#F4F5F7] text-[#334155] transition-colors hover:bg-[#E7E9EE] active:scale-[0.95]"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          </div>

          {/* Search bar */}
          <div className="border-b border-black/[0.05] px-5 py-3">
            <label htmlFor={searchId} className="sr-only">
              Search UAE cities or landmarks
            </label>
            <div className="relative flex items-center">
              <SearchIcon className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#64748B]" />
              <input
                ref={searchInputRef}
                id={searchId}
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search city or landmark (e.g. Dubai, Mosque)"
                className="h-11 w-full rounded-xl border border-black/[0.08] bg-[#F6F7F9] pr-9 pl-10 text-[15px] text-[#141C2B] placeholder:text-[#7A8291] transition-colors focus:border-[#E85B1C] focus:bg-white focus:outline-none"
              />
              {search ? (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    searchInputRef.current?.focus();
                  }}
                  aria-label="Clear search"
                  className="absolute right-2.5 inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-black/[0.08] text-[#334155] hover:bg-black/[0.14]"
                >
                  <CloseIcon className="h-3.5 w-3.5" />
                </button>
              ) : null}
            </div>
          </div>

          {/* City list with 3D landmark icons */}
          <div className="flex-1 overflow-y-auto px-4 py-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
            {filteredCities.length === 0 ? (
              <div className="py-10 text-center">
                <p className="text-[14.5px] font-semibold text-[#141C2B]">
                  No city matches &ldquo;{search}&rdquo;
                </p>
                <p className="mt-1 text-[13px] text-[#64748B]">
                  Try Dubai, Abu Dhabi, Sharjah, or Al Ain.
                </p>
              </div>
            ) : (
              <ul
                role="listbox"
                aria-label="UAE cities"
                className="overflow-hidden rounded-2xl border border-black/[0.06] bg-white divide-y divide-black/[0.05]"
              >
                {filteredCities.map((city) => {
                  const isSelected =
                    city.name === "All"
                      ? isAllSelected
                      : value === city.name;

                  return (
                    <li key={city.name} role="option" aria-selected={isSelected}>
                      <button
                        type="button"
                        onClick={() => handleSelect(city.name)}
                        className={`flex min-h-[60px] w-full cursor-pointer items-center gap-3.5 px-3.5 py-2.5 text-left transition-colors duration-150 active:scale-[0.99] ${
                          isSelected
                            ? "bg-[#FFF6F0]"
                            : "bg-white hover:bg-[#F8F9FB]"
                        }`}
                      >
                        <CityIcon city={city.name} size="lg" />
                        <div className="min-w-0 flex-1">
                          <p
                            className={`truncate text-[15px] leading-tight ${
                              isSelected
                                ? "font-bold text-[#C84A14]"
                                : "font-semibold text-[#141C2B]"
                            }`}
                          >
                            {city.label}
                          </p>
                          <p className="mt-0.5 truncate text-[12.5px] text-[#64748B]">
                            {city.landmark}
                          </p>
                        </div>
                        <span
                          aria-hidden="true"
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-all duration-150 ${
                            isSelected
                              ? "border-[#E85B1C] bg-[#E85B1C] text-white scale-100"
                              : "border-black/[0.16] bg-white text-transparent scale-95"
                          }`}
                        >
                          <CheckIcon className="h-3.5 w-3.5" />
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
