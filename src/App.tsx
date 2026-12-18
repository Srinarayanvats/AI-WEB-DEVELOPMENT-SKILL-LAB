import { useEffect, useState } from "react";
import { ArrowRight, Download, Moon, Sun } from "lucide-react";
import type { SavedDraft, UserProfile } from "./types/reachout";
import { MobileSimulator } from "./components/simulator/MobileSimulator";
import { AndroidCodeWorkbench } from "./components/workbench/AndroidCodeWorkbench";
import {
  ArchitectureView,
  SetupGuideView,
} from "./components/workbench/ArchitectureAndSetupView";
import { downloadAndroidProjectZip } from "./utils/exportAndroidZip";

type WorkspaceSection = "simulator" | "code" | "architecture" | "setup";

const STORAGE_DRAFTS_KEY = "reachout_ai_saved_drafts_v1";
const STORAGE_PROFILE_KEY = "reachout_ai_user_profile_v1";
const STORAGE_THEME_KEY = "reachout_ai_dark_theme_v1";

const DEFAULT_PROFILE: UserProfile = {
  defaultRole: "Senior Android Engineer (6 yrs)",
  coreSkills: "Kotlin, Jetpack Compose, Material 3, Coroutines, Room, Hilt",
  keyAchievement:
    "Led Compose migration across core onboarding screens, cutting cold-start latency by 38% and crash rates by 34%.",
  portfolioOrLinkedInUrl: "https://linkedin.com/in/android-engineer",
};

const SAMPLE_DRAFTS: SavedDraft[] = [
  {
    id: "sample-1",
    channel: "LINKEDIN_DM",
    recruiterRole: "Technical Recruiter",
    companyName: "Linear",
    openRole: "Mobile Engineer",
    styleLabel: "Ultra-Concise",
    subject: "",
    body: "Hi Jordan — I noticed Linear is expanding its mobile craft. Over 6 yrs building Kotlin & Jetpack Compose apps, I cut cold-start latency by 38% for 2M+ users. Would love to connect and learn if my background fits your current mobile priorities.",
    tone: "POLITE_DIRECT",
    createdAt: Date.now() - 86_400_000,
  },
];

export default function App() {
  const [section, setSection] = useState<WorkspaceSection>("simulator");
  const [selectedCodeFile, setSelectedCodeFile] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_THEME_KEY);
      if (saved !== null) return saved === "true";
    } catch {
      // Ignore storage errors
    }
    return false;
  });

  const [savedDrafts, setSavedDrafts] = useState<SavedDraft[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_DRAFTS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedDraft[];
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return SAMPLE_DRAFTS;
  });

  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_PROFILE_KEY);
      if (raw) {
        return { ...DEFAULT_PROFILE, ...(JSON.parse(raw) as Partial<UserProfile>) };
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_PROFILE;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      localStorage.setItem(STORAGE_THEME_KEY, String(isDark));
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_DRAFTS_KEY, JSON.stringify(savedDrafts));
    } catch {
      // Ignore storage errors
    }
  }, [savedDrafts]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PROFILE_KEY, JSON.stringify(userProfile));
    } catch {
      // Ignore storage errors
    }
  }, [userProfile]);

  const handleSaveDraft = (draft: Omit<SavedDraft, "id" | "createdAt">) => {
    const newDraft: SavedDraft = {
      ...draft,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: Date.now(),
    };
    setSavedDrafts((prev) => [newDraft, ...prev]);
  };

  const handleDeleteDraft = (id: string) => {
    setSavedDrafts((prev) => prev.filter((d) => d.id !== id));
  };

  const handleDownloadProject = async () => {
    setIsDownloading(true);
    try {
      await downloadAndroidProjectZip();
    } finally {
      setIsDownloading(false);
    }
  };

  const openCodeFile = (path: string) => {
    setSelectedCodeFile(path);
    setSection("code");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => setSection("simulator")}
            className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0"
          >
            ReachOut AI
          </button>

          {/* Zone 2: 4 concise single-line text navigation links */}
          <nav
            aria-label="Primary workspace navigation"
            className="flex items-center gap-6 overflow-x-auto text-sm font-medium"
          >
            {(
              [
                { id: "simulator", label: "Simulator" },
                { id: "code", label: "Android Code" },
                { id: "architecture", label: "Architecture" },
                { id: "setup", label: "Setup Guide" },
              ] as const
            ).map((item) => {
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSection(item.id)}
                  className={`border-b-2 py-5 transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? "border-indigo-700 font-semibold text-indigo-700 dark:border-indigo-400 dark:text-indigo-300"
                      : "border-transparent text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={handleDownloadProject}
              disabled={isDownloading}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-indigo-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-800 disabled:opacity-60 dark:bg-indigo-500 dark:text-slate-950 dark:hover:bg-indigo-400 whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" />
              {isDownloading ? "Packaging..." : "Download Project"}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Viewport */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {section === "simulator" && (
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Interactive Material 3 Mobile Simulator */}
            <div className="lg:col-span-5">
              <MobileSimulator
                isDark={isDark}
                onToggleDark={setIsDark}
                savedDrafts={savedDrafts}
                onSaveDraft={handleSaveDraft}
                onDeleteDraft={handleDeleteDraft}
                userProfile={userProfile}
                onSaveProfile={setUserProfile}
              />
            </div>

            {/* Desktop Companion Guide & Prompt Rules */}
            <div className="space-y-6 lg:col-span-7">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-xl">
                  <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 [text-wrap:balance]">
                    Polite, concise recruiter outreach built in Kotlin and Material 3
                  </h1>
                  <p className="mt-2.5 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                    Test live LinkedIn DMs and Cold Emails in the interactive phone simulator on the left, then inspect or download the complete Android Studio codebase.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsDark(!isDark)}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
                >
                  {isDark ? (
                    <>
                      <Sun className="h-3.5 w-3.5" />
                      Light Theme
                    </>
                  ) : (
                    <>
                      <Moon className="h-3.5 w-3.5" />
                      Dark Theme
                    </>
                  )}
                </button>
              </div>

              {/* Prompt Engineering Rules Summary */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  Built-In Prompt Engineering Rules
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {[
                    {
                      title: "Zero Clichés",
                      body: "Blocks filler openers like “I hope this email finds you well” and “To whom it may concern”.",
                    },
                    {
                      title: "Lead With Relevance",
                      body: "Connects your background and measurable achievements directly to the recruiter’s company or team.",
                    },
                    {
                      title: "Strict Channel Limits",
                      body: "Enforces ≤ 300 characters for LinkedIn Connection Notes and < 120 words for Cold Emails.",
                    },
                    {
                      title: "Low-Friction CTA",
                      body: "Closes with a respectful, low-pressure ask such as checking fit or a brief 10-minute intro.",
                    },
                  ].map((rule) => (
                    <div
                      key={rule.title}
                      className="rounded-xl border border-slate-100 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60"
                    >
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {rule.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {rule.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Android Deliverables Jump Links */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                    Explore Android Deliverables
                  </h2>
                  <button
                    type="button"
                    onClick={() => setSection("code")}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 hover:underline dark:text-indigo-300 whitespace-nowrap"
                  >
                    Browse all files
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
                  {[
                    {
                      label: "app/build.gradle.kts",
                      desc: "Material 3, Google Fonts, Hilt, Room, DataStore, Retrofit + OkHttp",
                      path: "app/build.gradle.kts",
                    },
                    {
                      label: "OutreachPromptBuilder.kt",
                      desc: "Structured system prompt, tone rules, and Gemini JSON schema",
                      path: "app/src/main/java/com/reachout/ai/data/remote/OutreachPromptBuilder.kt",
                    },
                    {
                      label: "GeminiOutreachRepository.kt",
                      desc: "Swappable OutreachAiRepository with offline & timeout handling",
                      path: "app/src/main/java/com/reachout/ai/data/repository/GeminiOutreachRepository.kt",
                    },
                    {
                      label: "ComposerScreen.kt",
                      desc: "Jetpack Compose Home screen, quick chips, profile loader, and BottomSheet",
                      path: "app/src/main/java/com/reachout/ai/ui/composer/ComposerScreen.kt",
                    },
                  ].map((item) => (
                    <button
                      key={item.path}
                      type="button"
                      onClick={() => openCodeFile(item.path)}
                      className="flex w-full items-center justify-between gap-4 py-3 text-left transition-colors hover:text-indigo-700 first:pt-0 last:pb-0 dark:hover:text-indigo-300"
                    >
                      <div className="min-w-0">
                        <p className="font-mono text-xs font-semibold text-slate-900 dark:text-slate-100">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                          {item.desc}
                        </p>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {section === "code" && (
          <AndroidCodeWorkbench initialFilePath={selectedCodeFile} />
        )}

        {section === "architecture" && (
          <ArchitectureView onOpenFile={openCodeFile} />
        )}

        {section === "setup" && (
          <SetupGuideView onDownloadZip={handleDownloadProject} />
        )}
      </main>
    </div>
  );
}
