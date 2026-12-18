import { useState } from "react";
import { Bookmark, Copy, Trash2 } from "lucide-react";
import type { OutreachChannel, SavedDraft } from "../../types/reachout";

type DraftFilter = "ALL" | OutreachChannel;

interface SavedDraftsTabProps {
  drafts: SavedDraft[];
  onDeleteDraft: (id: string) => void;
  onCopyText: (text: string) => void;
  onGoToCompose: () => void;
}

export function SavedDraftsTab({
  drafts,
  onDeleteDraft,
  onCopyText,
  onGoToCompose,
}: SavedDraftsTabProps) {
  const [filter, setFilter] = useState<DraftFilter>("ALL");
  const [swipedId, setSwipedId] = useState<string | null>(null);
  const [dragStartX, setDragStartX] = useState<number | null>(null);

  const filtered =
    filter === "ALL" ? drafts : drafts.filter((d) => d.channel === filter);

  return (
    <div className="flex h-full flex-col px-4 py-3">
      {/* Filter Chips */}
      <div className="mb-3 flex items-center gap-2">
        {(
          [
            { id: "ALL", label: "All" },
            { id: "LINKEDIN_DM", label: "LinkedIn" },
            { id: "COLD_EMAIL", label: "Email" },
          ] as const
        ).map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`min-h-[36px] rounded-xl border px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                active
                  ? "border-indigo-700 bg-indigo-700 text-white dark:border-indigo-500 dark:bg-indigo-500 dark:text-slate-950"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center py-12 text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
            <Bookmark className="h-5 w-5" />
          </div>
          <p className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
            No saved drafts yet
          </p>
          <p className="mt-1 max-w-[230px] text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            Bookmark any generated LinkedIn DM or Cold Email to keep it handy here.
          </p>
          <button
            type="button"
            onClick={onGoToCompose}
            className="mt-4 min-h-[40px] rounded-xl bg-indigo-700 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-800 dark:bg-indigo-500 dark:text-slate-950"
          >
            Draft a Message
          </button>
        </div>
      ) : (
        <div className="space-y-3 pb-6">
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Swipe left on a card or tap Delete to remove
          </p>
          {filtered.map((draft) => {
            const isRevealed = swipedId === draft.id;
            const copyPayload =
              draft.channel === "COLD_EMAIL" && draft.subject
                ? `Subject: ${draft.subject}\n\n${draft.body}`
                : draft.body;
            const metaLine = [
              draft.channel === "LINKEDIN_DM" ? "LinkedIn DM" : "Cold Email",
              draft.styleLabel,
              draft.companyName || draft.recruiterRole,
            ]
              .filter(Boolean)
              .join(" · ");

            return (
              <div
                key={draft.id}
                onPointerDown={(e) => setDragStartX(e.clientX)}
                onPointerUp={(e) => {
                  if (dragStartX !== null) {
                    const delta = e.clientX - dragStartX;
                    if (delta < -48) {
                      setSwipedId(draft.id);
                    } else if (delta > 32 && isRevealed) {
                      setSwipedId(null);
                    }
                  }
                  setDragStartX(null);
                }}
                className="relative overflow-hidden rounded-2xl border border-slate-200 bg-rose-600 dark:border-slate-800"
              >
                {/* Swipe-to-delete reveal background */}
                <button
                  type="button"
                  onClick={() => onDeleteDraft(draft.id)}
                  className="absolute inset-y-0 right-0 flex w-20 flex-col items-center justify-center gap-1 bg-rose-600 text-white"
                  aria-label="Confirm delete draft"
                >
                  <Trash2 className="h-4 w-4" />
                  <span className="text-[10px] font-semibold">Delete</span>
                </button>

                <div
                  className={`relative bg-white p-3.5 transition-transform duration-150 dark:bg-slate-900 ${
                    isRevealed ? "-translate-x-20" : "translate-x-0"
                  }`}
                >
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <span className="truncate text-[11px] font-semibold text-indigo-700 dark:text-indigo-300">
                      {metaLine}
                    </span>
                    <div className="flex items-center gap-0.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onCopyText(copyPayload)}
                        aria-label="Copy saved draft"
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteDraft(draft.id)}
                        aria-label="Delete saved draft"
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-rose-50 hover:text-rose-600 dark:text-slate-400 dark:hover:bg-rose-950/50 dark:hover:text-rose-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {draft.subject && (
                    <p className="mb-1 text-xs font-bold text-slate-900 dark:text-slate-100">
                      {draft.subject}
                    </p>
                  )}
                  <p className="whitespace-pre-line text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {draft.body}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
