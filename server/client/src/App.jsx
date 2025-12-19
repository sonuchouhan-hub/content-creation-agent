import { useState } from "react";
import { generateContent } from "./api";
import "./App.css";

function App() {
  const [topic, setTopic] = useState("");
  const [brand, setBrand] = useState("");
  const [tone, setTone] = useState("");
  const [result, setResult] = useState("No output yet");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!topic || !brand || !tone) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);
    setResult("Generating content...");

    try {
      const response = await generateContent({
        topic,
        brand,
        tone,
      });

      setResult(response);
    } catch (error) {
      console.error(error);
      setResult("❌ Error generating content");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="card">
        <h1>🏡 Real Estate Content AI</h1>

        <label>Topic / Brief</label>
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Rau Indore affordable plots"
        />

        <label>Brand</label>
        <input
          type="text"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          placeholder="Dhanshri Infrabulls Pvt. Ltd."
        />

        <label>Tone</label>
        <input
          type="text"
          value={tone}
          onChange={(e) => setTone(e.target.value)}
          placeholder="emotional + trustworthy"
        />

        <button onClick={handleGenerate} disabled={loading}>
          {loading ? "Generating..." : "✨ Generate Content"}
        </button>

        <div className="result">
          <h3>Result</h3>
          <pre>{result}</pre>
        </div>
      </div>
    </div>
  );
}

export default App;

