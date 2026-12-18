import { useState } from "react";
import { AlertCircle, Check, Loader2, RefreshCw, Sparkles, UserCheck } from "lucide-react";
import type {
  OutreachChannel,
  OutreachTone,
  UserProfile,
} from "../../types/reachout";

const RECRUITER_SUGGESTIONS = [
  "Technical Recruiter",
  "Engineering Manager",
  "Talent Acquisition",
  "Founder / Hiring Lead",
];

const TONES: Array<{ value: OutreachTone; label: string }> = [
  { value: "POLITE_DIRECT", label: "Polite & Direct" },
  { value: "WARM_ENTHUSIASTIC", label: "Warm & Enthusiastic" },
  { value: "MUTUAL_REFERRAL", label: "Mutual Interest / Referral" },
];

interface ComposerTabProps {
  channel: OutreachChannel;
  onChannelChange: (c: OutreachChannel) => void;
  connectionNoteMode: boolean;
  onConnectionNoteModeChange: (v: boolean) => void;
  recruiterRole: string;
  onRecruiterRoleChange: (v: string) => void;
  companyName: string;
  onCompanyNameChange: (v: string) => void;
  openRole: string;
  onOpenRoleChange: (v: string) => void;
  userBackground: string;
  onUserBackgroundChange: (v: string) => void;
  tone: OutreachTone;
  onToneChange: (t: OutreachTone) => void;
  savedProfile: UserProfile;
  isGenerating: boolean;
  errorMessage: string | null;
  onGenerate: () => void;
  onShowSnackbar: (msg: string) => void;
  onNavigateProfile: () => void;
}

export function ComposerTab({
  channel,
  onChannelChange,
  connectionNoteMode,
  onConnectionNoteModeChange,
  recruiterRole,
  onRecruiterRoleChange,
  companyName,
  onCompanyNameChange,
  openRole,
  onOpenRoleChange,
  userBackground,
  onUserBackgroundChange,
  tone,
  onToneChange,
  savedProfile,
  isGenerating,
  errorMessage,
  onGenerate,
  onShowSnackbar,
  onNavigateProfile,
}: ComposerTabProps) {
  const [roleError, setRoleError] = useState<string | null>(null);
  const [bgError, setBgError] = useState<string | null>(null);

  const handleLoadSavedProfile = () => {
    const parts: string[] = [];
    if (savedProfile.defaultRole.trim()) {
      parts.push(`Role: ${savedProfile.defaultRole.trim()}`);
    }
    if (savedProfile.coreSkills.trim()) {
      parts.push(`Core Skills: ${savedProfile.coreSkills.trim()}`);
    }
    if (savedProfile.keyAchievement.trim()) {
      parts.push(`Key Achievement: ${savedProfile.keyAchievement.trim()}`);
    }
    if (savedProfile.portfolioOrLinkedInUrl.trim()) {
      parts.push(`Links: ${savedProfile.portfolioOrLinkedInUrl.trim()}`);
    }

    if (parts.length === 0) {
      onShowSnackbar("No saved profile yet — add one in Profile");
      onNavigateProfile();
      return;
    }

    onUserBackgroundChange(parts.join("\n"));
    setBgError(null);
    onShowSnackbar("Loaded your saved profile");
  };

  const handleSubmit = () => {
    const nextRoleErr = recruiterRole.trim()
      ? null
      : "Enter the recruiter or hiring lead's role.";
    const nextBgErr = userBackground.trim()
      ? null
      : "Add your skills & experience, or load your saved profile.";

    setRoleError(nextRoleErr);
    setBgError(nextBgErr);

    if (nextRoleErr || nextBgErr) {
      return;
    }
    onGenerate();
  };

  return (
    <div className="space-y-4 px-4 py-3 pb-6">
      {/* Material 3 Segmented Button */}
      <div
        role="group"
        aria-label="Outreach Channel"
        className="grid grid-cols-2 rounded-full border border-slate-200 bg-slate-100 p-1 dark:border-slate-700 dark:bg-slate-800"
      >
        {(
          [
            { id: "LINKEDIN_DM", label: "LinkedIn DM" },
            { id: "COLD_EMAIL", label: "Cold Email" },
          ] as const
        ).map((item) => {
          const active = channel === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChannelChange(item.id)}
              className={`min-h-[40px] flex items-center justify-center gap-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap ${
                active
                  ? "bg-indigo-700 text-white shadow-sm dark:bg-indigo-500 dark:text-slate-950"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
              }`}
            >
              {active && <Check className="h-3.5 w-3.5" />}
              {item.label}
            </button>
          );
        })}
      </div>

      {/* LinkedIn Connection Note Mode toggle */}
      {channel === "LINKEDIN_DM" && (
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-900">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
              Connection Note Mode
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Strictly under 300 characters
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={connectionNoteMode}
            aria-label="Toggle 300-character Connection Note Mode"
            onClick={() => onConnectionNoteModeChange(!connectionNoteMode)}
            className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full border transition-colors ${
              connectionNoteMode
                ? "border-indigo-700 bg-indigo-700 dark:border-indigo-500 dark:bg-indigo-500"
                : "border-slate-300 bg-slate-200 dark:border-slate-600 dark:bg-slate-700"
            }`}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                connectionNoteMode ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>
      )}

      {/* Recruiter Role + Quick-Select Chips */}
      <div className="space-y-2">
        <label className="block text-xs font-semibold text-slate-800 dark:text-slate-200">
          Recruiter&apos;s Role / Title <span className="text-rose-600">*</span>
        </label>
        <input
          type="text"
          value={recruiterRole}
          onChange={(e) => {
            onRecruiterRoleChange(e.target.value);
            if (roleError) setRoleError(null);
          }}
          placeholder="e.g., Senior Technical Recruiter"
          className={`w-full min-h-[44px] rounded-xl border bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 ${
            roleError
              ? "border-rose-500 focus:ring-rose-500/25"
              : "border-slate-300 focus:border-indigo-600 focus:ring-indigo-600/20 dark:border-slate-700 dark:focus:border-indigo-400"
          }`}
        />
        {roleError && (
          <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
            {roleError}
          </p>
        )}

        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {RECRUITER_SUGGESTIONS.map((role) => {
            const isSelected = recruiterRole === role;
            return (
              <button
                key={role}
                type="button"
                onClick={() => {
                  onRecruiterRoleChange(role);
                  setRoleError(null);
                }}
                className={`min-h-[32px] rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap ${
                  isSelected
                    ? "border-indigo-700 bg-indigo-50 text-indigo-800 dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-indigo-200"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-slate-800"
                }`}
              >
                {role}
              </button>
            );
          })}
        </div>
      </div>

      {/* Company & Open Role */}
      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
            Company (Optional)
          </label>
          <input
            type="text"
            value={companyName}
            onChange={(e) => onCompanyNameChange(e.target.value)}
            placeholder="e.g., Stripe"
            className="w-full min-h-[42px] rounded-xl border border-slate-300 bg-white px-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
            Open Role (Optional)
          </label>
          <input
            type="text"
            value={openRole}
            onChange={(e) => onOpenRoleChange(e.target.value)}
            placeholder="e.g., Staff Android"
            className="w-full min-h-[42px] rounded-xl border border-slate-300 bg-white px-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
          />
        </div>
      </div>

      {/* Background + Load Saved Profile */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <label className="text-xs font-semibold text-slate-800 dark:text-slate-200">
            Your Background <span className="text-rose-600">*</span>
          </label>
          <button
            type="button"
            onClick={handleLoadSavedProfile}
            className="inline-flex min-h-[32px] items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold text-indigo-700 hover:bg-indigo-50 dark:text-indigo-300 dark:hover:bg-indigo-950/60 whitespace-nowrap"
          >
            <UserCheck className="h-3.5 w-3.5" />
            Load My Saved Profile
          </button>
        </div>
        <textarea
          rows={4}
          value={userBackground}
          onChange={(e) => {
            onUserBackgroundChange(e.target.value);
            if (bgError) setBgError(null);
          }}
          placeholder="Skills, years of experience, and a concrete achievement..."
          className={`w-full rounded-xl border bg-white p-3 text-xs leading-relaxed text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 ${
            bgError
              ? "border-rose-500 focus:ring-rose-500/25"
              : "border-slate-300 focus:border-indigo-600 focus:ring-indigo-600/20 dark:border-slate-700 dark:focus:border-indigo-400"
          }`}
        />
        {bgError && (
          <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
            {bgError}
          </p>
        )}
      </div>

      {/* Tone Selector */}
      <div className="space-y-1.5">
        <span className="block text-xs font-semibold text-slate-800 dark:text-slate-200">
          Message Tone
        </span>
        <div className="flex flex-wrap gap-1.5">
          {TONES.map((t) => {
            const active = tone === t.value;
            return (
              <button
                key={t.value}
                type="button"
                onClick={() => onToneChange(t.value)}
                className={`min-h-[34px] inline-flex items-center gap-1 rounded-xl border px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap ${
                  active
                    ? "border-indigo-700 bg-indigo-700 text-white dark:border-indigo-500 dark:bg-indigo-500 dark:text-slate-950"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                }`}
              >
                {active && <Check className="h-3 w-3" />}
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Error Recovery Banner */}
      {errorMessage && (
        <div className="flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-900 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
          <p className="flex-1 leading-relaxed">{errorMessage}</p>
          <button
            type="button"
            onClick={handleSubmit}
            className="inline-flex min-h-[32px] items-center gap-1 rounded-lg bg-rose-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-rose-700 whitespace-nowrap"
          >
            <RefreshCw className="h-3 w-3" />
            Retry
          </button>
        </div>
      )}

      {/* Primary CTA */}
      <button
        type="button"
        onClick={handleSubmit}
        disabled={isGenerating}
        className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-indigo-700 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-70 dark:bg-indigo-500 dark:text-slate-950 dark:hover:bg-indigo-400"
      >
        {isGenerating ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Drafting Variations...</span>
          </>
        ) : (
          <>
            <Sparkles className="h-4 w-4" />
            <span>Generate Message</span>
          </>
        )}
      </button>
    </div>
  );
}
