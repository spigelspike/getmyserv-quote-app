"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import {
  ApiError,
  createQuote,
  fetchRequestDetail,
  formatAed,
  formatQuoteCount,
  formatShortDate,
  type QuoteItem,
  type RequestDetail,
  type RequestItem,
} from "@/lib/api";
import {
  attachDialogLightDismiss,
  closeDialogSmoothly,
} from "@/lib/dialog";
import {
  AlertCircleIcon,
  ChatBubbleIcon,
  CheckCircleIcon,
  CloseIcon,
  MapPinIcon,
  PlusIcon,
} from "./CategoryIcon";
import { BookmarkIcon } from "./RequestCard";
import { ServiceIcon } from "./ServiceIcon";

type QuoteField = "providerName" | "amountAed" | "message";

interface RequestDetailDialogProps {
  request: RequestItem | null;
  onClose: () => void;
  onQuoteAdded: (requestId: number, quoteCount: number) => void;
  isSaved?: boolean;
  onToggleSave?: (requestId: number) => void;
}

export function RequestDetailDialog({
  request,
  onClose,
  onQuoteAdded,
  isSaved = false,
  onToggleSave,
}: RequestDetailDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const closedByAttr = { closedby: "any" } as Record<string, string>;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (request) {
      dialog.removeAttribute("data-closing");
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      void closeDialogSmoothly(dialog);
    }
  }, [request]);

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

  return (
    <dialog
      ref={dialogRef}
      {...closedByAttr}
      aria-labelledby={titleId}
      className="app-dialog detail-dialog"
    >
      {request && (
        <RequestDetailBody
          key={request.id}
          request={request}
          titleId={titleId}
          onClose={() => void closeDialogSmoothly(dialogRef.current)}
          onQuoteAdded={onQuoteAdded}
          isSaved={isSaved}
          onToggleSave={onToggleSave}
        />
      )}
    </dialog>
  );
}

interface RequestDetailBodyProps {
  request: RequestItem;
  titleId: string;
  onClose: () => void;
  onQuoteAdded: (requestId: number, quoteCount: number) => void;
  isSaved: boolean;
  onToggleSave?: (requestId: number) => void;
}

function RequestDetailBody({
  request,
  titleId,
  onClose,
  onQuoteAdded,
  isSaved,
  onToggleSave,
}: RequestDetailBodyProps) {
  const providerId = useId();
  const amountId = useId();
  const messageId = useId();

  const [detail, setDetail] = useState<RequestDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [reloadNonce, setReloadNonce] = useState(0);

  const [showQuoteForm, setShowQuoteForm] = useState(false);
  const [providerName, setProviderName] = useState("");
  const [amountAed, setAmountAed] = useState("");
  const [message, setMessage] = useState("");
  const [quoteErrors, setQuoteErrors] = useState<
    Partial<Record<QuoteField, string>>
  >({});
  const [quoteDirty, setQuoteDirty] = useState<
    Partial<Record<QuoteField, boolean>>
  >({});
  const [quoteFormError, setQuoteFormError] = useState<string | null>(null);
  const [quoteNotice, setQuoteNotice] = useState<string | null>(null);
  const [isSubmittingQuote, setIsSubmittingQuote] = useState(false);

  const providerRef = useRef<HTMLInputElement>(null);
  const amountRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const controller = new AbortController();

    fetchRequestDetail(request.id, controller.signal)
      .then((data) => {
        setDetail(data);
        setLoadError(null);
        setLoading(false);
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setLoadError(
          error instanceof Error
            ? error.message === "Failed to fetch"
              ? "Could not reach the server to load quotes."
              : error.message
            : "Could not load request details."
        );
        setLoading(false);
      });

    return () => controller.abort();
  }, [request.id, reloadNonce]);

  function handleRetryLoad() {
    setLoading(true);
    setLoadError(null);
    setReloadNonce((n) => n + 1);
  }

  function validateQuoteField(
    name: QuoteField,
    vals: { providerName: string; amountAed: string; message: string }
  ): string | undefined {
    if (name === "providerName") {
      const trimmed = vals.providerName.trim();
      if (!trimmed) return "Enter a provider or company name.";
      if (trimmed.length < 2) return "Name must be at least 2 characters.";
      return undefined;
    }
    if (name === "amountAed") {
      const cleaned = vals.amountAed.replace(/,/g, "").trim();
      if (!cleaned) return "Enter a quote amount in AED.";
      if (!/^\d+$/.test(cleaned)) {
        return cleaned.includes(".")
          ? "Enter a whole number in AED (no decimals)."
          : "Enter a valid positive whole number.";
      }
      const parsed = Number(cleaned);
      if (!Number.isSafeInteger(parsed) || parsed <= 0) {
        return "Amount must be greater than AED 0.";
      }
      if (parsed > 1_000_000) {
        return "Amount must be AED 1,000,000 or less.";
      }
      return undefined;
    }
    const trimmed = vals.message.trim();
    if (!trimmed) return "Include a short note describing the quote.";
    if (trimmed.length < 5) return "Message must be at least 5 characters.";
    return undefined;
  }

  function handleQuoteBlur(name: QuoteField) {
    if (!quoteDirty[name]) return;
    const err = validateQuoteField(name, { providerName, amountAed, message });
    setQuoteErrors((prev) => {
      if (!err) {
        if (!prev[name]) return prev;
        const next = { ...prev };
        delete next[name];
        return next;
      }
      return { ...prev, [name]: err };
    });
  }

  async function handleQuoteSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmittingQuote) return;

    const vals = { providerName, amountAed, message };
    const nextErrors: Partial<Record<QuoteField, string>> = {};
    (["providerName", "amountAed", "message"] as QuoteField[]).forEach((f) => {
      const err = validateQuoteField(f, vals);
      if (err) nextErrors[f] = err;
    });

    if (Object.keys(nextErrors).length > 0) {
      setQuoteErrors(nextErrors);
      setQuoteDirty({ providerName: true, amountAed: true, message: true });
      if (nextErrors.providerName) providerRef.current?.focus();
      else if (nextErrors.amountAed) amountRef.current?.focus();
      else if (nextErrors.message) messageRef.current?.focus();
      return;
    }

    setQuoteErrors({});
    setQuoteFormError(null);
    setIsSubmittingQuote(true);

    try {
      const { quote, quoteCount } = await createQuote(request.id, {
        providerName: providerName.trim(),
        amountAed: Number(amountAed.replace(/,/g, "").trim()),
        message: message.trim(),
      });

      setDetail((prev) => {
        if (!prev) {
          return {
            ...request,
            quoteCount,
            quotes: [quote],
          };
        }
        return {
          ...prev,
          quoteCount,
          quotes: [quote, ...prev.quotes],
        };
      });

      onQuoteAdded(request.id, quoteCount);
      setProviderName("");
      setAmountAed("");
      setMessage("");
      setQuoteDirty({});
      setShowQuoteForm(false);
      setQuoteNotice(`Quote from ${quote.providerName} added.`);
    } catch (error) {
      if (error instanceof ApiError && error.fieldErrors) {
        const mapped: Partial<Record<QuoteField, string>> = {};
        if (error.fieldErrors.providerName) {
          mapped.providerName = error.fieldErrors.providerName;
        }
        if (error.fieldErrors.amountAed) {
          mapped.amountAed = error.fieldErrors.amountAed;
        }
        if (error.fieldErrors.message) {
          mapped.message = error.fieldErrors.message;
        }
        if (Object.keys(mapped).length > 0) {
          setQuoteErrors(mapped);
          if (mapped.providerName) providerRef.current?.focus();
          else if (mapped.amountAed) amountRef.current?.focus();
          else if (mapped.message) messageRef.current?.focus();
          return;
        }
      }
      setQuoteFormError(
        error instanceof Error
          ? error.message === "Failed to fetch"
            ? "Could not reach the server. Please try again."
            : error.message
          : "Could not add quote right now."
      );
    } finally {
      setIsSubmittingQuote(false);
    }
  }

  const active = detail ?? request;
  const quotes: QuoteItem[] = detail?.quotes ?? [];
  const quoteCount = detail?.quoteCount ?? request.quoteCount;

  return (
    <div className="px-5 pt-3 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-7">
      {/* Mobile handle */}
      <div
        aria-hidden="true"
        className="mx-auto mb-4 h-1 w-10 rounded-full bg-[#DCD9D2] sm:hidden"
      />

      {/* Header */}
      <div className="flex items-start justify-between gap-4 border-b border-[#ECEFF3] pb-5">
        <div className="flex min-w-0 items-start gap-3.5">
          <ServiceIcon
            title={active.title}
            category={active.category}
            categoryGroup={active.categoryGroup}
            size="lg"
          />
          <div className="min-w-0">
            {active.categoryGroup && (
              <p className="mb-1 text-[12px] font-bold uppercase tracking-[0.04em] text-[#EC4E14]">
                {active.categoryGroup}
              </p>
            )}
            <h2
              id={titleId}
              className="text-[20px] sm:text-[22px] font-extrabold leading-[1.2] tracking-[-0.025em] text-[#141C2B] break-words"
            >
              {active.title}
            </h2>
            <p className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[14px] text-[#535D6E]">
              <span>{active.category}</span>
              <span aria-hidden="true" className="text-[#CBD1DA]">
                ·
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPinIcon className="w-3.5 h-3.5 shrink-0" />
                <span>{active.city}</span>
              </span>
              {active.createdAt && (
                <>
                  <span aria-hidden="true" className="text-[#CBD1DA]">
                    ·
                  </span>
                  <span>Posted {formatShortDate(active.createdAt)}</span>
                </>
              )}
            </p>
            <p className="mt-2 inline-flex items-center gap-2 text-[15px] font-extrabold text-[#141C2B] tabular-nums">
              <span>Budget {formatAed(active.budgetAed)}</span>
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          {onToggleSave && (
            <button
              type="button"
              onClick={() => onToggleSave(request.id)}
              aria-pressed={isSaved}
              aria-label={isSaved ? "Remove bookmark" : "Save request"}
              title={isSaved ? "Remove bookmark" : "Save request"}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition-all duration-150 active:scale-90 cursor-pointer ${
                isSaved
                  ? "bg-[#FFF0E8] text-[#EC4E14] hover:bg-[#FFE3D4]"
                  : "text-[#535D6E] hover:bg-[#EEF0F4] hover:text-[#141C2B]"
              }`}
            >
              <BookmarkIcon filled={isSaved} className="w-[18px] h-[18px]" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close request details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#535D6E] transition-all duration-150 active:scale-90 hover:bg-[#EEF0F4] hover:text-[#141C2B] cursor-pointer"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Quotes header + action */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <h3 className="inline-flex items-center gap-2 text-[15px] font-bold text-[#141413] tabular-nums">
          <ChatBubbleIcon className="w-4 h-4 text-[#5F5D58]" />
          <span>Quotes received ({quoteCount})</span>
        </h3>

        {!showQuoteForm && (
          <button
            type="button"
            onClick={() => {
              setQuoteNotice(null);
              setShowQuoteForm(true);
            }}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#DCD9D2] bg-white px-3 text-[13.5px] font-bold text-[#141413] transition-colors hover:border-[#EC4E14] hover:text-[#EC4E14] cursor-pointer"
          >
            <PlusIcon className="w-3.5 h-3.5" />
            <span>Add a sample quote</span>
          </button>
        )}
      </div>

      {quoteNotice && (
        <div
          role="status"
          className="banner-enter mt-3 flex items-center gap-2 rounded-xl border border-[#B9E4CC] bg-[#EDF8F2] px-3.5 py-2.5 text-[13.5px] font-medium text-[#1E6B45]"
        >
          <CheckCircleIcon className="w-4 h-4 shrink-0" />
          <span>{quoteNotice}</span>
        </div>
      )}

      {/* Collapsible sample quote form */}
      {showQuoteForm && (
        <form
          onSubmit={handleQuoteSubmit}
          noValidate
          className="banner-enter mt-4 space-y-3.5 rounded-2xl border border-[#E5E3DE] bg-[#FAF9F7] p-4"
        >
          <div className="flex items-center justify-between">
            <p className="text-[14px] font-bold text-[#141413]">
              Submit a sample quote
            </p>
            <button
              type="button"
              onClick={() => {
                setShowQuoteForm(false);
                setQuoteErrors({});
                setQuoteFormError(null);
              }}
              className="text-[13px] font-semibold text-[#5F5D58] hover:text-[#141413] cursor-pointer"
            >
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_160px] gap-3">
            <div>
              <label
                htmlFor={providerId}
                className="mb-1 block text-[13px] font-bold text-[#141413]"
              >
                Provider name
              </label>
              <input
                ref={providerRef}
                id={providerId}
                type="text"
                maxLength={80}
                placeholder="e.g. CoolAir Pros Dubai"
                value={providerName}
                onChange={(e) => {
                  setProviderName(e.target.value);
                  setQuoteDirty((p) => ({ ...p, providerName: true }));
                  setQuoteErrors((p) => ({ ...p, providerName: undefined }));
                }}
                onBlur={() => handleQuoteBlur("providerName")}
                aria-invalid={quoteErrors.providerName ? "true" : "false"}
                aria-describedby={
                  quoteErrors.providerName ? `${providerId}-err` : undefined
                }
                className={`w-full min-h-[48px] rounded-[10px] border bg-white px-3 text-[max(1rem,1em)] text-[#141413] placeholder:text-[#8E8A82] ${
                  quoteErrors.providerName
                    ? "border-[#C53030]"
                    : "border-[#DCD9D2]"
                }`}
              />
              {quoteErrors.providerName && (
                <p
                  id={`${providerId}-err`}
                  className="mt-1 text-[12.5px] font-medium text-[#C53030]"
                >
                  {quoteErrors.providerName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor={amountId}
                className="mb-1 block text-[13px] font-bold text-[#141413]"
              >
                Amount (AED)
              </label>
              <input
                ref={amountRef}
                id={amountId}
                type="text"
                inputMode="numeric"
                placeholder="e.g. 320"
                value={amountAed}
                onChange={(e) => {
                  setAmountAed(e.target.value);
                  setQuoteDirty((p) => ({ ...p, amountAed: true }));
                  setQuoteErrors((p) => ({ ...p, amountAed: undefined }));
                }}
                onBlur={() => handleQuoteBlur("amountAed")}
                aria-invalid={quoteErrors.amountAed ? "true" : "false"}
                aria-describedby={
                  quoteErrors.amountAed ? `${amountId}-err` : undefined
                }
                className={`w-full min-h-[48px] rounded-[10px] border bg-white px-3 text-[max(1rem,1em)] tabular-nums text-[#141413] placeholder:text-[#8E8A82] ${
                  quoteErrors.amountAed
                    ? "border-[#C53030]"
                    : "border-[#DCD9D2]"
                }`}
              />
              {quoteErrors.amountAed && (
                <p
                  id={`${amountId}-err`}
                  className="mt-1 text-[12.5px] font-medium text-[#C53030]"
                >
                  {quoteErrors.amountAed}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor={messageId}
              className="mb-1 block text-[13px] font-bold text-[#141413]"
            >
              Message
            </label>
            <textarea
              ref={messageRef}
              id={messageId}
              rows={2}
              maxLength={500}
              placeholder="Availability, what's included, warranty..."
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                setQuoteDirty((p) => ({ ...p, message: true }));
                setQuoteErrors((p) => ({ ...p, message: undefined }));
              }}
              onBlur={() => handleQuoteBlur("message")}
              aria-invalid={quoteErrors.message ? "true" : "false"}
              aria-describedby={
                quoteErrors.message ? `${messageId}-err` : undefined
              }
              className={`w-full min-h-[76px] rounded-[10px] border bg-white px-3 py-2.5 text-[max(1rem,1em)] text-[#141413] placeholder:text-[#8E8A82] resize-y ${
                quoteErrors.message
                  ? "border-[#C53030]"
                  : "border-[#DCD9D2]"
              }`}
            />
            {quoteErrors.message && (
              <p
                id={`${messageId}-err`}
                className="mt-1 text-[12.5px] font-medium text-[#C53030]"
              >
                {quoteErrors.message}
              </p>
            )}
          </div>

          {quoteFormError && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-lg border border-[#F3C5C5] bg-[#FDECEC] px-3 py-2 text-[13px] font-medium text-[#C53030]"
            >
              <AlertCircleIcon className="mt-0.5 w-4 h-4 shrink-0" />
              <span>{quoteFormError}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmittingQuote}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#EC4E14] px-4 text-[15px] font-bold text-white transition-colors hover:bg-[#D4420E] active:bg-[#B9380B] disabled:opacity-75 disabled:cursor-not-allowed cursor-pointer"
          >
            {isSubmittingQuote ? (
              <>
                <span
                  aria-hidden="true"
                  className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin"
                />
                <span>Sending quote…</span>
              </>
            ) : (
              <span>Send quote</span>
            )}
          </button>
        </form>
      )}

      {/* Quotes list */}
      <div className="mt-4">
        {loading ? (
          <div className="space-y-3 py-2" aria-label="Loading quotes">
            {[0, 1].map((idx) => (
              <div
                key={idx}
                className="skeleton-shimmer rounded-xl border border-[#ECEAE5] p-4"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="h-4 w-36 rounded bg-[#ECEAE5]" />
                  <div className="h-4 w-20 rounded bg-[#ECEAE5]" />
                </div>
                <div className="mt-2.5 h-3.5 w-4/5 rounded bg-[#F3F1ED]" />
              </div>
            ))}
          </div>
        ) : loadError ? (
          <div
            role="alert"
            className="rounded-xl border border-[#F3C5C5] bg-[#FDECEC] p-4 text-[14px] text-[#C53030]"
          >
            <p className="font-semibold">{loadError}</p>
            <button
              type="button"
              onClick={handleRetryLoad}
              className="mt-2 inline-flex min-h-[36px] items-center rounded-lg border border-[#C53030]/30 bg-white px-3 text-[13px] font-bold text-[#C53030] hover:bg-[#FEF8F8] cursor-pointer"
            >
              Try again
            </button>
          </div>
        ) : quotes.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#DCD9D2] bg-[#FAF9F7] px-5 py-8 text-center">
            <p className="text-[15px] font-semibold text-[#141413]">
              No quotes yet. Be the first to send one.
            </p>
            <p className="mt-1 text-[13.5px] text-[#5F5D58]">
              Service pros in {active.city} can respond with an estimated price.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-[#ECEAE5] border-t border-[#ECEAE5]">
            {quotes.map((quote) => (
              <li key={quote.id} className="py-4">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-[15px] font-bold text-[#141413] break-words">
                    {quote.providerName}
                  </p>
                  <p className="shrink-0 text-[15px] font-extrabold text-[#141413] tabular-nums">
                    {formatAed(quote.amountAed)}
                  </p>
                </div>
                <p className="mt-1.5 text-[14px] leading-[1.5] text-[#4A4844] break-words">
                  {quote.message}
                </p>
                <p className="mt-1.5 text-[12.5px] text-[#716E68]">
                  {formatShortDate(quote.createdAt)}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>

      <p className="sr-only" aria-live="polite">
        {formatQuoteCount(quoteCount)} shown for {active.title}.
      </p>
    </div>
  );
}
