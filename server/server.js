import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Groq from "groq-sdk";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

/* =============================
   ROOT + HEALTH
============================= */
app.get("/", (req, res) => {
  res.send("🚀 Dhanshri Branding AI Agent Backend Running");
});

app.get("/api/ping", (req, res) => {
  res.json({ ok: true, msg: "pong" });
});

/* =============================
   GROQ SETUP
============================= */
if (!process.env.GROQ_API_KEY) {
  console.error("❌ GROQ_API_KEY missing in .env");
}

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

/* =============================
   MAIN GENERATE API
============================= */
app.post("/api/generate", async (req, res) => {
  try {
    const { topic, brand, tone, outputType } = req.body || {};

    if (!topic || !outputType) {
      return res.json({
        output: null,
        error: "topic and outputType are required",
      });
    }

    let prompt = "";

    /* =============================
       1️⃣ CONTENT (TEXT ONLY)
    ============================= */
    if (outputType === "content") {
      prompt = `
You are a senior real estate brand copywriter for reputed Indian developers.

Write calm, confident, professional marketing content that builds trust.

Location: ${topic}
Brand: ${brand || "A trusted real estate developer"}
Tone: ${tone || "Professional"}

Guidelines:
- Explain why this location matters
- Who should buy (families / investors)
- Planning, connectivity, and legal clarity
- Long-term value appreciation
- No hype, no exaggeration

Length: 120–150 words.

IMPORTANT:
Return ONLY the content text.
Do NOT return JSON.
`;
    }

    /* =============================
       2️⃣ IMAGE / POSTER = FINAL CREATIVE BRIEF
       (THIS IS THE KEY FIX)
    ============================= */
    else if (outputType === "image") {
      prompt = `
You are a senior creative director at a premium real estate marketing agency.

Your task:
Create ONE final, polished creative brief for a real estate promotional poster.
This output must be client-ready and require NO further editing.

Location: ${topic}
Brand: ${brand || "A trusted real estate developer"}

Rules:
- No JSON
- No bullet lists
- No design theory
- No technical jargon
- Write like a final agency deliverable

Return the output EXACTLY in the following structure and wording style:

Create a premium real estate promotional poster for plotted development in Rau, Indore.

Visual Concept:
(Describe the full visual scene clearly and realistically.)

Headline:
(Strong, confident headline.)

Supporting Line:
(Trust-building, value-focused line.)

CTA:
(Clear call to action.)

Format:
(Poster format and usage.)
`;
    }

    /* =============================
       3️⃣ VIDEO = FINAL VIDEO CREATIVE BRIEF
       (NOT JSON, NOT SCENES ARRAY)
    ============================= */
    else if (outputType === "video") {
      prompt = `
You are a senior real estate brand filmmaker working for premium developers.

Your task:
Create ONE final, client-ready creative brief for a promotional real estate video.

Location: ${topic}
Brand: ${brand || "A trusted real estate developer"}

Rules:
- No JSON
- No bullet lists
- No technical film terms
- Write in simple, professional language
- Output must be immediately usable by a marketing team

Return the output EXACTLY in this structure:

Create a premium real estate promotional video.

Concept:
(Describe the overall video idea.)

Scenes:
(Describe the flow of scenes in plain language.)

Tone:
(Calm, premium, trustworthy.)

CTA:
(Call to action.)

Format:
(Video format and usage.)
`;
    } else {
      return res.json({
        output: null,
        error: "Invalid outputType",
      });
    }

    /* =============================
       GROQ CALL
    ============================= */
    const response = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.4,
      max_tokens: 900,
    });

    const raw = response?.choices?.[0]?.message?.content || "";

    /* =============================
       FINAL RESPONSE MAPPING
       (NO PARSING, NO FAILURE)
    ============================= */
    if (outputType === "content") {
      return res.json({
        output: {
          textContent: raw.trim(),
        },
      });
    }

    if (outputType === "image") {
      return res.json({
        output: {
          posterCreative: raw.trim(),
        },
      });
    }

    if (outputType === "video") {
      return res.json({
        output: {
          videoCreative: raw.trim(),
        },
      });
    }
  } catch (error) {
    console.error("❌ SERVER ERROR:", error);
    return res.status(500).json({
      output: null,
      error: "AI generation failed",
    });
  }
});

/* =============================
   START SERVER
============================= */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://127.0.0.1:${PORT}`);
});
