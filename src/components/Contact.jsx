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

const SERVICES_LIST = ['CCTV & Security','Smart Home Automation','WiFi & Networking','PA & BGM Systems','SMATV Systems','Access Control'];

export default function Contact() {
  const [ref, vis] = useInView();
  const [form, setForm] = useState({ name: '', phone: '', service: '', msg: '' });
  const [sent, setSent] = useState(false);
  const f = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));

  const field = {
    background: '#fff', border: '1.5px solid #dde6f5',
    borderRadius: 8, padding: '12px 14px', fontSize: 14,
    color: '#1a1a2e', outline: 'none', width: '100%',
    fontFamily: 'inherit', transition: 'border .2s', boxSizing: 'border-box',
  };

  return (
    <section id="contactus" style={{ padding: '80px 5%', background: '#fff' }}>
      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
        }
      `}</style>
      <div ref={ref} style={{ maxWidth: 1240, margin: '0 auto' }}>
        <div style={{
          textAlign: 'center', marginBottom: 52,
          opacity: vis ? 1 : 0, transform: vis ? 'none' : 'translateY(30px)',
          transition: 'all .65s ease',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'center', marginBottom: 12 }}>
            <div style={{ width: 28, height: 3, background: '#003087', borderRadius: 2 }} />
            <span style={{ fontSize: 12, fontWeight: 700, color: '#003087', letterSpacing: '.15em', textTransform: 'uppercase' }}>Get In Touch</span>
            <div style={{ width: 28, height: 3, background: '#003087', borderRadius: 2 }} />
          </div>
          <h2 style={{ fontSize: 'clamp(26px,3.5vw,40px)', fontWeight: 900, color: '#1a1a2e', marginBottom: 10 }}>Contact Us</h2>
          <p style={{ color: '#6b7280', fontSize: 15 }}>Ready to secure your space? Our team is standing by to help.</p>
        </div>

        <div className="contact-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
          {/* Info */}
          <div style={{
            opacity: vis ? 1 : 0, transform: vis ? 'none' : 'translateX(-30px)',
            transition: 'all .65s .1s ease',
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              {[
                { ico: '👤', label: 'Manager', val: 'Mohammed Sadiq', link: 'tel:+971556175765', linkTxt: '+971 55 617 5765' },
                { ico: '👤', label: 'Project Engineer', val: 'Mohammed Safwan', link: 'tel:+971507841754', linkTxt: '+971 50 784 1754' },
                { ico: '✉️', label: 'Email', val: null, link: 'mailto:sadiqshiekh71@gmail.com', linkTxt: 'sadiqshiekh71@gmail.com' },
                { ico: '📍', label: 'Address', val: 'Al Zahraa Techno Centre - 101, Al Raffa, Bur Dubai, Dubai', link: null, linkTxt: null },
              ].map((c, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'flex-start', gap: 14,
                  background: '#f7f8fc', borderRadius: 12, padding: '20px',
                  border: '1px solid #e0e8f8',
                }}>
                  <div style={{
                    width: 44, height: 44, background: '#003087', borderRadius: 10,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 20, flexShrink: 0,
                  }}>{c.ico}</div>
                  <div>
                    <div style={{ fontSize: 11, color: '#6b7280', fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', marginBottom: 4 }}>{c.label}</div>
                    {c.val && c.label !== 'Address' && <div style={{ fontSize: 15, fontWeight: 700 }}>{c.val}</div>}
                    {c.link && <a href={c.link} style={{ fontSize: 15, fontWeight: 700, color: '#003087', textDecoration: 'none' }}>{c.linkTxt}</a>}
                    {c.label === 'Address' && <div style={{ fontSize: 14, color: '#1a1a2e', lineHeight: 1.5, marginTop: 2 }}>{c.val}</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div style={{
            background: '#f7f8fc', borderRadius: 16, padding: 36,
            border: '1px solid #e0e8f8',
            opacity: vis ? 1 : 0, transform: vis ? 'none' : 'translateX(30px)',
            transition: 'all .65s .15s ease',
          }}>
            {sent ? (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
                <div style={{ fontWeight: 800, fontSize: 20, color: '#003087', marginBottom: 8 }}>Message Sent!</div>
                <div style={{ color: '#6b7280', fontSize: 15 }}>We'll get back to you shortly.</div>
                <button onClick={() => { setSent(false); setForm({ name: '', phone: '', service: '', msg: '' }); }}
                  style={{ marginTop: 24, background: '#003087', color: '#fff', border: 'none', borderRadius: 8, padding: '12px 24px', fontWeight: 700, fontSize: 14, cursor: 'pointer' }}>
                  Send Another
                </button>
              </div>
            ) : (
              <>
                <h3 style={{ fontSize: 22, fontWeight: 800, color: '#003087', marginBottom: 24 }}>Send Us a Message</h3>
                {[
                  { label: 'Your Name', key: 'name', type: 'text', ph: 'John Doe' },
                  { label: 'Phone Number', key: 'phone', type: 'tel', ph: '+971 50 000 0000' },
                ].map(({ label, key, type, ph }) => (
                  <div key={key} style={{ marginBottom: 16 }}>
                    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>{label}</label>
                    <input type={type} placeholder={ph} value={form[key]} onChange={f(key)}
                      style={field}
                      onFocus={e => e.target.style.borderColor = '#003087'}
                      onBlur={e => e.target.style.borderColor = '#dde6f5'}
                    />
                  </div>
                ))}
                <div style={{ marginBottom: 16 }}>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Service Needed</label>
                  <select value={form.service} onChange={f('service')} style={{ ...field }}
                    onFocus={e => e.target.style.borderColor = '#003087'}
                    onBlur={e => e.target.style.borderColor = '#dde6f5'}
                  >
                    <option value="">Select a service...</option>
                    {SERVICES_LIST.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div style={{ marginBottom: 20 }}>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Message</label>
                  <textarea placeholder="Tell us about your project..." value={form.msg} onChange={f('msg')} rows={4}
                    style={{ ...field, resize: 'vertical' }}
                    onFocus={e => e.target.style.borderColor = '#003087'}
                    onBlur={e => e.target.style.borderColor = '#dde6f5'}
                  />
                </div>
                <button onClick={() => setSent(true)} style={{
                  background: '#003087', color: '#fff', border: 'none',
                  borderRadius: 8, padding: '15px 0', fontSize: 15,
                  fontWeight: 700, width: '100%', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                  transition: 'all .2s',
                }}
                  onMouseOver={e => { e.currentTarget.style.background = '#1565c0'; }}
                  onMouseOut={e => { e.currentTarget.style.background = '#003087'; }}
                >
                  Send Message →
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
