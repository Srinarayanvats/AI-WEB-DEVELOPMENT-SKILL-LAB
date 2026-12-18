import { GRADLE_AND_MANIFEST_FILES } from "./gradleFiles";
import { DATA_AND_DI_FILES } from "./dataLayerFiles";
import { UI_AND_VM_FILES } from "./uiLayerFiles";
import type { AndroidProjectFile } from "../../types/reachout";

export const ANDROID_PROJECT_FILES: AndroidProjectFile[] = [
  ...GRADLE_AND_MANIFEST_FILES,
  ...DATA_AND_DI_FILES,
  ...UI_AND_VM_FILES,
];

export const ANDROID_DIRECTORY_TREE = `ReachOutAI/
├── settings.gradle.kts
├── build.gradle.kts
├── local.properties                 # Add GEMINI_API_KEY=your_key_here
├── gradle/
│   └── libs.versions.toml
└── app/
    ├── build.gradle.kts
    └── src/main/
        ├── AndroidManifest.xml
        ├── res/values/
        │   ├── font_certs.xml
        │   ├── strings.xml
        │   └── themes.xml
        └── java/com/reachout/ai/
            ├── ReachOutApplication.kt
            ├── MainActivity.kt
            ├── domain/
            │   ├── model/OutreachModels.kt
            │   └── repository/OutreachAiRepository.kt
            ├── data/
            │   ├── local/
            │   │   ├── DraftEntity.kt
            │   │   ├── DraftDao.kt
            │   │   ├── ReachOutDatabase.kt
            │   │   └── UserPreferencesDataSource.kt
            │   ├── remote/
            │   │   ├── GeminiDto.kt
            │   │   ├── GeminiApiService.kt
            │   │   └── OutreachPromptBuilder.kt
            │   └── repository/
            │       └── GeminiOutreachRepository.kt
            ├── di/
            │   ├── NetworkModule.kt
            │   ├── DatabaseModule.kt
            │   └── RepositoryModule.kt
            └── ui/
                ├── theme/
                │   ├── Color.kt
                │   ├── Type.kt
                │   └── Theme.kt
                ├── navigation/
                │   └── ReachOutNavGraph.kt
                ├── components/
                │   ├── ChannelSegmentedControl.kt
                │   ├── CharacterCounterBadge.kt
                │   └── GeneratedOutputSheet.kt
                ├── composer/
                │   ├── ComposerContract.kt
                │   ├── ComposerViewModel.kt
                │   └── ComposerScreen.kt
                ├── drafts/
                │   ├── DraftsViewModel.kt
                │   └── SavedDraftsScreen.kt
                └── profile/
                    ├── ProfileViewModel.kt
                    └── ProfileSettingsScreen.kt`;

export interface SetupStep {
  number: string;
  title: string;
  description: string;
  codeSnippet?: string;
}

export const ANDROID_SETUP_STEPS: SetupStep[] = [
  {
    number: "01",
    title: "Download and Open in Android Studio",
    description:
      "Click Download Project in the top bar to save ReachOutAI-Android.zip, extract it, and open the root folder in Android Studio Ladybug (2024.2+) or newer with JDK 17.",
  },
  {
    number: "02",
    title: "Obtain a Gemini API Key",
    description:
      "Create an API key in Google AI Studio. You can configure it at build time via local.properties or directly inside the app's Profile & Settings tab (persisted locally in Jetpack DataStore).",
  },
  {
    number: "03",
    title: "Configure local.properties (Recommended)",
    description:
      "In the project root, open or create local.properties (which is git-ignored by default) and add your key. app/build.gradle.kts reads it into BuildConfig.DEFAULT_GEMINI_API_KEY automatically.",
    codeSnippet: `sdk.dir=/Users/your-name/Library/Android/sdk\nGEMINI_API_KEY=AIzaSyYourGeminiKeyHere`,
  },
  {
    number: "04",
    title: "Sync Gradle & Verify KSP / Hilt",
    description:
      "Click Sync Project with Gradle Files. Gradle will resolve Kotlin 2.1.0, Jetpack Compose BOM, Material 3, Room KSP, DataStore, Hilt, and Retrofit/OkHttp from libs.versions.toml.",
  },
  {
    number: "05",
    title: "Run on Emulator or Physical Device",
    description:
      "Select an Android API 26+ emulator or device with internet access and click Run (Shift+F10). Tap 'Load My Saved Profile' after saving your bio in Profile, or enter a custom background and generate 3 outreach variations.",
  },
];
