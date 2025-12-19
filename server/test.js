// test.js — simple client to test /api/generate
// This tests POSTER + IMAGE PROMPT or VIDEO + VIDEO PROMPT

async function test() {
  // 🔁 Change taskType to "video" to test video agent
  const body = {
    taskType: "poster", // "poster" | "video"
    topic: "Client ka birthday, unko plot based emotional wish bhejni hai",
    brand: "Dhanshri Infrabulls",
    tone: "emotional + friendly",
    location: "Rau, Indore",
    budget: "15–25 Lakh",
    targetAudience: "Working families",
  };

  try {
    const res = await fetch("http://localhost:5000/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    const data = await res.json();

    console.log("\n✅ Response from AI Agent:\n");
    console.log("--------------------------------------------------");
    console.log(data.output);
    console.log("--------------------------------------------------\n");
  } catch (err) {
    console.error("❌ Error calling API:", err);
  }
}

test();
