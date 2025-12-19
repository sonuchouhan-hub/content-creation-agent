import { useState } from "react";
import { generateContent } from "./api";
import "./App.css";

function App() {
  const [topic, setTopic] = useState("");
  const [brand, setBrand] = useState("");
  const [tone, setTone] = useState("Professional");
  const [outputType, setOutputType] = useState("content");
  const [result, setResult] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!topic.trim()) {
      alert("Please enter topic");
      return;
    }

    setLoading(true);
    setError("");
    setResult({});

    try {
      const response = await generateContent({
        topic,
        brand,
        tone,
        outputType,
      });

      if (!response || !response.output) {
        setError("No output received from server");
      } else {
        setResult({ ...response.output });
      }
    } catch (err) {
      console.error("Frontend error:", err);
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="card wide">
        <h1 className="title">🏡 Real Estate AI Content Studio</h1>

        {/* INPUT ROW */}
        <div className="form-row">
          <input
            placeholder="Topic / Brief (e.g. Affordable plots in Rau, Indore)"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />
          <input
            placeholder="Brand (optional)"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
          />
          <select value={tone} onChange={(e) => setTone(e.target.value)}>
            <option value="Professional">Professional</option>
            <option value="Sales">Sales</option>
            <option value="Investor">Investor</option>
          </select>
        </div>

        {/* OUTPUT TYPE */}
        <div className="form-row">
          <select
            value={outputType}
            onChange={(e) => setOutputType(e.target.value)}
          >
            <option value="content">Content Creation</option>
            <option value="image">Poster Creative</option>
            <option value="video">Video Creative</option>
          </select>

          <button onClick={handleGenerate} disabled={loading}>
            {loading ? "Generating..." : "✨ Generate"}
          </button>
        </div>

        {/* ERROR */}
        {error && <p className="error">{error}</p>}

        {/* ================= RESULT ================= */}
        <div className="result-section">
          <h2>Result</h2>

          {/* CONTENT */}
          {outputType === "content" &&
            typeof result.textContent === "string" && (
              <div className="result-card">
                <p>{result.textContent}</p>
              </div>
            )}

          {/* POSTER CREATIVE */}
          {outputType === "image" &&
            typeof result.posterCreative === "string" && (
              <div className="result-card">
                <h3>🖼️ Poster Creative</h3>
                <pre style={{ whiteSpace: "pre-wrap" }}>
                  {result.posterCreative}
                </pre>
              </div>
            )}

          {/* VIDEO CREATIVE */}
          {outputType === "video" &&
            typeof result.videoCreative === "string" && (
              <div className="result-card">
                <h3>🎥 Video Creative</h3>
                <pre style={{ whiteSpace: "pre-wrap" }}>
                  {result.videoCreative}
                </pre>
              </div>
            )}
        </div>
      </div>
    </div>
  );
}

export default App;
