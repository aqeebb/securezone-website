import { useEffect, useRef, useState } from 'react';

function useInView() {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.1 });
    if (ref.current) ob.observe(ref.current);
    return () => ob.disconnect();
  }, []);
  return [ref, vis];
}

export default function About() {
  const [ref, vis] = useInView();

  return (
    <section id="aboutus" style={{ background: '#003087', position: 'relative', overflow: 'hidden', padding: '70px 5%' }}>
      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 36px !important; }
          .about-img { width: 100% !important; }
        }
      `}</style>
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'radial-gradient(circle at 80% 50%, rgba(255,255,255,0.06) 0%, transparent 60%)',
        pointerEvents: 'none',
      }} />

      <div ref={ref} className="about-grid" style={{ maxWidth: 1240, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center', position: 'relative' }}>
        {/* LEFT text */}
        <div style={{
          opacity: vis ? 1 : 0, transform: vis ? 'none' : 'translateX(-40px)',
          transition: 'all .7s ease',
        }}>
          <h2 style={{
            fontSize: 'clamp(32px,4vw,52px)', fontWeight: 900,
            color: '#fff', marginBottom: 16,
            borderBottom: '4px solid rgba(255,255,255,0.4)',
            paddingBottom: 12, display: 'inline-block',
          }}>
            About Our Company
          </h2>
          <p style={{ color: 'rgba(255,255,255,.85)', fontSize: 16, lineHeight: 1.8, marginBottom: 28 }}>
            Secure Zone Technical Services Co. L.L.C S.O.S is a Dubai-based company specialising in integrated security and smart technology solutions. We are reputed for delivering reliable security solutions, specialising in end-to-end services: supply, professional installation, and maintenance for homes, businesses, and institutions.
          </p>
          <p style={{ color: 'rgba(255,255,255,.75)', fontSize: 15, lineHeight: 1.75, marginBottom: 36 }}>
            Committed to quality and compliance, we deliver trusted, high-standard security across Dubai and the UAE, working exclusively with world-leading brands.
          </p>
          <button
            onClick={() => document.getElementById('whyus')?.scrollIntoView({ behavior: 'smooth' })}
            style={{
              background: 'transparent', border: '2px solid rgba(255,255,255,.7)',
              color: '#fff', borderRadius: 8, padding: '13px 28px',
              fontSize: 15, fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 10,
              cursor: 'pointer', transition: 'all .2s',
            }}
            onMouseOver={e => { e.currentTarget.style.background = 'rgba(255,255,255,.15)'; e.currentTarget.style.borderColor = '#fff'; }}
            onMouseOut={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(255,255,255,.7)'; }}
          >
            Read More →
          </button>
        </div>

        {/* RIGHT — image */}
        <div className="about-img" style={{
          opacity: vis ? 1 : 0, transform: vis ? 'none' : 'translateX(40px)',
          transition: 'all .7s .15s ease',
          display: 'flex', justifyContent: 'center',
        }}>
          <div style={{
            width: '100%', aspectRatio: '4/3',
            borderRadius: 16, overflow: 'hidden',
            boxShadow: '0 30px 70px rgba(0,0,0,.35)',
            transform: 'rotate(2deg)',
            border: '4px solid rgba(255,255,255,.15)',
          }}>
            <img
              src="https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=700&q=85"
              alt="CCTV cameras"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
