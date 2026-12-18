import { Check, Copy, Download } from "lucide-react";
import { useState } from "react";
import {
  ANDROID_DIRECTORY_TREE,
  ANDROID_SETUP_STEPS,
} from "../../data/android";

interface ArchitectureViewProps {
  onOpenFile: (path: string) => void;
}

export function ArchitectureView({ onOpenFile }: ArchitectureViewProps) {
  const [copiedTree, setCopiedTree] = useState(false);

  const handleCopyTree = async () => {
    try {
      await navigator.clipboard.writeText(ANDROID_DIRECTORY_TREE);
      setCopiedTree(true);
      window.setTimeout(() => setCopiedTree(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Directory Structure Deliverable */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 lg:col-span-6">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              Android Project Directory Structure
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Clean feature-and-layer separation for Gradle, Domain, Data, DI, and Compose UI
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopyTree}
            className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
          >
            {copiedTree ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy Tree
              </>
            )}
          </button>
        </div>

        <pre className="overflow-x-auto rounded-xl bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-100">
          {ANDROID_DIRECTORY_TREE}
        </pre>
      </section>

      {/* MVVM + Swappable Provider Architecture */}
      <section className="space-y-6 lg:col-span-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
            MVVM &amp; Unidirectional Data Flow
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Every Compose screen observes an immutable <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-slate-800">StateFlow&lt;UiState&gt;</code> and dispatches typed <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-slate-800">Event</code> intents to a Hilt-injected ViewModel.
          </p>

          <pre className="mt-4 overflow-x-auto rounded-xl bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-200">{`[Jetpack Compose UI] ──(ComposerEvent)──▶ [ComposerViewModel]
         ▲                                         │
         │ StateFlow<ComposerUiState>              ▼
         └───────────────────────────── [OutreachAiRepository]
                                           /              \\
                                          ▼                ▼
                           [GeminiApiService]    [Room + DataStore]
                           (Retrofit + OkHttp)   (DraftDao + Prefs)`}</pre>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
            Key Architectural Decisions
          </h3>
          <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
            {[
              {
                title: "Swappable LLM Provider",
                detail:
                  "ViewModels depend strictly on OutreachAiRepository. Swap GeminiOutreachRepository in RepositoryModule.kt without touching UI or ViewModels.",
                file: "app/src/main/java/com/reachout/ai/di/RepositoryModule.kt",
                label: "RepositoryModule.kt",
              },
              {
                title: "Structured Prompt Enforcement",
                detail:
                  "OutreachPromptBuilder enforces cliché bans, relevance-first intros, 300-character LinkedIn notes, and <120-word Cold Emails with JSON schema output.",
                file: "app/src/main/java/com/reachout/ai/data/remote/OutreachPromptBuilder.kt",
                label: "OutreachPromptBuilder.kt",
              },
              {
                title: "Room + Preferences DataStore",
                detail:
                  "Bookmarked drafts live in Room (DraftDao) for reactive filtering, while reusable user bio, dark theme, and API key persist in Preferences DataStore.",
                file: "app/src/main/java/com/reachout/ai/data/local/UserPreferencesDataSource.kt",
                label: "UserPreferencesDataSource.kt",
              },
            ].map((item) => (
              <div key={item.title} className="py-3 first:pt-0 last:pb-0">
                <div className="flex items-center justify-between gap-4">
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {item.title}
                  </h4>
                  <button
                    type="button"
                    onClick={() => onOpenFile(item.file)}
                    className="text-xs font-semibold text-indigo-700 hover:underline dark:text-indigo-300 whitespace-nowrap"
                  >
                    Inspect {item.label}
                  </button>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

interface SetupGuideViewProps {
  onDownloadZip: () => void;
}

export function SetupGuideView({ onDownloadZip }: SetupGuideViewProps) {
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  const handleCopySnippet = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSnippet(true);
      window.setTimeout(() => setCopiedSnippet(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
            Run ReachOut AI in Android Studio
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Follow these steps to configure your Gemini API key and build the Kotlin + Compose app.
          </p>
        </div>
        <button
          type="button"
          onClick={onDownloadZip}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-indigo-700 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-800 dark:bg-indigo-500 dark:text-slate-950 dark:hover:bg-indigo-400 whitespace-nowrap"
        >
          <Download className="h-4 w-4" />
          Download Android Project
        </button>
      </div>

      <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
        {ANDROID_SETUP_STEPS.map((step) => (
          <div key={step.number} className="p-6">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              {step.number}. {step.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {step.description}
            </p>
            {step.codeSnippet && (
              <div className="mt-3 overflow-hidden rounded-xl bg-slate-950">
                <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2">
                  <span className="font-mono text-xs text-slate-400">
                    local.properties
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopySnippet(step.codeSnippet!)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 hover:text-white"
                  >
                    {copiedSnippet ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-slate-100">
                  {step.codeSnippet}
                </pre>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
