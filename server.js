// server.ts
import "dotenv/config";
import express from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GoogleGenAI } from "@google/genai";
var __filename = fileURLToPath(import.meta.url);
var __dirname = path.dirname(__filename);
var ALLOWED_LANGS = /* @__PURE__ */ new Map([
  [
    "pt-BR",
    {
      code: "pt-BR",
      style: "A real, warm, gentle, caring, and attentive Brazilian woman speaking softly as a luxury beauty concierge. Natural relaxed cadence, soft smile in her voice, subtle human pauses, never rushed, never robotic, deeply welcoming and polite.",
      voice: "Zephyr"
    }
  ],
  [
    "en-US",
    {
      code: "en-US",
      style: "A real, warm, gentle, caring, and attentive woman speaking softly as a luxury beauty concierge. Natural relaxed cadence, soft smile in her voice, subtle human pauses, never rushed, never robotic, deeply welcoming and polite.",
      voice: "Zephyr"
    }
  ],
  [
    "es-ES",
    {
      code: "es-ES",
      style: "A real, warm, gentle, caring, and attentive Spanish woman speaking softly as a luxury beauty concierge. Natural relaxed cadence, soft smile in her voice, subtle human pauses, never rushed, never robotic, deeply welcoming and polite.",
      voice: "Zephyr"
    }
  ],
  [
    "fr-FR",
    {
      code: "fr-FR",
      style: "A real, warm, gentle, caring, and attentive French woman speaking softly as a luxury beauty concierge. Natural relaxed cadence, soft smile in her voice, subtle human pauses, never rushed, never robotic, deeply welcoming and polite.",
      voice: "Zephyr"
    }
  ]
]);
var MAX_CACHE_ENTRIES = 40;
var ttsCache = /* @__PURE__ */ new Map();
function getCachedAudio(key) {
  const entry = ttsCache.get(key);
  if (!entry) return void 0;
  ttsCache.delete(key);
  ttsCache.set(key, entry);
  return entry;
}
function setCachedAudio(key, value) {
  if (ttsCache.has(key)) {
    ttsCache.delete(key);
  } else if (ttsCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = ttsCache.keys().next().value;
    if (oldestKey !== void 0) {
      ttsCache.delete(oldestKey);
    }
  }
  ttsCache.set(key, value);
}
var audioAi = process.env.GEMINI_API_KEY ? new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: "v1beta",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build"
    }
  }
}) : null;
async function synthesizeSpeech(client, text, langConfig) {
  try {
    const interaction = await client.interactions.create({
      model: "gemini-3.8-flash-tts",
      input: [
        {
          type: "text",
          text,
          annotations: [
            {
              type: "speech_metadata",
              speaker: "Sofia",
              style: langConfig.style
            }
          ]
        }
      ],
      response_format: { type: "audio" },
      generation_config: {
        speech_config: {
          speakers: [
            {
              speaker: "Sofia",
              voice: langConfig.voice
            }
          ]
        }
      },
      store: false
    });
    const audio = interaction.output_audio;
    if (audio?.data) {
      return {
        audioBase64: audio.data,
        mimeType: audio.mime_type ?? "audio/wav"
      };
    }
  } catch (err) {
    console.warn("Primary TTS model failed, falling back to lite model:", err?.message);
  }
  const fallbackInteraction = await client.interactions.create({
    model: "gemini-3.8-flash-lite-tts",
    input: [
      {
        type: "text",
        text,
        annotations: [
          {
            type: "speech_metadata",
            style: langConfig.style
          }
        ]
      }
    ],
    response_format: { type: "audio" },
    generation_config: {
      speech_config: [
        {
          language: langConfig.code,
          voice: langConfig.voice
        }
      ]
    },
    store: false
  });
  const fallbackAudio = fallbackInteraction.output_audio;
  if (!fallbackAudio?.data) return null;
  return {
    audioBase64: fallbackAudio.data,
    mimeType: fallbackAudio.mime_type ?? "audio/wav"
  };
}
async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3e3;
  const isProd = process.env.NODE_ENV === "production";
  app.disable("x-powered-by");
  app.use(express.json({ limit: "64kb" }));
  app.post("/api/tts", async (req, res) => {
    const rawText = typeof req.body?.text === "string" ? req.body.text.trim() : "";
    const rawLang = typeof req.body?.lang === "string" ? req.body.lang.trim() : "pt-BR";
    if (!rawText) {
      res.status(400).json({ error: "Text is required", fallback: true });
      return;
    }
    const sanitizedText = rawText.replace(/\s+/g, " ").slice(0, 520);
    const langConfig = ALLOWED_LANGS.get(rawLang) ?? ALLOWED_LANGS.get("pt-BR");
    const cacheKey = `${langConfig.code}:${langConfig.voice}:${sanitizedText}`;
    const cached = getCachedAudio(cacheKey);
    if (cached) {
      res.json(cached);
      return;
    }
    if (!audioAi) {
      res.status(503).json({
        error: "Voice service unavailable; using browser speech synthesis.",
        fallback: true
      });
      return;
    }
    try {
      const generated = await synthesizeSpeech(audioAi, sanitizedText, langConfig);
      if (!generated) {
        res.status(502).json({
          error: "No audio returned by speech model.",
          fallback: true
        });
        return;
      }
      setCachedAudio(cacheKey, generated);
      res.json(generated);
    } catch {
      res.status(502).json({
        error: "Speech synthesis request failed.",
        fallback: true
      });
    }
  });
  if (!isProd) {
    const { createServer } = await import("vite");
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    const indexHtml = path.join(distDir, "index.html");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send("Build output not found.");
      }
    });
  }
  app.listen(port, "0.0.0.0", () => {
    console.log(`Space Beauty server listening on http://localhost:${port}`);
  });
}
startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
