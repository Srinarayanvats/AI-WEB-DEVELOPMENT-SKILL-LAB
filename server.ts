import "dotenv/config";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

interface OutreachRequestBody {
  channel: "LINKEDIN_DM" | "COLD_EMAIL";
  recruiterRole: string;
  companyName?: string;
  openRole?: string;
  userBackground: string;
  tone: "POLITE_DIRECT" | "WARM_ENTHUSIASTIC" | "MUTUAL_REFERRAL";
  connectionNoteMode?: boolean;
  regenerateNonce?: number;
}

const TONE_GUIDANCE: Record<OutreachRequestBody["tone"], string> = {
  POLITE_DIRECT:
    "Polite & Direct: crisp, respectful of their time, zero fluff, clear value alignment.",
  WARM_ENTHUSIASTIC:
    "Warm & Enthusiastic: genuinely appreciative and upbeat without sounding overly casual or sycophantic.",
  MUTUAL_REFERRAL:
    "Mutual Interest / Referral: reference shared domain curiosity, product/engineering craft, or a gentle referral inquiry.",
};

const SYSTEM_INSTRUCTION = `You are ReachOut AI, an expert career communications writer specializing in high-signal, respectful networking outreach to recruiters, hiring managers, and founders.

Strictly follow every rule below:
1. Be polite, respectful of the recipient's time, and completely free of clichés. NEVER use phrases like "I hope this email finds you well", "To whom it may concern", "Reaching out to express my keen interest", "dynamic self-starter", or "synergy".
2. Lead with relevance: immediately connect the candidate's concrete skills, experience, or achievement to the recipient's role, company, or open team.
3. Channel length limits:
   - If Channel is LINKEDIN_DM and Connection Note Mode is true: EVERY variation body MUST be strictly under 300 characters (ideally 230–285 characters including spaces). Never exceed 300 characters.
   - If Channel is LINKEDIN_DM and Connection Note Mode is false: keep each DM concise and scannable (45–80 words).
   - If Channel is COLD_EMAIL: keep EVERY email body strictly under 120 words, and include a concise, specific subject line (under 9 words, no clickbait).
4. End every message with a low-friction call to action (e.g., asking if they are the right person to connect with, or open to a brief 10-minute chat).
5. Produce exactly 3 distinct variations with styleLabel set to:
   - "Ultra-Concise"
   - "Value-Focused"
   - "Follow-Up"
   (Note: "Follow-Up" can serve either as a polite second touchpoint or a direct referral-angle opener if no prior message exists.)
6. Return valid JSON matching the requested schema.`;

async function createServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.post("/api/outreach/generate", async (req, res) => {
    try {
      const body = req.body as Partial<OutreachRequestBody>;
      const channel = body.channel === "COLD_EMAIL" ? "COLD_EMAIL" : "LINKEDIN_DM";
      const recruiterRole = (body.recruiterRole ?? "").trim();
      const userBackground = (body.userBackground ?? "").trim();
      const companyName = (body.companyName ?? "").trim();
      const openRole = (body.openRole ?? "").trim();
      const tone: OutreachRequestBody["tone"] =
        body.tone === "WARM_ENTHUSIASTIC" || body.tone === "MUTUAL_REFERRAL"
          ? body.tone
          : "POLITE_DIRECT";
      const connectionNoteMode =
        channel === "LINKEDIN_DM" ? Boolean(body.connectionNoteMode ?? true) : false;

      if (!recruiterRole) {
        res.status(400).json({ error: "Recruiter's Role / Title is required." });
        return;
      }
      if (!userBackground) {
        res.status(400).json({ error: "Your Background summary is required." });
        return;
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
        res.status(503).json({
          error:
            "Gemini API key is not configured on the server. Add GEMINI_API_KEY in Settings > Secrets to generate live messages.",
        });
        return;
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { "User-Agent": "aistudio-build" } },
      });

      const promptParts = [
        `Channel: ${channel === "COLD_EMAIL" ? "Cold Email" : "LinkedIn DM"}`,
        channel === "LINKEDIN_DM"
          ? `LinkedIn Connection Note Mode (<= 300 chars strict): ${connectionNoteMode ? "ENABLED" : "DISABLED (Standard InMail/DM <= 80 words)"}`
          : "Cold Email Word Limit: Strictly < 120 words plus a concise Subject Line.",
        `Recipient Role / Title: ${recruiterRole}`,
        companyName ? `Target Company: ${companyName}` : "Target Company: Not specified (keep phrasing natural without brackets)",
        openRole ? `Target Open Role: ${openRole}` : "Target Open Role: General engineering/product inquiry",
        `Tone: ${TONE_GUIDANCE[tone]}`,
        `Candidate Background:\n${userBackground}`,
        body.regenerateNonce
          ? `Regeneration Request #${body.regenerateNonce}: Offer fresh phrasing and distinct angles while respecting all length limits.`
          : "",
        "Generate 3 variations: Ultra-Concise, Value-Focused, and Follow-Up.",
      ]
        .filter(Boolean)
        .join("\n\n");

      const interaction = await ai.interactions.create({
        model: "gemini-4-hydrogen",
        input: promptParts,
        system_instruction: SYSTEM_INSTRUCTION,
        store: false,
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: {
            type: "object",
            properties: {
              variations: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    styleLabel: {
                      type: "string",
                      description: "Variation label: Ultra-Concise, Value-Focused, or Follow-Up",
                    },
                    subject: {
                      type: "string",
                      description: "Email subject line for COLD_EMAIL, empty string for LINKEDIN_DM",
                    },
                    body: {
                      type: "string",
                      description: "Drafted message body",
                    },
                  },
                  required: ["styleLabel", "subject", "body"],
                },
              },
            },
            required: ["variations"],
          },
        },
      });

      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        res.status(502).json({ error: "Empty response received from Gemini API." });
        return;
      }

      const parsed = JSON.parse(rawText) as {
        variations?: Array<{ styleLabel?: string; subject?: string; body?: string }>;
      };

      const variations = (parsed.variations ?? []).slice(0, 3).map((item, idx) => ({
        id: `${Date.now()}-${idx}`,
        styleLabel:
          item.styleLabel?.trim() ||
          (["Ultra-Concise", "Value-Focused", "Follow-Up"][idx] ?? "Variation"),
        subject: channel === "COLD_EMAIL" ? (item.subject ?? "").trim() : "",
        body: (item.body ?? "").trim(),
      }));

      if (variations.length === 0) {
        res.status(502).json({ error: "Model did not return message variations. Please retry." });
        return;
      }

      res.json({ variations });
    } catch (error: unknown) {
      const err = error as { status?: number; message?: string };
      const status = typeof err?.status === "number" ? err.status : 500;
      const message =
        status === 429
          ? "Rate limit reached on Gemini API. Wait a moment and tap Retry."
          : status === 401 || status === 403
            ? "Gemini API authentication failed. Please check GEMINI_API_KEY in Settings > Secrets."
            : err?.message || "Failed to generate outreach variations. Please try again.";
      res.status(status >= 400 && status < 600 ? status : 500).json({ error: message });
    }
  });

  const isProd = process.env.NODE_ENV === "production";
  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      const indexHtml = path.join(distDir, "index.html");
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send("Build artifacts not found. Run npm run build first.");
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`ReachOut AI server listening on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
