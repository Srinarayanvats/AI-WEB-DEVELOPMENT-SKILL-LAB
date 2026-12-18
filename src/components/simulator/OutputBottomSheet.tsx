import {
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  Copy,
  RefreshCw,
  Share2,
  X,
} from "lucide-react";
import type { MessageVariation, OutreachChannel } from "../../types/reachout";

interface OutputBottomSheetProps {
  open: boolean;
  channel: OutreachChannel;
  variations: MessageVariation[];
  savedVariationIds: string[];
  isRegenerating: boolean;
  onUpdateSubject: (id: string, subject: string) => void;
  onUpdateBody: (id: string, body: string) => void;
  onCopy: (text: string) => void;
  onShare: (text: string, subject?: string) => void;
  onSave: (variation: MessageVariation) => void;
  onRegenerate: () => void;
  onClose: () => void;
}

function countWords(text: string): number {
  return text
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0).length;
}

export function OutputBottomSheet({
  open,
  channel,
  variations,
  savedVariationIds,
  isRegenerating,
  onUpdateSubject,
  onUpdateBody,
  onCopy,
  onShare,
  onSave,
  onRegenerate,
  onClose,
}: OutputBottomSheetProps) {
  if (!open) return null;

  return (
    <div
      className="absolute inset-0 z-30 flex flex-col justify-end bg-slate-950/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Generated message variations"
    >
      <div className="flex max-h-[88%] flex-col rounded-t-3xl border-t border-slate-200 bg-slate-50 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        {/* Drag handle */}
        <div className="flex justify-center pt-2.5 pb-1">
          <div className="h-1 w-10 rounded-full bg-slate-300 dark:bg-slate-700" />
        </div>

        {/* Sheet Header */}
        <div className="flex items-center justify-between gap-2 border-b border-slate-200 px-4 pb-3 pt-1 dark:border-slate-800">
          <div className="min-w-0">
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
              Drafted Variations
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Edit inline before copying or saving
            </p>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={onRegenerate}
              disabled={isRegenerating}
              className="inline-flex min-h-[36px] items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-50 disabled:opacity-60 dark:text-indigo-300 dark:hover:bg-indigo-950/60 whitespace-nowrap"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${isRegenerating ? "animate-spin" : ""}`}
              />
              {isRegenerating ? "Drafting..." : "Regenerate"}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close variations sheet"
              className="flex h-9 w-9 items-center justify-center rounded-full text-slate-500 hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Variations List */}
        <div className="flex-1 space-y-3 overflow-y-auto p-4">
          {variations.map((v) => {
            const isSaved = savedVariationIds.includes(v.id);
            const charCount = v.body.length;
            const wordCount = countWords(v.body);
            const fitsLinkedIn = charCount <= 300;
            const fitsEmail = wordCount <= 120;
            const copyPayload =
              channel === "COLD_EMAIL" && v.subject.trim()
                ? `Subject: ${v.subject.trim()}\n\n${v.body}`
                : v.body;

            return (
              <div
                key={v.id}
                className="space-y-2.5 rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-indigo-700 dark:text-indigo-300">
                    {v.styleLabel}
                  </span>

                  {/* Live Character / Word Counter Badge */}
                  {channel === "LINKEDIN_DM" ? (
                    <span
                      className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 font-mono text-[11px] font-medium tabular-nums ${
                        fitsLinkedIn
                          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                          : "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
                      }`}
                    >
                      {fitsLinkedIn ? (
                        <CheckCircle2 className="h-3 w-3 shrink-0" />
                      ) : (
                        <AlertTriangle className="h-3 w-3 shrink-0" />
                      )}
                      {charCount} / 300 chars
                    </span>
                  ) : (
                    <span
                      className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 font-mono text-[11px] font-medium tabular-nums ${
                        fitsEmail
                          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                          : "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
                      }`}
                    >
                      {wordCount} / 120 words
                    </span>
                  )}
                </div>

                {channel === "COLD_EMAIL" && (
                  <div>
                    <label className="mb-1 block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Subject Line
                    </label>
                    <input
                      type="text"
                      value={v.subject}
                      onChange={(e) => onUpdateSubject(v.id, e.target.value)}
                      className="w-full min-h-[38px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-medium text-slate-900 focus:border-indigo-600 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
                    />
                  </div>
                )}

                <div>
                  <label className="mb-1 block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {channel === "COLD_EMAIL" ? "Email Body" : "Message"}
                  </label>
                  <textarea
                    rows={channel === "COLD_EMAIL" ? 5 : 4}
                    value={v.body}
                    onChange={(e) => onUpdateBody(v.id, e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs leading-relaxed text-slate-800 focus:border-indigo-600 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
                  />
                </div>

                {/* Action Bar */}
                <div className="flex items-center justify-between border-t border-slate-100 pt-2 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => onCopy(copyPayload)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-800 hover:bg-indigo-100 dark:bg-indigo-950/70 dark:text-indigo-200 dark:hover:bg-indigo-900/70 whitespace-nowrap"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onShare(copyPayload, v.subject)}
                      aria-label="Share variation"
                      className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                    >
                      <Share2 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onSave(v)}
                      aria-label={isSaved ? "Saved to drafts" : "Bookmark draft"}
                      className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors ${
                        isSaved
                          ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300"
                          : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                      }`}
                    >
                      <Bookmark
                        className="h-4 w-4"
                        fill={isSaved ? "currentColor" : "none"}
                      />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
