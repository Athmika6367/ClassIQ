import React from "react";

export default function Footer() {
  return (
    <footer style={{
      background: 'linear-gradient(90deg, #232526 0%, #414345 100%)',
      color: '#fff',
      borderRadius: '20px 20px 0 0',
      boxShadow: '0 -2px 16px #111',
      padding: '32px 0',
      marginTop: 48,
      textAlign: 'center',
      fontSize: 16,
    }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <p style={{ margin: 0 }}>© {new Date().getFullYear()} ClassIQ. All rights reserved.</p>
        <p style={{ marginTop: 8 }}>Built with <span style={{ color: '#FFDAB9' }}>❤️</span> using React</p>
      </div>
    </footer>
  );
}
