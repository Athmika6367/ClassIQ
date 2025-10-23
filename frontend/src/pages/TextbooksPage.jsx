import React from "react";
import { textbooks } from "../data/textbooks";

const TextbooksPage = () => {
  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f8f7fc 0%, #e3e3f7 100%)', padding: '40px 0' }}>
  <h1 className="modern-title mb-32" style={{ textAlign: 'center', color: '#3a2fa4' }}>📚 Textbooks</h1>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '32px',
        maxWidth: 1000,
        margin: '0 auto',
        alignItems: 'flex-start',
      }}>
        {textbooks.map((item) => (
          <div
            key={item.class}
            className="card"
            style={{ minHeight: 180, display: 'flex', flexDirection: 'column', justifyContent: 'flex-start', background: '#fff' }}
          >
            <h2 style={{ color: '#3a2fa4', fontWeight: 700, fontSize: 22, marginBottom: 12, textAlign: 'center', letterSpacing: 1 }}>
              Class {item.class}
            </h2>
            <ul style={{ paddingLeft: 20, margin: 0 }}>
              {item.books.map((book, idx) => (
                <li key={idx} style={{ marginBottom: 8 }}>
                  <a
                    href={book.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: '#1e3a8a', fontWeight: 500, textDecoration: 'none' }}
                    onMouseOver={e => e.target.style.textDecoration = 'underline'}
                    onMouseOut={e => e.target.style.textDecoration = 'none'}
                  >
                    {book.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TextbooksPage;
