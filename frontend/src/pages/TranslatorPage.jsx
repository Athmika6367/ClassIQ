import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:8000";

export default function TranslatorPage() {
  const [youtubeURL, setYoutubeURL] = useState("");
  const [targetLang, setTargetLang] = useState("ta");
  const [jobId, setJobId] = useState(null);
  const [status, setStatus] = useState("idle");
  const [translatedText, setTranslatedText] = useState("");
  const [originalText, setOriginalText] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const languages = [
    { code: "ta", name: "Tamil" },
    { code: "hi", name: "Hindi" },
    { code: "es", name: "Spanish" },
    { code: "fr", name: "French" },
    { code: "de", name: "German" }
  ];

  const handleTranslate = async () => {
    if (!youtubeURL.trim()) {
      setErrorMessage("Please enter a YouTube URL.");
      return;
    }
    setIsLoading(true);
    setStatus("in_progress");
    setTranslatedText("");
    setOriginalText("");
    setJobId(null);
    setErrorMessage("");

    try {
      const res = await axios.post(`${API_URL}/api/translate-youtube`, {
        youtube_url: youtubeURL.trim(),
        target_lang: targetLang,
      });
      if (res.data.job_id) {
        setJobId(res.data.job_id);
      } else {
        throw new Error("No job ID received");
      }
    } catch (err) {
      setStatus("error");
      setErrorMessage("Failed to start translation. Backend may not be running.");
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!jobId) return;
    if (status !== "in_progress") return;

    const interval = setInterval(async () => {
      try {
        const res = await axios.get(`${API_URL}/api/status/${jobId}`);
        const data = res.data;
        if (data.status === "completed") {
          setTranslatedText(data.translated_text);
          setOriginalText(data.original_text);
          setStatus("completed");
          setIsLoading(false);
          clearInterval(interval);
        } else if (data.status === "failed") {
          setErrorMessage("Translation failed. Please try again.");
          setStatus("error");
          setIsLoading(false);
          clearInterval(interval);
        }
      } catch (err) {
        setErrorMessage("Error fetching translation status.");
        setStatus("error");
        setIsLoading(false);
        clearInterval(interval);
      }
    }, 3000);
    return () => clearInterval(interval);
  }, [jobId, status]);

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f8f7fc 0%, #e3e3f7 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', paddingTop: 48 }}>
  <div className="card" style={{ maxWidth: 900, minWidth: 500, width: '100%', marginBottom: 32, textAlign: 'center', background: '#fff', padding: '64px 48px' }}>
        <h1 className="modern-title mb-32" style={{ color: '#3a2fa4', textAlign: 'center', fontSize: 32 }}>YouTube Video Translator</h1>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center', marginBottom: 24 }}>
          <input
            value={youtubeURL}
            placeholder="Enter YouTube URL"
            onChange={(e) => setYoutubeURL(e.target.value)}
            style={{ width: '100%', maxWidth: 340, padding: 10, borderRadius: 8, border: '1px solid #d1d1e0', fontSize: 16 }}
          />
          <select value={targetLang} onChange={(e) => setTargetLang(e.target.value)} style={{ width: '100%', maxWidth: 340, padding: 10, borderRadius: 8, border: '1px solid #d1d1e0', fontSize: 16 }}>
            {languages.map((lang) => (
              <option key={lang.code} value={lang.code}>{lang.name}</option>
            ))}
          </select>
          <button className="modern-btn" style={{ width: '100%', maxWidth: 340, fontSize: 18 }} onClick={handleTranslate} disabled={isLoading}>
            {isLoading ? "Translating..." : "Start Translation"}
          </button>
        </div>

        {status === "completed" && (
          <div style={{ marginTop: 24, textAlign: 'left' }}>
            <h2 style={{ color: '#3a2fa4', fontWeight: 700, fontSize: 20, marginBottom: 8 }}>Original Transcript</h2>
            <p style={{ color: '#444', marginBottom: 16 }}>{originalText}</p>
            <h2 style={{ color: '#3a2fa4', fontWeight: 700, fontSize: 20, marginBottom: 8 }}>Translated Text</h2>
            <p style={{ color: '#444', marginBottom: 16 }}>{translatedText}</p>
            <a href={`${API_URL}/api/audio/${jobId}`} target="_blank" download style={{ color: '#6A5ACD', fontWeight: 600, textDecoration: 'underline' }}>
              Download Translated Audio
            </a>
          </div>
        )}

        {status === "error" && <p style={{ color: 'red', marginTop: 16 }}>Error: {errorMessage}</p>}
      </div>
    </div>
  );
}
