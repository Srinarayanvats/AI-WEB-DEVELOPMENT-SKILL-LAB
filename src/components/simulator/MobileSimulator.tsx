import { useEffect, useState } from "react";
import { Bookmark, Moon, PenSquare, Sun, User } from "lucide-react";
import type {
  MessageVariation,
  OutreachChannel,
  OutreachTone,
  SavedDraft,
  UserProfile,
} from "../../types/reachout";
import { ComposerTab } from "./ComposerTab";
import { OutputBottomSheet } from "./OutputBottomSheet";
import { SavedDraftsTab } from "./SavedDraftsTab";
import { ProfileTab } from "./ProfileTab";

type SimulatorTab = "compose" | "saved" | "profile";

interface MobileSimulatorProps {
  isDark: boolean;
  onToggleDark: (dark: boolean) => void;
  savedDrafts: SavedDraft[];
  onSaveDraft: (draft: Omit<SavedDraft, "id" | "createdAt">) => void;
  onDeleteDraft: (id: string) => void;
  userProfile: UserProfile;
  onSaveProfile: (profile: UserProfile) => void;
}

export function MobileSimulator({
  isDark,
  onToggleDark,
  savedDrafts,
  onSaveDraft,
  onDeleteDraft,
  userProfile,
  onSaveProfile,
}: MobileSimulatorProps) {
  const [activeTab, setActiveTab] = useState<SimulatorTab>("compose");
  const [channel, setChannel] = useState<OutreachChannel>("LINKEDIN_DM");
  const [connectionNoteMode, setConnectionNoteMode] = useState(true);
  const [recruiterRole, setRecruiterRole] = useState("Technical Recruiter");
  const [companyName, setCompanyName] = useState("");
  const [openRole, setOpenRole] = useState("");
  const [userBackground, setUserBackground] = useState(
    "Senior Android Engineer (6 yrs) specializing in Kotlin, Jetpack Compose, Coroutines, and offline-first Room architectures. Led a Compose migration that reduced crash rates by 34%."
  );
  const [tone, setTone] = useState<OutreachTone>("POLITE_DIRECT");

  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [variations, setVariations] = useState<MessageVariation[]>([]);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [savedVariationIds, setSavedVariationIds] = useState<string[]>([]);
  const [regenerateNonce, setRegenerateNonce] = useState(0);
  const [snackbar, setSnackbar] = useState<string | null>(null);

  useEffect(() => {
    if (!snackbar) return;
    const timer = window.setTimeout(() => setSnackbar(null), 2600);
    return () => window.clearTimeout(timer);
  }, [snackbar]);

  const showSnackbar = (msg: string) => setSnackbar(msg);

  const runGeneration = async (isRegenerate: boolean) => {
    const nextNonce = isRegenerate ? regenerateNonce + 1 : 0;
    setRegenerateNonce(nextNonce);
    setIsGenerating(true);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/outreach/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          channel,
          recruiterRole,
          companyName,
          openRole,
          userBackground,
          tone,
          connectionNoteMode,
          regenerateNonce: nextNonce,
        }),
      });

      const data = (await response.json()) as {
        variations?: MessageVariation[];
        error?: string;
      };

      if (!response.ok || !data.variations) {
        throw new Error(data.error || "Unable to draft messages right now.");
      }

      setVariations(data.variations);
      setSavedVariationIds([]);
      setSheetOpen(true);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "Network error while contacting server.";
      setErrorMessage(msg);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showSnackbar("Copied to clipboard");
    } catch {
      showSnackbar("Clipboard unavailable in this context");
    }
  };

  const handleShare = async (text: string, subject?: string) => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: subject || "ReachOut AI Message",
          text,
        });
        return;
      } catch {
        // Fall through to clipboard copy
      }
    }
    await handleCopy(text);
    showSnackbar("Formatted message copied for sharing");
  };

  const handleBookmarkVariation = (v: MessageVariation) => {
    onSaveDraft({
      channel,
      recruiterRole: recruiterRole.trim(),
      companyName: companyName.trim(),
      openRole: openRole.trim(),
      styleLabel: v.styleLabel,
      subject: v.subject,
      body: v.body,
      tone,
    });
    setSavedVariationIds((prev) =>
      prev.includes(v.id) ? prev : [...prev, v.id]
    );
    showSnackbar("Saved to Drafts");
  };

  const tabTitle =
    activeTab === "compose"
      ? "Compose"
      : activeTab === "saved"
        ? "Saved"
        : "Profile";

  return (
    <div className="relative mx-auto flex h-[740px] w-full max-w-[392px] flex-col overflow-hidden rounded-[36px] border-[6px] border-slate-900 bg-slate-50 shadow-xl dark:border-slate-700 dark:bg-slate-950">
      {/* Android TopAppBar */}
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-display text-sm font-bold tracking-tight text-slate-900 dark:text-slate-100 truncate">
            ReachOut AI · {tabTitle}
          </span>
        </div>
        <button
          type="button"
          onClick={() => onToggleDark(!isDark)}
          aria-label={isDark ? "Switch to Light Theme" : "Switch to Dark Theme"}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
        >
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </header>

      {/* Scrollable Screen Body */}
      <div className="relative flex-1 overflow-y-auto">
        {activeTab === "compose" && (
          <ComposerTab
            channel={channel}
            onChannelChange={setChannel}
            connectionNoteMode={connectionNoteMode}
            onConnectionNoteModeChange={setConnectionNoteMode}
            recruiterRole={recruiterRole}
            onRecruiterRoleChange={setRecruiterRole}
            companyName={companyName}
            onCompanyNameChange={setCompanyName}
            openRole={openRole}
            onOpenRoleChange={setOpenRole}
            userBackground={userBackground}
            onUserBackgroundChange={setUserBackground}
            tone={tone}
            onToneChange={setTone}
            savedProfile={userProfile}
            isGenerating={isGenerating}
            errorMessage={errorMessage}
            onGenerate={() => runGeneration(false)}
            onShowSnackbar={showSnackbar}
            onNavigateProfile={() => setActiveTab("profile")}
          />
        )}

        {activeTab === "saved" && (
          <SavedDraftsTab
            drafts={savedDrafts}
            onDeleteDraft={(id) => {
              onDeleteDraft(id);
              showSnackbar("Draft deleted");
            }}
            onCopyText={handleCopy}
            onGoToCompose={() => setActiveTab("compose")}
          />
        )}

        {activeTab === "profile" && (
          <ProfileTab
            profile={userProfile}
            isDark={isDark}
            onToggleDark={onToggleDark}
            onSaveProfile={(next) => {
              onSaveProfile(next);
              showSnackbar("Profile saved");
            }}
          />
        )}
      </div>

      {/* Snackbar Toast */}
      {snackbar && (
        <div
          role="status"
          className="pointer-events-none absolute bottom-18 left-4 right-4 z-40 rounded-xl bg-slate-900 px-3.5 py-2.5 text-center text-xs font-medium text-white shadow-lg dark:bg-slate-100 dark:text-slate-900"
        >
          {snackbar}
        </div>
      )}

      {/* Material 3 Output ModalBottomSheet */}
      <OutputBottomSheet
        open={sheetOpen}
        channel={channel}
        variations={variations}
        savedVariationIds={savedVariationIds}
        isRegenerating={isGenerating}
        onUpdateSubject={(id, subject) =>
          setVariations((prev) =>
            prev.map((v) => (v.id === id ? { ...v, subject } : v))
          )
        }
        onUpdateBody={(id, body) =>
          setVariations((prev) =>
            prev.map((v) => (v.id === id ? { ...v, body } : v))
          )
        }
        onCopy={handleCopy}
        onShare={handleShare}
        onSave={handleBookmarkVariation}
        onRegenerate={() => runGeneration(true)}
        onClose={() => setSheetOpen(false)}
      />

      {/* Material 3 NavigationBar */}
      <nav
        aria-label="Mobile simulator navigation"
        className="grid h-16 shrink-0 grid-cols-3 border-t border-slate-200 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95"
      >
        {(
          [
            { id: "compose", label: "Compose", icon: PenSquare },
            {
              id: "saved",
              label:
                savedDrafts.length > 0
                  ? `Saved (${savedDrafts.length})`
                  : "Saved",
              icon: Bookmark,
            },
            { id: "profile", label: "Profile", icon: User },
          ] as const
        ).map((item) => {
          const active = activeTab === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className="flex min-h-[44px] flex-col items-center justify-center gap-1 transition-colors"
            >
              <span
                className={`flex h-7 w-14 items-center justify-center rounded-full transition-colors ${
                  active
                    ? "bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200"
                    : "text-slate-500 dark:text-slate-400"
                }`}
              >
                <Icon className="h-4 w-4" />
              </span>
              <span
                className={`text-[11px] font-medium whitespace-nowrap ${
                  active
                    ? "font-semibold text-indigo-800 dark:text-indigo-200"
                    : "text-slate-500 dark:text-slate-400"
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
