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

const POINTS = [
  'Over 10 years of experience in the CCTV & technical security industry.',
  'High-quality, durable, and reliable products from world-leading brands.',
  'Full-service solutions: Installation, maintenance, and monitoring.',
  'Affordable and scalable systems to meet all budgets.',
  'Certified engineers with deep UAE regulatory knowledge.',
  '24/7 after-sales support and rapid response service.',
];

export default function WhyUs() {
  const [ref, vis] = useInView();

  return (
    <section id="whyus" style={{ background: '#fff', padding: '80px 5%' }}>
      <style>{`
        @media (max-width: 768px) {
          .whyus-grid { grid-template-columns: 1fr !important; gap: 36px !important; }
        }
      `}</style>
      <div ref={ref} className="whyus-grid" style={{ maxWidth: 1240, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }}>
        {/* LEFT image */}
        <div style={{
          opacity: vis ? 1 : 0, transform: vis ? 'none' : 'translateX(-40px)',
          transition: 'all .7s ease',
        }}>
          <div style={{ borderRadius: 18, overflow: 'hidden', boxShadow: '0 20px 56px rgba(0,48,135,.14)', aspectRatio: '4/3' }}>
            <img
              src="https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=720&q=85"
              alt="Security camera installation"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        </div>

        {/* RIGHT bullet list */}
        <div style={{
          opacity: vis ? 1 : 0, transform: vis ? 'none' : 'translateX(40px)',
          transition: 'all .7s .15s ease',
        }}>
          <h2 style={{
            fontSize: 'clamp(30px,3.5vw,46px)', fontWeight: 900, color: '#1a1a2e',
            marginBottom: 10, lineHeight: 1.15,
          }}>
            Why Choose Us
          </h2>
          <div style={{ width: 56, height: 4, background: '#003087', borderRadius: 2, marginBottom: 32 }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {POINTS.map((p, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '18px 20px',
                borderBottom: '1px solid #e8edf5',
                transition: 'background .2s',
              }}
                onMouseOver={e => e.currentTarget.style.background = '#f7f8fc'}
                onMouseOut={e => e.currentTarget.style.background = 'transparent'}
              >
                <span style={{ fontSize: 15, color: '#1a1a2e', fontWeight: 500, lineHeight: 1.5, flex: 1, paddingRight: 16 }}>{p}</span>
                <div style={{ width: 14, height: 14, borderRadius: '50%', background: '#003087', flexShrink: 0 }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
