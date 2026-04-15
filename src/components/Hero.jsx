export default function Hero() {
  return (
    <section id="home" style={{
      minHeight: 'calc(100vh - 109px)',
      background: '#fff', display: 'flex', alignItems: 'center',
      padding: '60px 5% 40px', position: 'relative', overflow: 'hidden',
    }}>
      <style>{`
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 36px !important; }
          .hero-images { height: 280px !important; }
          .hero-img1 { width: 55% !important; height: 80% !important; }
          .hero-img2 { width: 52% !important; height: 72% !important; }
        }
      `}</style>

      <div className="hero-grid" style={{
        maxWidth: 1240, margin: '0 auto', width: '100%',
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center',
        position: 'relative', zIndex: 1,
      }}>
        {/* LEFT */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 18 }}>
            <div style={{ width: 12, height: 12, background: '#003087', borderRadius: '50%' }} />
            <span style={{ fontSize: 15, fontWeight: 600, color: '#1a1a2e' }}>Your Trusted Partner</span>
          </div>
          <h1 style={{
            fontSize: 'clamp(34px,4.5vw,58px)', fontWeight: 900,
            lineHeight: 1.1, marginBottom: 18, letterSpacing: '-.5px', color: '#1a1a2e',
          }}>
            Enhance Your Security<br />
            with Professional{' '}
            <span style={{ color: '#003087' }}>CCTV</span>{' '}
            &amp; Smart Services
          </h1>
          <p style={{ fontSize: 16, color: '#6b7280', marginBottom: 36, lineHeight: 1.65, maxWidth: 420 }}>
            Reliable and advanced security, networking, and smart home solutions for homes and businesses across Dubai and the UAE.
          </p>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <button
              onClick={() => document.getElementById('contactus')?.scrollIntoView({ behavior: 'smooth' })}
              style={{
                background: '#003087', color: '#fff', border: 'none',
                borderRadius: 8, padding: '15px 32px', fontSize: 15, fontWeight: 700,
                display: 'inline-flex', alignItems: 'center', gap: 10, transition: 'all .2s', cursor: 'pointer',
              }}
              onMouseOver={e => { e.currentTarget.style.background = '#1565c0'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseOut={e => { e.currentTarget.style.background = '#003087'; e.currentTarget.style.transform = 'none'; }}
            >
              Get a Quote <span>→</span>
            </button>
            <button
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              style={{
                background: 'transparent', border: '2px solid #003087',
                color: '#003087', borderRadius: 8, padding: '13px 28px',
                fontSize: 15, fontWeight: 700, transition: 'all .2s', cursor: 'pointer',
              }}
              onMouseOver={e => { e.currentTarget.style.background = '#003087'; e.currentTarget.style.color = '#fff'; }}
              onMouseOut={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#003087'; }}
            >
              Our Services
            </button>
          </div>
        </div>

        {/* RIGHT — two tilted images */}
        <div className="hero-images" style={{ position: 'relative', height: 480 }}>
          <div className="hero-img1" style={{
            position: 'absolute', left: 0, top: 0,
            width: '62%', height: '88%',
            borderRadius: 18, overflow: 'hidden',
            boxShadow: '0 24px 56px rgba(0,48,135,.18)',
            transform: 'rotate(-2deg)', zIndex: 1,
          }}>
            <img src="https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=700&q=85" alt="CCTV outdoor camera" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div className="hero-img2" style={{
            position: 'absolute', right: 0, bottom: 0,
            width: '58%', height: '78%',
            borderRadius: 18, overflow: 'hidden',
            boxShadow: '0 24px 56px rgba(0,48,135,.22)',
            transform: 'rotate(1.5deg)', zIndex: 2,
            border: '4px solid #fff',
          }}>
            <img src="https://images.unsplash.com/photo-1558002038-1055907df827?w=700&q=85" alt="Smart home security" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{
            position: 'absolute', bottom: 24, left: 16,
            background: '#fff', borderRadius: 10, padding: '10px 16px',
            boxShadow: '0 8px 28px rgba(0,48,135,.18)',
            display: 'flex', alignItems: 'center', gap: 10, zIndex: 10,
          }}>
            <div style={{ width: 36, height: 36, background: '#003087', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🛡️</div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 13, color: '#003087' }}>UAE Certified</div>
              <div style={{ fontSize: 11, color: '#6b7280' }}>Licensed &amp; Insured</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
