import { useEffect, useRef, useState } from 'react';

function useInView() {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.08 });
    if (ref.current) ob.observe(ref.current);
    return () => ob.disconnect();
  }, []);
  return [ref, vis];
}

const SERVICES = [
  { title: 'CCTV & Security Systems', desc: 'State-of-the-art IP and HD cameras with remote monitoring, night vision, and motion detection for complete surveillance coverage.', img: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=800&q=85' },
  { title: 'Smart Home Automation', desc: 'Integrated smart home ecosystems controlling lighting, climate, security, and entertainment from a single app.', img: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=800&q=85' },
  { title: 'WiFi & Networking', desc: 'Enterprise-grade networking infrastructure with managed switches, access points, and structured cabling for seamless connectivity.', img: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=85' },
  { title: 'PA & BGM Systems', desc: 'Professional public address and background music systems for retail, hospitality, corporate, and public spaces.', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=85' },
  { title: 'SMATV Systems', desc: 'Satellite master antenna TV distribution for hotels, residential buildings, and multi-unit properties across the UAE.', img: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=800&q=85' },
  { title: 'Access Control', desc: 'Biometric and card-based access control systems with real-time monitoring, audit trails, and seamless CCTV integration.', img: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=800&q=85' },
];

function ServiceCard({ svc, index, vis }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      style={{
        position: 'relative', overflow: 'hidden',
        aspectRatio: '4/3', cursor: 'pointer',
        opacity: vis ? 1 : 0,
        transform: vis ? 'none' : 'translateY(40px)',
        transition: `opacity .6s ${index * 0.1}s ease, transform .6s ${index * 0.1}s ease`,
        borderRadius: 12,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img
        src={svc.img}
        alt={svc.title}
        style={{
          width: '100%', height: '100%', objectFit: 'cover',
          transform: hovered ? 'scale(1.07)' : 'scale(1)',
          transition: 'transform .5s ease',
        }}
      />
      <div style={{
        position: 'absolute', inset: 0,
        background: hovered
          ? 'linear-gradient(to top, rgba(0,0,0,.85) 0%, rgba(0,0,0,.4) 50%, transparent 100%)'
          : 'linear-gradient(to top, rgba(0,0,0,.75) 0%, rgba(0,0,0,.2) 60%, transparent 100%)',
        transition: 'background .4s',
        borderRadius: 12,
      }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '20px 20px 24px' }}>
        <div style={{ fontWeight: 800, fontSize: 15, color: '#fff', textTransform: 'uppercase', letterSpacing: '.04em', marginBottom: 6, lineHeight: 1.3 }}>
          {svc.title}
        </div>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,.8)', lineHeight: 1.6, maxHeight: hovered ? 80 : 0, overflow: 'hidden', transition: 'max-height .4s ease' }}>
          {svc.desc}
        </div>
        <div style={{ marginTop: 12 }}>
          <div style={{ width: 36, height: 36, background: '#003087', borderRadius: 6, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, color: '#fff' }}>→</div>
        </div>
      </div>
    </div>
  );
}

export default function Services() {
  const [ref, vis] = useInView();

  return (
    <section id="services" style={{ background: '#f7f8fc' }}>
      <style>{`
        @media (max-width: 768px) {
          .services-grid { grid-template-columns: 1fr !important; }
        }
        @media (min-width: 769px) and (max-width: 1024px) {
          .services-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>

      {/* Header */}
      <div style={{
        background: '#003087', padding: '28px 5%',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16,
      }}>
        <h2 style={{ fontSize: 'clamp(24px,3.5vw,44px)', fontWeight: 900, color: '#fff', borderBottom: '3px solid rgba(255,255,255,.45)', paddingBottom: 8, display: 'inline-block', margin: 0 }}>
          Service Offerings
        </h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 10, height: 10, background: '#fff', borderRadius: '50%' }} />
            <span style={{ color: 'rgba(255,255,255,.9)', fontWeight: 600, fontSize: 14 }}>Explore our premium Services</span>
          </div>
          <button style={{ background: '#fff', color: '#003087', border: 'none', borderRadius: 6, padding: '10px 22px', fontWeight: 700, fontSize: 14, cursor: 'pointer' }}
            onMouseOver={e => e.currentTarget.style.background = '#e8f0fe'}
            onMouseOut={e => e.currentTarget.style.background = '#fff'}>
            View All Services
          </button>
        </div>
      </div>

      {/* Grid with white gaps */}
      <div ref={ref} className="services-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 3,
        background: '#fff',
        padding: 3,
      }}>
        {SERVICES.map((svc, i) => (
          <ServiceCard key={i} svc={svc} index={i} vis={vis} />
        ))}
      </div>
    </section>
  );
}
