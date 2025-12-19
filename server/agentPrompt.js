export function buildAgentPrompt(input) {
  const {
    taskType,
    topic,
    brand,
    tone = "professional",
    location = "India",
    budget = "Not specified",
    targetAudience = "Home buyers",
  } = input;

  // =========================
  // POSTER AGENT (TEXT + IMAGE PROMPT)
  // =========================
  if (taskType === "poster") {
    return `
You are a senior real estate marketing AI agent.
Create content in ENGLISH ONLY.

Context:
Brand: ${brand || "Real Estate Brand"}
Project / Topic: ${topic}
Location: ${location}
Budget Range: ${budget}
Target Audience: ${targetAudience}
Tone: ${tone}

Rules:
- Headline max 8–10 words
- Language must feel premium, trustworthy, and investment-focused
- CTA must be WhatsApp / Call friendly

Deliver EXACTLY in this format:

POSTER_TEXT:
Headline:
Sub-headline:
Key Highlights:
- Bullet 1
- Bullet 2
- Bullet 3
- Bullet 4
CTA:

IMAGE_PROMPT:
A highly detailed, professional real estate poster image.
Modern residential plots in ${location}, clean layout, premium environment,
lush greenery, wide roads, subtle people presence, aspirational lifestyle,
golden-hour lighting, ultra-sharp focus, corporate color palette,
trustworthy and emotional mood, realistic photography style,
4:5 aspect ratio, poster-ready composition.
`.trim();
  }

  // =========================
  // VIDEO AGENT (SCRIPT + VIDEO PROMPT)
  // =========================
  if (taskType === "video") {
    return `
You are a senior real estate video marketing AI.
Create content in ENGLISH ONLY.

Context:
Brand: ${brand || "Real Estate Brand"}
Project / Topic: ${topic}
Location: ${location}
Budget Range: ${budget}
Target Audience: ${targetAudience}
Tone: ${tone}

Rules:
- Strong hook in first 3 seconds
- 3–5 short scenes
- Emotional yet professional
- Clear CTA at the end

Deliver EXACTLY in this format:

VIDEO_SCRIPT:
Hook (0–3 sec):
Scene 1:
Scene 2:
Scene 3:
CTA Line:

VIDEO_PROMPT:
A cinematic real estate promotional video.
Wide aerial shots of residential plots in ${location},
smooth camera movements, modern infrastructure,
happy families, aspirational lifestyle, soft sunlight,
premium color grading, emotional yet trustworthy feel,
corporate real estate ad style, vertical 9:16 format,
suitable for Instagram Reels and YouTube Shorts.
`.trim();
  }

  // =========================
  // FALLBACK
  // =========================
  return `Invalid taskType. Please use "poster" or "video".`;
}
