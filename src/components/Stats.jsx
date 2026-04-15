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

const STATS = [['500+','Projects Completed'],['24+','Brand Partners'],['5★','Client Rating'],['10+','Years Experience']];

export default function Stats() {
  const [ref, vis] = useInView();

  return (
    <div style={{ background: '#f7f8fc', padding: '60px 5%' }}>
      <style>{`
        @media (max-width: 768px) {
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 16px !important; }
        }
      `}</style>
      <div ref={ref} className="stats-grid" style={{
        maxWidth: 1240, margin: '0 auto',
        display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 24,
      }}>
        {STATS.map(([n, l], i) => (
          <div key={i} style={{
            textAlign: 'center', background: '#fff', borderRadius: 14,
            padding: '32px 20px', border: '1px solid #e0e8f8',
            boxShadow: '0 2px 12px rgba(0,48,135,.06)',
            opacity: vis ? 1 : 0, transform: vis ? 'none' : 'translateY(30px)',
            transition: `all .6s ${i * 0.1}s ease`,
          }}
            onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,48,135,.12)'; }}
            onMouseOut={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,48,135,.06)'; }}
          >
            <div style={{ fontSize: 46, fontWeight: 900, color: '#003087', lineHeight: 1, marginBottom: 6 }}>{n}</div>
            <div style={{ fontSize: 13, color: '#6b7280', fontWeight: 600 }}>{l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
