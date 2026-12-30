"use client";

import { useEffect, useId, useRef } from "react";
import type { RequestItem } from "@/lib/api";
import {
  attachDialogLightDismiss,
  closeDialogSmoothly,
} from "@/lib/dialog";
import { CloseIcon } from "./CategoryIcon";
import { RequestForm } from "./RequestForm";

interface MobileQuoteSheetProps {
  open: boolean;
  onClose: () => void;
  onSuccess: (created: RequestItem) => void;
  defaultCategory?: string;
}

export function MobileQuoteSheet({
  open,
  onClose,
  onSuccess,
  defaultCategory,
}: MobileQuoteSheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const closedByAttr = { closedby: "any" } as Record<string, string>;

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
      onClose();
    };

    dialog.addEventListener("close", handleNativeClose);
    return () => {
      detachLightDismiss();
      dialog.removeEventListener("close", handleNativeClose);
    };
  }, [onClose]);

  function handleDismiss() {
    void closeDialogSmoothly(dialogRef.current);
  }

  function handleSuccess(created: RequestItem) {
    onSuccess(created);
    void closeDialogSmoothly(dialogRef.current);
  }

  return (
    <dialog
      ref={dialogRef}
      {...closedByAttr}
      aria-labelledby={titleId}
      className="app-dialog sheet-dialog"
    >
      <div className="px-5 pt-3 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-7">
        {/* Subtle handle bar (mobile bottom sheet only) */}
        <div
          aria-hidden="true"
          className="mx-auto mb-4 h-1 w-10 rounded-full bg-[#DCD9D2] sm:hidden"
        />

        <div className="mb-5 flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <h2
              id={titleId}
              className="text-[26px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#141413]"
            >
              Request a
              <br />
              quote
            </h2>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/toolbox.png"
              alt=""
              width={72}
              height={72}
              className="h-[68px] w-auto object-contain mix-blend-multiply select-none"
            />
          </div>

          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Close request a quote form"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#5F5D58] transition-colors hover:bg-[#F3F1ED] hover:text-[#141413] cursor-pointer"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        <RequestForm
          idPrefix="modal-quote"
          defaultCategory={defaultCategory}
          onSuccess={handleSuccess}
        />
      </div>
    </dialog>
  );
}
