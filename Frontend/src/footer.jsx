import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { useLang } from './useLang'
import logoSrc from './assets/Kushhal Muashra NGO Crest (1).png'

const USEFUL_LINK_ROUTES = {
  // English
  "Home": "/", "About Us": "/about", "Services": "/services",
  "Initiatives": "/trust-intro", "Contact": "/contact-numbers",
  // Marathi
  "होम": "/", "आमच्याबद्दल": "/about", "सेवा": "/services",
  "उपक्रम": "/trust-intro", "संपर्क": "/contact-numbers",
  // Urdu
  "ہوم": "/", "ہمارے بارے میں": "/about", "خدمات": "/services",
  "اقدامات": "/trust-intro", "رابطہ": "/contact-numbers",
  // Hindi
  "होम": "/", "हमारे बारे में": "/about", "सेवाएं": "/services",
  "पहल": "/trust-intro", "संपर्क": "/contact-numbers",
};

const SERVICE_ROUTES = {
  // English
  "Blood Group": "/blood-donation", "Donate Poor": "/donate-poor",
  "VIP Numbers": "/contact-numbers", "Education Update": "/education-portal",
  "Labour Service": "/labour-service", "Sell/Buy": "/buy-sell",
  "Marriage Topic": "/marriage-profiles", "Nagarpalika Complaint": "/complaint-portal",
  // Marathi
  "रक्तगट": "/blood-donation", "गरीबांना दान": "/donate-poor",
  "व्हीआयपी नंबर": "/contact-numbers", "शिक्षण अपडेट": "/education-portal",
  "मजूर सेवा": "/labour-service", "खरेदी/विक्री": "/buy-sell",
  "विवाह विषय": "/marriage-profiles", "नगरपालिका तक्रार": "/complaint-portal",
  // Urdu
  "بلڈ گروپ": "/blood-donation", "غریبوں کو عطیہ": "/donate-poor",
  "وی آئی پی نمبر": "/contact-numbers", "تعلیمی اپڈیٹ": "/education-portal",
  "مزدور سروس": "/labour-service", "خرید/فروخت": "/buy-sell",
  "شادی کا موضوع": "/marriage-profiles", "میونسپل شکایت": "/complaint-portal",
  // Hindi
  "ब्लड ग्रुप": "/blood-donation", "गरीबों को दान": "/donate-poor",
  "वीआईपी नंबर": "/contact-numbers", "शिक्षा अपडेट": "/education-portal",
  "मजदूर सेवा": "/labour-service", "खरीद/बिक्री": "/buy-sell",
  "विवाह विषय": "/marriage-profiles", "नगरपालिका शिकायत": "/complaint-portal",
};

const T = {
  font: "'Noto Sans Devanagari','Noto Sans','Segoe UI',system-ui,sans-serif",
};

const WhatsAppSVG = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
  </svg>
);
const FacebookSVG = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);
const InstagramSVG = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="2" width="20" height="20" rx="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="0.7" fill="currentColor" stroke="none"/>
  </svg>
);
const YoutubeSVG = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.96-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
    <polygon fill="white" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/>
  </svg>
);
const TwitterSVG = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
  </svg>
);

function ViewerCounter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const stored = parseInt(localStorage.getItem('site_visitors') || '0', 10);
    const visited = sessionStorage.getItem('visited');
    const next = visited ? stored : stored + 1;
    if (!visited) {
      localStorage.setItem('site_visitors', next);
      sessionStorage.setItem('visited', '1');
    }
    setCount(next);
  }, []);

  return (
    <div style={{ marginTop: 16 }}>
      <h4 style={{ color: "#1e2d20", fontWeight: 700, fontSize: "0.93rem", margin: "0 0 10px", fontFamily: T.font, display: "flex", alignItems: "center", gap: 6 }}>
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#1e2d20" strokeWidth="2">
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
          <circle cx="12" cy="12" r="3"/>
        </svg>
        Viewer
      </h4>
      <div style={{
        display: "inline-flex", alignItems: "center", gap: 8,
        background: "rgba(26,122,60,0.07)",
        border: "1px solid rgba(26,122,60,0.18)",
        borderRadius: 10, padding: "8px 16px",
        width: "100%", boxSizing: "border-box",
      }}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#4ade80" strokeWidth="2">
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
          <circle cx="12" cy="12" r="3"/>
        </svg>
        <span style={{ color: "#1e2d20", fontSize: "1rem", fontWeight: 900, letterSpacing: "0.5px", fontFamily: T.font }}>
          {count.toLocaleString()}
        </span>
      </div>
    </div>
  );
}

export default function Footer() {
  const { t } = useLang();

  return (
    <footer style={{ background: "#f4f8f4", color: "#4a6a4d", fontFamily: T.font, borderTop: "2px solid #e4e9e0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 32, padding: "40px 0 32px" }}>

          {/* Brand — logo image */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <img
                src={logoSrc}
                alt="Khushhal Muaashara Trust"
                style={{
                  width: 54, height: 54, borderRadius: "50%", objectFit: "cover",
                  border: "2px solid rgba(201,146,42,0.55)",
                  boxShadow: "0 2px 10px rgba(201,146,42,0.22)",
                  background: "#fff", flexShrink: 0,
                }}
              />
              <div>
                <div style={{ color: "#1e2d20", fontWeight: 900, fontSize: "clamp(1.15rem,3vw,1.55rem)", lineHeight: 1.2, letterSpacing: "0.1px", fontFamily: T.font }}>
                  {t.brandName}
                </div>
                <div style={{ color: "#6b7280", fontSize: "clamp(0.7rem,1.5vw,0.82rem)", lineHeight: 1.4, letterSpacing: "0.4px", fontFamily: T.font }}>
                  {t.brandSub}
                </div>
              </div>
            </div>
            <p style={{ color: "#4a6a4d", fontSize: "0.82rem", lineHeight: 1.7, margin: "0 0 16px", fontFamily: T.font }}>
              {t.footerDesc}
            </p>
            <div style={{ display: "flex", gap: 8 }}>
              {[
                { icon: <WhatsAppSVG/>,  color: "#25d366", href: "https://chat.whatsapp.com/CCQZNPf44PJ3hhYEefxX9K" },
                { icon: <FacebookSVG/>,  color: "#1877f2", href: "https://www.facebook.com/khushhal.muaashara" },
                { icon: <InstagramSVG/>, color: "#e1306c", href: "https://www.instagram.com/khushhalmuaashra/" },
                { icon: <YoutubeSVG/>,   color: "#ff0000", href: "https://www.youtube.com/@Khush-halMuaashra" },
              ].map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" style={{
                  width: 30, height: 30, borderRadius: "50%",
                  background: "rgba(26,122,60,0.07)",
                  border: "1.5px solid rgba(26,122,60,0.18)",
                  color: "#4a6a4d",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  textDecoration: "none", transition: "all 0.2s ease",
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = s.color; e.currentTarget.style.color = "#fff"; e.currentTarget.style.borderColor = s.color; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "rgba(26,122,60,0.07)"; e.currentTarget.style.color = "#4a6a4d"; e.currentTarget.style.borderColor = "rgba(26,122,60,0.18)"; }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Useful Links */}
          <div>
            <h4 style={{ color: "#1e2d20", fontWeight: 700, fontSize: "0.93rem", margin: "0 0 16px", fontFamily: T.font }}>{t.usefulLinks}</h4>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 8 }}>
              {t.usefulLinkItems.map((l, i) => (
                <li key={i}>
                  <Link to={USEFUL_LINK_ROUTES[l] || '/'} style={{ color: "#4a6a4d", fontSize: "0.82rem", textDecoration: "none", display: "flex", alignItems: "center", gap: 8, fontFamily: T.font, transition: "color 0.18s" }}>
                    <span style={{ color: "#e87722" }}>›</span> {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ color: "#1e2d20", fontWeight: 700, fontSize: "0.93rem", margin: "0 0 16px", fontFamily: T.font }}>{t.servicesLabel}</h4>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 8 }}>
              {t.serviceItems.map((s, i) => (
                <li key={i}>
                  <Link to={SERVICE_ROUTES[s] || '/'} style={{ color: "#4a6a4d", fontSize: "0.82rem", textDecoration: "none", fontFamily: T.font, transition: "color 0.18s" }}>{s}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ color: "#1e2d20", fontWeight: 700, fontSize: "0.93rem", margin: "0 0 16px", fontFamily: T.font }}>{t.contactInfo}</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: "0.82rem", color: "#4a6a4d" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                <span>📞</span><a href="https://chat.whatsapp.com/CCQZNPf44PJ3hhYEefxX9K" target="_blank" rel="noopener noreferrer" style={{ color: "#4a6a4d", textDecoration: "none" }}>WhatsApp</a>
              </div>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                <span>✉️</span><a href="mailto:khushhalmuaashra@gmail.com" style={{ color: "#4a6a4d", textDecoration: "none" }}>khushhalmuaashra@gmail.com</a>
              </div>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                <span>📍</span><span style={{ fontFamily: T.font }}>पुणे, महाराष्ट्र, भारत - 411001</span>
              </div>
            </div>
            <h4 style={{ color: "#1e2d20", fontWeight: 700, fontSize: "0.93rem", margin: "24px 0 12px", fontFamily: T.font }}>{t.quickContact}</h4>
            <button style={{
              background: "linear-gradient(135deg, #1e8f46, #0d4d20)",
              color: "white", fontWeight: 700, fontSize: "0.82rem",
              padding: "9px 18px", borderRadius: 24, border: "none",
              cursor: "pointer", width: "100%", fontFamily: T.font,
              boxShadow: "0 2px 8px rgba(0,0,0,0.25)",
            }}>
              {t.quickContactBtn}
            </button>
            <ViewerCounter />
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: "1px solid #e4e9e0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "14px 20px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 8, fontSize: "0.76rem", color: "#7a9480", fontFamily: T.font }}>
          <span>{t.footerCopy}</span>
          <span>{t.footerTagline}</span>
        </div>
      </div>
    </footer>
  )
}
