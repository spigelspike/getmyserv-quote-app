"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { attachDialogLightDismiss, closeDialogSmoothly } from "@/lib/dialog";
import { BrandLogo } from "./BrandLogo";

export const ONBOARDING_STORAGE_KEY = "getmyserv_onboarding_seen";

interface OnboardingSlide {
  id: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  eyebrow: string;
  heading: string;
  body: string;
}

const SLIDES: OnboardingSlide[] = [
  {
    id: "explore",
    image: "/onboarding/explore.png",
    width: 639,
    height: 560,
    alt: "Home, car, toolbox, and laptop arranged around a vermilion map pin",
    eyebrow: "UAE Services Hub",
    heading: "Every service you need, in one place",
    body: "From AC repair and home cleaning to car washes, moving, and laptop fixes — discover trusted local pros across all Emirates.",
  },
  {
    id: "post",
    image: "/onboarding/post.png",
    width: 598,
    height: 560,
    alt: "Service request clipboard with an orange checkmark, pencil, clock, and coin",
    eyebrow: "Fast & Free",
    heading: "Post a request in 30 seconds",
    body: "Pick a category, describe the job, and set your budget in AED. No hidden fees and no back-and-forth calls.",
  },
  {
    id: "quotes",
    image: "/onboarding/quotes.png",
    width: 664,
    height: 560,
    alt: "Three fanned quote cards with the top offer highlighted by a star and handshake",
    eyebrow: "Compare Confidently",
    heading: "Get quotes from local pros",
    body: "See quote counts at a glance, compare transparent offers side by side, and pick the provider that fits your budget.",
  },
];

const SWIPE_THRESHOLD_PX = 45;

export function OnboardingModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const primaryButtonRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  const pointerStartRef = useRef<{
    x: number;
    y: number;
    id: number;
    axis: "x" | "y" | null;
  } | null>(null);

  const headingId = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  const closedByAttr = { closedby: "any" } as Record<string, string>;
  const isFirst = activeIndex === 0;
  const isLast = activeIndex === SLIDES.length - 1;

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
        requestAnimationFrame(() => {
          primaryButtonRef.current?.focus();
        });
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
      dialog.returnValue = "";
      setActiveIndex(0);
      setDragOffsetPx(0);
      setIsDragging(false);
      setAnnouncement("");
      onCloseRef.current();
    };

    dialog.addEventListener("close", handleNativeClose);
    return () => {
      detachLightDismiss();
      dialog.removeEventListener("close", handleNativeClose);
    };
  }, []);

  const goToSlide = useCallback((nextIndex: number) => {
    const clamped = Math.max(0, Math.min(SLIDES.length - 1, nextIndex));
    setActiveIndex((prev) => {
      if (prev === clamped) return prev;
      const slide = SLIDES[clamped];
      setAnnouncement(
        `Step ${clamped + 1} of ${SLIDES.length}: ${slide.heading}`
      );
      return clamped;
    });
  }, []);

  const handleDismiss = useCallback(() => {
    void closeDialogSmoothly(dialogRef.current);
  }, []);

  const handleNext = useCallback(() => {
    if (isLast) {
      handleDismiss();
    } else {
      goToSlide(activeIndex + 1);
    }
  }, [activeIndex, goToSlide, handleDismiss, isLast]);

  const handleBack = useCallback(() => {
    if (!isFirst) {
      goToSlide(activeIndex - 1);
    }
  }, [activeIndex, goToSlide, isFirst]);

  const handleKeyDown = useCallback(
    (event: ReactKeyboardEvent<HTMLDialogElement>) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT")
      ) {
        return;
      }

      if (event.key === "ArrowRight") {
        if (!isLast) {
          event.preventDefault();
          goToSlide(activeIndex + 1);
        }
      } else if (event.key === "ArrowLeft") {
        if (!isFirst) {
          event.preventDefault();
          goToSlide(activeIndex - 1);
        }
      }
    },
    [activeIndex, goToSlide, isFirst, isLast]
  );

  const handlePointerDown = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      pointerStartRef.current = {
        x: event.clientX,
        y: event.clientY,
        id: event.pointerId,
        axis: null,
      };
    },
    []
  );

  const handlePointerMove = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      const start = pointerStartRef.current;
      if (!start || start.id !== event.pointerId) return;

      const deltaX = event.clientX - start.x;
      const deltaY = event.clientY - start.y;

      if (!start.axis) {
        if (Math.abs(deltaX) < 8 && Math.abs(deltaY) < 8) return;
        if (Math.abs(deltaX) > Math.abs(deltaY)) {
          start.axis = "x";
          setIsDragging(true);
          event.currentTarget.setPointerCapture?.(event.pointerId);
        } else {
          start.axis = "y";
          return;
        }
      }

      if (start.axis === "x") {
        // Light resistance when pulling past the first or last slide
        const atEdge =
          (activeIndex === 0 && deltaX > 0) ||
          (activeIndex === SLIDES.length - 1 && deltaX < 0);
        setDragOffsetPx(atEdge ? deltaX * 0.25 : deltaX);
      }
    },
    [activeIndex]
  );

  const finishPointer = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>, cancelled: boolean) => {
      const start = pointerStartRef.current;
      if (!start || start.id !== event.pointerId) return;

      const deltaX = event.clientX - start.x;
      const wasHorizontal = start.axis === "x";

      if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }

      pointerStartRef.current = null;
      setIsDragging(false);
      setDragOffsetPx(0);

      if (!cancelled && wasHorizontal && Math.abs(deltaX) >= SWIPE_THRESHOLD_PX) {
        if (deltaX < 0 && activeIndex < SLIDES.length - 1) {
          goToSlide(activeIndex + 1);
        } else if (deltaX > 0 && activeIndex > 0) {
          goToSlide(activeIndex - 1);
        }
      }
    },
    [activeIndex, goToSlide]
  );

  const translateValue = `calc(${-activeIndex * 100}% + ${dragOffsetPx}px)`;

  return (
    <dialog
      ref={dialogRef}
      {...closedByAttr}
      aria-labelledby={`${headingId}-${activeIndex}`}
      aria-roledescription="carousel"
      onKeyDown={handleKeyDown}
      className={[
        "fixed inset-x-0 bottom-0 top-auto m-0 mx-auto max-h-[94dvh] w-full max-w-none flex-col overflow-x-hidden overflow-y-auto",
        "rounded-t-[24px] border-0 bg-white p-0 text-[#141413]",
        "shadow-[0_-10px_44px_rgba(20,20,19,0.16)]",
        "opacity-0 transition-[opacity,translate,scale,display,overlay] duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)] [transition-behavior:allow-discrete]",
        "open:flex [&:not([data-closing])]:open:opacity-100 starting:open:opacity-0",
        "motion-safe:translate-y-6 motion-safe:[&:not([data-closing])]:open:translate-y-0 starting:motion-safe:open:translate-y-6",
        "motion-reduce:duration-100",
        "sm:inset-0 sm:m-auto sm:max-h-[min(90dvh,680px)] sm:w-[min(calc(100vw-2rem),540px)] sm:max-w-[540px]",
        "sm:rounded-[24px] sm:border sm:border-[#E5E3DE]",
        "sm:shadow-[0_2px_6px_rgba(20,20,19,0.05),0_28px_64px_rgba(20,20,19,0.18)]",
        "motion-safe:sm:translate-y-2 motion-safe:sm:scale-[0.97]",
        "motion-safe:sm:[&:not([data-closing])]:open:translate-y-0 motion-safe:sm:[&:not([data-closing])]:open:scale-100",
        "starting:motion-safe:sm:open:translate-y-2 starting:motion-safe:sm:open:scale-[0.97]",
      ].join(" ")}
    >
      {/* Mobile sheet grab handle */}
      <div
        aria-hidden="true"
        className="mx-auto mt-2.5 h-1 w-10 shrink-0 rounded-full bg-[#DCD9D2] sm:hidden"
      />

      {/* Modal top header */}
      <div className="flex shrink-0 items-center justify-between gap-3 px-5 pt-3 pb-1 sm:px-7 sm:pt-5 sm:pb-2">
        <BrandLogo className="origin-left scale-[0.82] sm:scale-[0.88]" />

        <button
          type="button"
          onClick={handleDismiss}
          aria-label={isLast ? "Close onboarding" : "Skip onboarding"}
          className="inline-flex min-h-[36px] shrink-0 cursor-pointer items-center rounded-full px-3.5 py-1.5 text-[14px] font-semibold text-[#5F5D58] transition-colors hover:bg-[#F3F1ED] hover:text-[#141413] active:bg-[#E9E6DF]"
        >
          {isLast ? "Close" : "Skip"}
        </button>
      </div>

      {/* Swipeable horizontal slide track */}
      <div
        className="relative w-full overflow-hidden touch-pan-y select-none"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={(event) => finishPointer(event, false)}
        onPointerCancel={(event) => finishPointer(event, true)}
      >
        <div
          className={[
            "flex w-full",
            isDragging
              ? "transition-none"
              : "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          ].join(" ")}
          style={{ transform: `translateX(${translateValue})` }}
        >
          {SLIDES.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <div
                key={slide.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${SLIDES.length}`}
                aria-hidden={!isActive}
                inert={!isActive}
                className={[
                  "flex w-full shrink-0 flex-col items-center px-6 pt-2 pb-3 text-center sm:px-10 sm:pt-3 sm:pb-4",
                  "transition-opacity duration-300 motion-reduce:transition-none",
                  isActive ? "opacity-100" : "opacity-35",
                ].join(" ")}
              >
                <div className="mb-4 flex h-[196px] w-full items-center justify-center bg-white sm:mb-6 sm:h-[238px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={slide.image}
                    alt={slide.alt}
                    width={slide.width}
                    height={slide.height}
                    loading="eager"
                    decoding="async"
                    draggable={false}
                    className="h-full w-auto max-w-[92%] object-contain mix-blend-multiply select-none"
                  />
                </div>

                <span className="mb-2.5 inline-flex items-center rounded-full bg-[#FFF0E8] px-3 py-1 text-[12px] font-bold tracking-[0.02em] text-[#B9380B]">
                  {slide.eyebrow}
                </span>

                <h1
                  id={`${headingId}-${index}`}
                  className="max-w-[19ch] text-[23px] font-extrabold leading-[1.16] tracking-[-0.03em] text-[#141413] text-balance sm:max-w-none sm:text-[26px]"
                >
                  {slide.heading}
                </h1>

                <p className="mt-2.5 max-w-[40ch] text-[14.5px] leading-[1.58] text-[#5F5D58] sm:mt-3 sm:text-[15px]">
                  {slide.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Live status announcement for slide changes */}
      <p className="visually-hidden" role="status" aria-live="polite">
        {announcement}
      </p>

      {/* Progress dots */}
      <nav
        aria-label="Onboarding steps"
        className="flex shrink-0 items-center justify-center gap-1 pt-2 pb-4 sm:pb-5"
      >
        {SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => goToSlide(index)}
              aria-current={isActive ? "step" : undefined}
              aria-label={`Go to step ${index + 1} of ${SLIDES.length}: ${slide.eyebrow}`}
              className="group inline-flex h-7 min-w-7 cursor-pointer items-center justify-center rounded-full px-1 transition-transform active:scale-95"
            >
              <span
                className={[
                  "block h-2 rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                  isActive
                    ? "w-7 bg-[#EC4E14]"
                    : "w-2 bg-[#DCD9D2] group-hover:bg-[#B8B4AC]",
                ].join(" ")}
              />
            </button>
          );
        })}
      </nav>

      {/* Footer navigation controls */}
      <div className="flex shrink-0 items-center justify-between gap-3 border-t border-[#ECEAE5] bg-[#FFFFFF] px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-7 sm:py-5">
        <button
          type="button"
          onClick={handleBack}
          tabIndex={isFirst ? -1 : 0}
          aria-hidden={isFirst}
          className={[
            "inline-flex h-11 shrink-0 cursor-pointer items-center gap-1 rounded-full px-3.5 text-[14.5px] font-semibold text-[#5F5D58] transition-colors hover:bg-[#F3F1ED] hover:text-[#141413] active:bg-[#E9E6DF]",
            isFirst ? "invisible pointer-events-none" : "visible",
          ].join(" ")}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            className="h-4 w-4 shrink-0"
          >
            <path
              d="M10 3.5L5.5 8L10 12.5"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Back</span>
        </button>

        <button
          ref={primaryButtonRef}
          type="button"
          onClick={handleNext}
          className="inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#EC4E14] px-6 text-[15px] font-semibold text-white shadow-[0_2px_10px_rgba(236,78,20,0.28)] transition-colors hover:bg-[#D4420E] active:bg-[#B9380B]"
        >
          <span>{isLast ? "Explore categories" : "Next"}</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            className="h-4 w-4 shrink-0"
          >
            <path
              d="M3.25 8H12.75M12.75 8L8.5 3.75M12.75 8L8.5 12.25"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </dialog>
  );
}
