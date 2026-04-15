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

// dark: true = black background card
// blend: true = mix-blend-mode multiply (removes white/grey bg from logo)
// size: custom maxWidth/maxHeight override
const BRANDS = [
  { name: 'Hikvision',    logo: '/brands/hikvision.png',  dark: true,  blend: false, w: 130, h: 50 },
  { name: 'CP Plus',      logo: '/brands/cpplus.png',     dark: false, blend: true,  w: 150, h: 60 },
  { name: 'Dahua',        logo: '/brands/dahua.png',      dark: false, blend: true,  w: 150, h: 65 },
  { name: 'Meeso',        logo: '/brands/meeso.png',      dark: false, blend: true,  w: 150, h: 65 },
  { name: 'TP-Link',      logo: '/brands/tplink.png',     dark: true,  blend: false, w: 130, h: 50 },
  { name: 'Televes',      logo: '/brands/televes.png',    dark: false, blend: true,  w: 140, h: 55 },
  { name: 'D-Link',       logo: '/brands/dlink.png',      dark: true,  blend: false, w: 130, h: 50 },
  { name: 'Zigbee',       logo: '/brands/zigbee.png',     dark: false, blend: true,  w: 140, h: 55 },
  { name: 'COMMAX',       logo: '/brands/commax.png',     dark: false, blend: true,  w: 150, h: 65 },
  { name: 'EnGenius',     logo: '/brands/engenius.png',   dark: false, blend: true,  w: 140, h: 55 },
  { name: 'Ubiquiti',     logo: '/brands/ubiquiti.png',   dark: false, blend: true,  w: 140, h: 55 },
  { name: 'TRIAX',        logo: '/brands/triax.png',      dark: false, blend: true,  w: 140, h: 55 },
  { name: 'Bose',         logo: '/brands/bose.png',       dark: false, blend: true,  w: 130, h: 50 },
  { name: 'Tuya',         logo: '/brands/tuya.png',       dark: false, blend: true,  w: 130, h: 50 },
  { name: 'KNX',          logo: '/brands/knx.png',        dark: false, blend: true,  w: 130, h: 55 },
  { name: 'Amazon Alexa', logo: '/brands/amazon.png',     dark: false, blend: true,  w: 150, h: 65 },
  { name: 'Bosch',        logo: '/brands/bosch.png',      dark: false, blend: true,  w: 130, h: 55 },
  { name: 'JBL',          logo: '/brands/jbl.png',        dark: false, blend: true,  w: 130, h: 55 },
  { name: 'TOA',          logo: '/brands/toa.png',        dark: false, blend: true,  w: 130, h: 55 },
  { name: 'Google Nest',  logo: '/brands/google.png',     dark: false, blend: true,  w: 150, h: 65 },
  { name: 'ecobee',       logo: '/brands/ecobee.png',     dark: false, blend: true,  w: 180, h: 80 },
  { name: 'Sonos',        logo: '/brands/sonos.png',      dark: false, blend: true,  w: 130, h: 50 },
  { name: 'Aruba',        logo: '/brands/aruba.png',      dark: false, blend: true,  w: 140, h: 55 },
  { name: 'Cisco',        logo: '/brands/cisco.png',      dark: false, blend: true,  w: 130, h: 50 },
];

function BrandCard({ brand }) {
  const [imgFailed, setImgFailed] = useState(false);
  const hasLogo = brand.logo && !imgFailed;
  return (
    <div className="brand-card" style={{ background: brand.dark ? '#111' : '#fff' }}>
      {hasLogo ? (
        <img
          src={brand.logo}
          alt={brand.name}
          onError={() => setImgFailed(true)}
          style={{
            width: brand.w,
            height: brand.h,
            objectFit: 'contain',
            mixBlendMode: brand.blend ? 'multiply' : 'normal',
            transition: 'transform .3s',
          }}
        />
      ) : (
        <span className="brand-name-fallback">{brand.name}</span>
      )}
    </div>
  );
}

export default function Brands() {
  const [ref, vis] = useInView();
  const row1 = BRANDS.slice(0, 12);
  const row2 = BRANDS.slice(12);

  return (
    <section id="brands" style={{ padding: '72px 0', background: '#f8faff' }}>
      <style>{`
        @keyframes marquee  { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
        @keyframes marquee2 { 0%{transform:translateX(-50%)} 100%{transform:translateX(0)} }
        .marquee-track  { display:flex; gap:20px; width:max-content; animation:marquee  40s linear infinite; }
        .marquee-track2 { display:flex; gap:20px; width:max-content; animation:marquee2 34s linear infinite; }
        .marquee-track:hover,.marquee-track2:hover { animation-play-state:paused; }
        .brand-card {
          border:1.5px solid #e2eaf5; border-radius:14px;
          padding:14px 22px; min-width:170px; height:95px;
          display:flex; align-items:center; justify-content:center;
          box-shadow:0 2px 12px rgba(0,48,135,.06); transition:all .25s; flex-shrink:0;
          overflow:hidden;
        }
        .brand-card:hover { border-color:#003087; box-shadow:0 8px 28px rgba(0,48,135,.18); transform:translateY(-5px); }
        .brand-card img:hover { transform:scale(1.05); }
        .brand-name-fallback { font-size:13px; font-weight:800; color:#003087; letter-spacing:.04em; text-align:center; }
      `}</style>

      <div ref={ref} style={{
        maxWidth:1240, margin:'0 auto', padding:'0 5% 48px', textAlign:'center',
        opacity: vis?1:0, transform: vis?'none':'translateY(30px)', transition:'all .65s ease',
      }}>
        <div style={{ display:'flex', alignItems:'center', gap:10, justifyContent:'center', marginBottom:12 }}>
          <div style={{ width:28, height:3, background:'#003087', borderRadius:2 }} />
          <span style={{ fontSize:12, fontWeight:700, color:'#003087', letterSpacing:'.15em', textTransform:'uppercase' }}>Our Partners</span>
          <div style={{ width:28, height:3, background:'#003087', borderRadius:2 }} />
        </div>
        <h2 style={{ fontSize:'clamp(26px,3.5vw,40px)', fontWeight:900, color:'#1a1a2e', marginBottom:10 }}>
          Trusted Brands We Work With
        </h2>
        <p style={{ color:'#6b7280', fontSize:15 }}>We install and service only the world's most reliable technology brands.</p>
      </div>

      <div style={{ overflow:'hidden', padding:'8px 0' }}>
        <div className="marquee-track">
          {[...row1,...row1].map((b,i) => <BrandCard key={i} brand={b} />)}
        </div>
      </div>

      <div style={{ overflow:'hidden', padding:'8px 0', marginTop:20 }}>
        <div className="marquee-track2">
          {[...row2,...row2].map((b,i) => <BrandCard key={i} brand={b} />)}
        </div>
      </div>
    </section>
  );
}
