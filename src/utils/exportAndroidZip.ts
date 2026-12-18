import JSZip from "jszip";
import {
  ANDROID_DIRECTORY_TREE,
  ANDROID_PROJECT_FILES,
  ANDROID_SETUP_STEPS,
} from "../data/android";

export async function downloadAndroidProjectZip(): Promise<void> {
  const zip = new JSZip();
  const root = zip.folder("ReachOutAI");
  if (!root) return;

  for (const file of ANDROID_PROJECT_FILES) {
    root.file(file.path, file.content);
  }

  root.file(
    "local.properties.example",
    `# Copy this file to local.properties (git-ignored) and insert your Gemini API key\nGEMINI_API_KEY=your_gemini_api_key_here\n`
  );

  root.file(
    ".gitignore",
    `*.iml\n.gradle\n/local.properties\n/.idea\n.DS_Store\n/build\n/captures\n.cxx\nlocal.properties\n`
  );

  const readmeContent = [
    "# ReachOut AI — Android (Kotlin + Jetpack Compose)",
    "",
    "Cold Email and LinkedIn DM Writer built with Material 3, Hilt, Room, DataStore, and Retrofit + OkHttp.",
    "",
    "## Project Structure",
    "```",
    ANDROID_DIRECTORY_TREE,
    "```",
    "",
    "## Setup Instructions",
    ...ANDROID_SETUP_STEPS.flatMap((s) => [
      `### ${s.number}. ${s.title}`,
      s.description,
      ...(s.codeSnippet ? ["```", s.codeSnippet, "```"] : []),
      "",
    ]),
  ].join("\n");

  root.file("README.md", readmeContent);

  const blob = await zip.generateAsync({ type: "blob" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "ReachOutAI-Android.zip";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
