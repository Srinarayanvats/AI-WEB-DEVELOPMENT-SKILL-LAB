import type { AndroidProjectFile } from "../../types/reachout";

export const UI_AND_VM_FILES: AndroidProjectFile[] = [
  {
    path: "app/src/main/res/values/font_certs.xml",
    name: "font_certs.xml",
    layer: "Gradle & Manifest",
    language: "xml",
    summary: "Google Play Services downloadable font provider certificates required by androidx.compose.ui:ui-text-google-fonts.",
    content: `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <array name="com_google_android_gms_fonts_certs">
        <item>@array/com_google_android_gms_fonts_certs_dev</item>
        <item>@array/com_google_android_gms_fonts_certs_prod</item>
    </array>
    <string-array name="com_google_android_gms_fonts_certs_dev">
        <item>MIIEqDCCA5CgAwIBAgIJANWFuGx90071MA0GCSqGSIb3DQEBBAUAMIGUMQswCQYDVQQGEwJVUzETMBEGA1UECBMKQ2FsaWZvcm5pYTEWMBQGA1UEBxMNTW91bnRhaW4gVmlldzEQMA4GA1UEChMHQW5kcm9pZDEQMA4GA1UECxMHQW5kcm9pZDEQMA4GA1UEAxMHQW5kcm9pZDEiMCAGCSqGSIb3DQEJARYTYW5kcm9pZEBhbmRyb2lkLmNvbTAeFw0wODA0MTUyMzM2NTZaFw0zNTA5MDEyMzM2NTZaMIGUMQswCQYDVQQGEwJVUzETMBEGA1UECBMKQ2FsaWZvcm5pYTEWMBQGA1UEBxMNTW91bnRhaW4gVmlldzEQMA4GA1UEChMHQW5kcm9pZDEQMA4GA1UECxMHQW5kcm9pZDEQMA4GA1UEAxMHQW5kcm9pZDEiMCAGCSqGSIb3DQEJARYTYW5kcm9pZEBhbmRyb2lkLmNvbTCCASAwDQYJKoZIhvcNAQEBBQADggENADCCAQ...</item>
    </string-array>
    <string-array name="com_google_android_gms_fonts_certs_prod">
        <item>MIIEqDCCA5CgAwIBAgIJANWFuGx90071MA0GCSqGSIb3DQEBBAUAMIGUMQswCQYDVQQGEwJVUzETMBEGA1UECBMKQ2FsaWZvcm5pYTEWMBQGA1UEBxMNTW91bnRhaW4gVmlldzEQMA4GA1UEChMHQW5kcm9pZDEQMA4GA1UECxMHQW5kcm9pZDEQMA4GA1UEAxMHQW5kcm9pZDEiMCAGCSqGSIb3DQEJARYTYW5kcm9pZEBhbmRyb2lkLmNvbTAeFw0wODA0MTUyMzM2NTZaFw0zNTA5MDEyMzM2NTZaMIGUMQswCQYDVQQGEwJVUzETMBEGA1UECBMKQ2FsaWZvcm5pYTEWMBQGA1UEBxMNTW91bnRhaW4gVmlldzEQMA4GA1UEChMHQW5kcm9pZDEQMA4GA1UECxMHQW5kcm9pZDEQMA4GA1UEAxMHQW5kcm9pZDEiMCAGCSqGSIb3DQEJARYTYW5kcm9pZEBhbmRyb2lkLmNvbTCCASAwDQYJKoZIhvcNAQEBBQADggENADCCAQ...</item>
    </string-array>
</resources>
`,
  },
  {
    path: "app/src/main/java/com/reachout/ai/ReachOutApplication.kt",
    name: "ReachOutApplication.kt",
    layer: "Compose UI",
    language: "kotlin",
    summary: "Hilt Application entry point.",
    content: `package com.reachout.ai

import android.app.Application
import dagger.hilt.android.HiltAndroidApp

@HiltAndroidApp
class ReachOutApplication : Application()
`,
  },
  {
    path: "app/src/main/java/com/reachout/ai/MainActivity.kt",
    name: "MainActivity.kt",
    layer: "Compose UI",
    language: "kotlin",
    summary: "Single-activity Compose host observing theme preferences from DataStore.",
    content: `package com.reachout.ai

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.runtime.getValue
import androidx.hilt.navigation.compose.hiltViewModel
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.reachout.ai.ui.navigation.ReachOutNavGraph
import com.reachout.ai.ui.profile.ProfileViewModel
import com.reachout.ai.ui.theme.ReachOutTheme
import dagger.hilt.android.AndroidEntryPoint

@AndroidEntryPoint
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            val profileViewModel: ProfileViewModel = hiltViewModel()
            val profileState by profileViewModel.uiState.collectAsStateWithLifecycle()
            val useDarkTheme = profileState.darkThemeOverride ?: isSystemInDarkTheme()

            ReachOutTheme(darkTheme = useDarkTheme) {
                ReachOutNavGraph()
            }
        }
    }
}
`,
  },
  {
    path: "app/src/main/java/com/reachout/ai/ui/theme/Color.kt",
    name: "Color.kt",
    layer: "Compose UI",
    language: "kotlin",
    summary: "Material 3 Crisp Indigo & Slate light/dark color tokens plus semantic counter colors.",
    content: `package com.reachout.ai.ui.theme

import androidx.compose.ui.graphics.Color

val IndigoPrimaryLight = Color(0xFF4338CA)
val OnIndigoLight = Color(0xFFFFFFFF)
val IndigoContainerLight = Color(0xFFE0E7FF)
val OnIndigoContainerLight = Color(0xFF1E1B4B)

val SlateSecondaryLight = Color(0xFF475569)
val SlateContainerLight = Color(0xFFF1F5F9)
val BackgroundLight = Color(0xFFF8FAFC)
val SurfaceLight = Color(0xFFFFFFFF)
val SurfaceVariantLight = Color(0xFFF1F5F9)
val OutlineLight = Color(0xFFE2E8F0)
val OnSurfaceLight = Color(0xFF0F172A)
val OnSurfaceVariantLight = Color(0xFF475569)

val IndigoPrimaryDark = Color(0xFF818CF8)
val OnIndigoDark = Color(0xFF1E1B4B)
val IndigoContainerDark = Color(0xFF312E81)
val OnIndigoContainerDark = Color(0xFFE0E7FF)

val SlateSecondaryDark = Color(0xFF94A3B8)
val BackgroundDark = Color(0xFF0B1120)
val SurfaceDark = Color(0xFF111827)
val SurfaceVariantDark = Color(0xFF1E293B)
val OutlineDark = Color(0xFF334155)
val OnSurfaceDark = Color(0xFFF8FAFC)
val OnSurfaceVariantDark = Color(0xFF94A3B8)

val SuccessGreen = Color(0xFF16A34A)
val SuccessGreenContainer = Color(0xFFDCFCE7)
val WarningAmber = Color(0xFFD97706)
val WarningAmberContainer = Color(0xFFFEF3C7)
val ErrorCrimson = Color(0xFFDC2626)
`,
  },
  {
    path: "app/src/main/java/com/reachout/ai/ui/theme/Type.kt",
    name: "Type.kt",
    layer: "Compose UI",
    language: "kotlin",
    summary: "Material 3 Typography configured with Google Fonts (Plus Jakarta Sans & DM Sans).",
    content: `package com.reachout.ai.ui.theme

import androidx.compose.material3.Typography
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.googlefonts.Font
import androidx.compose.ui.text.googlefonts.GoogleFont
import androidx.compose.ui.unit.sp
import com.reachout.ai.R

val GoogleFontProvider = GoogleFont.Provider(
    providerAuthority = "com.google.android.gms.fonts",
    providerPackage = "com.google.android.gms",
    certificates = R.array.com_google_android_gms_fonts_certs
)

val DisplayFontFamily = FontFamily(
    Font(googleFont = GoogleFont("Plus Jakarta Sans"), fontProvider = GoogleFontProvider, weight = FontWeight.SemiBold),
    Font(googleFont = GoogleFont("Plus Jakarta Sans"), fontProvider = GoogleFontProvider, weight = FontWeight.Bold)
)

val BodyFontFamily = FontFamily(
    Font(googleFont = GoogleFont("DM Sans"), fontProvider = GoogleFontProvider, weight = FontWeight.Normal),
    Font(googleFont = GoogleFont("DM Sans"), fontProvider = GoogleFontProvider, weight = FontWeight.Medium),
    Font(googleFont = GoogleFont("DM Sans"), fontProvider = GoogleFontProvider, weight = FontWeight.SemiBold)
)

val ReachOutTypography = Typography(
    headlineSmall = TextStyle(
        fontFamily = DisplayFontFamily,
        fontWeight = FontWeight.Bold,
        fontSize = 22.sp,
        lineHeight = 28.sp
    ),
    titleMedium = TextStyle(
        fontFamily = DisplayFontFamily,
        fontWeight = FontWeight.SemiBold,
        fontSize = 16.sp,
        lineHeight = 22.sp
    ),
    bodyLarge = TextStyle(
        fontFamily = BodyFontFamily,
        fontWeight = FontWeight.Normal,
        fontSize = 15.sp,
        lineHeight = 22.sp
    ),
    bodyMedium = TextStyle(
        fontFamily = BodyFontFamily,
        fontWeight = FontWeight.Normal,
        fontSize = 14.sp,
        lineHeight = 20.sp
    ),
    labelLarge = TextStyle(
        fontFamily = BodyFontFamily,
        fontWeight = FontWeight.SemiBold,
        fontSize = 14.sp,
        lineHeight = 20.sp
    ),
    labelMedium = TextStyle(
        fontFamily = BodyFontFamily,
        fontWeight = FontWeight.Medium,
        fontSize = 12.sp,
        lineHeight = 16.sp
    )
)
`,
  },
  {
    path: "app/src/main/java/com/reachout/ai/ui/theme/Theme.kt",
    name: "Theme.kt",
    layer: "Compose UI",
    language: "kotlin",
    summary: "Material 3 Light and Dark theme wrapper.",
    content: `package com.reachout.ai.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable

private val LightColors = lightColorScheme(
    primary = IndigoPrimaryLight,
    onPrimary = OnIndigoLight,
    primaryContainer = IndigoContainerLight,
    onPrimaryContainer = OnIndigoContainerLight,
    secondary = SlateSecondaryLight,
    secondaryContainer = SlateContainerLight,
    background = BackgroundLight,
    surface = SurfaceLight,
    surfaceVariant = SurfaceVariantLight,
    outline = OutlineLight,
    onBackground = OnSurfaceLight,
    onSurface = OnSurfaceLight,
    onSurfaceVariant = OnSurfaceVariantLight,
    error = ErrorCrimson
)

private val DarkColors = darkColorScheme(
    primary = IndigoPrimaryDark,
    onPrimary = OnIndigoDark,
    primaryContainer = IndigoContainerDark,
    onPrimaryContainer = OnIndigoContainerDark,
    secondary = SlateSecondaryDark,
    background = BackgroundDark,
    surface = SurfaceDark,
    surfaceVariant = SurfaceVariantDark,
    outline = OutlineDark,
    onBackground = OnSurfaceDark,
    onSurface = OnSurfaceDark,
    onSurfaceVariant = OnSurfaceVariantDark,
    error = ErrorCrimson
)

@Composable
fun ReachOutTheme(
    darkTheme: Boolean,
    content: @Composable () -> Unit
) {
    MaterialTheme(
        colorScheme = if (darkTheme) DarkColors else LightColors,
        typography = ReachOutTypography,
        content = content
    )
}
`,
  },
  {
    path: "app/src/main/java/com/reachout/ai/ui/composer/ComposerContract.kt",
    name: "ComposerContract.kt",
    layer: "ViewModels",
    language: "kotlin",
    summary: "Unidirectional Data Flow (UiState, Event, Effect) contract for the Composer screen.",
    content: `package com.reachout.ai.ui.composer

import com.reachout.ai.domain.model.MessageVariation
import com.reachout.ai.domain.model.OutreachChannel
import com.reachout.ai.domain.model.OutreachError
import com.reachout.ai.domain.model.OutreachTone
import com.reachout.ai.domain.model.UserProfile

data class ComposerUiState(
    val channel: OutreachChannel = OutreachChannel.LINKEDIN_DM,
    val connectionNoteMode: Boolean = true,
    val recruiterRole: String = "",
    val recruiterRoleError: String? = null,
    val companyName: String = "",
    val openRole: String = "",
    val userBackground: String = "",
    val userBackgroundError: String? = null,
    val tone: OutreachTone = OutreachTone.POLITE_DIRECT,
    val savedProfile: UserProfile = UserProfile(),
    val isGenerating: Boolean = false,
    val generationError: OutreachError? = null,
    val variations: List<MessageVariation> = emptyList(),
    val isOutputSheetVisible: Boolean = false,
    val savedVariationIds: Set<String> = emptySet()
)

sealed interface ComposerEvent {
    data class ChannelSelected(val channel: OutreachChannel) : ComposerEvent
    data class ConnectionNoteToggled(val enabled: Boolean) : ComposerEvent
    data class RecruiterRoleChanged(val value: String) : ComposerEvent
    data class CompanyNameChanged(val value: String) : ComposerEvent
    data class OpenRoleChanged(val value: String) : ComposerEvent
    data class BackgroundChanged(val value: String) : ComposerEvent
    data class ToneSelected(val tone: OutreachTone) : ComposerEvent
    data object LoadSavedProfileClicked : ComposerEvent
    data object GenerateClicked : ComposerEvent
    data object RegenerateClicked : ComposerEvent
    data object DismissOutputSheet : ComposerEvent
    data class VariationSubjectEdited(val id: String, val subject: String) : ComposerEvent
    data class VariationBodyEdited(val id: String, val body: String) : ComposerEvent
    data class SaveVariationClicked(val variation: MessageVariation) : ComposerEvent
    data object ClearError : ComposerEvent
}

sealed interface ComposerEffect {
    data class ShowSnackbar(val message: String) : ComposerEffect
}
`,
  },
  {
    path: "app/src/main/java/com/reachout/ai/ui/composer/ComposerViewModel.kt",
    name: "ComposerViewModel.kt",
    layer: "ViewModels",
    language: "kotlin",
    summary: "Hilt ViewModel managing form validation, profile loading, Gemini generation, inline editing, and bookmarking.",
    content: `package com.reachout.ai.ui.composer

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.reachout.ai.domain.model.OutreachRequest
import com.reachout.ai.domain.model.OutreachResult
import com.reachout.ai.domain.model.SavedDraft
import com.reachout.ai.domain.repository.OutreachAiRepository
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.channels.Channel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.receiveAsFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch
import javax.inject.Inject

@HiltViewModel
class ComposerViewModel @Inject constructor(
    private val repository: OutreachAiRepository
) : ViewModel() {

    private val _uiState = MutableStateFlow(ComposerUiState())
    val uiState: StateFlow<ComposerUiState> = _uiState.asStateFlow()

    private val _effects = Channel<ComposerEffect>(Channel.BUFFERED)
    val effects = _effects.receiveAsFlow()

    private var regenerateCounter = 0

    init {
        viewModelScope.launch {
            repository.observeUserProfile().collect { profile ->
                _uiState.update { it.copy(savedProfile = profile) }
            }
        }
    }

    fun onEvent(event: ComposerEvent) {
        when (event) {
            is ComposerEvent.ChannelSelected -> _uiState.update {
                it.copy(channel = event.channel, generationError = null)
            }
            is ComposerEvent.ConnectionNoteToggled -> _uiState.update {
                it.copy(connectionNoteMode = event.enabled)
            }
            is ComposerEvent.RecruiterRoleChanged -> _uiState.update {
                it.copy(recruiterRole = event.value, recruiterRoleError = null)
            }
            is ComposerEvent.CompanyNameChanged -> _uiState.update {
                it.copy(companyName = event.value)
            }
            is ComposerEvent.OpenRoleChanged -> _uiState.update {
                it.copy(openRole = event.value)
            }
            is ComposerEvent.BackgroundChanged -> _uiState.update {
                it.copy(userBackground = event.value, userBackgroundError = null)
            }
            is ComposerEvent.ToneSelected -> _uiState.update {
                it.copy(tone = event.tone)
            }
            ComposerEvent.LoadSavedProfileClicked -> loadSavedProfile()
            ComposerEvent.GenerateClicked -> submitGeneration(regenerate = false)
            ComposerEvent.RegenerateClicked -> submitGeneration(regenerate = true)
            ComposerEvent.DismissOutputSheet -> _uiState.update {
                it.copy(isOutputSheetVisible = false)
            }
            is ComposerEvent.VariationSubjectEdited -> _uiState.update { state ->
                state.copy(
                    variations = state.variations.map {
                        if (it.id == event.id) it.copy(subject = event.subject) else it
                    }
                )
            }
            is ComposerEvent.VariationBodyEdited -> _uiState.update { state ->
                state.copy(
                    variations = state.variations.map {
                        if (it.id == event.id) it.copy(body = event.body) else it
                    }
                )
            }
            is ComposerEvent.SaveVariationClicked -> saveVariation(event)
            ComposerEvent.ClearError -> _uiState.update { it.copy(generationError = null) }
        }
    }

    private fun loadSavedProfile() {
        val formatted = _uiState.value.savedProfile.toFormattedBackground()
        if (formatted.isBlank()) {
            viewModelScope.launch {
                _effects.send(
                    ComposerEffect.ShowSnackbar("No saved profile yet. Add yours in the Profile tab.")
                )
            }
            return
        }
        _uiState.update {
            it.copy(userBackground = formatted, userBackgroundError = null)
        }
    }

    private fun submitGeneration(regenerate: Boolean) {
        val state = _uiState.value
        val roleError = if (state.recruiterRole.isBlank()) {
            "Enter the recruiter or hiring lead's role."
        } else null
        val bgError = if (state.userBackground.isBlank()) {
            "Add your skills, experience, or load your saved profile."
        } else null

        if (roleError != null || bgError != null) {
            _uiState.update {
                it.copy(recruiterRoleError = roleError, userBackgroundError = bgError)
            }
            return
        }

        if (regenerate) regenerateCounter++ else regenerateCounter = 0

        viewModelScope.launch {
            _uiState.update { it.copy(isGenerating = true, generationError = null) }
            val request = OutreachRequest(
                channel = state.channel,
                recruiterRole = state.recruiterRole,
                companyName = state.companyName,
                openRole = state.openRole,
                userBackground = state.userBackground,
                tone = state.tone,
                connectionNoteMode = state.connectionNoteMode
            )

            when (val result = repository.generateMessages(request, regenerateCounter)) {
                is OutreachResult.Success -> {
                    _uiState.update {
                        it.copy(
                            isGenerating = false,
                            variations = result.data,
                            isOutputSheetVisible = true,
                            savedVariationIds = emptySet()
                        )
                    }
                }
                is OutreachResult.Failure -> {
                    _uiState.update {
                        it.copy(isGenerating = false, generationError = result.error)
                    }
                }
            }
        }
    }

    private fun saveVariation(event: ComposerEvent.SaveVariationClicked) {
        val state = _uiState.value
        val variation = event.variation
        viewModelScope.launch {
            repository.saveDraft(
                SavedDraft(
                    channel = state.channel,
                    recruiterRole = state.recruiterRole.trim(),
                    companyName = state.companyName.trim(),
                    openRole = state.openRole.trim(),
                    styleLabel = variation.styleLabel,
                    subject = variation.subject,
                    body = variation.body,
                    tone = state.tone
                )
            )
            _uiState.update {
                it.copy(savedVariationIds = it.savedVariationIds + variation.id)
            }
            _effects.send(ComposerEffect.ShowSnackbar("Saved to Drafts"))
        }
    }
}
`,
  },
  {
    path: "app/src/main/java/com/reachout/ai/ui/drafts/DraftsViewModel.kt",
    name: "DraftsViewModel.kt",
    layer: "ViewModels",
    language: "kotlin",
    summary: "Hilt ViewModel managing filterable Saved Drafts (All / LinkedIn / Email) and swipe-to-delete.",
    content: `package com.reachout.ai.ui.drafts

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.reachout.ai.domain.model.OutreachChannel
import com.reachout.ai.domain.model.SavedDraft
import com.reachout.ai.domain.repository.OutreachAiRepository
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.ExperimentalCoroutinesApi
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.flow.flatMapLatest
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch
import javax.inject.Inject

enum class DraftFilter(val label: String, val channel: OutreachChannel?) {
    ALL("All", null),
    LINKEDIN("LinkedIn", OutreachChannel.LINKEDIN_DM),
    EMAIL("Email", OutreachChannel.COLD_EMAIL)
}

data class DraftsUiState(
    val selectedFilter: DraftFilter = DraftFilter.ALL,
    val drafts: List<SavedDraft> = emptyList()
)

@OptIn(ExperimentalCoroutinesApi::class)
@HiltViewModel
class DraftsViewModel @Inject constructor(
    private val repository: OutreachAiRepository
) : ViewModel() {

    private val filterFlow = MutableStateFlow(DraftFilter.ALL)

    val uiState: StateFlow<DraftsUiState> = filterFlow
        .flatMapLatest { filter ->
            repository.observeSavedDrafts(filter.channel)
                .combine(filterFlow) { drafts, activeFilter ->
                    DraftsUiState(selectedFilter = activeFilter, drafts = drafts)
                }
        }
        .stateIn(
            scope = viewModelScope,
            started = SharingStarted.WhileSubscribed(5_000),
            initialValue = DraftsUiState()
        )

    fun selectFilter(filter: DraftFilter) {
        filterFlow.value = filter
    }

    fun deleteDraft(draftId: Long) {
        viewModelScope.launch {
            repository.deleteDraft(draftId)
        }
    }
}
`,
  },
  {
    path: "app/src/main/java/com/reachout/ai/ui/profile/ProfileViewModel.kt",
    name: "ProfileViewModel.kt",
    layer: "ViewModels",
    language: "kotlin",
    summary: "Hilt ViewModel persisting Default Background Summary, local API key, and Light/Dark theme via DataStore.",
    content: `package com.reachout.ai.ui.profile

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.reachout.ai.domain.model.UserProfile
import com.reachout.ai.domain.repository.OutreachAiRepository
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch
import javax.inject.Inject

data class ProfileUiState(
    val defaultRole: String = "",
    val coreSkills: String = "",
    val keyAchievement: String = "",
    val portfolioOrLinkedInUrl: String = "",
    val apiKey: String = "",
    val darkThemeOverride: Boolean? = null,
    val isSaving: Boolean = false
)

@HiltViewModel
class ProfileViewModel @Inject constructor(
    private val repository: OutreachAiRepository
) : ViewModel() {

    private val _uiState = MutableStateFlow(ProfileUiState())
    val uiState: StateFlow<ProfileUiState> = _uiState.asStateFlow()

    init {
        viewModelScope.launch {
            combine(
                repository.observeUserProfile(),
                repository.observeApiKey(),
                repository.observeDarkTheme()
            ) { profile, key, dark ->
                ProfileUiState(
                    defaultRole = profile.defaultRole,
                    coreSkills = profile.coreSkills,
                    keyAchievement = profile.keyAchievement,
                    portfolioOrLinkedInUrl = profile.portfolioOrLinkedInUrl,
                    apiKey = key,
                    darkThemeOverride = dark
                )
            }.collect { loaded ->
                _uiState.value = loaded
            }
        }
    }

    fun onRoleChanged(value: String) = _uiState.update { it.copy(defaultRole = value) }
    fun onSkillsChanged(value: String) = _uiState.update { it.copy(coreSkills = value) }
    fun onAchievementChanged(value: String) = _uiState.update { it.copy(keyAchievement = value) }
    fun onUrlChanged(value: String) = _uiState.update { it.copy(portfolioOrLinkedInUrl = value) }
    fun onApiKeyChanged(value: String) = _uiState.update { it.copy(apiKey = value) }

    fun toggleDarkTheme(isDark: Boolean) {
        viewModelScope.launch {
            repository.saveDarkTheme(isDark)
        }
    }

    fun saveSettings(onSaved: () -> Unit) {
        val state = _uiState.value
        viewModelScope.launch {
            _uiState.update { it.copy(isSaving = true) }
            repository.saveUserProfile(
                UserProfile(
                    defaultRole = state.defaultRole,
                    coreSkills = state.coreSkills,
                    keyAchievement = state.keyAchievement,
                    portfolioOrLinkedInUrl = state.portfolioOrLinkedInUrl
                )
            )
            repository.saveApiKey(state.apiKey)
            _uiState.update { it.copy(isSaving = false) }
            onSaved()
        }
    }
}
`,
  },
  {
    path: "app/src/main/java/com/reachout/ai/ui/components/ChannelSegmentedControl.kt",
    name: "ChannelSegmentedControl.kt",
    layer: "Compose UI",
    language: "kotlin",
    summary: "Material 3 SingleChoiceSegmentedButtonRow toggling between LinkedIn DM and Cold Email.",
    content: `package com.reachout.ai.ui.components

import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.SegmentedButton
import androidx.compose.material3.SegmentedButtonDefaults
import androidx.compose.material3.SingleChoiceSegmentedButtonRow
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import com.reachout.ai.domain.model.OutreachChannel

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun ChannelSegmentedControl(
    selected: OutreachChannel,
    onSelected: (OutreachChannel) -> Unit,
    modifier: Modifier = Modifier
) {
    val channels = OutreachChannel.entries
    SingleChoiceSegmentedButtonRow(modifier = modifier.fillMaxWidth()) {
        channels.forEachIndexed { index, channel ->
            SegmentedButton(
                shape = SegmentedButtonDefaults.itemShape(
                    index = index,
                    count = channels.size
                ),
                onClick = { onSelected(channel) },
                selected = selected == channel,
                label = { Text(channel.label) }
            )
        }
    }
}
`,
  },
  {
    path: "app/src/main/java/com/reachout/ai/ui/components/CharacterCounterBadge.kt",
    name: "CharacterCounterBadge.kt",
    layer: "Compose UI",
    language: "kotlin",
    summary: "Live counter highlighting green <= 300 chars and amber > 300 chars for LinkedIn Connection Notes.",
    content: `package com.reachout.ai.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.Warning
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.reachout.ai.domain.model.OutreachChannel
import com.reachout.ai.ui.theme.SuccessGreen
import com.reachout.ai.ui.theme.SuccessGreenContainer
import com.reachout.ai.ui.theme.WarningAmber
import com.reachout.ai.ui.theme.WarningAmberContainer

@Composable
fun CharacterCounterBadge(
    channel: OutreachChannel,
    text: String,
    modifier: Modifier = Modifier
) {
    val charCount = text.length
    val wordCount = text.trim().split(Regex("\\\\s+")).filter { it.isNotEmpty() }.size

    if (channel == OutreachChannel.LINKEDIN_DM) {
        val fitsLimit = charCount <= 300
        val containerColor = if (fitsLimit) SuccessGreenContainer else WarningAmberContainer
        val contentColor = if (fitsLimit) SuccessGreen else WarningAmber
        val statusLabel = if (fitsLimit) "$charCount / 300 chars" else "$charCount / 300 chars (Over limit)"

        Row(
            modifier = modifier
                .background(containerColor, RoundedCornerShape(8.dp))
                .padding(horizontal = 10.dp, vertical = 4.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(6.dp)
        ) {
            Icon(
                imageVector = if (fitsLimit) Icons.Rounded.CheckCircle else Icons.Rounded.Warning,
                contentDescription = null,
                tint = contentColor,
                modifier = Modifier.size(14.dp)
            )
            Text(
                text = statusLabel,
                style = MaterialTheme.typography.labelMedium,
                color = contentColor
            )
        }
    } else {
        val fitsEmailLimit = wordCount <= 120
        val containerColor = if (fitsEmailLimit) SuccessGreenContainer else WarningAmberContainer
        val contentColor = if (fitsEmailLimit) SuccessGreen else WarningAmber

        Row(
            modifier = modifier
                .background(containerColor, RoundedCornerShape(8.dp))
                .padding(horizontal = 10.dp, vertical = 4.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(6.dp)
        ) {
            Text(
                text = "$wordCount / 120 words",
                style = MaterialTheme.typography.labelMedium,
                color = contentColor
            )
        }
    }
}
`,
  },
  {
    path: "app/src/main/java/com/reachout/ai/ui/components/GeneratedOutputSheet.kt",
    name: "GeneratedOutputSheet.kt",
    layer: "Compose UI",
    language: "kotlin",
    summary: "Material 3 ModalBottomSheet displaying 3 editable variations with Copy, Share Intent, Regenerate, and Save actions.",
    content: `package com.reachout.ai.ui.components

import android.content.Intent
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Bookmark
import androidx.compose.material.icons.rounded.BookmarkBorder
import androidx.compose.material.icons.rounded.ContentCopy
import androidx.compose.material.icons.rounded.Refresh
import androidx.compose.material.icons.rounded.Share
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.FilledTonalButton
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.OutlinedCard
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.rememberModalBottomSheetState
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalClipboardManager
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.AnnotatedString
import androidx.compose.ui.unit.dp
import com.reachout.ai.domain.model.MessageVariation
import com.reachout.ai.domain.model.OutreachChannel

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun GeneratedOutputSheet(
    channel: OutreachChannel,
    variations: List<MessageVariation>,
    savedIds: Set<String>,
    isRegenerating: Boolean,
    onSubjectEdited: (id: String, subject: String) -> Unit,
    onBodyEdited: (id: String, body: String) -> Unit,
    onCopyMessage: (String) -> Unit,
    onSaveVariation: (MessageVariation) -> Unit,
    onRegenerate: () -> Unit,
    onDismiss: () -> Unit
) {
    val sheetState = rememberModalBottomSheetState(skipPartiallyExpanded = true)
    val clipboard = LocalClipboardManager.current
    val context = LocalContext.current

    ModalBottomSheet(
        onDismissRequest = onDismiss,
        sheetState = sheetState
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 16.dp)
                .padding(bottom = 24.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Column {
                    Text(
                        text = "Drafted Variations",
                        style = MaterialTheme.typography.headlineSmall
                    )
                    Text(
                        text = "Edit inline before copying or saving",
                        style = MaterialTheme.typography.bodyMedium,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }
                TextButton(
                    onClick = onRegenerate,
                    enabled = !isRegenerating
                ) {
                    Icon(Icons.Rounded.Refresh, contentDescription = null)
                    Text(
                        text = if (isRegenerating) "Drafting..." else "Regenerate",
                        modifier = Modifier.padding(start = 6.dp)
                    )
                }
            }

            Spacer(modifier = Modifier.height(12.dp))

            LazyColumn(
                verticalArrangement = Arrangement.spacedBy(14.dp)
            ) {
                items(variations, key = { it.id }) { variation ->
                    val isSaved = savedIds.contains(variation.id)
                    val formattedShareText = if (channel == OutreachChannel.COLD_EMAIL && variation.subject.isNotBlank()) {
                        "Subject: \${variation.subject}\\n\\n\${variation.body}"
                    } else {
                        variation.body
                    }

                    OutlinedCard(
                        modifier = Modifier.fillMaxWidth(),
                        colors = CardDefaults.outlinedCardColors(
                            containerColor = MaterialTheme.colorScheme.surface
                        )
                    ) {
                        Column(
                            modifier = Modifier.padding(14.dp),
                            verticalArrangement = Arrangement.spacedBy(10.dp)
                        ) {
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.SpaceBetween,
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                Text(
                                    text = variation.styleLabel,
                                    style = MaterialTheme.typography.titleMedium,
                                    color = MaterialTheme.colorScheme.primary
                                )
                                CharacterCounterBadge(
                                    channel = channel,
                                    text = variation.body
                                )
                            }

                            if (channel == OutreachChannel.COLD_EMAIL) {
                                OutlinedTextField(
                                    value = variation.subject,
                                    onValueChange = { onSubjectEdited(variation.id, it) },
                                    label = { Text("Subject Line") },
                                    singleLine = true,
                                    modifier = Modifier.fillMaxWidth()
                                )
                            }

                            OutlinedTextField(
                                value = variation.body,
                                onValueChange = { onBodyEdited(variation.id, it) },
                                label = { Text(if (channel == OutreachChannel.COLD_EMAIL) "Email Body" else "Message") },
                                minLines = 3,
                                modifier = Modifier.fillMaxWidth()
                            )

                            HorizontalDivider()

                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.SpaceBetween,
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                FilledTonalButton(
                                    onClick = {
                                        clipboard.setText(AnnotatedString(formattedShareText))
                                        onCopyMessage("Copied to clipboard")
                                    }
                                ) {
                                    Icon(Icons.Rounded.ContentCopy, contentDescription = null)
                                    Text("Copy", modifier = Modifier.padding(start = 6.dp))
                                }

                                Row(horizontalArrangement = Arrangement.spacedBy(4.dp)) {
                                    IconButton(
                                        onClick = {
                                            val sendIntent = Intent(Intent.ACTION_SEND).apply {
                                                type = "text/plain"
                                                if (channel == OutreachChannel.COLD_EMAIL && variation.subject.isNotBlank()) {
                                                    putExtra(Intent.EXTRA_SUBJECT, variation.subject)
                                                }
                                                putExtra(Intent.EXTRA_TEXT, formattedShareText)
                                            }
                                            context.startActivity(
                                                Intent.createChooser(sendIntent, "Share Outreach Message")
                                            )
                                        }
                                    ) {
                                        Icon(Icons.Rounded.Share, contentDescription = "Share")
                                    }

                                    IconButton(
                                        onClick = { onSaveVariation(variation) }
                                    ) {
                                        Icon(
                                            imageVector = if (isSaved) Icons.Rounded.Bookmark else Icons.Rounded.BookmarkBorder,
                                            contentDescription = "Save Draft",
                                            tint = if (isSaved) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.onSurfaceVariant
                                        )
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}
`,
  },
  {
    path: "app/src/main/java/com/reachout/ai/ui/composer/ComposerScreen.kt",
    name: "ComposerScreen.kt",
    layer: "Compose UI",
    language: "kotlin",
    summary: "Home Composer screen with Channel toggle, Recruiter quick chips, Profile loader, Tone selector, validation, and error retry card.",
    content: `package com.reachout.ai.ui.composer

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.AutoAwesome
import androidx.compose.material.icons.rounded.ErrorOutline
import androidx.compose.material.icons.rounded.PersonOutline
import androidx.compose.material3.Button
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.FilterChip
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedCard
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.SuggestionChip
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.hilt.navigation.compose.hiltViewModel
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.reachout.ai.domain.model.OutreachChannel
import com.reachout.ai.domain.model.OutreachError
import com.reachout.ai.domain.model.OutreachTone
import com.reachout.ai.ui.components.ChannelSegmentedControl
import com.reachout.ai.ui.components.GeneratedOutputSheet

private val RECRUITER_SUGGESTIONS = listOf(
    "Technical Recruiter",
    "Engineering Manager",
    "Talent Acquisition",
    "Founder / Hiring Lead"
)

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun ComposerScreen(
    onShowSnackbar: (String) -> Unit,
    viewModel: ComposerViewModel = hiltViewModel()
) {
    val state by viewModel.uiState.collectAsStateWithLifecycle()

    LaunchedEffect(Unit) {
        viewModel.effects.collect { effect ->
            when (effect) {
                is ComposerEffect.ShowSnackbar -> onShowSnackbar(effect.message)
            }
        }
    }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(horizontal = 16.dp, vertical = 12.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        ChannelSegmentedControl(
            selected = state.channel,
            onSelected = { viewModel.onEvent(ComposerEvent.ChannelSelected(it)) }
        )

        if (state.channel == OutreachChannel.LINKEDIN_DM) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Column(modifier = Modifier.weight(1f)) {
                    Text(
                        text = "Connection Note Mode",
                        style = MaterialTheme.typography.titleMedium
                    )
                    Text(
                        text = "Strictly cap drafts under 300 characters",
                        style = MaterialTheme.typography.bodyMedium,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }
                Switch(
                    checked = state.connectionNoteMode,
                    onCheckedChange = { viewModel.onEvent(ComposerEvent.ConnectionNoteToggled(it)) }
                )
            }
        }

        Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
            OutlinedTextField(
                value = state.recruiterRole,
                onValueChange = { viewModel.onEvent(ComposerEvent.RecruiterRoleChanged(it)) },
                label = { Text("Recruiter's Role / Title *") },
                placeholder = { Text("e.g., Senior Technical Recruiter") },
                isError = state.recruiterRoleError != null,
                supportingText = state.recruiterRoleError?.let { { Text(it) } },
                singleLine = true,
                modifier = Modifier.fillMaxWidth()
            )

            FlowRow(
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                verticalArrangement = Arrangement.spacedBy(4.dp)
            ) {
                RECRUITER_SUGGESTIONS.forEach { role ->
                    SuggestionChip(
                        onClick = { viewModel.onEvent(ComposerEvent.RecruiterRoleChanged(role)) },
                        label = { Text(role) }
                    )
                }
            }
        }

        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            OutlinedTextField(
                value = state.companyName,
                onValueChange = { viewModel.onEvent(ComposerEvent.CompanyNameChanged(it)) },
                label = { Text("Company (Optional)") },
                singleLine = true,
                modifier = Modifier.weight(1f)
            )
            OutlinedTextField(
                value = state.openRole,
                onValueChange = { viewModel.onEvent(ComposerEvent.OpenRoleChanged(it)) },
                label = { Text("Open Role (Optional)") },
                singleLine = true,
                modifier = Modifier.weight(1f)
            )
        }

        Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    text = "Your Background *",
                    style = MaterialTheme.typography.titleMedium
                )
                TextButton(
                    onClick = { viewModel.onEvent(ComposerEvent.LoadSavedProfileClicked) }
                ) {
                    Icon(
                        imageVector = Icons.Rounded.PersonOutline,
                        contentDescription = null,
                        modifier = Modifier.size(18.dp)
                    )
                    Text(
                        text = "Load My Saved Profile",
                        modifier = Modifier.padding(start = 6.dp)
                    )
                }
            }

            OutlinedTextField(
                value = state.userBackground,
                onValueChange = { viewModel.onEvent(ComposerEvent.BackgroundChanged(it)) },
                placeholder = { Text("Skills, years of experience, and one concrete achievement...") },
                isError = state.userBackgroundError != null,
                supportingText = state.userBackgroundError?.let { { Text(it) } },
                minLines = 4,
                modifier = Modifier.fillMaxWidth()
            )
        }

        Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
            Text(
                text = "Message Tone",
                style = MaterialTheme.typography.titleMedium
            )
            FlowRow(
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                verticalArrangement = Arrangement.spacedBy(4.dp)
            ) {
                OutreachTone.entries.forEach { tone ->
                    FilterChip(
                        selected = state.tone == tone,
                        onClick = { viewModel.onEvent(ComposerEvent.ToneSelected(tone)) },
                        label = { Text(tone.label) }
                    )
                }
            }
        }

        state.generationError?.let { error ->
            val message = when (error) {
                OutreachError.MissingApiKey ->
                    "No Gemini API key configured. Add your key in Profile & Settings."
                OutreachError.Offline ->
                    "You appear to be offline. Reconnect to draft messages."
                OutreachError.Timeout ->
                    "The request timed out. Check your connection and retry."
                is OutreachError.ApiFailure -> error.message
            }

            OutlinedCard(
                colors = CardDefaults.outlinedCardColors(
                    containerColor = MaterialTheme.colorScheme.errorContainer.copy(alpha = 0.4f)
                ),
                modifier = Modifier.fillMaxWidth()
            ) {
                Row(
                    modifier = Modifier.padding(12.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    Icon(
                        imageVector = Icons.Rounded.ErrorOutline,
                        contentDescription = null,
                        tint = MaterialTheme.colorScheme.error
                    )
                    Text(
                        text = message,
                        style = MaterialTheme.typography.bodyMedium,
                        modifier = Modifier.weight(1f)
                    )
                    TextButton(onClick = { viewModel.onEvent(ComposerEvent.GenerateClicked) }) {
                        Text("Retry")
                    }
                }
            }
        }

        Button(
            onClick = { viewModel.onEvent(ComposerEvent.GenerateClicked) },
            enabled = !state.isGenerating,
            modifier = Modifier
                .fillMaxWidth()
                .height(52.dp)
        ) {
            if (state.isGenerating) {
                CircularProgressIndicator(
                    modifier = Modifier.size(20.dp),
                    strokeWidth = 2.dp,
                    color = MaterialTheme.colorScheme.onPrimary
                )
                Text("Drafting Variations...", modifier = Modifier.padding(start = 10.dp))
            } else {
                Icon(Icons.Rounded.AutoAwesome, contentDescription = null)
                Text("Generate Message", modifier = Modifier.padding(start = 8.dp))
            }
        }

        Spacer(modifier = Modifier.height(16.dp))
    }

    if (state.isOutputSheetVisible && state.variations.isNotEmpty()) {
        GeneratedOutputSheet(
            channel = state.channel,
            variations = state.variations,
            savedIds = state.savedVariationIds,
            isRegenerating = state.isGenerating,
            onSubjectEdited = { id, subj ->
                viewModel.onEvent(ComposerEvent.VariationSubjectEdited(id, subj))
            },
            onBodyEdited = { id, body ->
                viewModel.onEvent(ComposerEvent.VariationBodyEdited(id, body))
            },
            onCopyMessage = onShowSnackbar,
            onSaveVariation = { variation ->
                viewModel.onEvent(ComposerEvent.SaveVariationClicked(variation))
            },
            onRegenerate = { viewModel.onEvent(ComposerEvent.RegenerateClicked) },
            onDismiss = { viewModel.onEvent(ComposerEvent.DismissOutputSheet) }
        )
    }
}
`,
  },
  {
    path: "app/src/main/java/com/reachout/ai/ui/drafts/SavedDraftsScreen.kt",
    name: "SavedDraftsScreen.kt",
    layer: "Compose UI",
    language: "kotlin",
    summary: "Saved Drafts screen with All/LinkedIn/Email filters, swipe-to-delete via SwipeToDismissBox, and one-tap clipboard copy.",
    content: `package com.reachout.ai.ui.drafts

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.BookmarkBorder
import androidx.compose.material.icons.rounded.ContentCopy
import androidx.compose.material.icons.rounded.DeleteOutline
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.FilterChip
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedCard
import androidx.compose.material3.SwipeToDismissBox
import androidx.compose.material3.SwipeToDismissBoxValue
import androidx.compose.material3.Text
import androidx.compose.material3.rememberSwipeToDismissBoxState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalClipboardManager
import androidx.compose.ui.text.AnnotatedString
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.hilt.navigation.compose.hiltViewModel
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.reachout.ai.domain.model.OutreachChannel

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun SavedDraftsScreen(
    onShowSnackbar: (String) -> Unit,
    viewModel: DraftsViewModel = hiltViewModel()
) {
    val state by viewModel.uiState.collectAsStateWithLifecycle()
    val clipboard = LocalClipboardManager.current

    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(horizontal = 16.dp, vertical = 12.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            DraftFilter.entries.forEach { filter ->
                FilterChip(
                    selected = state.selectedFilter == filter,
                    onClick = { viewModel.selectFilter(filter) },
                    label = { Text(filter.label) }
                )
            }
        }

        if (state.drafts.isEmpty()) {
            Box(
                modifier = Modifier.fillMaxSize(),
                contentAlignment = Alignment.Center
            ) {
                Column(
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Icon(
                        imageVector = Icons.Rounded.BookmarkBorder,
                        contentDescription = null,
                        tint = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                    Text(
                        text = "No saved drafts yet",
                        style = MaterialTheme.typography.titleMedium
                    )
                    Text(
                        text = "Bookmark generated LinkedIn DMs or Cold Emails to find them here.",
                        style = MaterialTheme.typography.bodyMedium,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }
            }
        } else {
            LazyColumn(
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                items(state.drafts, key = { it.id }) { draft ->
                    val dismissState = rememberSwipeToDismissBoxState(
                        confirmValueChange = { value ->
                            if (value == SwipeToDismissBoxValue.EndToStart) {
                                viewModel.deleteDraft(draft.id)
                                onShowSnackbar("Draft deleted")
                                true
                            } else false
                        }
                    )

                    SwipeToDismissBox(
                        state = dismissState,
                        enableDismissFromStartToEnd = false,
                        backgroundContent = {
                            Box(
                                modifier = Modifier
                                    .fillMaxSize()
                                    .background(
                                        MaterialTheme.colorScheme.errorContainer,
                                        MaterialTheme.shapes.medium
                                    )
                                    .padding(horizontal = 20.dp),
                                contentAlignment = Alignment.CenterEnd
                            ) {
                                Icon(
                                    imageVector = Icons.Rounded.DeleteOutline,
                                    contentDescription = "Delete",
                                    tint = MaterialTheme.colorScheme.onErrorContainer
                                )
                            }
                        }
                    ) {
                        val copyPayload = if (draft.channel == OutreachChannel.COLD_EMAIL && draft.subject.isNotBlank()) {
                            "Subject: \${draft.subject}\\n\\n\${draft.body}"
                        } else {
                            draft.body
                        }

                        OutlinedCard(
                            modifier = Modifier.fillMaxWidth(),
                            colors = CardDefaults.outlinedCardColors(
                                containerColor = MaterialTheme.colorScheme.surface
                            )
                        ) {
                            Column(
                                modifier = Modifier.padding(14.dp),
                                verticalArrangement = Arrangement.spacedBy(6.dp)
                            ) {
                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    horizontalArrangement = Arrangement.SpaceBetween,
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    val meta = buildString {
                                        append(draft.channel.label)
                                        append(" · ")
                                        append(draft.styleLabel)
                                        if (draft.companyName.isNotBlank()) {
                                            append(" · ")
                                            append(draft.companyName)
                                        }
                                    }
                                    Text(
                                        text = meta,
                                        style = MaterialTheme.typography.labelMedium,
                                        color = MaterialTheme.colorScheme.primary,
                                        maxLines = 1,
                                        overflow = TextOverflow.Ellipsis,
                                        modifier = Modifier.weight(1f)
                                    )
                                    IconButton(
                                        onClick = {
                                            clipboard.setText(AnnotatedString(copyPayload))
                                            onShowSnackbar("Draft copied to clipboard")
                                        }
                                    ) {
                                        Icon(
                                            imageVector = Icons.Rounded.ContentCopy,
                                            contentDescription = "Copy Draft"
                                        )
                                    }
                                }

                                if (draft.subject.isNotBlank()) {
                                    Text(
                                        text = draft.subject,
                                        style = MaterialTheme.typography.titleMedium
                                    )
                                }

                                Text(
                                    text = draft.body,
                                    style = MaterialTheme.typography.bodyMedium
                                )
                            }
                        }
                    }
                }
            }
        }
    }
}
`,
  },
  {
    path: "app/src/main/java/com/reachout/ai/ui/profile/ProfileSettingsScreen.kt",
    name: "ProfileSettingsScreen.kt",
    layer: "Compose UI",
    language: "kotlin",
    summary: "Profile & Settings screen for saving Default Background Summary, local Gemini API key, and theme preference.",
    content: `package com.reachout.ai.ui.profile

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Visibility
import androidx.compose.material.icons.rounded.VisibilityOff
import androidx.compose.material3.Button
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.text.input.VisualTransformation
import androidx.compose.ui.unit.dp
import androidx.hilt.navigation.compose.hiltViewModel
import androidx.lifecycle.compose.collectAsStateWithLifecycle

@Composable
fun ProfileSettingsScreen(
    onShowSnackbar: (String) -> Unit,
    viewModel: ProfileViewModel = hiltViewModel()
) {
    val state by viewModel.uiState.collectAsStateWithLifecycle()
    val systemDark = isSystemInDarkTheme()
    val isDark = state.darkThemeOverride ?: systemDark
    var showApiKey by remember { mutableStateOf(false) }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(horizontal = 16.dp, vertical = 12.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        Text(
            text = "Default Background Summary",
            style = MaterialTheme.typography.headlineSmall
        )
        Text(
            text = "Save your core bio once and load it with one tap in the Composer.",
            style = MaterialTheme.typography.bodyMedium,
            color = MaterialTheme.colorScheme.onSurfaceVariant
        )

        OutlinedTextField(
            value = state.defaultRole,
            onValueChange = viewModel::onRoleChanged,
            label = { Text("Current / Target Role") },
            placeholder = { Text("e.g., Senior Android Engineer (6+ yrs)") },
            singleLine = true,
            modifier = Modifier.fillMaxWidth()
        )

        OutlinedTextField(
            value = state.coreSkills,
            onValueChange = viewModel::onSkillsChanged,
            label = { Text("Core Skills") },
            placeholder = { Text("Kotlin, Jetpack Compose, Coroutines, Hilt, GraphQL") },
            minLines = 2,
            modifier = Modifier.fillMaxWidth()
        )

        OutlinedTextField(
            value = state.keyAchievement,
            onValueChange = viewModel::onAchievementChanged,
            label = { Text("Key Achievement") },
            placeholder = { Text("Reduced cold start latency by 38% across 2M DAU") },
            minLines = 2,
            modifier = Modifier.fillMaxWidth()
        )

        OutlinedTextField(
            value = state.portfolioOrLinkedInUrl,
            onValueChange = viewModel::onUrlChanged,
            label = { Text("Portfolio / LinkedIn URL") },
            placeholder = { Text("https://linkedin.com/in/your-handle") },
            singleLine = true,
            modifier = Modifier.fillMaxWidth()
        )

        HorizontalDivider(modifier = Modifier.padding(vertical = 4.dp))

        Text(
            text = "API & Appearance",
            style = MaterialTheme.typography.titleMedium
        )

        OutlinedTextField(
            value = state.apiKey,
            onValueChange = viewModel::onApiKeyChanged,
            label = { Text("Gemini API Key (Stored Locally)") },
            singleLine = true,
            visualTransformation = if (showApiKey) {
                VisualTransformation.None
            } else {
                PasswordVisualTransformation()
            },
            trailingIcon = {
                IconButton(onClick = { showApiKey = !showApiKey }) {
                    Icon(
                        imageVector = if (showApiKey) Icons.Rounded.VisibilityOff else Icons.Rounded.Visibility,
                        contentDescription = "Toggle API Key Visibility"
                    )
                }
            },
            modifier = Modifier.fillMaxWidth()
        )

        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Column {
                Text("Dark Theme", style = MaterialTheme.typography.titleMedium)
                Text(
                    "Switch between Light & Dark Material 3",
                    style = MaterialTheme.typography.bodyMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
            Switch(
                checked = isDark,
                onCheckedChange = viewModel::toggleDarkTheme
            )
        }

        Button(
            onClick = {
                viewModel.saveSettings {
                    onShowSnackbar("Profile & settings saved")
                }
            },
            enabled = !state.isSaving,
            modifier = Modifier
                .fillMaxWidth()
                .height(50.dp)
        ) {
            Text("Save Profile & Settings")
        }
    }
}
`,
  },
  {
    path: "app/src/main/java/com/reachout/ai/ui/navigation/ReachOutNavGraph.kt",
    name: "ReachOutNavGraph.kt",
    layer: "Compose UI",
    language: "kotlin",
    summary: "Material 3 Scaffold with TopAppBar, Bottom NavigationBar (Compose, Saved, Profile), and SnackbarHost.",
    content: `package com.reachout.ai.ui.navigation

import androidx.compose.foundation.layout.padding
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Bookmark
import androidx.compose.material.icons.rounded.EditNote
import androidx.compose.material.icons.rounded.Person
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.Scaffold
import androidx.compose.material3.SnackbarHost
import androidx.compose.material3.SnackbarHostState
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBar
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import com.reachout.ai.ui.composer.ComposerScreen
import com.reachout.ai.ui.drafts.SavedDraftsScreen
import com.reachout.ai.ui.profile.ProfileSettingsScreen
import kotlinx.coroutines.launch

enum class ReachOutRoute(val route: String, val label: String, val icon: ImageVector) {
    COMPOSER("composer", "Compose", Icons.Rounded.EditNote),
    DRAFTS("drafts", "Saved", Icons.Rounded.Bookmark),
    PROFILE("profile", "Profile", Icons.Rounded.Person)
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun ReachOutNavGraph() {
    val navController = rememberNavController()
    val backStackEntry by navController.currentBackStackEntryAsState()
    val currentRoute = backStackEntry?.destination?.route ?: ReachOutRoute.COMPOSER.route
    val snackbarHostState = remember { SnackbarHostState() }
    val scope = rememberCoroutineScope()

    val showSnackbar: (String) -> Unit = { message ->
        scope.launch {
            snackbarHostState.showSnackbar(message)
        }
    }

    Scaffold(
        topBar = {
            TopAppBar(
                title = {
                    val active = ReachOutRoute.entries.firstOrNull { it.route == currentRoute }
                    Text(active?.let { "ReachOut AI · \${it.label}" } ?: "ReachOut AI")
                }
            )
        },
        snackbarHost = { SnackbarHost(hostState = snackbarHostState) },
        bottomBar = {
            NavigationBar {
                ReachOutRoute.entries.forEach { destination ->
                    NavigationBarItem(
                        selected = currentRoute == destination.route,
                        onClick = {
                            navController.navigate(destination.route) {
                                popUpTo(navController.graph.startDestinationId) {
                                    saveState = true
                                }
                                launchSingleTop = true
                                restoreState = true
                            }
                        },
                        icon = { Icon(destination.icon, contentDescription = destination.label) },
                        label = { Text(destination.label) }
                    )
                }
            }
        }
    ) { innerPadding ->
        NavHost(
            navController = navController,
            startDestination = ReachOutRoute.COMPOSER.route,
            modifier = Modifier.padding(innerPadding)
        ) {
            composable(ReachOutRoute.COMPOSER.route) {
                ComposerScreen(onShowSnackbar = showSnackbar)
            }
            composable(ReachOutRoute.DRAFTS.route) {
                SavedDraftsScreen(onShowSnackbar = showSnackbar)
            }
            composable(ReachOutRoute.PROFILE.route) {
                ProfileSettingsScreen(onShowSnackbar = showSnackbar)
            }
        }
    }
}
`,
  },
];
