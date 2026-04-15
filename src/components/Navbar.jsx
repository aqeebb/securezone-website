import { useState, useEffect } from 'react';

const NAV = ['Home', 'About Us', 'Services', 'Brands', 'Why Us', 'Contact Us'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('Home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  const go = (name) => {
    setActive(name);
    setMenuOpen(false);
    const id = name.toLowerCase().replace(/\s+/g, '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 200,
      background: '#fff',
      borderBottom: '1px solid #e8edf5',
      boxShadow: scrolled ? '0 4px 24px rgba(0,48,135,.10)' : 'none',
      transition: 'box-shadow .3s',
    }}>
      <style>{`
        @media (max-width: 768px) {
          .nav-links { display: none !important; }
          .nav-cta { display: none !important; }
          .nav-hamburger { display: flex !important; }
          .nav-logo-text { font-size: 13px !important; }
          .nav-logo-sub { display: none !important; }
        }
        .nav-hamburger { display: none; flex-direction: column; gap: 5px; cursor: pointer; background: none; border: none; padding: 8px; }
        .nav-hamburger span { display: block; width: 24px; height: 2px; background: #003087; border-radius: 2px; transition: all .3s; }
        .mobile-menu {
          display: none; flex-direction: column; background: #fff;
          border-top: 1px solid #e8edf5; padding: 12px 5% 20px;
        }
        .mobile-menu.open { display: flex; }
        .mobile-menu button {
          text-align: left; background: none; border: none; padding: 14px 0;
          font-size: 16px; font-weight: 600; color: #1a1a2e;
          border-bottom: 1px solid #f0f0f0; cursor: pointer;
        }
        .mobile-menu .mob-cta {
          margin-top: 14px; background: #003087; color: #fff;
          border-radius: 8px; padding: 14px; text-align: center;
          font-size: 15px; font-weight: 700; border: none; cursor: pointer;
        }
      `}</style>

      <div style={{
        maxWidth: 1240, margin: '0 auto', padding: '0 5%',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: 70,
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 42, height: 42, flexShrink: 0,
            background: 'linear-gradient(135deg,#003087,#1565c0)',
            borderRadius: 10, display: 'flex', alignItems: 'center',
            justifyContent: 'center', color: '#fff', fontWeight: 900, fontSize: 15,
          }}>SZ</div>
          <div>
            <div className="nav-logo-text" style={{ fontWeight: 900, fontSize: 15, color: '#003087', letterSpacing: '.04em', lineHeight: 1.2 }}>SECURE ZONE</div>
            <div className="nav-logo-sub" style={{ fontSize: 9, color: '#6b7280', letterSpacing: '.1em', textTransform: 'uppercase' }}>Technical Services Co. L.L.C S.O.S</div>
          </div>
        </div>

        {/* Desktop Links */}
        <div className="nav-links" style={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          {NAV.map(n => (
            <button key={n} onClick={() => go(n)} style={{
              background: 'none', border: 'none', fontSize: 13,
              fontWeight: active === n ? 700 : 500,
              color: active === n ? '#003087' : '#1a1a2e',
              padding: '8px 10px', borderRadius: 6,
              cursor: 'pointer',
              borderBottom: active === n ? '2px solid #003087' : '2px solid transparent',
            }}>{n}</button>
          ))}
        </div>

        {/* Desktop CTA */}
        <button className="nav-cta"
          onClick={() => window.location.href = 'tel:+971556175765'}
          style={{
            background: '#003087', color: '#fff', border: 'none',
            borderRadius: 8, padding: '11px 18px', fontSize: 13,
            fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6,
            cursor: 'pointer', whiteSpace: 'nowrap',
          }}>
          📞 +971 55 617 5765
        </button>

        {/* Hamburger */}
        <button className="nav-hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span style={{ transform: menuOpen ? 'rotate(45deg) translate(5px,5px)' : 'none' }} />
          <span style={{ opacity: menuOpen ? 0 : 1 }} />
          <span style={{ transform: menuOpen ? 'rotate(-45deg) translate(5px,-5px)' : 'none' }} />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        {NAV.map(n => (
          <button key={n} onClick={() => go(n)} style={{
            color: active === n ? '#003087' : '#1a1a2e',
            fontWeight: active === n ? 700 : 600,
          }}>{n}</button>
        ))}
        <button className="mob-cta" onClick={() => window.location.href = 'tel:+971556175765'}>
          📞 +971 55 617 5765
        </button>
      </div>
    </nav>
  );
}
