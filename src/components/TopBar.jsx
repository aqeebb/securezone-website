export default function TopBar() {
  return (
    <>
      <style>{`
        .topbar-desktop { display: flex; }
        .topbar-mobile { display: none; }
        @media (max-width: 768px) {
          .topbar-desktop { display: none !important; }
          .topbar-mobile { display: flex !important; }
        }
      `}</style>

      {/* Desktop TopBar */}
      <div className="topbar-desktop" style={{
        background: '#003087', color: 'rgba(255,255,255,.85)',
        fontSize: 13, padding: '9px 5%',
        justifyContent: 'flex-end', alignItems: 'center', gap: 32,
      }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          📍 Al Zahraa Techno Centre - 101, Al Raffa, Bur Dubai, Dubai
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          ✉️ sadiqshiekh71@gmail.com
        </span>
      </div>

      {/* Mobile TopBar — compact with call + whatsapp buttons */}
      <div className="topbar-mobile" style={{
        background: '#003087', padding: '10px 5%',
        alignItems: 'center', justifyContent: 'space-between', gap: 10,
      }}>
        <span style={{ color: 'rgba(255,255,255,.85)', fontSize: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
          📍 Al Raffa, Bur Dubai
        </span>
        <div style={{ display: 'flex', gap: 8 }}>
          <a href="tel:+971556175765" style={{
            background: 'rgba(255,255,255,.15)', color: '#fff',
            borderRadius: 6, padding: '6px 12px', fontSize: 12, fontWeight: 700,
            textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 5,
            border: '1px solid rgba(255,255,255,.25)',
          }}>
            📞 Call Us
          </a>
          <a href="mailto:sadiqshiekh71@gmail.com" style={{
            background: 'rgba(255,255,255,.15)', color: '#fff',
            borderRadius: 6, padding: '6px 12px', fontSize: 12, fontWeight: 700,
            textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 5,
            border: '1px solid rgba(255,255,255,.25)',
          }}>
            ✉️ Email
          </a>
        </div>
      </div>
    </>
  );
}
