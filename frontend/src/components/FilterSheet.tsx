"use client";

import { useEffect, useId, useRef } from "react";
import { UAE_CITIES } from "@/lib/api";
import { attachDialogLightDismiss, closeDialogSmoothly } from "@/lib/dialog";
import { CloseIcon } from "./CategoryIcon";

export type QuoteStatusFilter = "all" | "quoted" | "open";

export interface FilterSheetProps {
  open: boolean;
  selectedCity: string;
  quoteStatus: QuoteStatusFilter;
  onCityChange: (city: string) => void;
  onQuoteStatusChange: (status: QuoteStatusFilter) => void;
  onReset: () => void;
  onClose: () => void;
}

const QUOTE_STATUS_OPTIONS: ReadonlyArray<{
  value: QuoteStatusFilter;
  label: string;
}> = [
  { value: "all", label: "All" },
  { value: "quoted", label: "Has quotes" },
  { value: "open", label: "Open only" },
];

export function FilterSheet({
  open,
  selectedCity,
  quoteStatus,
  onCityChange,
  onQuoteStatusChange,
  onReset,
  onClose,
}: FilterSheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const onCloseRef = useRef(onClose);
  const titleId = useId();
  const statusLegendId = useId();
  const cityLegendId = useId();
  const closedByAttr = { closedby: "any" } as Record<string, string>;

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      dialog.removeAttribute("data-closing");
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      void closeDialogSmoothly(dialog);
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const requestClose = () => {
      void closeDialogSmoothly(dialog);
    };

    const detachLightDismiss = attachDialogLightDismiss(dialog, requestClose);

    const handleNativeClose = () => {
      onCloseRef.current();
    };

    dialog.addEventListener("close", handleNativeClose);
    return () => {
      detachLightDismiss();
      dialog.removeEventListener("close", handleNativeClose);
    };
  }, []);

  const isCityAll = selectedCity === "" || selectedCity === "All";
  const activeCount =
    (isCityAll ? 0 : 1) + (quoteStatus !== "all" ? 1 : 0);

  const handleDismiss = () => {
    void closeDialogSmoothly(dialogRef.current);
  };

  return (
    <dialog
      ref={dialogRef}
      {...closedByAttr}
      aria-labelledby={titleId}
      className="app-dialog sheet-dialog"
    >
      <div className="flex flex-col">
        {/* Top bar */}
        <div className="px-5 pt-3 pb-4 sm:px-6 sm:pt-5">
          <div
            aria-hidden="true"
            className="mx-auto mb-3.5 h-1 w-10 rounded-full bg-[#DCD9D2] sm:hidden"
          />

          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <h2
                id={titleId}
                className="text-[20px] font-extrabold tracking-[-0.025em] text-[#141413]"
              >
                Filters
              </h2>
              {activeCount > 0 ? (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FFF0E8] px-1.5 text-[11.5px] font-bold tabular-nums text-[#C9410E]">
                  {activeCount}
                </span>
              ) : null}
            </div>

            <button
              type="button"
              onClick={handleDismiss}
              aria-label="Close filters"
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#5F5D58] transition-colors hover:bg-[#F3F1ED] hover:text-[#141413]"
            >
              <CloseIcon className="h-[18px] w-[18px]" />
            </button>
          </div>
        </div>

        {/* Options */}
        <div className="space-y-6 border-t border-[#F0EFEA] px-5 py-5 sm:px-6">
          <fieldset aria-labelledby={statusLegendId}>
            <legend
              id={statusLegendId}
              className="mb-3 text-[13px] font-bold tracking-[-0.01em] text-[#141413]"
            >
              Quote status
            </legend>
            <div className="flex flex-wrap gap-2">
              {QUOTE_STATUS_OPTIONS.map((option) => {
                const isSelected = quoteStatus === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onQuoteStatusChange(option.value)}
                    className={`min-h-[40px] cursor-pointer rounded-full border px-4 text-[13.5px] font-semibold transition-all duration-150 ${
                      isSelected
                        ? "border-[#181715] bg-[#181715] text-white shadow-[0_1px_2px_rgba(20,20,19,0.12)]"
                        : "border-black/[0.09] bg-[#FAF9F6] text-[#353330] hover:border-black/[0.18] hover:bg-[#F3F1ED]"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <fieldset aria-labelledby={cityLegendId}>
            <legend
              id={cityLegendId}
              className="mb-3 text-[13px] font-bold tracking-[-0.01em] text-[#141413]"
            >
              City
            </legend>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                aria-pressed={isCityAll}
                onClick={() => onCityChange("All")}
                className={`min-h-[40px] cursor-pointer rounded-full border px-4 text-[13.5px] font-semibold transition-all duration-150 ${
                  isCityAll
                    ? "border-[#181715] bg-[#181715] text-white shadow-[0_1px_2px_rgba(20,20,19,0.12)]"
                    : "border-black/[0.09] bg-[#FAF9F6] text-[#353330] hover:border-black/[0.18] hover:bg-[#F3F1ED]"
                }`}
              >
                All UAE
              </button>
              {UAE_CITIES.map((city) => {
                const isSelected = selectedCity === city;
                return (
                  <button
                    key={city}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onCityChange(city)}
                    className={`min-h-[40px] cursor-pointer rounded-full border px-4 text-[13.5px] font-semibold transition-all duration-150 ${
                      isSelected
                        ? "border-[#181715] bg-[#181715] text-white shadow-[0_1px_2px_rgba(20,20,19,0.12)]"
                        : "border-black/[0.09] bg-[#FAF9F6] text-[#353330] hover:border-black/[0.18] hover:bg-[#F3F1ED]"
                    }`}
                  >
                    {city}
                  </button>
                );
              })}
            </div>
          </fieldset>
        </div>

        {/* Footer actions */}
        <div className="flex items-center justify-between gap-3 border-t border-[#F0EFEA] px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-6 sm:pb-5">
          <button
            type="button"
            onClick={onReset}
            disabled={activeCount === 0}
            className="min-h-[44px] cursor-pointer rounded-full px-4 text-[14px] font-semibold text-[#5F5D58] transition-colors hover:bg-[#F3F1ED] hover:text-[#141413] disabled:cursor-default disabled:text-[#A5A19A] disabled:hover:bg-transparent"
          >
            Reset
          </button>

          <button
            type="button"
            onClick={handleDismiss}
            className="min-h-[44px] cursor-pointer rounded-full bg-[#EC4E14] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#D4420E] active:bg-[#B9380B]"
          >
            Show results
          </button>
        </div>
      </div>
    </dialog>
  );
}
