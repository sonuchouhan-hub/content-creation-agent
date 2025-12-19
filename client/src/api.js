export async function generateContent(data) {
  const res = await fetch("http://127.0.0.1:5000/api/generate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("API request failed");
  }

  return res.json();
}


