import { useState } from "react";
import { Check } from "lucide-react";
import type { UserProfile } from "../../types/reachout";

interface ProfileTabProps {
  profile: UserProfile;
  isDark: boolean;
  onToggleDark: (dark: boolean) => void;
  onSaveProfile: (profile: UserProfile) => void;
}

export function ProfileTab({
  profile,
  isDark,
  onToggleDark,
  onSaveProfile,
}: ProfileTabProps) {
  const [draft, setDraft] = useState<UserProfile>(profile);

  const handleSave = () => {
    onSaveProfile({
      defaultRole: draft.defaultRole.trim(),
      coreSkills: draft.coreSkills.trim(),
      keyAchievement: draft.keyAchievement.trim(),
      portfolioOrLinkedInUrl: draft.portfolioOrLinkedInUrl.trim(),
    });
  };

  return (
    <div className="space-y-4 px-4 py-3 pb-6">
      <div>
        <h3 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
          Default Background Summary
        </h3>
        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
          Save once and load with one tap in the Composer.
        </p>
      </div>

      <div className="space-y-3">
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
            Current / Target Role
          </label>
          <input
            type="text"
            value={draft.defaultRole}
            onChange={(e) =>
              setDraft((prev) => ({ ...prev, defaultRole: e.target.value }))
            }
            placeholder="e.g., Senior Android Engineer (6+ yrs)"
            className="w-full min-h-[42px] rounded-xl border border-slate-300 bg-white px-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
            Core Skills
          </label>
          <textarea
            rows={2}
            value={draft.coreSkills}
            onChange={(e) =>
              setDraft((prev) => ({ ...prev, coreSkills: e.target.value }))
            }
            placeholder="Kotlin, Jetpack Compose, Coroutines, Hilt, Room"
            className="w-full rounded-xl border border-slate-300 bg-white p-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
            Key Achievement
          </label>
          <textarea
            rows={2}
            value={draft.keyAchievement}
            onChange={(e) =>
              setDraft((prev) => ({ ...prev, keyAchievement: e.target.value }))
            }
            placeholder="Cut app cold-start latency by 38% across 2M+ DAU"
            className="w-full rounded-xl border border-slate-300 bg-white p-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
            Portfolio / LinkedIn URL
          </label>
          <input
            type="url"
            value={draft.portfolioOrLinkedInUrl}
            onChange={(e) =>
              setDraft((prev) => ({
                ...prev,
                portfolioOrLinkedInUrl: e.target.value,
              }))
            }
            placeholder="https://linkedin.com/in/your-handle"
            className="w-full min-h-[42px] rounded-xl border border-slate-300 bg-white px-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>
      </div>

      <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
            Material 3 Dark Theme
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Synced across simulator &amp; studio
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={isDark}
          aria-label="Toggle Material 3 Dark Theme"
          onClick={() => onToggleDark(!isDark)}
          className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full border transition-colors ${
            isDark
              ? "border-indigo-500 bg-indigo-500"
              : "border-slate-300 bg-slate-200"
          }`}
        >
          <span
            className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
              isDark ? "translate-x-6" : "translate-x-1"
            }`}
          />
        </button>
      </div>

      <button
        type="button"
        onClick={handleSave}
        className="flex min-h-[46px] w-full items-center justify-center gap-1.5 rounded-2xl bg-indigo-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800 dark:bg-indigo-500 dark:text-slate-950 dark:hover:bg-indigo-400"
      >
        <Check className="h-4 w-4" />
        Save Profile
      </button>
    </div>
  );
}
