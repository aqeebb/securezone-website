import { useState } from 'react';

const AGENTS = [
  { name: 'Mohammed Sadiq', role: 'Manager', phone: '971556175765', avatar: '👨‍💼' },
  { name: 'Mohammed Safwan', role: 'Project Engineer', phone: '971507841754', avatar: '👷' },
];

export default function WhatsAppChat() {
  const [open, setOpen] = useState(false);
  const [pulse, setPulse] = useState(true);

  const openChat = (phone) => {
    window.open(`https://wa.me/${phone}?text=Hello%2C%20I%20would%20like%20to%20get%20a%20quote%20for%20your%20services.`, '_blank');
  };

  return (
    <>
      <style>{`
        @keyframes waPulse {
          0%,100% { box-shadow: 0 0 0 0 rgba(37,211,102,.5); }
          50% { box-shadow: 0 0 0 12px rgba(37,211,102,0); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px) scale(.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .wa-fab {
          position: fixed; bottom: 28px; right: 28px;
          width: 60px; height: 60px; border-radius: 50%;
          background: #25d366; border: none; cursor: pointer; z-index: 9999;
          display: flex; align-items: center; justify-content: center;
          font-size: 28px; box-shadow: 0 6px 24px rgba(37,211,102,.45);
          transition: transform .2s; animation: waPulse 2s ease-in-out infinite;
        }
        .wa-fab:hover { transform: scale(1.1); }
        .wa-popup {
          position: fixed; bottom: 100px; right: 28px;
          width: 320px; background: #fff; border-radius: 16px;
          box-shadow: 0 16px 48px rgba(0,0,0,.2);
          overflow: hidden; z-index: 9999;
          animation: slideUp .25s ease;
        }
        .wa-header {
          background: #075e54; padding: 20px 18px;
          display: flex; align-items: center; gap: 12;
        }
        .wa-agent {
          padding: 16px 18px; display: flex; align-items: center;
          justify-content: space-between; gap: 12;
          border-bottom: 1px solid #f0f0f0; cursor: pointer;
          transition: background .18s;
        }
        .wa-agent:hover { background: #f0fdf4; }
        .wa-agent:last-child { border-bottom: none; }
      `}</style>

      {/* Popup */}
      {open && (
        <div className="wa-popup">
          {/* Header */}
          <div className="wa-header">
            <div style={{
              width: 48, height: 48, background: 'rgba(255,255,255,.15)',
              borderRadius: '50%', display: 'flex', alignItems: 'center',
              justifyContent: 'center', fontSize: 24, flexShrink: 0,
            }}>🛡️</div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 15, color: '#fff' }}>Secure Zone</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,.75)' }}>Typically replies instantly</div>
            </div>
            <button onClick={() => setOpen(false)} style={{
              marginLeft: 'auto', background: 'rgba(255,255,255,.15)',
              border: 'none', color: '#fff', width: 28, height: 28,
              borderRadius: '50%', cursor: 'pointer', fontSize: 14, fontWeight: 700,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>✕</button>
          </div>

          {/* Greeting */}
          <div style={{ padding: '16px 18px', background: '#e5ddd5' }}>
            <div style={{
              background: '#fff', borderRadius: '0 12px 12px 12px',
              padding: '12px 14px', fontSize: 14, color: '#1a1a2e',
              boxShadow: '0 2px 6px rgba(0,0,0,.08)', lineHeight: 1.5,
            }}>
              👋 Hello! Welcome to <strong>Secure Zone Technical Services</strong>.<br />
              How can we help you today? Choose an agent to chat with:
            </div>
          </div>

          {/* Agents */}
          <div>
            {AGENTS.map((a) => (
              <div key={a.phone} className="wa-agent" onClick={() => openChat(a.phone)}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 44, height: 44, background: '#e8f5e9',
                    borderRadius: '50%', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', fontSize: 22,
                  }}>{a.avatar}</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14, color: '#1a1a2e' }}>{a.name}</div>
                    <div style={{ fontSize: 12, color: '#6b7280' }}>{a.role}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
                      <div style={{ width: 7, height: 7, background: '#25d366', borderRadius: '50%' }} />
                      <span style={{ fontSize: 11, color: '#25d366', fontWeight: 600 }}>Online</span>
                    </div>
                  </div>
                </div>
                <div style={{
                  width: 36, height: 36, background: '#25d366',
                  borderRadius: '50%', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', flexShrink: 0,
                }}>
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="white" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div style={{ padding: '12px 18px', background: '#f9f9f9', textAlign: 'center', fontSize: 11, color: '#aaa' }}>
            Powered by WhatsApp Business
          </div>
        </div>
      )}

      {/* FAB */}
      <button className="wa-fab" onClick={() => { setOpen(!open); setPulse(false); }}>
        {open ? '✕' : (
          <svg viewBox="0 0 24 24" width="32" height="32" fill="white" xmlns="http://www.w3.org/2000/svg">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
        )}
      </button>
    </>
  );
}
