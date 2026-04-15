const NAV = ['Home','About Us','Services','Brands','Why Us','Contact Us'];

export default function Footer() {
  const go = (name) => {
    const el = document.getElementById(name.toLowerCase().replace(/\s+/g, ''));
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer style={{ background: '#001a5e', color: 'rgba(255,255,255,.6)', padding: '48px 5% 28px' }}>
      <style>{`
        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
        }
      `}</style>
      <div style={{ maxWidth: 1240, margin: '0 auto' }}>
        <div className="footer-grid" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 48, marginBottom: 40 }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <div style={{
                width: 44, height: 44, background: 'linear-gradient(135deg,#1565c0,#42a5f5)',
                borderRadius: 10, display: 'flex', alignItems: 'center',
                justifyContent: 'center', color: '#fff', fontWeight: 900, fontSize: 17,
              }}>SZ</div>
              <div>
                <div style={{ fontWeight: 900, fontSize: 16, color: '#fff' }}>SECURE ZONE</div>
                <div style={{ fontSize: 9.5, color: 'rgba(255,255,255,.5)', letterSpacing: '.1em', textTransform: 'uppercase' }}>Technical Services Co. L.L.C S.O.S</div>
              </div>
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.7, maxWidth: 300 }}>
              Professional security and smart technology solutions for homes and businesses across Dubai and the UAE.
            </p>
          </div>

          {/* Links */}
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, color: '#fff', marginBottom: 16, letterSpacing: '.04em' }}>Quick Links</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {NAV.map(n => (
                <button key={n} onClick={() => go(n)} style={{
                  background: 'none', border: 'none', color: 'rgba(255,255,255,.6)',
                  fontSize: 14, textAlign: 'left', cursor: 'pointer', padding: 0,
                  transition: 'color .2s',
                }}
                  onMouseOver={e => e.currentTarget.style.color = '#fff'}
                  onMouseOut={e => e.currentTarget.style.color = 'rgba(255,255,255,.6)'}
                >{n}</button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, color: '#fff', marginBottom: 16, letterSpacing: '.04em' }}>Contact</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 14 }}>
              <span>📞 <a href="tel:+971556175765" style={{ color: 'rgba(255,255,255,.7)' }}>+971 55 617 5765</a></span>
              <span>📞 <a href="tel:+971507841754" style={{ color: 'rgba(255,255,255,.7)' }}>+971 50 784 1754</a></span>
              <span>✉️ <a href="mailto:sadiqshiekh71@gmail.com" style={{ color: 'rgba(255,255,255,.7)' }}>sadiqshiekh71@gmail.com</a></span>
              <span>📍 Al Raffa, Bur Dubai, Dubai</span>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,.1)', paddingTop: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <span style={{ fontSize: 13 }}>© 2026 Secure Zone Technical Services Co. L.L.C S.O.S. All rights reserved.</span>
          <span style={{ fontSize: 13 }}>Al Raffa, Bur Dubai, Dubai, UAE</span>
        </div>
      </div>
    </footer>
  );
}
