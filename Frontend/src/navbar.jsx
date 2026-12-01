import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useLang } from "./useLang";
import logoSrc from "./assets/Kushhal Muashra NGO Crest (1).png";

/* ── Design tokens ─────────────────────────────────────────────────────────── */
const T = {
  navy:      "#0d2236",
  navyMid:   "#14324f",
  green:     "#1a7a3c",
  greenMid:  "#1e8f46",
  saffron:   "#e87722",
  saffSoft:  "#fff8f2",
  gold:      "#c9922a",
  red:       "#c0392b",
  white:     "#ffffff",
  offWhite:  "#f8faf8",
  border:    "#e4e9e0",
  text:      "#1e2d20",
  textSub:   "#4a6a4d",
  textMuted: "#7a9480",
  topBg:     "#f4f8f4",
  navBg:     "#ffffff",
  font:      "'Noto Sans Devanagari','Noto Sans','Segoe UI',system-ui,sans-serif",
};

/* ── SVG Icons ─────────────────────────────────────────────────────────────── */
const HomeIcon      = ({ size=18, color="currentColor" }) => <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>;
const AboutIcon     = ({ size=18, color="currentColor" }) => <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>;
const ServiceIcon   = ({ size=18, color="currentColor" }) => <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>;
const InitiativeIcon= ({ size=18, color="currentColor" }) => <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M20 7H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2zm-8 9c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zM3 6h18V4H3v2z"/></svg>;
const MemberIcon    = ({ size=18, color="currentColor" }) => <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>;
const CloseSVG      = () => <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>;
const MenuSVG       = () => <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="6" y1="12" x2="21" y2="12"/><line x1="9" y1="18" x2="21" y2="18"/></svg>;
const HeartSVG      = () => <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>;
const PhoneSVG      = () => <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>;
const MailSVG       = () => <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>;
const FacebookSVG   = () => <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>;
const InstagramSVG  = () => <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.7" fill="currentColor" stroke="none"/></svg>;
const YoutubeSVG    = () => <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.96-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon fill="white" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/></svg>;
const TwitterSVG    = () => <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>;

const NAV_ICON_MAP = [HomeIcon, AboutIcon, ServiceIcon, InitiativeIcon, MemberIcon];

/* ── Social Pill ───────────────────────────────────────────────────────────── */
function SocialPill({ icon, label, color }) {
  const [hov, setHov] = useState(false);
  return (
    <button aria-label={label}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        width:30, height:30, borderRadius:"50%",
        background: hov ? color : "rgba(26,122,60,0.07)",
        border: `1.5px solid ${hov ? color : "rgba(26,122,60,0.18)"}`,
        color: hov ? "white" : T.textSub,
        display:"flex", alignItems:"center", justifyContent:"center",
        cursor:"pointer", transform: hov ? "translateY(-2px) scale(1.08)" : "none",
        boxShadow: hov ? `0 4px 12px ${color}44` : "none",
        transition:"all 0.2s cubic-bezier(0.34,1.56,0.64,1)",
      }}
    >{icon}</button>
  );
}

/* ── Nav Link (desktop) ────────────────────────────────────────────────────── */
function NavLink({ label, Icon, active, onClick, href }) {
  const [hov, setHov] = useState(false);
  const col = active ? T.green : hov ? T.saffron : T.textSub;
  return (
    <a href={href} onClick={onClick}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        position:"relative", padding:"16px 14px",
        background: active ? `${T.green}12` : hov ? `${T.saffron}10` : "none",
        border:"none", borderRadius:8, cursor:"pointer",
        fontFamily:T.font, fontSize:"0.9rem", fontWeight: active ? 800 : 600,
        color:col, letterSpacing:"0.1px",
        transition:"color 0.18s ease, background 0.18s ease, transform 0.18s ease",
        whiteSpace:"nowrap", display:"flex", alignItems:"center", gap:5,
        transform: hov && !active ? "translateY(-1px)" : "none", textDecoration:"none",
      }}
    >
      <Icon size={16} color={col}/>{label}
      <span style={{
        position:"absolute", bottom:8,
        left: active ? "10%" : hov ? "10%" : "50%",
        right: active ? "10%" : hov ? "10%" : "50%",
        height:2.5, background: active ? T.green : T.saffron, borderRadius:2,
        transition:"left 0.22s cubic-bezier(0.4,0,0.2,1), right 0.22s cubic-bezier(0.4,0,0.2,1), opacity 0.18s",
        opacity: active || hov ? 1 : 0,
      }}/>
    </a>
  );
}

/* ── Drawer Link (mobile) ──────────────────────────────────────────────────── */
function DrawerLink({ label, Icon, active, onClick, index, href }) {
  const [hov, setHov] = useState(false);
  const on = () => setHov(true), off = () => setHov(false);
  const col = active ? T.saffron : hov ? T.green : T.textSub;
  return (
    <a href={href} onClick={onClick}
      onMouseEnter={on} onMouseLeave={off} onTouchStart={on} onTouchEnd={off}
      style={{
        width:"100%", textAlign:"left", padding:"13px 18px",
        background: active ? `linear-gradient(90deg,${T.green}14,transparent)` : hov ? `linear-gradient(90deg,${T.saffron}10,transparent)` : "transparent",
        border:"none", borderLeft: active ? `3px solid ${T.saffron}` : hov ? `3px solid ${T.saffron}66` : "3px solid transparent",
        cursor:"pointer", fontFamily:T.font, fontSize:"0.97rem", fontWeight: active ? 700 : 500,
        color:col, transition:"all 0.18s ease",
        animation:`drawerIn 0.2s ease ${index*0.035}s both`,
        transform: hov && !active ? "translateX(4px)" : "none",
        display:"flex", alignItems:"center", gap:12, textDecoration:"none",
      }}
    >
      <span style={{
        width:34, height:34, borderRadius:8, flexShrink:0,
        background: active ? `${T.saffron}18` : hov ? `${T.saffron}10` : `${T.green}0a`,
        border:`1.5px solid ${active ? T.saffron+"44" : hov ? T.saffron+"28" : T.green+"18"}`,
        display:"flex", alignItems:"center", justifyContent:"center", transition:"all 0.18s ease",
      }}>
        <Icon size={17} color={col}/>
      </span>
      {label}
    </a>
  );
}

/* ── Contact Chip ──────────────────────────────────────────────────────────── */
function ContactChip({ icon, text, href }) {
  const [hov, setHov] = useState(false);
  return (
    <a href={href}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        display:"flex", alignItems:"center", gap:5, padding:"5px 10px", borderRadius:20,
        background: hov ? `${T.green}12` : "transparent",
        color: hov ? T.green : T.textSub, fontSize:"0.74rem", textDecoration:"none",
        fontFamily:T.font, border:`1px solid ${hov ? T.green+"44" : T.border}`,
        transition:"all 0.18s ease", letterSpacing:"0.1px",
        transform: hov ? "translateY(-1px)" : "none", fontWeight:500,
      }}
    >{icon}{text}</a>
  );
}

/* ── Donate Button ─────────────────────────────────────────────────────────── */
function DonateBtn({ isMobile }) {
  const { t } = useLang();
  const [hov, setHov] = useState(false);
  return (
    <button
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        display:"flex", alignItems:"center", justifyContent:"center", gap:6,
        padding: isMobile ? "10px 0" : "7px 16px",
        width: isMobile ? "100%" : "auto",
        background: hov
          ? `linear-gradient(135deg,#d4301a,${T.red})`
          : `linear-gradient(135deg,${T.red},#a93226)`,
        border:"none", borderRadius:24, cursor:"pointer",
        fontFamily:T.font, fontSize:"0.8rem", fontWeight:800, color:"white",
        transform: hov ? "translateY(-1px) scale(1.02)" : "none",
        boxShadow: hov ? `0 5px 18px rgba(192,57,43,0.42)` : `0 2px 8px rgba(192,57,43,0.25)`,
        transition:"all 0.18s cubic-bezier(0.34,1.56,0.64,1)",
        whiteSpace:"nowrap",
      }}
    >
      <HeartSVG/>{t.donate}
    </button>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   MEMBER POPUP FORM
═══════════════════════════════════════════════════════════════════════════ */
function MemberModal({ open, onClose, lang }) {
  const [form, setForm] = useState({ name:"", phone:"", email:"", city:"", type:"individual", message:"" });
  const [submitted, setSubmitted] = useState(false);
  const overlayRef = useRef(null);

  // close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = e => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  // prevent body scroll when open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const mr = lang === "mr";

  const labels = {
    title:   mr ? "सदस्य बना" : "Become a Member",
    sub:     mr ? "खुशहाल मुआशरा ट्रस्टसह सामील व्हा" : "Join Khushhal Muashra Trust",
    name:    mr ? "पूर्ण नाव *" : "Full Name *",
    phone:   mr ? "मोबाइल नंबर *" : "Mobile Number *",
    email:   mr ? "ईमेल" : "Email (Optional)",
    city:    mr ? "शहर / जिल्हा *" : "City / District *",
    type:    mr ? "सदस्यत्व प्रकार" : "Membership Type",
    msg:     mr ? "संदेश (ऐच्छिक)" : "Message (Optional)",
    submit:  mr ? "अर्ज सादर करा" : "Submit Application",
    success: mr ? "धन्यवाद! आम्ही लवकरच संपर्क करू." : "Thank you! We'll contact you soon.",
    types:   [
      { v:"individual", l: mr ? "वैयक्तिक" : "Individual" },
      { v:"family",     l: mr ? "कुटुंब"   : "Family" },
      { v:"corporate",  l: mr ? "संस्था"   : "Corporate / NGO" },
      { v:"volunteer",  l: mr ? "स्वयंसेवक": "Volunteer" },
    ],
  };

  const inp = (field, props={}) => ({
    value: form[field],
    onChange: e => setForm(f => ({...f, [field]: e.target.value})),
    style: {
      width:"100%", padding:"10px 13px", borderRadius:8,
      border: `1.5px solid ${T.border}`, background:"#fafafa",
      fontFamily:T.font, fontSize:"0.88rem", color:T.text,
      outline:"none", boxSizing:"border-box",
      transition:"border-color 0.15s",
    },
    onFocus: e => { e.target.style.borderColor = T.green; e.target.style.background="#fff"; },
    onBlur:  e => { e.target.style.borderColor = T.border; e.target.style.background="#fafafa"; },
    ...props,
  });

  const handleSubmit = e => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (!open) return null;

  return createPortal(
    <div
      ref={overlayRef}
      onClick={e => { if (e.target === overlayRef.current) onClose(); }}
      style={{
        position:"fixed", inset:0, zIndex:9999,
        background:"rgba(13,34,54,0.55)",
        backdropFilter:"blur(3px)",
        display:"flex", alignItems:"center", justifyContent:"center",
        padding:"16px",
        animation:"fadeOverlay 0.2s ease",
      }}
    >
      <div style={{
        background:"#fff", borderRadius:16, width:"100%", maxWidth:480,
        maxHeight:"90vh", overflowY:"auto", boxShadow:"0 24px 60px rgba(13,34,54,0.22)",
        animation:"popModal 0.25s cubic-bezier(0.34,1.56,0.64,1)",
        fontFamily:T.font,
      }}>

        {/* Header */}
        <div style={{
          background:`linear-gradient(135deg,${T.green},#15693a)`,
          borderRadius:"16px 16px 0 0", padding:"22px 24px 18px",
          display:"flex", alignItems:"flex-start", justifyContent:"space-between",
        }}>
          <div>
            <div style={{ fontSize:"1.25rem", fontWeight:900, color:"#fff", marginBottom:4 }}>
              🤝 {labels.title}
            </div>
            <div style={{ fontSize:"0.78rem", color:"rgba(255,255,255,0.8)" }}>
              {labels.sub}
            </div>
          </div>
          <button onClick={onClose} style={{
            background:"rgba(255,255,255,0.15)", border:"none", borderRadius:8,
            color:"#fff", width:34, height:34, cursor:"pointer",
            display:"flex", alignItems:"center", justifyContent:"center",
            flexShrink:0, marginLeft:12,
          }}>
            <CloseSVG/>
          </button>
        </div>

        {/* Body */}
        <div style={{ padding:"20px 24px 24px" }}>
          {submitted ? (
            <div style={{
              textAlign:"center", padding:"32px 16px",
              color:T.green, fontWeight:700, fontSize:"1rem",
            }}>
              <div style={{ fontSize:"2.5rem", marginBottom:12 }}>✅</div>
              {labels.success}
            </div>
          ) : (
            <form onSubmit={handleSubmit}>

              {/* Name */}
              <div style={{ marginBottom:14 }}>
                <label style={{ display:"block", fontSize:"0.78rem", fontWeight:700, color:T.textSub, marginBottom:5 }}>
                  {labels.name}
                </label>
                <input {...inp("name")} placeholder={mr ? "आपले पूर्ण नाव" : "Enter your full name"} required/>
              </div>

              {/* Phone */}
              <div style={{ marginBottom:14 }}>
                <label style={{ display:"block", fontSize:"0.78rem", fontWeight:700, color:T.textSub, marginBottom:5 }}>
                  {labels.phone}
                </label>
                <input {...inp("phone")} type="tel" placeholder="+91 XXXXX XXXXX" required/>
              </div>

              {/* Email */}
              <div style={{ marginBottom:14 }}>
                <label style={{ display:"block", fontSize:"0.78rem", fontWeight:700, color:T.textSub, marginBottom:5 }}>
                  {labels.email}
                </label>
                <input {...inp("email")} type="email" placeholder={mr ? "ईमेल पत्ता" : "your@email.com"}/>
              </div>

              {/* City + Type in a row */}
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:14 }}>
                <div>
                  <label style={{ display:"block", fontSize:"0.78rem", fontWeight:700, color:T.textSub, marginBottom:5 }}>
                    {labels.city}
                  </label>
                  <input {...inp("city")} placeholder={mr ? "शहर" : "City"} required/>
                </div>
                <div>
                  <label style={{ display:"block", fontSize:"0.78rem", fontWeight:700, color:T.textSub, marginBottom:5 }}>
                    {labels.type}
                  </label>
                  <select
                    value={form.type}
                    onChange={e => setForm(f=>({...f, type:e.target.value}))}
                    style={{
                      width:"100%", padding:"10px 10px", borderRadius:8,
                      border:`1.5px solid ${T.border}`, background:"#fafafa",
                      fontFamily:T.font, fontSize:"0.84rem", color:T.text,
                      outline:"none", boxSizing:"border-box", cursor:"pointer",
                    }}
                  >
                    {labels.types.map(t => <option key={t.v} value={t.v}>{t.l}</option>)}
                  </select>
                </div>
              </div>

              {/* Message */}
              <div style={{ marginBottom:20 }}>
                <label style={{ display:"block", fontSize:"0.78rem", fontWeight:700, color:T.textSub, marginBottom:5 }}>
                  {labels.msg}
                </label>
                <textarea
                  {...inp("message")}
                  rows={3}
                  placeholder={mr ? "काही सांगायचे आहे का?" : "Any message for us?"}
                  style={{
                    ...inp("message").style,
                    resize:"vertical", minHeight:72,
                  }}
                  onFocus={e => { e.target.style.borderColor=T.green; e.target.style.background="#fff"; }}
                  onBlur ={e => { e.target.style.borderColor=T.border; e.target.style.background="#fafafa"; }}
                />
              </div>

              {/* Submit */}
              <button type="submit" style={{
                width:"100%", padding:"12px", borderRadius:24,
                background:`linear-gradient(135deg,${T.green},#15693a)`,
                border:"none", color:"#fff", fontFamily:T.font,
                fontSize:"0.95rem", fontWeight:800, cursor:"pointer",
                boxShadow:`0 4px 16px ${T.green}44`,
                transition:"transform 0.15s, box-shadow 0.15s",
              }}
                onMouseEnter={e=>{ e.target.style.transform="translateY(-1px)"; e.target.style.boxShadow=`0 8px 24px ${T.green}55`; }}
                onMouseLeave={e=>{ e.target.style.transform="none"; e.target.style.boxShadow=`0 4px 16px ${T.green}44`; }}
              >
                {labels.submit} →
              </button>

              {/* Privacy note */}
              <p style={{ textAlign:"center", fontSize:"0.7rem", color:T.textMuted, marginTop:12, marginBottom:0 }}>
                {mr ? "आपली माहिती सुरक्षित आहे." : "Your information is safe with us."}
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  , document.body);
}

/* ═══════════════════════════════════════════════════════════════════════════
   MAIN NAVBAR
═══════════════════════════════════════════════════════════════════════════ */
export default function Navbar() {
  const { lang, setLang, LANG_OPTIONS, t } = useLang();

  const [memberOpen, setMemberOpen] = useState(false);

  const NAV_LINKS = [
    { label: t.nav.home,        Icon: NAV_ICON_MAP[0], href:"#home" },
    { label: t.nav.about,       Icon: NAV_ICON_MAP[1], href:"#aboutus" },
    { label: t.nav.services,    Icon: NAV_ICON_MAP[2], href:"#service" },
    { label: t.nav.initiatives, Icon: NAV_ICON_MAP[3], href:"#initiatives" },
    { label: t.nav.member,      Icon: NAV_ICON_MAP[4], href:"#", isModal:true },
  ];

  const [active,   setActive]   = useState(0);
  const [open,     setOpen]     = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll  = () => setScrolled(window.scrollY > 8);
    const onResize  = () => { if (window.innerWidth >= 768) setOpen(false); };
    window.addEventListener("scroll", onScroll, { passive:true });
    window.addEventListener("resize", onResize);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onResize); };
  }, []);

  return (
    <>
      {/* Member Modal */}
      <MemberModal open={memberOpen} onClose={() => setMemberOpen(false)} lang={lang}/>

      <header style={{
        width:"100%", position:"sticky", top:0, zIndex:100,
        fontFamily:T.font,
        boxShadow: scrolled
          ? "0 4px 24px rgba(26,122,60,0.14), 0 1px 4px rgba(26,122,60,0.08)"
          : "0 2px 12px rgba(26,122,60,0.07)",
        transition:"box-shadow 0.3s ease",
      }}>

        {/* ── TOP BAR ── */}
        <div style={{ background:T.topBg, borderBottom:`1px solid ${T.border}` }}>
          <div style={{
            maxWidth:1200, margin:"0 auto", padding:"0 16px",
            display:"flex", alignItems:"center", justifyContent:"space-between",
            gap:12, minHeight:76, flexWrap:"nowrap",
          }}>

            {/* Logo */}
            <a href="#home" style={{ display:"flex", alignItems:"center", gap:10, textDecoration:"none", flexShrink:0 }}>
              <img
                src={logoSrc}
                alt="Khushhal Muashra Trust Crest"
                style={{
                  width:54, height:54, borderRadius:"50%", objectFit:"cover",
                  border:`2px solid ${T.gold}88`,
                  boxShadow:`0 2px 10px rgba(201,146,42,0.22)`, background:"#fff",
                  flexShrink:0,
                }}
                onError={e => { e.currentTarget.style.display="none"; }}
              />
              <div>
                <div style={{
                  color:T.text, fontWeight:900,
                  fontSize:"clamp(0.95rem,2.4vw,1.35rem)",
                  lineHeight:1.2, letterSpacing:"0.1px", whiteSpace:"nowrap",
                }}>
                  {t.brandName}
                </div>
                <div style={{
                  color:T.textMuted,
                  fontSize:"clamp(0.6rem,1.1vw,0.74rem)",
                  letterSpacing:"0.3px",
                }}>
                  {t.brandSub}
                </div>
              </div>
            </a>

            {/* Center: contact chips — hidden below 900px */}
            <div className="nav-contact" style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:6, flexShrink:1, minWidth:0 }}>
              <ContactChip icon={<PhoneSVG/>} text="+91 88001 23456" href="tel:+918800123456"/>
              <div style={{ width:1, height:14, background:T.border }}/>
              <ContactChip icon={<MailSVG/>}  text="info@trust.org"  href="mailto:info@trust.org"/>
            </div>

            {/* Right cluster */}
            <div style={{ display:"flex", alignItems:"center", gap:6, flexShrink:0 }}>

              {/* Socials — hidden below 900px */}
              <div className="nav-socials" style={{ display:"flex", gap:4, alignItems:"center" }}>
                <SocialPill icon={<FacebookSVG/>}  label="Facebook"  color="#1877f2"/>
                <SocialPill icon={<InstagramSVG/>} label="Instagram" color="#e1306c"/>
                <SocialPill icon={<TwitterSVG/>}   label="Twitter"   color="#1da1f2"/>
                <SocialPill icon={<YoutubeSVG/>}   label="YouTube"   color="#ff0000"/>
              </div>

              <div className="nav-socials" style={{ width:1, height:20, background:T.border, margin:"0 2px" }}/>

              {/* Language selector */}
              <select
                value={lang}
                onChange={e => setLang(e.target.value)}
                aria-label="Select language"
                style={{
                  height:32, padding:"0 7px", borderRadius:7,
                  border:`1px solid ${T.border}`, background:T.white,
                  color:T.textSub, fontFamily:T.font, fontSize:"0.78rem",
                  cursor:"pointer", outline:"none", maxWidth:90,
                }}
              >
                {LANG_OPTIONS.map(o => (
                  <option key={o.code} value={o.code}>{o.label}</option>
                ))}
              </select>

              {/* Donate */}
              <div className="nav-donate"><DonateBtn/></div>

              {/* Hamburger */}
              <button
                onClick={() => setOpen(o=>!o)}
                className="hamburger-btn"
                aria-label="Toggle menu"
                aria-expanded={open}
                style={{
                  display:"none",
                  alignItems:"center", justifyContent:"center",
                  width:40, height:40, borderRadius:9,
                  background: open ? `${T.green}14` : `${T.green}08`,
                  border:`1.5px solid ${open ? T.green+"44" : T.border}`,
                  color:T.green, cursor:"pointer",
                  transition:"all 0.2s ease", padding:0, flexShrink:0,
                }}
              >
                {open ? <CloseSVG/> : <MenuSVG/>}
              </button>
            </div>
          </div>
        </div>

        {/* ── NAV BAR (desktop) ── */}
        <nav className="desktop-nav" style={{ background:T.navBg, borderBottom:`1.5px solid ${T.border}` }}>
          <div style={{
            maxWidth:1200, margin:"0 auto", padding:"0 16px",
            display:"flex", justifyContent:"center", gap:2,
          }}>
            {NAV_LINKS.map((link, i) => (
              <NavLink
                key={i} label={link.label} Icon={link.Icon}
                active={active === i} href={link.href}
                onClick={e => {
                  if (link.isModal) { e.preventDefault(); setMemberOpen(true); }
                  setActive(i);
                }}
              />
            ))}
          </div>
        </nav>

        {/* ── MOBILE DRAWER ── */}
        <div style={{
          background:T.white, borderTop:`1px solid ${T.border}`,
          overflow:"hidden",
          maxHeight: open ? "640px" : 0,
          opacity: open ? 1 : 0,
          transition:"max-height 0.35s cubic-bezier(0.4,0,0.2,1), opacity 0.25s ease",
          boxShadow: open ? "0 8px 24px rgba(26,122,60,0.08)" : "none",
        }}>
          {/* Mobile contact panel */}
          <div style={{ background:"#f0f7f1", padding:"12px 16px 10px", borderBottom:`1px solid ${T.border}` }}>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:10 }}>
              {[
                { href:"tel:+918800123456", icon:<PhoneSVG/>, text:"+91 88001 23456", c:T.green },
                { href:"mailto:info@trust.org", icon:<MailSVG/>, text:"info@trust.org", c:"#4b7ec4" },
              ].map((it,i) => (
                <a key={i} href={it.href} style={{
                  display:"flex", alignItems:"center", gap:7,
                  padding:"8px 10px", borderRadius:8, background:T.white,
                  border:`1px solid ${T.border}`, color:T.textSub,
                  textDecoration:"none", fontFamily:T.font, fontSize:"0.74rem",
                }}>
                  <span style={{ color:it.c, flexShrink:0 }}>{it.icon}</span>
                  <span style={{ overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{it.text}</span>
                </a>
              ))}
            </div>
            <div style={{ display:"flex", gap:8, marginBottom:10 }}>
              {[
                { icon:<FacebookSVG/>,  color:"#1877f2" },
                { icon:<InstagramSVG/>, color:"#e1306c" },
                { icon:<TwitterSVG/>,   color:"#1da1f2" },
                { icon:<YoutubeSVG/>,   color:"#ff0000" },
              ].map((s,i) => (
                <button key={i} style={{
                  flex:1, height:32, borderRadius:7,
                  background:`${s.color}18`, color:s.color,
                  border:`1px solid ${s.color}30`,
                  display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer",
                }}>{s.icon}</button>
              ))}
            </div>
            <DonateBtn isMobile/>
          </div>

          {/* Mobile nav links */}
          <div style={{ display:"flex", flexDirection:"column", padding:"4px 0 8px" }}>
            {NAV_LINKS.map((link, i) => (
              <DrawerLink
                key={i} label={link.label} Icon={link.Icon}
                active={active===i} index={i} href={link.href}
                onClick={e => {
                  if (link.isModal) { e.preventDefault(); setOpen(false); setMemberOpen(true); }
                  setActive(i); setOpen(false);
                }}
              />
            ))}
          </div>
        </div>
      </header>

      <style>{`
        * { box-sizing: border-box; }

        /* Hamburger hidden on desktop */
        .hamburger-btn { display: none !important; }

        /* ── Mobile ≤ 767px ── */
        @media (max-width: 767px) {
          .hamburger-btn  { display: flex !important; }
          .desktop-nav    { display: none !important; }
          .nav-socials    { display: none !important; }
          .nav-contact    { display: none !important; }
          .nav-donate     { display: none !important; }
        }

        /* ── Tablet 768–899px: hide contact + socials ── */
        @media (min-width: 768px) and (max-width: 899px) {
          .nav-contact  { display: none !important; }
          .nav-socials  { display: none !important; }
        }

        /* ── Tablet 768–1024px: smaller nav links ── */
        @media (min-width: 768px) and (max-width: 1024px) {
          .desktop-nav a { font-size: 0.82rem !important; padding: 14px 10px !important; gap: 4px !important; }
        }

        @keyframes drawerIn {
          from { opacity:0; transform:translateX(-8px); }
          to   { opacity:1; transform:translateX(0); }
        }
        @keyframes fadeOverlay {
          from { opacity:0; }
          to   { opacity:1; }
        }
        @keyframes popModal {
          from { opacity:0; transform: scale(0.93) translateY(12px); }
          to   { opacity:1; transform: scale(1) translateY(0); }
        }

        header a { text-decoration: none; }

        @media (max-width: 380px) {
          header { font-size: 0.9rem; }
        }
      `}</style>
    </>
  );
}