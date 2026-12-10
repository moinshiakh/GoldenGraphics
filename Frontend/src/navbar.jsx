import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { useLang } from "./useLang";
import logoSrc from "./assets/logo.jpeg";

/* ── Design tokens ──────────────────────────────────────────────────────── */
const T = {
  navy:      "#0d2236",
  green:     "#1a5c2e",   /* dark green nav bar */
  greenDk:   "#143f20",
  gold:      "#c9922a",
  goldLt:    "#f0c060",
  saffron:   "#e87722",
  red:       "#c0392b",
  white:     "#ffffff",
  border:    "#dde8dd",
  text:      "#1e2d20",
  textSub:   "#4a6a4d",
  textMuted: "#7a9480",
  topBg:     "#ffffff",
  font:      "var(--site-font)",
};

/* ── Member roles ───────────────────────────────────────────────────────── */
const MEMBER_ROLES = [
  { key:"karyakari", icon:"🏛️", label:"कार्यकारी मंडळ", labelEn:"Karyakari Mandal",
    desc:"कार्यकारी मंडळ ट्रस्टचे धोरण ठरवते व मुख्य निर्णय घेते.",
    descEn:"The executive committee sets Trust policy and takes key decisions.",
    color:"#0d2236", soft:"#e8eef5" },
  { key:"sallagar",  icon:"🤝", label:"सल्लागार",        labelEn:"Sallagar",
    desc:"सल्लागार ट्रस्टला तज्ञ मार्गदर्शन व सल्ला प्रदान करतात.",
    descEn:"Advisors provide expert guidance and counsel to the Trust.",
    color:"#7a5c1e", soft:"#fdf5e6" },
  { key:"volunteer", icon:"🙌", label:"स्वयंसेवक",       labelEn:"Volunteer",
    desc:"स्वयंसेवक विविध उपक्रमांमध्ये सक्रियपणे सहभागी होतात.",
    descEn:"Volunteers actively participate in various Trust initiatives.",
    color:"#1a5c2e", soft:"#e8f5ee" },
  { key:"sadasya",   icon:"👤", label:"सदस्य (सभासद)",   labelEn:"Sadasya (Sabhasad)",
    desc:"सभासद ट्रस्टचे सामान्य सदस्य असून कार्यक्रमांत भाग घेतात.",
    descEn:"General members who support and participate in Trust programmes.",
    color:"#c0392b", soft:"#fdecea" },
];

/* ── SVG Icons ──────────────────────────────────────────────────────────── */
const HomeIcon = ({ size=20, color="currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
  </svg>
);
const AboutIcon = ({ size=20, color="currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
  </svg>
);
const ServiceIcon = ({ size=20, color="currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M2 6h20v2H2zm2 5h16v2H4zm3 5h10v2H7z"/>
  </svg>
);
const InitiativeIcon = ({ size=20, color="currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z"/>
  </svg>
);
const MemberIcon = ({ size=20, color="currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
  </svg>
);
const CloseSVG = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);
const MenuSVG = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="3" y1="6" x2="21" y2="6"/><line x1="6" y1="12" x2="21" y2="12"/><line x1="9" y1="18" x2="21" y2="18"/>
  </svg>
);
const HeartSVG = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
);
const PhoneSVG = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);
const MailSVG = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
);
const FacebookSVG = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);
const InstagramSVG = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="2" width="20" height="20" rx="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="0.7" fill="currentColor" stroke="none"/>
  </svg>
);
const YoutubeSVG = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.96-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
    <polygon fill="white" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/>
  </svg>
);
const WhatsAppSVG = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
  </svg>
);
const ChevronDown = ({ size=13 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round">
    <polyline points="6 9 12 15 18 9"/>
  </svg>
);

const NAV_ITEMS = [
  { icon: HomeIcon,        hashKey: "home" },
  { icon: AboutIcon,       hashKey: "aboutus" },
  { icon: ServiceIcon,     hashKey: "service" },
  { icon: InitiativeIcon,  hashKey: "initiatives" },
  { icon: MemberIcon,      hashKey: null, isMember: true },
];

/* ═══════════════════════════════════════════════════════════════════════════
   MEMBER MODAL
═══════════════════════════════════════════════════════════════════════════ */
function MemberModal({ open, role, onClose, lang }) {
  const [form, setForm] = useState({ name:"", phone:"", email:"", city:"", message:"" });
  const [submitted, setSubmitted] = useState(false);
  const overlayRef = useRef(null);
  const mr = lang === "mr";

  useEffect(() => {
    if (!open) { setSubmitted(false); setForm({ name:"", phone:"", email:"", city:"", message:"" }); }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const fn = e => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [open, onClose]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  if (!open || !role) return null;
  const accent = role.color;

  const inp = field => ({
    value: form[field],
    onChange: e => setForm(f => ({ ...f, [field]: e.target.value })),
    style: {
      width:"100%", padding:"10px 13px", borderRadius:8,
      border:`1.5px solid #dde8dd`, background:"#fafafa",
      fontFamily:T.font, fontSize:"0.88rem", color:T.text,
      outline:"none", boxSizing:"border-box", transition:"border-color 0.15s",
    },
    onFocus: e => { e.target.style.borderColor = accent; e.target.style.background="#fff"; },
    onBlur:  e => { e.target.style.borderColor = "#dde8dd"; e.target.style.background="#fafafa"; },
  });

  return createPortal(
    <div ref={overlayRef} onClick={e => { if (e.target===overlayRef.current) onClose(); }} style={{
      position:"fixed", inset:0, zIndex:9999,
      background:"rgba(13,34,54,0.6)", backdropFilter:"blur(4px)",
      display:"flex", alignItems:"center", justifyContent:"center",
      padding:16, animation:"fadeOv 0.2s ease",
    }}>
      <div style={{
        background:"#fff", borderRadius:16, width:"100%", maxWidth:460,
        maxHeight:"92vh", overflowY:"auto",
        boxShadow:"0 24px 60px rgba(0,0,0,0.25)",
        animation:"popM 0.25s cubic-bezier(0.34,1.56,0.64,1)", fontFamily:T.font,
      }}>
        {/* Header */}
        <div style={{
          background:`linear-gradient(135deg,${accent},${accent}bb)`,
          borderRadius:"16px 16px 0 0", padding:"20px 22px 16px",
          display:"flex", alignItems:"flex-start", justifyContent:"space-between",
        }}>
          <div style={{ flex:1 }}>
            <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:8 }}>
              <span style={{ width:40, height:40, borderRadius:10, background:"rgba(255,255,255,0.22)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20 }}>{role.icon}</span>
              <div>
                <div style={{ fontWeight:900, fontSize:"1.05rem", color:"#fff" }}>{mr ? role.label : role.labelEn}</div>
                <div style={{ fontSize:"0.72rem", color:"rgba(255,255,255,0.75)" }}>{mr ? "खुशहाल मुआशरा ट्रस्टसह सामील व्हा" : "Join Khushhal Muaashara Trust"}</div>
              </div>
            </div>
            <div style={{ background:"rgba(255,255,255,0.18)", borderRadius:8, padding:"7px 11px", fontSize:"0.75rem", color:"#fff", lineHeight:1.55, border:"1px solid rgba(255,255,255,0.28)" }}>
              {mr ? role.desc : role.descEn}
            </div>
          </div>
          <button onClick={onClose} style={{ background:"rgba(255,255,255,0.18)", border:"none", borderRadius:8, color:"#fff", width:32, height:32, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, marginLeft:12 }}>
            <CloseSVG/>
          </button>
        </div>

        <div style={{ padding:"18px 22px 22px" }}>
          {submitted ? (
            <div style={{ textAlign:"center", padding:"32px 0", color:accent }}>
              <div style={{ fontSize:"2.5rem", marginBottom:10 }}>✅</div>
              <div style={{ fontWeight:700, fontSize:"1rem" }}>{mr ? "धन्यवाद! आम्ही लवकरच संपर्क करू." : "Thank you! We'll contact you soon."}</div>
            </div>
          ) : (
            <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }}>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:16, padding:"7px 12px", borderRadius:8, background:role.soft, border:`1px solid ${accent}30` }}>
                <span style={{ fontSize:15 }}>{role.icon}</span>
                <span style={{ fontSize:"0.8rem", color:accent, fontWeight:700 }}>{mr ? "म्हणून अर्ज" : "Applying as"}: {mr ? role.label : role.labelEn}</span>
              </div>
              {[
                { field:"name",  label: mr?"पूर्ण नाव *":"Full Name *",        type:"text", ph: mr?"आपले पूर्ण नाव":"Enter your full name", req:true },
                { field:"phone", label: mr?"मोबाइल नंबर *":"Mobile Number *",  type:"tel",  ph:"+91 XXXXX XXXXX", req:true },
                { field:"email", label: mr?"ईमेल (ऐच्छिक)":"Email (Optional)", type:"email",ph: mr?"ईमेल पत्ता":"your@email.com" },
                { field:"city",  label: mr?"शहर / जिल्हा *":"City / District *",type:"text", ph: mr?"शहर":"City", req:true },
              ].map(f => (
                <div key={f.field} style={{ marginBottom:12 }}>
                  <label style={{ display:"block", fontSize:"0.76rem", fontWeight:700, color:T.textSub, marginBottom:4 }}>{f.label}</label>
                  <input {...inp(f.field)} type={f.type} placeholder={f.ph} required={f.req}/>
                </div>
              ))}
              <div style={{ marginBottom:18 }}>
                <label style={{ display:"block", fontSize:"0.76rem", fontWeight:700, color:T.textSub, marginBottom:4 }}>{mr?"संदेश (ऐच्छिक)":"Message (Optional)"}</label>
                <textarea {...inp("message")} rows={3} placeholder={mr?"काही सांगायचे आहे का?":"Any message for us?"}
                  style={{ ...inp("message").style, resize:"vertical", minHeight:70 }}
                  onFocus={e => { e.target.style.borderColor=accent; e.target.style.background="#fff"; }}
                  onBlur ={e => { e.target.style.borderColor="#dde8dd"; e.target.style.background="#fafafa"; }}
                />
              </div>
              <button type="submit" style={{
                width:"100%", padding:"12px", borderRadius:24,
                background:`linear-gradient(135deg,${accent},${accent}bb)`,
                border:"none", color:"#fff", fontFamily:T.font, fontSize:"0.95rem",
                fontWeight:800, cursor:"pointer", boxShadow:`0 4px 16px ${accent}44`,
              }}
                onMouseEnter={e => { e.target.style.transform="translateY(-1px)"; }}
                onMouseLeave={e => { e.target.style.transform="none"; }}
              >
                {mr ? "अर्ज सादर करा" : "Submit Application"} →
              </button>
              <p style={{ textAlign:"center", fontSize:"0.68rem", color:T.textMuted, marginTop:10, marginBottom:0 }}>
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
  const navigate = useNavigate();

  const [active, setActive]           = useState(0);
  const [mobileOpen, setMobileOpen]   = useState(false);
  const [memberOpen, setMemberOpen]   = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);
  const [memberDDOpen, setMemberDDOpen] = useState(false);
  const [mobileMemberOpen, setMobileMemberOpen] = useState(false);
  const [scrolled, setScrolled]       = useState(false);
  const memberDDRef = useRef(null);

  const handleRoleSelect = role => { setSelectedRole(role); setMemberOpen(true); };

  const handleNav = hash => {
    if (window.location.pathname !== "/") {
      navigate("/");
      setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior:"smooth" }), 100);
    } else {
      document.getElementById(hash)?.scrollIntoView({ behavior:"smooth" });
    }
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    const onResize = () => { if (window.innerWidth >= 768) setMobileOpen(false); };
    window.addEventListener("scroll", onScroll, { passive:true });
    window.addEventListener("resize", onResize);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onResize); };
  }, []);

  useEffect(() => {
    const fn = e => { if (memberDDRef.current && !memberDDRef.current.contains(e.target)) setMemberDDOpen(false); };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, []);

  const isEn = lang === "en";

  const NAV_LABELS = [
    isEn ? "Home"       : "होम",
    isEn ? "About Us"   : "आमच्याबदल",
    isEn ? "Services"   : "सेवा",
    isEn ? "Initiatives": "उपक्रम",
    isEn ? "Member"     : "सदस्य बना",
  ];

  /* Social icon pill for top bar */
  const SocialBtn = ({ icon, color, href }) => {
    const [h, setH] = useState(false);
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" style={{ textDecoration:"none" }}>
        <button onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)} style={{
          width:32, height:32, borderRadius:"50%", border:`1.5px solid ${h?color:"#dde8dd"}`,
          background: h ? color : "#f4f8f4",
          color: h ? "#fff" : "#555",
          display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer",
          transition:"all 0.18s cubic-bezier(0.34,1.56,0.64,1)",
          transform: h ? "translateY(-2px) scale(1.1)" : "none",
          boxShadow: h ? `0 4px 10px ${color}44` : "none",
        }}>{icon}</button>
      </a>
    );
  };

  /* Donate button */
  const DonateBtn = ({ full }) => {
    const [h, setH] = useState(false);
    return (
      <button onClick={() => navigate("/blood-donation")}
        onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)}
        style={{
          display:"flex", alignItems:"center", justifyContent:"center", gap:7,
          padding: full ? "10px 0" : "8px 18px",
          width: full ? "100%" : "auto",
          background: h ? "#a93226" : T.red,
          border:"none", borderRadius:24, cursor:"pointer",
          fontFamily:T.font, fontSize:"0.85rem", fontWeight:800, color:"#fff",
          transform: h ? "translateY(-1px)" : "none",
          boxShadow: h ? "0 6px 18px rgba(192,57,43,0.42)" : "0 2px 8px rgba(192,57,43,0.25)",
          transition:"all 0.18s ease", whiteSpace:"nowrap", flexShrink:0,
        }}>
        <HeartSVG/>{isEn ? "Donate" : "दान करा"}
      </button>
    );
  };

  return (
    <>
      <MemberModal open={memberOpen} role={selectedRole}
        onClose={() => { setMemberOpen(false); setSelectedRole(null); }} lang={lang}/>

      <style>{`
        * { box-sizing: border-box; }
        .nb-ham { display: none !important; }

        /* Nav item hover */
        .nb-link { transition: background 0.18s, color 0.18s; font-size: var(--site-font-nav) !important; }
        .nb-link:hover:not(.nb-active) { background: rgba(255,255,255,0.12) !important; color: #fff !important; }
        .nb-link:hover:not(.nb-active) .nb-icon { color: ${T.goldLt} !important; }
        .nb-join-cta {
          display: flex; align-items: center; gap: 8px; margin-left: auto;
          padding: 0 12px; border-radius: 20px; color: #fff;
          font-size: var(--site-font-nav); font-weight: 700; white-space: nowrap;
          text-decoration: none; transition: background 0.18s;
        }
        .nb-join-cta:hover { background: rgba(255,255,255,0.12); }

        /* Dropdown animation */
        @keyframes dropIn {
          from { opacity:0; transform:translateX(-50%) translateY(-6px) scale(0.96); }
          to   { opacity:1; transform:translateX(-50%) translateY(0) scale(1); }
        }
        @keyframes fadeOv  { from{opacity:0} to{opacity:1} }
        @keyframes popM    { from{opacity:0;transform:scale(0.93) translateY(10px)} to{opacity:1;transform:scale(1) translateY(0)} }
        @keyframes drawerIn{ from{opacity:0;transform:translateX(-6px)} to{opacity:1;transform:translateX(0)} }

        @media (max-width: 767px) {
          .nb-ham         { display: flex !important; }
          .nb-nav-bar     { display: none !important; }
          .nb-topcontact  { display: none !important; }
          .nb-topsocials  { display: flex !important; order: 2; gap: 3px !important; margin-left: auto; }
          .nb-topdonate   { display: none !important; }
          .nb-top-inner   { padding: 8px 16px !important; gap: 6px !important; min-height: 0 !important; flex-wrap: wrap; }
          .nb-brand-logo  { order: 1; }
          .nb-language    { order: 3; max-width: 76px; }
          .nb-ham         { order: 4; width: 38px !important; height: 38px !important; }
          .nb-brand-copy  { order: 5; flex: 0 0 100% !important; width: 100%; min-width: 0; height: auto !important; overflow: visible; }
          .nb-brand-seal  { width: 58px !important; height: 58px !important; }
          .nb-brand-seal-img { width: 50px !important; height: 50px !important; }
          .nb-brand-name  { font-size: clamp(0.9rem, 4vw, 1.15rem) !important; }
          .nb-brand-subtitle { font-size: 0.65rem !important; }
          .nb-brand-tagline { font-size: 0.55rem !important; white-space: normal !important; }
          .nb-topsocials a > button { width: 28px !important; height: 28px !important; }
        }
        @media (max-width: 380px) {
          .nb-brand-seal { width: 52px !important; height: 52px !important; }
          .nb-brand-seal-img { width: 44px !important; height: 44px !important; }
          .nb-topsocials { gap: 2px !important; }
          .nb-topsocials a > button { width: 24px !important; height: 24px !important; }
          .nb-language { max-width: 68px; padding: 0 4px !important; }
          .nb-ham { width: 32px !important; height: 32px !important; }
        }
        @media (min-width: 768px) and (max-width: 960px) {
          .nb-topcontact  { display: none !important; }
          .nb-topsocials  { display: none !important; }
        }
        @media (min-width: 768px) and (max-width: 1100px) {
          .nb-link { padding: 0 10px !important; font-size: var(--site-font-nav) !important; }
          .nb-link .nb-icon { width:17px !important; height:17px !important; }
        }
        @media (max-width: 900px) {
          .nb-join-cta { display: none !important; }
        }

        header { font-family: ${T.font}; }
        header a { text-decoration: none; }
        @media (max-width:380px) { header { font-size:0.88rem; } }
      `}</style>

      <header style={{
        width:"100%", position:"sticky", top:0, zIndex:1000,
        fontFamily:T.font,
        boxShadow: scrolled ? "0 4px 20px rgba(0,0,0,0.14)" : "0 2px 8px rgba(0,0,0,0.07)",
        transition:"box-shadow 0.3s",
      }}>

        {/* ════════════════════════════════
            TOP BAR
        ════════════════════════════════ */}
        <div style={{ background:"#fff", borderBottom:`1px solid ${T.border}` }}>
          <div className="site-container nb-top-inner" style={{ display:"flex", alignItems:"center", gap:16, minHeight:110 }}>

            {/* Logo + Brand */}
            <a href="#home" className="nb-brand-logo" style={{ display:"flex", alignItems:"center", flexShrink:0, textDecoration:"none" }}>
              <div style={{ position:"relative", flexShrink:0 }}>
                <div className="nb-brand-seal" style={{
                  width:85, height:85, borderRadius:"50%",
                  
                  display:"flex", alignItems:"center", justifyContent:"center",
                  
                }}>
                  <img className="nb-brand-seal-img" src={logoSrc} alt="Logo" style={{
                    width:75, height:75, borderRadius:"50%", objectFit:"cover",
                    border:"2px solid #fff",
                  }} onError={e => { e.currentTarget.style.display="none"; }}/>
                </div>
              </div>
            </a>
            <a href="#home" className="nb-brand-copy" style={{ display:"flex", flex:1, minWidth:0, height:"100%", flexDirection:"column", justifyContent:"center", alignItems:"center", textAlign:"center", textDecoration:"none" }}>
                <div className="nb-brand-name" style={{ color:T.green, fontWeight:900, fontSize:"clamp(1.5rem,2.5vw,1.9rem)", lineHeight:1.15, letterSpacing:"0.2px" }}>
                  {isEn ? "Khushhaal Muaashara" : "खुशहाल मुआशरा (सुसंपन्न समाज)"}
                </div>
                {isEn && (
                  <div className="nb-brand-subtitle" style={{ color:"#555", fontWeight:600, fontSize:"clamp(0.72rem,1.5vw,0.9rem)", letterSpacing:"0.2px", marginTop:1 }}>
                    (Prosperous Society)
                  </div>
                )}
                <div className="nb-brand-tagline" style={{
                  display:"inline-block",
                  color:T.green, fontWeight:700,
                  width:"100%",
                  fontSize:"clamp(0.8rem,1.4vw,1rem)",
                  padding:0, marginTop:4,
                  letterSpacing:"0.3px", whiteSpace:"nowrap",
                }}>
                  {isEn ? "Social Welfare & Charitable Trust, Maharashtra" : "सोशल वेलफेअर & चॅरिटेबल ट्रस्ट, महाराष्ट्र"}
                </div>
            </a>

            {/* Contact chips */}
            <div className="nb-topcontact" style={{ display:"flex", flexDirection:"column", gap:6 }}>
              {[
                { icon:<PhoneSVG/>, text:"WhatsApp", href:"https://chat.whatsapp.com/CCQZNPf44PJ3hhYEefxX9K", color:T.green },
                { icon:<MailSVG/>,  text:"khushhalmuaashra@gmail.com", href:"mailto:khushhalmuaashra@gmail.com", color:"#4b7ec4" },
              ].map((c,i)=>(
                <a key={i} href={c.href} style={{
                  display:"flex", alignItems:"center", gap:7,
                  padding:"5px 12px", borderRadius:20, border:`1px solid ${T.border}`,
                  color:"#555", fontSize:"0.76rem", fontWeight:500, textDecoration:"none",
                  transition:"all 0.18s",
                }}
                  onMouseEnter={e=>{e.currentTarget.style.borderColor=c.color;e.currentTarget.style.color=c.color;}}
                  onMouseLeave={e=>{e.currentTarget.style.borderColor=T.border;e.currentTarget.style.color="#555";}}
                >
                  <span style={{ color:c.color }}>{c.icon}</span>{c.text}
                </a>
              ))}
            </div>

            {/* Socials */}
            <div className="nb-topsocials" style={{ display:"flex", gap:6, alignItems:"center" }}>
              <SocialBtn icon={<WhatsAppSVG/>}  color="#25d366" href="https://chat.whatsapp.com/CCQZNPf44PJ3hhYEefxX9K"/>
              <SocialBtn icon={<FacebookSVG/>}  color="#1877f2" href="https://www.facebook.com/khushhal.muaashara"/>
              <SocialBtn icon={<InstagramSVG/>} color="#e1306c" href="https://www.instagram.com/khushhalmuaashra/"/>
              <SocialBtn icon={<YoutubeSVG/>}   color="#ff0000" href="https://www.youtube.com/@Khush-halMuaashra"/>
            </div>

            {/* Language */}
            <select className="nb-language" value={lang} onChange={e=>setLang(e.target.value)} style={{
              height:34, padding:"0 8px", borderRadius:7, border:`1.5px solid ${T.border}`,
              background:"#fff", color:"#444", fontFamily:T.font, fontSize:"0.78rem",
              cursor:"pointer", outline:"none", fontWeight:600, flexShrink:0,
            }}>
              {LANG_OPTIONS.map(o=><option key={o.code} value={o.code}>{o.label}</option>)}
            </select>

            {/* Donate */}
            <div className="nb-topdonate" style={{ flexShrink:0 }}><DonateBtn/></div>

            {/* Hamburger */}
            <button className="nb-ham" onClick={()=>setMobileOpen(o=>!o)} aria-label="Toggle menu" style={{
              display:"none", alignItems:"center", justifyContent:"center",
              width:40, height:40, borderRadius:9, flexShrink:0,
              background: mobileOpen ? `${T.green}18` : "#f4f8f4",
              border:`1.5px solid ${mobileOpen ? T.green+"55" : T.border}`,
              color: T.green, cursor:"pointer", transition:"all 0.2s",
            }}>
              {mobileOpen ? <CloseSVG/> : <MenuSVG/>}
            </button>
          </div>
        </div>

        {/* ════════════════════════════════
            DESKTOP NAV BAR — dark green
        ════════════════════════════════ */}
        <nav className="nb-nav-bar site-header-frame" style={{
          background:`linear-gradient(90deg, ${T.green} 0%, ${T.greenDk} 100%)`,
        }}>
          <div className="site-container" style={{
            display:"flex", alignItems:"stretch", justifyContent:"flex-start",
          }}>
            {NAV_ITEMS.map((item, i) => {
              const isActive = active === i;
              const isMem = !!item.isMember;
              const Icon = item.icon;
              const label = NAV_LABELS[i];

              if (isMem) {
                return (
                  <div key={i} ref={memberDDRef} style={{ position:"relative", display:"flex", alignItems:"stretch" }}>
                    {/* Divider before */}
                    <div style={{ width:1, background:"rgba(255,255,255,0.15)", margin:"8px 0", alignSelf:"stretch" }}/>
                    <button
                      className={`nb-link ${isActive ? "nb-active" : ""}`}
                      onClick={() => setMemberDDOpen(o=>!o)}
                      style={{
                        display:"flex", alignItems:"center", gap:8,
                        padding:"0 20px", border:"none", cursor:"pointer",
                        fontFamily:T.font, fontSize:"0.92rem", fontWeight: isActive ? 800 : 600,
                        color: isActive ? T.green : "#fff",
                        background: isActive
                          ? `linear-gradient(180deg,${T.gold} 0%,${T.goldLt} 100%)`
                          : "transparent",
                        borderRadius: isActive ? "0 0 0 0" : 0,
                        minHeight:38, whiteSpace:"nowrap",
                        transition:"background 0.18s, color 0.18s",
                      }}
                      onMouseEnter={e => { if (!isActive) { e.currentTarget.style.background="rgba(255,255,255,0.12)"; } }}
                      onMouseLeave={e => { if (!isActive) { e.currentTarget.style.background="transparent"; } }}
                    >
                      <Icon size={20} color={isActive ? T.green : T.goldLt} className="nb-icon"/>
                      {label}
                      <span style={{ transition:"transform 0.2s", transform: memberDDOpen?"rotate(180deg)":"none", display:"flex", marginLeft:2 }}>
                        <ChevronDown size={13}/>
                      </span>
                    </button>

                    {/* Dropdown */}
                    {memberDDOpen && (
                      <div style={{
                        position:"absolute", top:"calc(100% + 2px)", left:"50%",
                        transform:"translateX(-50%)",
                        background:"#fff", border:`1px solid ${T.border}`,
                        borderRadius:14, boxShadow:"0 12px 40px rgba(0,0,0,0.15)",
                        minWidth:270, zIndex:300, overflow:"hidden",
                        animation:"dropIn 0.18s cubic-bezier(0.34,1.56,0.64,1)",
                      }}>
                        <div style={{ background:"#f4f8f4", padding:"7px 14px 5px", borderBottom:`1px solid ${T.border}` }}>
                          <div style={{ fontSize:"0.68rem", fontWeight:700, color:T.textMuted, letterSpacing:"0.6px", textAlign:"center" }}>
                            {isEn ? "JOIN AS" : "सदस्य व्हा"}
                          </div>
                        </div>
                        {MEMBER_ROLES.map(role => (
                          <button key={role.key}
                            onClick={() => { setMemberDDOpen(false); setActive(4); handleRoleSelect(role); }}
                            style={{
                              width:"100%", padding:"11px 16px", background:"transparent",
                              border:"none", borderBottom:`1px solid ${T.border}`,
                              cursor:"pointer", fontFamily:T.font,
                              display:"flex", alignItems:"center", gap:12, textAlign:"left",
                              transition:"background 0.14s",
                            }}
                            onMouseEnter={e => { e.currentTarget.style.background=role.soft; }}
                            onMouseLeave={e => { e.currentTarget.style.background="transparent"; }}
                          >
                            <span style={{ width:36, height:36, borderRadius:9, background:role.soft, border:`1.5px solid ${role.color}30`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:17, flexShrink:0 }}>{role.icon}</span>
                            <div>
                              <div style={{ fontWeight:700, fontSize:"0.87rem", color:role.color, lineHeight:1.3 }}>{isEn ? role.labelEn : role.label}</div>
                              <div style={{ fontSize:"0.71rem", color:T.textMuted, marginTop:1 }}>{isEn ? role.descEn : role.desc}</div>
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <div key={i} style={{ display:"flex", alignItems:"stretch" }}>
                  {i > 0 && <div style={{ width:1, background:"rgba(255,255,255,0.15)", margin:"8px 0" }}/>}
                  <a
                    href={`#${item.hashKey}`}
                    className={`nb-link ${isActive ? "nb-active" : ""}`}
                    onClick={e => { e.preventDefault(); handleNav(item.hashKey); setActive(i); }}
                    style={{
                      display:"flex", alignItems:"center", gap:8,
                      padding:"0 20px", border:"none", cursor:"pointer",
                      fontFamily:T.font, fontSize:"0.92rem", fontWeight: isActive ? 800 : 600,
                      color: isActive ? T.green : "#fff",
                      background: isActive
                        ? `linear-gradient(180deg,${T.gold} 0%,${T.goldLt} 100%)`
                        : "transparent",
                      minHeight:38, whiteSpace:"nowrap", textDecoration:"none",
                      transition:"background 0.18s, color 0.18s",
                    }}
                  >
                    <Icon size={20} color={isActive ? T.green : T.goldLt} className="nb-icon"/>
                    {label}
                  </a>
                </div>
              );
            })}
            <a
              href="#initiatives"
              className="nb-join-cta"
              onClick={e => { e.preventDefault(); handleNav("initiatives"); setActive(3); }}
            >
              {isEn ? "Join our initiatives!" : "आमच्या उपक्रमामध्ये सहभागी व्हा !"}
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </nav>

        {/* ════════════════════════════════
            MOBILE DRAWER
        ════════════════════════════════ */}
        <div style={{
          background:"#fff", borderTop:`1px solid ${T.border}`,
          overflow:"hidden",
          maxHeight: mobileOpen ? "900px" : 0,
          opacity: mobileOpen ? 1 : 0,
          transition:"max-height 0.38s cubic-bezier(0.4,0,0.2,1), opacity 0.25s ease",
          boxShadow: mobileOpen ? "0 8px 24px rgba(0,0,0,0.08)" : "none",
        }}>
          {/* Mobile top panel */}
          <div style={{ background:"#f4f8f4", padding:"12px 16px", borderBottom:`1px solid ${T.border}` }}>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:10 }}>
              {[
                { href:"https://chat.whatsapp.com/CCQZNPf44PJ3hhYEefxX9K", icon:<PhoneSVG/>, text:"WhatsApp",    c:T.green },
                { href:"mailto:khushhalmuaashra@gmail.com",                icon:<MailSVG/>,  text:"Email",        c:"#4b7ec4" },
              ].map((it,i)=>(
                <a key={i} href={it.href} style={{ display:"flex", alignItems:"center", gap:7, padding:"8px 10px", borderRadius:8, background:"#fff", border:`1px solid ${T.border}`, color:"#555", textDecoration:"none", fontSize:"0.76rem" }}>
                  <span style={{ color:it.c }}>{it.icon}</span>
                  <span style={{ overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{it.text}</span>
                </a>
              ))}
            </div>
            <div style={{ display:"flex", gap:8, marginBottom:10 }}>
              {[
                { icon:<WhatsAppSVG/>,  color:"#25d366", href:"https://chat.whatsapp.com/CCQZNPf44PJ3hhYEefxX9K" },
                { icon:<FacebookSVG/>,  color:"#1877f2", href:"https://www.facebook.com/khushhal.muaashara" },
                { icon:<InstagramSVG/>, color:"#e1306c", href:"https://www.instagram.com/khushhalmuaashra/" },
                { icon:<YoutubeSVG/>,   color:"#ff0000", href:"https://www.youtube.com/@Khush-halMuaashra" },
              ].map((s,i)=>(
                <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" style={{ flex:1, textDecoration:"none" }}>
                  <button style={{ width:"100%", height:34, borderRadius:7, background:`${s.color}14`, color:s.color, border:`1px solid ${s.color}30`, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>{s.icon}</button>
                </a>
              ))}
            </div>
            <DonateBtn full/>
          </div>

          {/* Mobile nav links */}
          <div style={{ display:"flex", flexDirection:"column", padding:"6px 0 0" }}>
            {NAV_ITEMS.map((item, i) => {
              const Icon = item.icon;
              const label = NAV_LABELS[i];
              const isAct = active === i;
              const isMem = !!item.isMember;

              if (isMem) return (
                <div key={i}>
                  <button onClick={() => setMobileMemberOpen(o=>!o)} style={{
                    width:"100%", padding:"12px 18px", background: mobileMemberOpen ? `${T.green}10` : "transparent",
                    border:"none", borderLeft:`3px solid ${mobileMemberOpen ? T.gold : "transparent"}`,
                    cursor:"pointer", fontFamily:T.font, fontSize:"0.95rem", fontWeight:600,
                    color: mobileMemberOpen ? T.green : "#444",
                    display:"flex", alignItems:"center", gap:12,
                    animation:`drawerIn 0.2s ease ${i*0.04}s both`,
                  }}>
                    <span style={{ width:34, height:34, borderRadius:8, background:`${T.green}10`, border:`1.5px solid ${T.green}20`, display:"flex", alignItems:"center", justifyContent:"center" }}>
                      <Icon size={18} color={mobileMemberOpen ? T.green : "#777"}/>
                    </span>
                    {label}
                    <span style={{ marginLeft:"auto", transition:"transform 0.2s", transform: mobileMemberOpen?"rotate(180deg)":"none", display:"flex" }}>
                      <ChevronDown size={14}/>
                    </span>
                  </button>

                  {mobileMemberOpen && (
                    <div style={{ background:"#f8faf8", borderTop:`1px dashed ${T.border}` }}>
                      <div style={{ padding:"6px 18px 3px", fontSize:"0.68rem", fontWeight:700, color:T.textMuted, letterSpacing:"0.5px" }}>
                        {isEn ? "JOIN AS" : "सदस्य व्हा"}
                      </div>
                      {MEMBER_ROLES.map((role,ri) => (
                        <button key={role.key} onClick={() => { setMobileOpen(false); setMobileMemberOpen(false); handleRoleSelect(role); }}
                          style={{ width:"100%", padding:"10px 18px 10px 24px", background:"transparent", border:"none", borderLeft:`3px solid ${role.color}44`, cursor:"pointer", fontFamily:T.font, display:"flex", alignItems:"center", gap:10, textAlign:"left", animation:`drawerIn 0.15s ease ${ri*0.04}s both` }}
                          onMouseEnter={e => { e.currentTarget.style.background=role.soft; }}
                          onMouseLeave={e => { e.currentTarget.style.background="transparent"; }}
                        >
                          <span style={{ fontSize:16 }}>{role.icon}</span>
                          <div>
                            <div style={{ fontWeight:700, fontSize:"0.84rem", color:role.color }}>{isEn ? role.labelEn : role.label}</div>
                            <div style={{ fontSize:"0.69rem", color:T.textMuted }}>{isEn ? role.descEn : role.desc}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );

              return (
                <a key={i} href={`#${item.hashKey}`}
                  onClick={e => { e.preventDefault(); setMobileOpen(false); handleNav(item.hashKey); setActive(i); }}
                  style={{
                    padding:"12px 18px", display:"flex", alignItems:"center", gap:12,
                    background: isAct ? `${T.green}10` : "transparent",
                    borderLeft:`3px solid ${isAct ? T.gold : "transparent"}`,
                    color: isAct ? T.green : "#444",
                    textDecoration:"none", fontFamily:T.font, fontSize:"0.95rem", fontWeight: isAct ? 700 : 500,
                    animation:`drawerIn 0.2s ease ${i*0.04}s both`,
                    transition:"all 0.15s",
                  }}
                >
                  <span style={{ width:34, height:34, borderRadius:8, background: isAct?`${T.gold}18`:`${T.green}0a`, border:`1.5px solid ${isAct?T.gold+"44":T.green+"18"}`, display:"flex", alignItems:"center", justifyContent:"center" }}>
                    <Icon size={18} color={isAct ? T.gold : "#777"}/>
                  </span>
                  {label}
                </a>
              );
            })}
          </div>
          <div style={{ height:10 }}/>
        </div>
      </header>
    </>
  );
}