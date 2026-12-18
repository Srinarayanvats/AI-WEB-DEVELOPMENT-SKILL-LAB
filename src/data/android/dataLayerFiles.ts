import type { AndroidProjectFile } from "../../types/reachout";

export const DATA_AND_DI_FILES: AndroidProjectFile[] = [
  {
    path: "app/src/main/java/com/reachout/ai/domain/model/OutreachModels.kt",
    name: "OutreachModels.kt",
    layer: "Domain & DI",
    language: "kotlin",
    summary: "Immutable domain models for channels, tones, generation requests, variations, saved drafts, and user profile.",
    content: `package com.reachout.ai.domain.model

enum class OutreachChannel(val label: String) {
    LINKEDIN_DM("LinkedIn DM"),
    COLD_EMAIL("Cold Email")
}

enum class OutreachTone(val label: String, val promptGuidance: String) {
    POLITE_DIRECT(
        label = "Polite & Direct",
        promptGuidance = "Polite & Direct: crisp, respectful of their time, zero fluff, clear value alignment."
    ),
    WARM_ENTHUSIASTIC(
        label = "Warm & Enthusiastic",
        promptGuidance = "Warm & Enthusiastic: genuinely appreciative and upbeat without sounding overly casual."
    ),
    MUTUAL_REFERRAL(
        label = "Mutual Interest / Referral",
        promptGuidance = "Mutual Interest / Referral: reference shared domain curiosity or a gentle referral inquiry."
    )
}

data class OutreachRequest(
    val channel: OutreachChannel,
    val recruiterRole: String,
    val companyName: String = "",
    val openRole: String = "",
    val userBackground: String,
    val tone: OutreachTone = OutreachTone.POLITE_DIRECT,
    val connectionNoteMode: Boolean = true
)

data class MessageVariation(
    val id: String,
    val styleLabel: String,
    val subject: String = "",
    val body: String
)

data class SavedDraft(
    val id: Long = 0L,
    val channel: OutreachChannel,
    val recruiterRole: String,
    val companyName: String,
    val openRole: String,
    val styleLabel: String,
    val subject: String,
    val body: String,
    val tone: OutreachTone,
    val createdAt: Long = System.currentTimeMillis()
)

data class UserProfile(
    val defaultRole: String = "",
    val coreSkills: String = "",
    val keyAchievement: String = "",
    val portfolioOrLinkedInUrl: String = ""
) {
    fun toFormattedBackground(): String {
        val parts = buildList {
            if (defaultRole.isNotBlank()) add("Role: \${defaultRole.trim()}")
            if (coreSkills.isNotBlank()) add("Core Skills: \${coreSkills.trim()}")
            if (keyAchievement.isNotBlank()) add("Key Achievement: \${keyAchievement.trim()}")
            if (portfolioOrLinkedInUrl.isNotBlank()) add("Links: \${portfolioOrLinkedInUrl.trim()}")
        }
        return parts.joinToString("\\n")
    }
}

sealed interface OutreachError {
    data object MissingApiKey : OutreachError
    data object Offline : OutreachError
    data object Timeout : OutreachError
    data class ApiFailure(val message: String) : OutreachError
}

sealed interface OutreachResult<out T> {
    data class Success<T>(val data: T) : OutreachResult<T>
    data class Failure(val error: OutreachError) : OutreachResult<Nothing>
}
`,
  },
  {
    path: "app/src/main/java/com/reachout/ai/domain/repository/OutreachAiRepository.kt",
    name: "OutreachAiRepository.kt",
    layer: "Domain & DI",
    language: "kotlin",
    summary: "Provider-agnostic repository interface allowing Gemini or any other LLM implementation to be swapped cleanly.",
    content: `package com.reachout.ai.domain.repository

import com.reachout.ai.domain.model.MessageVariation
import com.reachout.ai.domain.model.OutreachChannel
import com.reachout.ai.domain.model.OutreachRequest
import com.reachout.ai.domain.model.OutreachResult
import com.reachout.ai.domain.model.SavedDraft
import com.reachout.ai.domain.model.UserProfile
import kotlinx.coroutines.flow.Flow

interface OutreachAiRepository {
    suspend fun generateMessages(
        request: OutreachRequest,
        regenerateSeed: Int = 0
    ): OutreachResult<List<MessageVariation>>

    fun observeSavedDrafts(channelFilter: OutreachChannel? = null): Flow<List<SavedDraft>>
    suspend fun saveDraft(draft: SavedDraft): Long
    suspend fun deleteDraft(draftId: Long)

    fun observeUserProfile(): Flow<UserProfile>
    suspend fun saveUserProfile(profile: UserProfile)

    fun observeApiKey(): Flow<String>
    suspend fun saveApiKey(apiKey: String)

    fun observeDarkTheme(): Flow<Boolean?>
    suspend fun saveDarkTheme(isDark: Boolean?)
}
`,
  },
  {
    path: "app/src/main/java/com/reachout/ai/data/local/DraftEntity.kt",
    name: "DraftEntity.kt",
    layer: "Data & AI",
    language: "kotlin",
    summary: "Room database entity persisting bookmarked LinkedIn DMs and Cold Emails.",
    content: `package com.reachout.ai.data.local

import androidx.room.Entity
import androidx.room.PrimaryKey
import com.reachout.ai.domain.model.OutreachChannel
import com.reachout.ai.domain.model.OutreachTone
import com.reachout.ai.domain.model.SavedDraft

@Entity(tableName = "saved_drafts")
data class DraftEntity(
    @PrimaryKey(autoGenerate = true)
    val id: Long = 0L,
    val channel: String,
    val recruiterRole: String,
    val companyName: String,
    val openRole: String,
    val styleLabel: String,
    val subject: String,
    val body: String,
    val tone: String,
    val createdAt: Long
)

fun DraftEntity.toDomain(): SavedDraft = SavedDraft(
    id = id,
    channel = OutreachChannel.valueOf(channel),
    recruiterRole = recruiterRole,
    companyName = companyName,
    openRole = openRole,
    styleLabel = styleLabel,
    subject = subject,
    body = body,
    tone = OutreachTone.valueOf(tone),
    createdAt = createdAt
)

fun SavedDraft.toEntity(): DraftEntity = DraftEntity(
    id = id,
    channel = channel.name,
    recruiterRole = recruiterRole,
    companyName = companyName,
    openRole = openRole,
    styleLabel = styleLabel,
    subject = subject,
    body = body,
    tone = tone.name,
    createdAt = createdAt
)
`,
  },
  {
    path: "app/src/main/java/com/reachout/ai/data/local/DraftDao.kt",
    name: "DraftDao.kt",
    layer: "Data & AI",
    language: "kotlin",
    summary: "Room DAO exposing reactive Flow queries for All, LinkedIn, and Email drafts plus insert and delete operations.",
    content: `package com.reachout.ai.data.local

import androidx.room.Dao
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.Query
import kotlinx.coroutines.flow.Flow

@Dao
interface DraftDao {
    @Query("SELECT * FROM saved_drafts ORDER BY createdAt DESC")
    fun observeAllDrafts(): Flow<List<DraftEntity>>

    @Query("SELECT * FROM saved_drafts WHERE channel = :channel ORDER BY createdAt DESC")
    fun observeDraftsByChannel(channel: String): Flow<List<DraftEntity>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertDraft(draft: DraftEntity): Long

    @Query("DELETE FROM saved_drafts WHERE id = :draftId")
    suspend fun deleteDraftById(draftId: Long)
}
`,
  },
  {
    path: "app/src/main/java/com/reachout/ai/data/local/ReachOutDatabase.kt",
    name: "ReachOutDatabase.kt",
    layer: "Data & AI",
    language: "kotlin",
    summary: "Room database singleton configuration for ReachOut AI.",
    content: `package com.reachout.ai.data.local

import androidx.room.Database
import androidx.room.RoomDatabase

@Database(
    entities = [DraftEntity::class],
    version = 1,
    exportSchema = false
)
abstract class ReachOutDatabase : RoomDatabase() {
    abstract fun draftDao(): DraftDao
}
`,
  },
  {
    path: "app/src/main/java/com/reachout/ai/data/local/UserPreferencesDataSource.kt",
    name: "UserPreferencesDataSource.kt",
    layer: "Data & AI",
    language: "kotlin",
    summary: "Jetpack Preferences DataStore managing reusable user bio, local API key, and Light/Dark theme selection.",
    content: `package com.reachout.ai.data.local

import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.core.booleanPreferencesKey
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.stringPreferencesKey
import com.reachout.ai.BuildConfig
import com.reachout.ai.domain.model.UserProfile
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.map
import javax.inject.Inject
import javax.inject.Singleton

@Singleton
class UserPreferencesDataSource @Inject constructor(
    private val dataStore: DataStore<Preferences>
) {
    private object Keys {
        val DEFAULT_ROLE = stringPreferencesKey("default_role")
        val CORE_SKILLS = stringPreferencesKey("core_skills")
        val KEY_ACHIEVEMENT = stringPreferencesKey("key_achievement")
        val PORTFOLIO_URL = stringPreferencesKey("portfolio_url")
        val GEMINI_API_KEY = stringPreferencesKey("gemini_api_key")
        val DARK_THEME = booleanPreferencesKey("dark_theme")
    }

    val userProfile: Flow<UserProfile> = dataStore.data.map { prefs ->
        UserProfile(
            defaultRole = prefs[Keys.DEFAULT_ROLE] ?: "",
            coreSkills = prefs[Keys.CORE_SKILLS] ?: "",
            keyAchievement = prefs[Keys.KEY_ACHIEVEMENT] ?: "",
            portfolioOrLinkedInUrl = prefs[Keys.PORTFOLIO_URL] ?: ""
        )
    }

    val apiKey: Flow<String> = dataStore.data.map { prefs ->
        prefs[Keys.GEMINI_API_KEY]?.takeIf { it.isNotBlank() }
            ?: BuildConfig.DEFAULT_GEMINI_API_KEY
    }

    val darkTheme: Flow<Boolean?> = dataStore.data.map { prefs ->
        prefs[Keys.DARK_THEME]
    }

    suspend fun saveUserProfile(profile: UserProfile) {
        dataStore.edit { prefs ->
            prefs[Keys.DEFAULT_ROLE] = profile.defaultRole.trim()
            prefs[Keys.CORE_SKILLS] = profile.coreSkills.trim()
            prefs[Keys.KEY_ACHIEVEMENT] = profile.keyAchievement.trim()
            prefs[Keys.PORTFOLIO_URL] = profile.portfolioOrLinkedInUrl.trim()
        }
    }

    suspend fun saveApiKey(key: String) {
        dataStore.edit { prefs ->
            prefs[Keys.GEMINI_API_KEY] = key.trim()
        }
    }

    suspend fun saveDarkTheme(isDark: Boolean?) {
        dataStore.edit { prefs ->
            if (isDark == null) {
                prefs.remove(Keys.DARK_THEME)
            } else {
                prefs[Keys.DARK_THEME] = isDark
            }
        }
    }
}
`,
  },
  {
    path: "app/src/main/java/com/reachout/ai/data/remote/GeminiDto.kt",
    name: "GeminiDto.kt",
    layer: "Data & AI",
    language: "kotlin",
    summary: "Kotlinx Serialization DTOs for Gemini REST generateContent request, structured JSON schema, and response parsing.",
    content: `package com.reachout.ai.data.remote

import kotlinx.serialization.SerialName
import kotlinx.serialization.Serializable

@Serializable
data class GeminiGenerateRequest(
    @SerialName("system_instruction")
    val systemInstruction: GeminiContent,
    val contents: List<GeminiContent>,
    val generationConfig: GeminiGenerationConfig
)

@Serializable
data class GeminiContent(
    val role: String? = null,
    val parts: List<GeminiPart>
)

@Serializable
data class GeminiPart(
    val text: String
)

@Serializable
data class GeminiGenerationConfig(
    val responseMimeType: String = "application/json",
    val responseSchema: GeminiSchema? = null
)

@Serializable
data class GeminiSchema(
    val type: String,
    val properties: Map<String, GeminiSchemaProperty>? = null,
    val items: GeminiSchema? = null,
    val required: List<String>? = null
)

@Serializable
data class GeminiSchemaProperty(
    val type: String,
    val description: String? = null,
    val items: GeminiSchema? = null
)

@Serializable
data class GeminiGenerateResponse(
    val candidates: List<GeminiCandidate> = emptyList()
)

@Serializable
data class GeminiCandidate(
    val content: GeminiContent? = null
)

@Serializable
data class OutreachVariationPayload(
    val variations: List<OutreachVariationDto> = emptyList()
)

@Serializable
data class OutreachVariationDto(
    val styleLabel: String,
    val subject: String = "",
    val body: String
)
`,
  },
  {
    path: "app/src/main/java/com/reachout/ai/data/remote/GeminiApiService.kt",
    name: "GeminiApiService.kt",
    layer: "Data & AI",
    language: "kotlin",
    summary: "Retrofit service interface targeting the Gemini REST API.",
    content: `package com.reachout.ai.data.remote

import retrofit2.http.Body
import retrofit2.http.Header
import retrofit2.http.POST
import retrofit2.http.Path

interface GeminiApiService {
    @POST("v1beta/models/{model}:generateContent")
    suspend fun generateContent(
        @Path("model") model: String = DEFAULT_MODEL,
        @Header("x-goog-api-key") apiKey: String,
        @Body request: GeminiGenerateRequest
    ): GeminiGenerateResponse

    companion object {
        const val BASE_URL = "https://generativelanguage.googleapis.com/"
        const val DEFAULT_MODEL = "gemini-2.5-flash"
    }
}
`,
  },
  {
    path: "app/src/main/java/com/reachout/ai/data/remote/OutreachPromptBuilder.kt",
    name: "OutreachPromptBuilder.kt",
    layer: "Data & AI",
    language: "kotlin",
    summary: "Prompt engineering rules enforcing cliché-free copy, relevance-first structure, 300-char LinkedIn limit, and <120-word Cold Emails.",
    content: `package com.reachout.ai.data.remote

import com.reachout.ai.domain.model.OutreachChannel
import com.reachout.ai.domain.model.OutreachRequest

object OutreachPromptBuilder {

    const val SYSTEM_PROMPT = """
You are ReachOut AI, an expert career communications writer specializing in polite, concise, high-signal networking outreach.

Strictly follow these prompt rules:
1. Be polite, respectful of the recruiter's time, and completely free of clichés. NEVER use "I hope this email finds you well", "To whom it may concern", "Reaching out to express my keen interest", or generic buzzwords.
2. Lead with relevance: connect the candidate's skills, experience, and achievements directly to the recipient's role, company, or open team.
3. Enforce channel length limits:
   - LinkedIn DM with Connection Note mode enabled: EVERY variation MUST be strictly <= 300 characters including spaces (target 230-285 characters).
   - LinkedIn DM with Connection Note mode disabled: keep concise and scannable (45-80 words).
   - Cold Email: keep EVERY email body strictly under 120 words and include a crisp, specific Subject Line under 9 words.
4. End every message with a low-friction call to action (e.g., asking if they are the right person to connect with or open to a brief 10-minute chat).
5. Generate exactly 3 distinct variations labeled:
   - "Ultra-Concise"
   - "Value-Focused"
   - "Follow-Up"
"""

    fun buildUserPrompt(request: OutreachRequest, regenerateSeed: Int): String {
        val lengthInstruction = when (request.channel) {
            OutreachChannel.LINKEDIN_DM -> if (request.connectionNoteMode) {
                "Channel: LinkedIn Connection Note (STRICT <= 300 characters per variation body)."
            } else {
                "Channel: LinkedIn Direct Message (concise 45-80 words)."
            }
            OutreachChannel.COLD_EMAIL ->
                "Channel: Cold Email (include concise Subject Line + Email Body strictly under 120 words)."
        }

        return buildString {
            appendLine(lengthInstruction)
            appendLine("Recipient Role / Title: \${request.recruiterRole.trim()}")
            if (request.companyName.isNotBlank()) {
                appendLine("Target Company: \${request.companyName.trim()}")
            }
            if (request.openRole.isNotBlank()) {
                appendLine("Open Role: \${request.openRole.trim()}")
            }
            appendLine("Tone: \${request.tone.promptGuidance}")
            appendLine("Candidate Background:")
            appendLine(request.userBackground.trim())
            if (regenerateSeed > 0) {
                appendLine("Variation Seed #$regenerateSeed: Produce fresh phrasing and distinct opening hooks.")
            }
            appendLine("Return JSON with a 'variations' array of 3 items.")
        }
    }

    fun buildResponseSchema(): GeminiSchema = GeminiSchema(
        type = "OBJECT",
        properties = mapOf(
            "variations" to GeminiSchemaProperty(
                type = "ARRAY",
                description = "Exactly 3 outreach message variations",
                items = GeminiSchema(
                    type = "OBJECT",
                    properties = mapOf(
                        "styleLabel" to GeminiSchemaProperty(
                            type = "STRING",
                            description = "Ultra-Concise, Value-Focused, or Follow-Up"
                        ),
                        "subject" to GeminiSchemaProperty(
                            type = "STRING",
                            description = "Subject line for Cold Email, empty string for LinkedIn DM"
                        ),
                        "body" to GeminiSchemaProperty(
                            type = "STRING",
                            description = "The message body"
                        )
                    ),
                    required = listOf("styleLabel", "subject", "body")
                )
            )
        ),
        required = listOf("variations")
    )
}
`,
  },
  {
    path: "app/src/main/java/com/reachout/ai/data/repository/GeminiOutreachRepository.kt",
    name: "GeminiOutreachRepository.kt",
    layer: "Data & AI",
    language: "kotlin",
    summary: "Concrete OutreachAiRepository implementation handling Gemini API calls, error mapping, Room drafts, and DataStore preferences.",
    content: `package com.reachout.ai.data.repository

import android.content.Context
import android.net.ConnectivityManager
import android.net.NetworkCapabilities
import com.reachout.ai.data.local.DraftDao
import com.reachout.ai.data.local.UserPreferencesDataSource
import com.reachout.ai.data.local.toDomain
import com.reachout.ai.data.local.toEntity
import com.reachout.ai.data.remote.GeminiApiService
import com.reachout.ai.data.remote.GeminiContent
import com.reachout.ai.data.remote.GeminiGenerateRequest
import com.reachout.ai.data.remote.GeminiGenerationConfig
import com.reachout.ai.data.remote.GeminiPart
import com.reachout.ai.data.remote.OutreachPromptBuilder
import com.reachout.ai.data.remote.OutreachVariationPayload
import com.reachout.ai.domain.model.MessageVariation
import com.reachout.ai.domain.model.OutreachChannel
import com.reachout.ai.domain.model.OutreachError
import com.reachout.ai.domain.model.OutreachRequest
import com.reachout.ai.domain.model.OutreachResult
import com.reachout.ai.domain.model.SavedDraft
import com.reachout.ai.domain.model.UserProfile
import com.reachout.ai.domain.repository.OutreachAiRepository
import dagger.hilt.android.qualifiers.ApplicationContext
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.flow.map
import kotlinx.serialization.json.Json
import retrofit2.HttpException
import java.io.IOException
import java.net.SocketTimeoutException
import java.util.UUID
import javax.inject.Inject
import javax.inject.Singleton

@Singleton
class GeminiOutreachRepository @Inject constructor(
    @ApplicationContext private val context: Context,
    private val geminiApi: GeminiApiService,
    private val draftDao: DraftDao,
    private val prefs: UserPreferencesDataSource,
    private val json: Json
) : OutreachAiRepository {

    override suspend fun generateMessages(
        request: OutreachRequest,
        regenerateSeed: Int
    ): OutreachResult<List<MessageVariation>> {
        val apiKey = prefs.apiKey.first().trim()
        if (apiKey.isBlank()) {
            return OutreachResult.Failure(OutreachError.MissingApiKey)
        }

        if (!isNetworkAvailable()) {
            return OutreachResult.Failure(OutreachError.Offline)
        }

        return try {
            val apiRequest = GeminiGenerateRequest(
                systemInstruction = GeminiContent(
                    parts = listOf(GeminiPart(OutreachPromptBuilder.SYSTEM_PROMPT))
                ),
                contents = listOf(
                    GeminiContent(
                        role = "user",
                        parts = listOf(
                            GeminiPart(OutreachPromptBuilder.buildUserPrompt(request, regenerateSeed))
                        )
                    )
                ),
                generationConfig = GeminiGenerationConfig(
                    responseMimeType = "application/json",
                    responseSchema = OutreachPromptBuilder.buildResponseSchema()
                )
            )

            val response = geminiApi.generateContent(
                apiKey = apiKey,
                request = apiRequest
            )

            val rawJson = response.candidates
                .firstOrNull()
                ?.content
                ?.parts
                ?.firstOrNull()
                ?.text
                ?.trim()
                ?: return OutreachResult.Failure(
                    OutreachError.ApiFailure("Gemini returned an empty response. Tap Retry.")
                )

            val payload = json.decodeFromString<OutreachVariationPayload>(rawJson)
            val variations = payload.variations.take(3).map { dto ->
                MessageVariation(
                    id = UUID.randomUUID().toString(),
                    styleLabel = dto.styleLabel.ifBlank { "Variation" },
                    subject = if (request.channel == OutreachChannel.COLD_EMAIL) dto.subject.trim() else "",
                    body = dto.body.trim()
                )
            }

            if (variations.isEmpty()) {
                OutreachResult.Failure(
                    OutreachError.ApiFailure("No variations were generated. Please try again.")
                )
            } else {
                OutreachResult.Success(variations)
            }
        } catch (_: SocketTimeoutException) {
            OutreachResult.Failure(OutreachError.Timeout)
        } catch (e: HttpException) {
            val msg = when (e.code()) {
                400, 401, 403 -> "Invalid or unauthorized API key. Update your key in Profile & Settings."
                429 -> "Rate limit reached. Wait a few seconds and retry."
                else -> "Server error (\${e.code()}). Please retry."
            }
            OutreachResult.Failure(OutreachError.ApiFailure(msg))
        } catch (_: IOException) {
            OutreachResult.Failure(OutreachError.Offline)
        } catch (e: Exception) {
            OutreachResult.Failure(
                OutreachError.ApiFailure(e.localizedMessage ?: "Unexpected error generating drafts.")
            )
        }
    }

    override fun observeSavedDrafts(channelFilter: OutreachChannel?): Flow<List<SavedDraft>> {
        val source = if (channelFilter == null) {
            draftDao.observeAllDrafts()
        } else {
            draftDao.observeDraftsByChannel(channelFilter.name)
        }
        return source.map { entities -> entities.map { it.toDomain() } }
    }

    override suspend fun saveDraft(draft: SavedDraft): Long =
        draftDao.insertDraft(draft.toEntity())

    override suspend fun deleteDraft(draftId: Long) {
        draftDao.deleteDraftById(draftId)
    }

    override fun observeUserProfile(): Flow<UserProfile> = prefs.userProfile

    override suspend fun saveUserProfile(profile: UserProfile) = prefs.saveUserProfile(profile)

    override fun observeApiKey(): Flow<String> = prefs.apiKey

    override suspend fun saveApiKey(apiKey: String) = prefs.saveApiKey(apiKey)

    override fun observeDarkTheme(): Flow<Boolean?> = prefs.darkTheme

    override suspend fun saveDarkTheme(isDark: Boolean?) = prefs.saveDarkTheme(isDark)

    private fun isNetworkAvailable(): Boolean {
        val manager = context.getSystemService(Context.CONNECTIVITY_SERVICE) as? ConnectivityManager
            ?: return true
        val network = manager.activeNetwork ?: return false
        val capabilities = manager.getNetworkCapabilities(network) ?: return false
        return capabilities.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET)
    }
}
`,
  },
  {
    path: "app/src/main/java/com/reachout/ai/di/NetworkModule.kt",
    name: "NetworkModule.kt",
    layer: "Domain & DI",
    language: "kotlin",
    summary: "Hilt module providing OkHttpClient with timeouts, Kotlinx Serialization converter, and GeminiApiService.",
    content: `package com.reachout.ai.di

import com.reachout.ai.BuildConfig
import com.reachout.ai.data.remote.GeminiApiService
import dagger.Module
import dagger.Provides
import dagger.hilt.InstallIn
import dagger.hilt.components.SingletonComponent
import kotlinx.serialization.json.Json
import okhttp3.MediaType.Companion.toMediaType
import okhttp3.OkHttpClient
import okhttp3.logging.HttpLoggingInterceptor
import retrofit2.Retrofit
import retrofit2.converter.kotlinx.serialization.asConverterFactory
import java.util.concurrent.TimeUnit
import javax.inject.Singleton

@Module
@InstallIn(SingletonComponent::class)
object NetworkModule {

    @Provides
    @Singleton
    fun provideJson(): Json = Json {
        ignoreUnknownKeys = true
        isLenient = true
        encodeDefaults = true
    }

    @Provides
    @Singleton
    fun provideOkHttpClient(): OkHttpClient {
        val logging = HttpLoggingInterceptor().apply {
            level = if (BuildConfig.DEBUG) {
                HttpLoggingInterceptor.Level.BASIC
            } else {
                HttpLoggingInterceptor.Level.NONE
            }
        }
        return OkHttpClient.Builder()
            .connectTimeout(20, TimeUnit.SECONDS)
            .readTimeout(35, TimeUnit.SECONDS)
            .writeTimeout(20, TimeUnit.SECONDS)
            .addInterceptor(logging)
            .build()
    }

    @Provides
    @Singleton
    fun provideGeminiApiService(
        okHttpClient: OkHttpClient,
        json: Json
    ): GeminiApiService {
        val contentType = "application/json".toMediaType()
        return Retrofit.Builder()
            .baseUrl(GeminiApiService.BASE_URL)
            .client(okHttpClient)
            .addConverterFactory(json.asConverterFactory(contentType))
            .build()
            .create(GeminiApiService::class.java)
    }
}
`,
  },
  {
    path: "app/src/main/java/com/reachout/ai/di/DatabaseModule.kt",
    name: "DatabaseModule.kt",
    layer: "Domain & DI",
    language: "kotlin",
    summary: "Hilt module providing Room ReachOutDatabase, DraftDao, and Jetpack Preferences DataStore.",
    content: `package com.reachout.ai.di

import android.content.Context
import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.preferencesDataStore
import androidx.room.Room
import com.reachout.ai.data.local.DraftDao
import com.reachout.ai.data.local.ReachOutDatabase
import dagger.Module
import dagger.Provides
import dagger.hilt.InstallIn
import dagger.hilt.android.qualifiers.ApplicationContext
import dagger.hilt.components.SingletonComponent
import javax.inject.Singleton

private val Context.reachOutDataStore: DataStore<Preferences> by preferencesDataStore(
    name = "reachout_user_preferences"
)

@Module
@InstallIn(SingletonComponent::class)
object DatabaseModule {

    @Provides
    @Singleton
    fun provideDatabase(@ApplicationContext context: Context): ReachOutDatabase =
        Room.databaseBuilder(
            context,
            ReachOutDatabase::class.java,
            "reachout_ai.db"
        ).build()

    @Provides
    fun provideDraftDao(database: ReachOutDatabase): DraftDao = database.draftDao()

    @Provides
    @Singleton
    fun providePreferencesDataStore(
        @ApplicationContext context: Context
    ): DataStore<Preferences> = context.reachOutDataStore
}
`,
  },
  {
    path: "app/src/main/java/com/reachout/ai/di/RepositoryModule.kt",
    name: "RepositoryModule.kt",
    layer: "Domain & DI",
    language: "kotlin",
    summary: "Hilt @Binds module binding GeminiOutreachRepository to OutreachAiRepository.",
    content: `package com.reachout.ai.di

import com.reachout.ai.data.repository.GeminiOutreachRepository
import com.reachout.ai.domain.repository.OutreachAiRepository
import dagger.Binds
import dagger.Module
import dagger.hilt.InstallIn
import dagger.hilt.components.SingletonComponent
import javax.inject.Singleton

@Module
@InstallIn(SingletonComponent::class)
abstract class RepositoryModule {

    @Binds
    @Singleton
    abstract fun bindOutreachAiRepository(
        impl: GeminiOutreachRepository
    ): OutreachAiRepository
}
`,
  },
];
