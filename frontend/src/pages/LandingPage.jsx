const cardData = [
  {
    icon: (
      <svg width="48" height="48" fill="none" stroke="#7c5dfa" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="10" rx="2"/><rect x="7" y="3" width="10" height="4" rx="1"/></svg>
    ),
    title: "Textbooks",
    desc: "Browse and download textbooks for every class and subject.",
    link: "/textbooks",
  },
  {
    icon: (
      <svg width="48" height="48" fill="none" stroke="#7c5dfa" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 17v-2a4 4 0 014-4h8a4 4 0 014 4v2"/><circle cx="12" cy="7" r="4"/></svg>
    ),
    title: "Translator",
    desc: "Translate educational content into multiple languages.",
    link: "/translator",
  },
  {
    icon: (
      <svg width="48" height="48" fill="none" stroke="#7c5dfa" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M8 7V3h8v4"/><path d="M12 12v4"/><circle cx="12" cy="12" r="2"/></svg>
    ),
    title: "Chatbot",
    desc: "Get instant answers and learning support from our AI assistant.",
    link: "/chatbot",
  }
];

const LandingPage = () => {
  return (
    <div style={{ minHeight: '100vh', background: '#18181b', color: '#f8b195', fontFamily: 'Segoe UI, Arial, sans-serif' }}>
  {/* Navbar removed; now only rendered globally from App.js */}
      {/* Hero Section */}
      <section style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', maxWidth: 1100, margin: '0 auto', padding: '0 48px', width: '100%' }}>
        <div style={{ flex: 1, minWidth: 320 }}>
          <h1 style={{ fontSize: 40, fontWeight: 800, color: '#f8b195', marginBottom: 20, textAlign: 'left' }}>Welcome to ClassIQ</h1>
          <p style={{ fontSize: 20, color: '#fff', marginBottom: 28, textAlign: 'left', maxWidth: 520, lineHeight: 1.4 }}>
            AI-powered learning for every student.<br />
            Explore textbooks, translate content, and chat with our smart assistant!
          </p>
          <a href="/textbooks" style={{ background: '#355c7d', color: '#fff', fontWeight: 700, fontSize: 22, borderRadius: 8, padding: '14px 40px', textDecoration: 'none', boxShadow: '0 2px 8px rgba(60,60,120,0.18)', display: 'inline-block' }}>Get Started</a>
        </div>
        <div style={{ flex: 1, minWidth: 320, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <img
            src="/BOOK.jpg"
            alt="Learning Illustration"
            style={{
              width: 260,
              height: 200,
              objectFit: 'cover',
              borderRadius: 24,
              boxShadow: '0 4px 24px rgba(60,60,120,0.18)',
              background: '#232526',
              border: '2px solid #232526'
            }}
          />
        </div>
      </section>
      {/* Cards Section */}
      <section style={{ display: 'flex', gap: 40, justifyContent: 'center', marginTop: 48, marginBottom: 24 }}>
        {cardData.map((card, idx) => (
          <a key={card.title} href={card.link} style={{ background: '#232526', color: '#f8b195', borderRadius: 18, boxShadow: '0 4px 32px rgba(0,0,0,0.18)', width: 320, minHeight: 220, textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '32px 24px', transition: 'box-shadow 0.2s', fontWeight: 500 }}>
            <div style={{ marginBottom: 18 }}>{card.icon}</div>
            <div style={{ fontSize: 24, fontWeight: 700, marginBottom: 12 }}>{card.title}</div>
            <div style={{ fontSize: 16, color: '#fff', textAlign: 'center' }}>{card.desc}</div>
          </a>
        ))}
      </section>
      <div style={{ textAlign: 'center', color: '#f8b195', fontSize: 18, marginBottom: 24 }}>
        Learning made interactive and easy!
      </div>
    </div>
  );
};

export default LandingPage;
