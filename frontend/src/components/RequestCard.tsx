import {
  formatAed,
  formatQuoteCount,
  formatRelativeTime,
  type RequestItem,
} from "@/lib/api";
import { ChevronRightIcon, MapPinIcon } from "./CategoryIcon";
import { ServiceIcon } from "./ServiceIcon";

export function BookmarkIcon({
  filled = false,
  className = "h-[18px] w-[18px]",
}: {
  filled?: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M6.5 4.75A2.25 2.25 0 0 1 8.75 2.5h6.5a2.25 2.25 0 0 1 2.25 2.25v15.8a.65.65 0 0 1-1.02.53L12 17.95l-4.48 3.13a.65.65 0 0 1-1.02-.53V4.75Z" />
    </svg>
  );
}

interface RequestCardProps {
  request: RequestItem;
  nowMs: number | null;
  onSelect: (request: RequestItem) => void;
  isSaved?: boolean;
  onToggleSave?: (requestId: number) => void;
}

export function RequestCard({
  request,
  nowMs,
  onSelect,
  isSaved = false,
  onToggleSave,
}: RequestCardProps) {
  const relativeTime =
    nowMs !== null ? formatRelativeTime(request.createdAt, nowMs) : "";
  const hasQuotes = request.quoteCount > 0;
  const quoteBadgeText = hasQuotes ? formatQuoteCount(request.quoteCount) : "Open";

  const quotePill = (
    <span
      className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-2.5 py-0.5 sm:py-1 text-[12px] sm:text-[12.5px] font-semibold leading-[1.3] tabular-nums ${
        hasQuotes
          ? "bg-[#E7F6EC] text-[#17703D]"
          : "bg-[#FEF4E6] text-[#9A5B13]"
      }`}
    >
      {quoteBadgeText}
    </span>
  );

  return (
    <li>
      <div
        role="presentation"
        className="group relative transition-colors duration-150 hover:bg-[#F8F9FB]"
      >
        <button
          type="button"
          onClick={() => onSelect(request)}
          className="flex w-full items-start sm:items-center gap-3.5 px-4 py-4 sm:px-5 text-left transition-all duration-150 active:scale-[0.99] active:bg-[#F1F3F6] focus-visible:outline-offset-[-2px] cursor-pointer"
          aria-label={`${request.title}, ${request.category} in ${request.city}, budget ${formatAed(request.budgetAed)}, ${formatQuoteCount(request.quoteCount)}. View details and quotes.`}
        >
          <ServiceIcon
            title={request.title}
            category={request.category}
            categoryGroup={request.categoryGroup}
            size="md"
            className="mt-0.5 sm:mt-0 transition-transform duration-200 group-hover:scale-[1.03]"
          />

          {/* Mobile layout: title top (room for bookmark), city · quote badge · AED bottom */}
          <div className="min-w-0 flex-1 sm:hidden">
            <div className={`min-h-[30px] ${onToggleSave ? "pr-11" : ""}`}>
              <p className="text-[15px] font-bold leading-[1.3] tracking-[-0.015em] text-[#141C2B] break-words">
                {request.title}
              </p>
            </div>
            <div className="mt-2.5 flex items-center justify-between gap-2">
              <span className="inline-flex min-w-0 items-center gap-1 text-[12.5px] font-medium text-[#535D6E]">
                <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-[#7A8394]" />
                <span className="truncate">{request.city}</span>
              </span>
              {quotePill}
              <p className="shrink-0 whitespace-nowrap text-[14.5px] font-extrabold tracking-[-0.015em] text-[#141C2B] tabular-nums">
                {formatAed(request.budgetAed)}
              </p>
            </div>
          </div>

          {/* Desktop layout: single-row title/meta left, green quote pill + bold AED + bookmark right */}
          <div
            className={`hidden sm:flex min-w-0 flex-1 items-center justify-between gap-5 ${
              onToggleSave ? "pr-11" : ""
            }`}
          >
            <div className="min-w-0 flex-1">
              <p className="text-[16px] font-bold leading-[1.3] tracking-[-0.018em] text-[#141C2B] break-words">
                {request.title}
              </p>
              <p className="mt-1 flex flex-wrap items-center gap-x-1.5 text-[13.5px] leading-[1.4] text-[#535D6E]">
                <span>{request.category}</span>
                <span aria-hidden="true" className="text-[#CBD1DA]">
                  ·
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPinIcon className="h-[14px] w-[14px] shrink-0 text-[#7A8394]" />
                  <span>{request.city}</span>
                </span>
                {relativeTime && (
                  <>
                    <span aria-hidden="true" className="text-[#CBD1DA]">
                      ·
                    </span>
                    <span className="text-[#687385]">{relativeTime}</span>
                  </>
                )}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              {quotePill}
              <p className="min-w-[84px] text-right text-[16px] font-extrabold leading-[1.3] tracking-[-0.018em] text-[#141C2B] tabular-nums">
                {formatAed(request.budgetAed)}
              </p>
              <ChevronRightIcon className="h-4 w-4 shrink-0 text-[#B8C0CC] opacity-0 -translate-x-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0" />
            </div>
          </div>
        </button>

        {onToggleSave && (
          <button
            type="button"
            onClick={() => onToggleSave(request.id)}
            aria-pressed={isSaved}
            aria-label={isSaved ? "Remove bookmark" : "Save request"}
            title={isSaved ? "Remove bookmark" : "Save request"}
            className={`absolute right-2.5 top-2.5 sm:right-3.5 sm:top-1/2 sm:-translate-y-1/2 z-10 inline-flex h-10 w-10 sm:h-9 sm:w-9 items-center justify-center rounded-full transition-all duration-150 active:scale-90 focus-visible:outline-offset-[-2px] cursor-pointer ${
              isSaved
                ? "bg-[#FFF0E8] text-[#EC4E14] hover:bg-[#FFE3D4]"
                : "text-[#8A93A2] hover:bg-[#EEF0F4] hover:text-[#141C2B]"
            }`}
          >
            <BookmarkIcon filled={isSaved} className="h-[18px] w-[18px]" />
          </button>
        )}
      </div>
    </li>
  );
}
