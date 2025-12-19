// client/src/api.js

// Read backend URL from .env file
const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export async function generateContent(payload) {
  try {
    const res = await fetch(`${API_BASE}/api/generate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const text = await res.text().catch(() => "");
      throw new Error(`HTTP ${res.status}: ${text}`);
    }

    return await res.json();
  } catch (err) {
    console.error("Frontend → Backend Error:", err);
    return { output: "", error: "Cannot connect to backend" };
  }
}
