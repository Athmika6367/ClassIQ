import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{
      background: 'linear-gradient(90deg, #232526 0%, #414345 100%)',
      borderRadius: '0 0 20px 20px',
      padding: '0 32px',
      marginBottom: 0,
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        maxWidth: 1200,
        margin: '0 auto',
        height: 72,
      }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
          <img src="/logo192.png" alt="ClassIQ Logo" style={{ height: 48, marginRight: 12, borderRadius: 12, boxShadow: '0 1px 4px #e3e3f7' }} />
          <span style={{ color: '#f8b195', fontWeight: 700, fontSize: 28, fontFamily: 'Segoe UI, sans-serif', letterSpacing: 1 }}>ClassIQ</span>
        </Link>
        <ul style={{ display: 'flex', gap: 32, listStyle: 'none', margin: 0, padding: 0 }}>
          <li><Link to="/" style={{ color: '#f8b195', fontWeight: 500, fontSize: 18, textDecoration: 'none', padding: '8px 16px', borderRadius: 8, transition: 'background 0.2s' }}>Home</Link></li>
          <li><Link to="/textbooks" style={{ color: '#f8b195', fontWeight: 500, fontSize: 18, textDecoration: 'none', padding: '8px 16px', borderRadius: 8, transition: 'background 0.2s' }}>Textbooks</Link></li>
          <li><Link to="/translator" style={{ color: '#f8b195', fontWeight: 500, fontSize: 18, textDecoration: 'none', padding: '8px 16px', borderRadius: 8, transition: 'background 0.2s' }}>Translator</Link></li>
          {/* Content Idea Generator link removed */}
        </ul>
      </div>
    </nav>
  );
}
