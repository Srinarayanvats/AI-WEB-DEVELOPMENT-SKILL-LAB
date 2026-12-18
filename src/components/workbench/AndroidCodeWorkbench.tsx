import { useMemo, useState } from "react";
import { Check, Copy, FileCode2, Search } from "lucide-react";
import { ANDROID_PROJECT_FILES } from "../../data/android";
import type { AndroidFileLayer, AndroidProjectFile } from "../../types/reachout";

const LAYERS: AndroidFileLayer[] = [
  "Gradle & Manifest",
  "Domain & DI",
  "Data & AI",
  "ViewModels",
  "Compose UI",
];

interface AndroidCodeWorkbenchProps {
  initialFilePath?: string | null;
}

export function AndroidCodeWorkbench({
  initialFilePath,
}: AndroidCodeWorkbenchProps) {
  const [selectedPath, setSelectedPath] = useState<string>(
    initialFilePath || ANDROID_PROJECT_FILES[0].path
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedPath, setCopiedPath] = useState<string | null>(null);

  const filteredFiles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return ANDROID_PROJECT_FILES;
    return ANDROID_PROJECT_FILES.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.path.toLowerCase().includes(q) ||
        f.summary.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const activeFile: AndroidProjectFile =
    ANDROID_PROJECT_FILES.find((f) => f.path === selectedPath) ??
    filteredFiles[0] ??
    ANDROID_PROJECT_FILES[0];

  const lines = useMemo(() => activeFile.content.split("\n"), [activeFile]);

  const handleCopyFile = async () => {
    try {
      await navigator.clipboard.writeText(activeFile.content);
      setCopiedPath(activeFile.path);
      window.setTimeout(() => setCopiedPath(null), 2000);
    } catch {
      // Ignore clipboard permission failure
    }
  };

  return (
    <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 lg:grid-cols-12">
      {/* File Explorer Sidebar */}
      <aside className="border-b border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60 lg:col-span-4 lg:border-r lg:border-b-0 xl:col-span-3">
        <div className="relative mb-4">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter Kotlin & Gradle files..."
            className="w-full min-h-[40px] rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>

        <div className="max-h-[340px] space-y-5 overflow-y-auto pr-1 lg:max-h-[680px]">
          {LAYERS.map((layer) => {
            const filesInLayer = filteredFiles.filter((f) => f.layer === layer);
            if (filesInLayer.length === 0) return null;
            return (
              <div key={layer}>
                <h3 className="mb-1.5 px-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {layer}
                </h3>
                <div className="space-y-0.5">
                  {filesInLayer.map((file) => {
                    const isActive = file.path === activeFile.path;
                    return (
                      <button
                        key={file.path}
                        type="button"
                        onClick={() => setSelectedPath(file.path)}
                        className={`flex min-h-[38px] w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-left text-xs transition-colors ${
                          isActive
                            ? "bg-indigo-50 font-semibold text-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-200"
                            : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70"
                        }`}
                      >
                        <FileCode2 className="h-3.5 w-3.5 shrink-0 opacity-70" />
                        <span className="truncate">{file.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {filteredFiles.length === 0 && (
            <p className="px-2 py-4 text-xs text-slate-500 dark:text-slate-400">
              No files match &ldquo;{searchQuery}&rdquo;.
            </p>
          )}
        </div>
      </aside>

      {/* Code Viewer */}
      <section className="flex min-w-0 flex-col lg:col-span-8 xl:col-span-9">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
          <div className="min-w-0">
            <p className="truncate font-mono text-xs font-semibold text-slate-900 dark:text-slate-100">
              {activeFile.path}
            </p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {activeFile.summary}
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopyFile}
            className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 whitespace-nowrap"
          >
            {copiedPath === activeFile.path ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy File
              </>
            )}
          </button>
        </div>

        <div className="max-h-[680px] flex-1 overflow-auto bg-slate-950 p-4 text-slate-100">
          <table className="w-full border-collapse font-mono text-xs leading-6">
            <tbody>
              {lines.map((line, idx) => (
                <tr key={idx} className="hover:bg-slate-900/70">
                  <td className="w-10 select-none pr-4 text-right text-slate-500 tabular-nums align-top">
                    {idx + 1}
                  </td>
                  <td className="whitespace-pre text-slate-100">{line || " "}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
