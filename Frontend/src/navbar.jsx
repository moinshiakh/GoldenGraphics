import { useState, useEffect, useRef } from "react";
import { useLang } from "./useLang";
import logoSrc from "./assets/Kushhal Muashra NGO Crest (1).png";

/* ── Design tokens — faint, light palette ─────────────────────────────────── */
const T = {
  navy:      "#0d2236",
  navyMid:   "#14324f",
  navyLight: "#1a3a6b",
  green:     "#1a7a3c",
  greenMid:  "#1e8f46",
  saffron:   "#e87722",
  saffSoft:  "#fff8f2",
  gold:      "#c9922a",
  red:       "#c0392b",
  white:     "#ffffff",
  offWhite:  "#f8faf8",
  border:    "#e4e9e0",
  borderDk:  "#cdd8c5",
  text:      "#1e2d20",
  textSub:   "#4a6a4d",
  textMuted: "#7a9480",
  topBg:     "#f4f8f4",       /* very faint green-white top bar */
  navBg:     "#ffffff",
  shadow:    "0 2px 16px rgba(26,122,60,0.08), 0 1px 4px rgba(26,122,60,0.05)",
  font:      "'Noto Sans Devanagari','Noto Sans','Segoe UI',system-ui,sans-serif",
};

/* ── Nav Icon SVGs ─────────────────────────────────────────────────────────── */
const HomeIcon = ({ size = 18, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
  </svg>
);
const AboutIcon = ({ size = 18, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
  </svg>
);
const ServiceIcon = ({ size = 18, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
  </svg>
);
const InitiativeIcon = ({ size = 18, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M20 7H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2zm-8 9c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zM3 6h18V4H3v2z"/>
  </svg>
);
const MemberIcon = ({ size = 18, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
  </svg>
);

const NAV_ICON_MAP = [HomeIcon, AboutIcon, ServiceIcon, InitiativeIcon, MemberIcon];

/* ── SVG Social Icons ──────────────────────────────────────────────────────── */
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
const PhoneSVG = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);
const MailSVG = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
);
const HeartSVG = () => (
  <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
);
const MenuSVG = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
    <line x1="3" y1="6" x2="21" y2="6"/>
    <line x1="6" y1="12" x2="21" y2="12"/>
    <line x1="9" y1="18" x2="21" y2="18"/>
  </svg>
);
const CloseSVG = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

/* ── Social Icon Button (light theme) ─────────────────────────────────────── */
function SocialPill({ icon, label, color }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      aria-label={label}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        width: 30, height: 30, borderRadius: "50%",
        background: hov ? color : "rgba(26,122,60,0.07)",
        border: `1.5px solid ${hov ? color : "rgba(26,122,60,0.18)"}`,
        color: hov ? "white" : T.textSub,
        display: "flex", alignItems: "center", justifyContent: "center",
        cursor: "pointer",
        transform: hov ? "translateY(-2px) scale(1.08)" : "none",
        boxShadow: hov ? `0 4px 12px ${color}44` : "none",
        transition: "all 0.2s cubic-bezier(0.34,1.56,0.64,1)",
      }}
    >
      {icon}
    </button>
  );
}

/* ── Nav Link (desktop) — light background ─────────────────────────────────── */
function NavLink({ label, Icon, active, onClick, href }) {
  const [hov, setHov] = useState(false);
  const col = active ? T.green : hov ? T.saffron : T.textSub;
  return (
    <a
      href={href}
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        position: "relative",
        padding: "16px 15px",
        background: active ? `${T.green}12` : hov ? `${T.saffron}10` : "none",
        border: "none",
        borderRadius: 8,
        cursor: "pointer",
        fontFamily: T.font,
        fontSize: "0.93rem",
        fontWeight: active ? 800 : 600,
        color: col,
        letterSpacing: "0.1px",
        transition: "color 0.18s ease, background 0.18s ease, transform 0.18s ease",
        whiteSpace: "nowrap",
        display: "flex",
        alignItems: "center",
        gap: 6,
        transform: hov && !active ? "translateY(-1px)" : "none",
        textDecoration: "none",
      }}
    >
      <Icon size={16} color={col} />
      {label}
      <span style={{
        position: "absolute",
        bottom: 8,
        left: active ? "10%" : hov ? "10%" : "50%",
        right: active ? "10%" : hov ? "10%" : "50%",
        height: 2.5,
        background: active ? T.green : T.saffron,
        borderRadius: 2,
        transition: "left 0.22s cubic-bezier(0.4,0,0.2,1), right 0.22s cubic-bezier(0.4,0,0.2,1), opacity 0.18s",
        opacity: active || hov ? 1 : 0,
      }}/>
    </a>
  );
}

/* ── Mobile Drawer Link ─────────────────────────────────────────────────────── */
function DrawerLink({ label, Icon, active, onClick, index, href }) {
  const [hov, setHov] = useState(false);
  const on  = () => setHov(true);
  const off = () => setHov(false);
  const col = active ? T.saffron : hov ? T.green : T.textSub;
  return (
    <a
      href={href}
      onClick={onClick}
      onMouseEnter={on} onMouseLeave={off}
      onTouchStart={on} onTouchEnd={off}
      style={{
        width: "100%",
        textAlign: "left",
        padding: "14px 20px",
        background: active
          ? `linear-gradient(90deg, ${T.green}14, transparent)`
          : hov ? `linear-gradient(90deg, ${T.saffron}10, transparent)` : "transparent",
        border: "none",
        borderLeft: active ? `3px solid ${T.saffron}` : hov ? `3px solid ${T.saffron}66` : "3px solid transparent",
        cursor: "pointer",
        fontFamily: T.font,
        fontSize: "1rem",
        fontWeight: active ? 700 : 500,
        color: col,
        transition: "all 0.18s ease",
        animation: `drawerIn 0.2s ease ${index * 0.035}s both`,
        transform: hov && !active ? "translateX(4px)" : "none",
        display: "flex",
        alignItems: "center",
        gap: 12,
        textDecoration: "none",
      }}
    >
      <span style={{
        width: 36, height: 36, borderRadius: 9, flexShrink: 0,
        background: active ? `${T.saffron}18` : hov ? `${T.saffron}10` : `${T.green}0a`,
        border: `1.5px solid ${active ? T.saffron+"44" : hov ? T.saffron+"28" : T.green+"18"}`,
        display: "flex", alignItems: "center", justifyContent: "center",
        transition: "all 0.18s ease",
      }}>
        <Icon size={18} color={col} />
      </span>
      {label}
    </a>
  );
}

/* ── Contact chip (light theme) ────────────────────────────────────────────── */
function ContactChip({ icon, text, href }) {
  const [hov, setHov] = useState(false);
  return (
    <a
      href={href}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "flex", alignItems: "center", gap: 6,
        padding: "5px 11px",
        borderRadius: 20,
        background: hov ? `${T.green}12` : "transparent",
        color: hov ? T.green : T.textSub,
        fontSize: "0.76rem",
        textDecoration: "none",
        fontFamily: T.font,
        border: `1px solid ${hov ? T.green+"44" : T.border}`,
        transition: "all 0.18s ease",
        letterSpacing: "0.1px",
        transform: hov ? "translateY(-1px)" : "none",
        fontWeight: 500,
      }}
    >
      {icon}
      {text}
    </a>
  );
}

/* ── Donate Button ──────────────────────────────────────────────────────────── */
function DonateBtn({ isMobile }) {
  const { t } = useLang();
  const [hov, setHov] = useState(false);
  const [pressed, setPressed] = useState(false);
  return (
    <button
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => { setHov(false); setPressed(false); }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      style={{
        display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
        padding: isMobile ? "10px 0" : "7px 18px",
        width: isMobile ? "100%" : "auto",
        background: hov
          ? `linear-gradient(135deg, #d4301a, ${T.red})`
          : `linear-gradient(135deg, ${T.red}, #a93226)`,
        border: "none",
        borderRadius: 24,
        cursor: "pointer",
        fontFamily: T.font,
        fontSize: "0.82rem",
        fontWeight: 800,
        color: "white",
        letterSpacing: "0.3px",
        transform: pressed ? "scale(0.96)" : hov ? "translateY(-1px) scale(1.02)" : "none",
        boxShadow: hov
          ? `0 5px 18px rgba(192,57,43,0.42)`
          : `0 2px 8px rgba(192,57,43,0.25)`,
        transition: "all 0.18s cubic-bezier(0.34,1.56,0.64,1)",
        animation: hov ? "heartbeat 0.6s ease" : "none",
      }}
    >
      <HeartSVG/>
      {t.donate}
    </button>
  );
}

/* ════════════════════════════════════════════════════════════════════════════
   MAIN NAVBAR
════════════════════════════════════════════════════════════════════════════ */
export default function Navbar() {
  const { lang, setLang, LANG_OPTIONS, t } = useLang();
  const NAV_LINKS = [
    { label: t.nav.home,        Icon: NAV_ICON_MAP[0], href: "#home" },
    { label: t.nav.about,       Icon: NAV_ICON_MAP[1], href: "#aboutus" },
    { label: t.nav.services,    Icon: NAV_ICON_MAP[2], href: "#service" },
    { label: t.nav.initiatives, Icon: NAV_ICON_MAP[3], href: "#initiatives" },
    { label: "सदस्य बना",        Icon: NAV_ICON_MAP[4], href: "#home" },
  ];
  const [active,   setActive]   = useState(0);
  const [open,     setOpen]     = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <>
      <header
        ref={headerRef}
        style={{
          width: "100%",
          position: "sticky",
          top: 0,
          zIndex: 100,
          fontFamily: T.font,
          boxShadow: scrolled
            ? "0 4px 24px rgba(26,122,60,0.14), 0 1px 4px rgba(26,122,60,0.08)"
            : "0 2px 12px rgba(26,122,60,0.07), 0 1px 3px rgba(26,122,60,0.04)",
          transition: "box-shadow 0.3s ease",
        }}
      >
        {/* ── TOP BAR — faint green-white ── */}
        <div style={{ background: T.topBg, borderBottom: `1px solid ${T.border}` }}>
          <div id="navbar-top-grid" style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "0 20px",
            display: "grid",
            gridTemplateColumns: "auto 1fr auto",
            alignItems: "center",
            gap: 16,
            minHeight: 84,
          }}>

            {/* ── Logo with real crest image ── */}
            <a href="#home" id="navbar-brand" style={{ display:"flex", alignItems:"center", gap:12, minWidth:0, textDecoration:"none" }}>
              {/* Real org crest image */}
              <img
                src={logoSrc}
                alt="Khushhal Muashra Trust Crest"
                style={{
                  width: 60, height: 60,
                  borderRadius: "50%",
                  objectFit: "cover",
                  flexShrink: 0,
                  border: `2px solid ${T.gold}88`,
                  boxShadow: `0 2px 10px rgba(201,146,42,0.22), 0 1px 4px rgba(26,122,60,0.1)`,
                  background: "#fff",
                }}
                onError={e => {
                  /* fallback to SVG badge if image fails */
                  e.currentTarget.style.display = "none";
                  e.currentTarget.nextSibling.style.display = "flex";
                }}
              />
              {/* Fallback badge (hidden by default) */}
              <div style={{
                display: "none",
                width: 54, height: 54, borderRadius: "50%",
                background: "radial-gradient(circle at 35% 35%, #d4edda, #c3e6cb)",
                border: `2px solid ${T.gold}88`,
                alignItems: "center", justifyContent: "center",
                flexShrink: 0,
              }}>
                <svg viewBox="0 0 40 40" width="38" height="38" fill="none">
                  <circle cx="20" cy="20" r="19" fill="#e8f5e9"/>
                  <polygon points="20,6 23,15 33,15 25,21 28,31 20,25 12,31 15,21 7,15 17,15" fill="#c9922a" opacity="0.85"/>
                  <circle cx="20" cy="20" r="4" fill="#1a7a3c" opacity="0.7"/>
                </svg>
              </div>
              {/* Name text */}
              <div id="navbar-brand-copy" style={{ minWidth:0 }}>
                <div id="navbar-brand-title" style={{
                  color: T.text,
                  fontWeight: 900,
                  fontSize: "clamp(1.1rem,2.8vw,1.45rem)",
                  lineHeight: 1.2,
                  letterSpacing: "0.1px",
                  whiteSpace: "nowrap",
                  marginBottom: 3,
                }}>
                  {t.brandName}
                </div>
                <div id="navbar-brand-subtitle" style={{
                  color: T.textMuted,
                  fontSize: "clamp(0.65rem,1.4vw,0.78rem)",
                  lineHeight: 1.4,
                  letterSpacing: "0.3px",
                }}>
                  {t.brandSub}
                </div>
              </div>
            </a>

            {/* ── Center: contact chips ── */}
            <div id="navbar-contact-center" style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:6, flexWrap:"wrap" }}>
              <ContactChip icon={<PhoneSVG/>} text="+91 88001 23456" href="tel:+918800123456"/>
              <div style={{ width:1, height:14, background:T.border }}/>
              <ContactChip icon={<MailSVG/>}  text="info@trust.org"  href="mailto:info@trust.org"/>
            </div>

            {/* ── Right: socials + lang + donate + hamburger ── */}
            <div style={{ display:"flex", alignItems:"center", gap:6 }}>
              {/* Socials */}
              <div id="navbar-socials" style={{ display:"flex", gap:5, alignItems:"center" }}>
                <SocialPill icon={<FacebookSVG/>}  label="Facebook"  color="#1877f2"/>
                <SocialPill icon={<InstagramSVG/>} label="Instagram" color="#e1306c"/>
                <SocialPill icon={<TwitterSVG/>}   label="Twitter"   color="#1da1f2"/>
                <SocialPill icon={<YoutubeSVG/>}   label="YouTube"   color="#ff0000"/>
              </div>

              <div style={{ width:1, height:20, background:T.border, margin:"0 2px" }}/>

              {/* Language selector — no flag, clean dropdown */}
              <label htmlFor="site-language" className="sr-only">Language</label>
              <select
                id="site-language"
                value={lang}
                onChange={(event) => setLang(event.target.value)}
                aria-label="Select language"
                style={{
                  height: 34,
                  maxWidth: 100,
                  padding: "0 8px",
                  borderRadius: 8,
                  border: `1px solid ${T.border}`,
                  background: T.white,
                  color: T.textSub,
                  fontFamily: T.font,
                  fontSize: "0.82rem",
                  cursor: "pointer",
                  outline: "none",
                }}
              >
                {LANG_OPTIONS.map((option) => (
                  <option key={option.code} value={option.code}>
                    {option.label}
                  </option>
                ))}
              </select>

              <div id="navbar-donate"><DonateBtn/></div>

              {/* Hamburger */}
              <button
                onClick={() => setOpen(o=>!o)}
                id="hamburger-btn"
                aria-label="Toggle menu"
                aria-expanded={open}
                aria-controls="mobile-drawer"
                style={{
                  alignItems: "center",
                  justifyContent: "center",
                  width: 42, height: 42,
                  borderRadius: 10,
                  background: open ? `${T.green}14` : `${T.green}08`,
                  border: `1.5px solid ${open ? T.green+"44" : T.border}`,
                  color: T.green,
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  flexShrink: 0,
                  boxShadow: open ? `0 2px 10px ${T.green}22` : "none",
                  padding: 0,
                }}
              >
                {open ? <CloseSVG/> : <MenuSVG/>}
              </button>
            </div>
          </div>
        </div>

        {/* ── NAV BAR — white with subtle bottom border ── */}
        <nav style={{
          background: T.navBg,
          borderBottom: `1.5px solid ${T.border}`,
        }} id="desktop-nav">
          <div style={{
            maxWidth: 1200, margin: "0 auto", padding: "0 20px",
            display: "flex", justifyContent: "center", gap: 2,
            overflowX: "auto", WebkitOverflowScrolling: "touch",
          }}>
            {NAV_LINKS.map((link, i) => (
              <NavLink
                key={i}
                label={link.label}
                Icon={link.Icon}
                active={active === i}
                href={link.href}
                onClick={() => setActive(i)}
              />
            ))}
          </div>
        </nav>

        {/* ── MOBILE DRAWER ── */}
        <div
          id="mobile-drawer"
          style={{
            background: T.white,
            borderTop: `1px solid ${T.border}`,
            overflow: "hidden",
            maxHeight: open ? "620px" : 0,
            opacity: open ? 1 : 0,
            transition: "max-height 0.35s cubic-bezier(0.4,0,0.2,1), opacity 0.25s ease",
            boxShadow: open ? "0 8px 24px rgba(26,122,60,0.08)" : "none",
          }}
        >
          {/* Mobile contact panel — faint green tint */}
          <div style={{ background: "#f0f7f1", padding: "14px 18px 12px", borderBottom: `1px solid ${T.border}` }}>
            {/* Contact row */}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:10 }}>
              <a href="tel:+918800123456" style={{
                display:"flex", alignItems:"center", gap:8,
                padding:"9px 12px", borderRadius:8,
                background: T.white,
                border: `1px solid ${T.border}`,
                color: T.textSub, textDecoration:"none", fontFamily:T.font, fontSize:"0.78rem",
              }}>
                <span style={{ color:T.green, flexShrink:0 }}><PhoneSVG/></span>
                <span>+91 88001 23456</span>
              </a>
              <a href="mailto:info@trust.org" style={{
                display:"flex", alignItems:"center", gap:8,
                padding:"9px 12px", borderRadius:8,
                background: T.white,
                border: `1px solid ${T.border}`,
                color: T.textSub, textDecoration:"none", fontFamily:T.font, fontSize:"0.78rem",
              }}>
                <span style={{ color:"#4b7ec4", flexShrink:0 }}><MailSVG/></span>
                <span>info@trust.org</span>
              </a>
            </div>

            {/* Social row */}
            <div id="mobile-socials" style={{ display:"flex", gap:8, marginBottom:10 }}>
              {[
                { icon:<FacebookSVG/>,  color:"#1877f2", label:"fb" },
                { icon:<InstagramSVG/>, color:"#e1306c", label:"ig" },
                { icon:<TwitterSVG/>,   color:"#1da1f2", label:"tw" },
                { icon:<YoutubeSVG/>,   color:"#ff0000", label:"yt" },
              ].map((s,i) => (
                <button key={i} aria-label={s.label} style={{
                  flex:1, height:34, borderRadius:8,
                  background: `${s.color}18`,
                  color: s.color,
                  border: `1px solid ${s.color}30`,
                  display:"flex", alignItems:"center", justifyContent:"center",
                  cursor:"pointer",
                }}>
                  {s.icon}
                </button>
              ))}
            </div>

            {/* Donate button */}
            <DonateBtn isMobile/>
          </div>

          {/* Mobile nav links */}
          <div style={{ display:"flex", flexDirection:"column", padding:"4px 0 8px" }}>
            {NAV_LINKS.map((link, i) => (
              <DrawerLink
                key={i}
                label={link.label}
                Icon={link.Icon}
                active={active === i}
                index={i}
                href={link.href}
                onClick={() => { setActive(i); setOpen(false); }}
              />
            ))}
          </div>
        </div>
      </header>

      <style>{`
        #hamburger-btn { display: none; }

        @media (max-width: 767px) {
          #hamburger-btn { display: flex !important; }
          #desktop-nav   { display: none !important; }
          #navbar-top-grid {
            grid-template-columns: minmax(0, 1fr) auto !important;
            gap: 8px !important;
            padding: 0 12px !important;
          }
          #navbar-brand { gap: 8px !important; }
          #navbar-socials, #navbar-donate { display: none !important; }
          #navbar-contact-center { display: none !important; }
          #mobile-socials { display: flex !important; }
          #navbar-top-grid { min-height: 72px !important; }
        }

        @media (min-width: 768px) {
          #mobile-socials { display: none !important; }
          #hamburger-btn  { display: none !important; }
        }

        @media (min-width: 768px) and (max-width: 960px) {
          #navbar-top-grid {
            gap: 8px !important;
            padding: 0 14px !important;
            grid-template-columns: minmax(0, 1fr) auto !important;
          }
          #navbar-contact-center { display: none !important; }
        }

        @keyframes drawerIn {
          from { opacity:0; transform:translateX(-8px); }
          to   { opacity:1; transform:translateX(0); }
        }
        @keyframes heartbeat {
          0%,100% { transform: translateY(-1px) scale(1.02); }
          40%      { transform: translateY(-1px) scale(1.07); }
          60%      { transform: translateY(-1px) scale(1.02); }
        }

        header * { box-sizing: border-box; }
        header a  { text-decoration: none; }

        @media (max-width: 380px) {
          #navbar-top-grid { padding: 0 8px !important; min-height: 68px !important; }
          #navbar-brand-title { font-size: 1.0rem !important; }
          #navbar-brand-subtitle { font-size: 0.65rem !important; }
        }
      `}</style>
    </>
  );
}