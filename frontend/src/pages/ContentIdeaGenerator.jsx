import React, { useState } from "react";

const ideaPrompts = [
  "Blog post topics for teachers",
  "Creative lesson ideas for students",
  "Social media post for school event",
  "Newsletter headline for parents",
  "Classroom activity for science",
];

export default function ContentIdeaGenerator() {
  const [prompt, setPrompt] = useState(ideaPrompts[0]);
  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleGenerate = () => {
    setLoading(true);
    setTimeout(() => {
      setIdeas([
        `Idea 1 for: ${prompt}`,
        `Idea 2 for: ${prompt}`,
        `Idea 3 for: ${prompt}`,
      ]);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="flex-center" style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f8f7fc 0%, #e3e3f7 100%)' }}>
      <div className="card" style={{ maxWidth: 500, width: '100%' }}>
        <h1 className="modern-title mb-32">Content Idea Generator</h1>
        <label style={{ color: '#6A5ACD', fontWeight: 500, marginBottom: 8 }}>Choose a prompt:</label>
        <select value={prompt} onChange={e => setPrompt(e.target.value)} style={{ width: '100%', marginBottom: 16, borderRadius: 8, padding: 8, border: '1px solid #d1d1e0' }}>
          {ideaPrompts.map(p => <option key={p}>{p}</option>)}
        </select>
        <button className="modern-btn" style={{ width: '100%', marginBottom: 24 }} onClick={handleGenerate} disabled={loading}>
          {loading ? 'Generating...' : 'Generate Ideas'}
        </button>
        {ideas.length > 0 && (
          <div style={{ marginTop: 16 }}>
            <h2 style={{ color: '#1e3a8a', fontWeight: 600, fontSize: 20, marginBottom: 12 }}>Your Ideas</h2>
            <ul style={{ paddingLeft: 20 }}>
              {ideas.map((idea, idx) => (
                <li key={idx} style={{ marginBottom: 8, color: '#444', fontSize: 16 }}>{idea}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
