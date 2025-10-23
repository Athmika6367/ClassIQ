import React, { useState } from "react";

const subjects = ["Math", "Science", "Social Studies", "English"];
const grades = ["Class 6", "Class 7", "Class 8", "Class 9", "Class 10"];
const languages = ["English", "Hindi", "Tamil", "Telugu", "Kannada", "Bengali"];
const tabs = [
  { label: "Text", icon: "📖" },
  { label: "Images", icon: "🖼️" },
  { label: "Audio", icon: "🔊" },
  { label: "Simulation", icon: "🎮" },
];

const ContentGenerator = () => {
  const [subject, setSubject] = useState(subjects[0]);
  const [grade, setGrade] = useState(grades[0]);
  const [language, setLanguage] = useState(languages[0]);
  const [topic, setTopic] = useState("");
  const [activeTab, setActiveTab] = useState(0);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleGenerate = async () => {
    setLoading(true);
    setTimeout(() => {
      setResult({
        text: `Here is a sample explanation of **${topic}** in ${language}.`,
        image_url: "https://via.placeholder.com/500x300.png?text=Generated+Image",
        audio_url: null,
        simulation_url: "https://www.geogebra.org/m/vktw2c9j",
      });
      setLoading(false);
    }, 1000);
  };

  return (
    <div style={{ background: '#f8f7fc', minHeight: '100vh', padding: '0' }}>
      <div style={{ background: '#f8f7fc', minHeight: '100vh', padding: '0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 16px' }}>
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <h1 style={{ color: '#6A5ACD', fontSize: 40, fontWeight: 700, marginBottom: 8, fontFamily: 'Segoe UI, sans-serif' }}>
              🌐 AI Multilingual Learning Generator
            </h1>
            <p style={{ color: '#555', fontSize: 20, fontFamily: 'Segoe UI, sans-serif' }}>
              Create lessons with <b>text</b>, <b>images</b>, <b>audio</b>, and <b>simulations</b> — in your preferred <b>language</b>.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 32 }}>
            {/* Sidebar Card */}
            <div style={{ flex: '0 0 320px', background: '#fff', borderRadius: 16, boxShadow: '0 2px 16px #e3e3f7', padding: 24, marginBottom: 24 }}>
              <h2 style={{ color: '#6A5ACD', fontSize: 22, fontWeight: 600, marginBottom: 16 }}>⚙️ Controls</h2>
              <div style={{ marginBottom: 16 }}>
                <label style={{ color: '#6A5ACD', fontWeight: 500 }}>📚 Subject</label>
                <select value={subject} onChange={e => setSubject(e.target.value)} style={{ width: '100%', marginTop: 4, marginBottom: 12, borderRadius: 8, padding: 8, border: '1px solid #d1d1e0' }}>
                  {subjects.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={{ color: '#6A5ACD', fontWeight: 500 }}>🏫 Grade</label>
                <select value={grade} onChange={e => setGrade(e.target.value)} style={{ width: '100%', marginTop: 4, marginBottom: 12, borderRadius: 8, padding: 8, border: '1px solid #d1d1e0' }}>
                  {grades.map(g => <option key={g}>{g}</option>)}
                </select>
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={{ color: '#6A5ACD', fontWeight: 500 }}>🌎 Language</label>
                <select value={language} onChange={e => setLanguage(e.target.value)} style={{ width: '100%', marginTop: 4, marginBottom: 12, borderRadius: 8, padding: 8, border: '1px solid #d1d1e0' }}>
                  {languages.map(l => <option key={l}>{l}</option>)}
                </select>
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={{ color: '#6A5ACD', fontWeight: 500 }}>✏️ Topic</label>
                <input type="text" value={topic} onChange={e => setTopic(e.target.value)} placeholder="e.g., Photosynthesis" style={{ width: '100%', marginTop: 4, marginBottom: 12, borderRadius: 8, padding: 8, border: '1px solid #d1d1e0' }} />
              </div>
              <button
                style={{ background: loading || !topic ? '#e3e3f7' : '#FFDAB9', color: '#6A5ACD', fontWeight: 700, borderRadius: 8, padding: '10px 24px', border: 'none', width: '100%', fontSize: 18, cursor: loading || !topic ? 'not-allowed' : 'pointer', boxShadow: '0 1px 4px #e3e3f7' }}
                onClick={handleGenerate}
                disabled={loading || !topic}
              >
                🚀 Generate Content
              </button>
            </div>
            {/* Output Card */}
            <div style={{ flex: 1, minWidth: 320, background: '#fff', borderRadius: 16, boxShadow: '0 2px 16px #e3e3f7', padding: 24 }}>
              <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
                {tabs.map((tab, idx) => (
                  <button
                    key={tab.label}
                    style={{
                      background: activeTab === idx ? '#FFDAB9' : '#f8f7fc',
                      color: activeTab === idx ? '#6A5ACD' : '#555',
                      fontWeight: 600,
                      borderRadius: 8,
                      padding: '10px 24px',
                      border: activeTab === idx ? '2px solid #FFDAB9' : '1px solid #e3e3f7',
                      fontSize: 16,
                      cursor: 'pointer',
                      boxShadow: activeTab === idx ? '0 2px 8px #e3e3f7' : 'none',
                    }}
                    onClick={() => setActiveTab(idx)}
                  >
                    {tab.icon} {tab.label}
                  </button>
                ))}
              </div>
              <div style={{ minHeight: 220, padding: '0 8px' }}>
                {loading && (
                  <p style={{ color: '#6A5ACD', fontWeight: 600, fontSize: 18 }}>Loading...</p>
                )}
                {!loading && !result && (
                  <p style={{ color: '#6A5ACD', fontSize: 18, fontWeight: 500 }}>
                    👈 Select options and click <b>Generate Content</b>
                  </p>
                )}
                {!loading && result && (
                  (activeTab === 0 && (
                    <div>
                      <h3 style={{ color: '#6A5ACD', fontWeight: 700, marginBottom: 8 }}>📖 Lesson Explanation</h3>
                      <p style={{ fontSize: 18, color: '#444', marginTop: 8 }}>{result.text}</p>
                    </div>
                  )) ||
                  (activeTab === 1 && (
                    <div>
                      <h3 style={{ color: '#6A5ACD', fontWeight: 700, marginBottom: 8 }}>🖼️ Generated Image/Animation</h3>
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <img src={result.image_url} alt="AI Illustration" style={{ maxWidth: '100%', borderRadius: 12, marginTop: 8, boxShadow: '0 2px 8px #e3e3f7' }} />
                        <p style={{ marginTop: 8, color: '#444', fontSize: 16 }}>AI Illustration for {topic}</p>
                      </div>
                    </div>
                  )) ||
                  (activeTab === 2 && (
                    <div>
                      <h3 style={{ color: '#6A5ACD', fontWeight: 700, marginBottom: 8 }}>🔊 Audio Narration</h3>
                      {result.audio_url ? (
                        <audio controls src={result.audio_url} style={{ marginTop: 8 }} />
                      ) : (
                        <p style={{ color: '#6A5ACD', fontSize: 16, marginTop: 8 }}>Audio will be available once backend is connected 🎤</p>
                      )}
                    </div>
                  )) ||
                  (activeTab === 3 && (
                    <div>
                      <h3 style={{ color: '#6A5ACD', fontWeight: 700, marginBottom: 8 }}>🎮 Interactive Simulation</h3>
                      <iframe
                        src={result.simulation_url}
                        width="100%"
                        height="400"
                        style={{ borderRadius: '12px', marginTop: 8, boxShadow: '0 2px 8px #e3e3f7' }}
                        title="Simulation"
                        allowFullScreen
                      />
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


