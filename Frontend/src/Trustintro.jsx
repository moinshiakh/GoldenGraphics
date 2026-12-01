import React, { useState, useEffect, useRef } from "react";
import Navbar from "./navbar";
import Footer from "./footer";
import { useLang } from "./useLang";

/* ─── DESIGN TOKENS ─────────────────────────────────────────────── */
const T = {
  navy:       "#0d2236",
  navyDark:   "#081929",
  navyMid:    "#1a3a52",
  saffron:    "#e87722",
  saffronDk:  "#c45f0a",
  amber:      "#d97706",
  green:      "#1a7a3c",
  greenDk:    "#145a2c",
  greenLight: "#e8f5ee",
  white:      "#ffffff",
  offwhite:   "#f8f9fb",
  bg:         "#f0f4f8",
  card:       "#ffffff",
  border:     "#dde3ed",
  text:       "#1a2332",
  textMid:    "#374151",
  textLight:  "#6b7280",
  font:       "'Noto Sans Devanagari','Noto Nastaliq Urdu','Inter','Segoe UI',system-ui,sans-serif",
  shadow:     "0 2px 12px rgba(13,34,54,0.10)",
  shadowMd:   "0 4px 24px rgba(13,34,54,0.14)",
  shadowLg:   "0 8px 40px rgba(13,34,54,0.18)",
  radius:     "14px",
  radiusSm:   "8px",
};

/* ─── KEYFRAMES ─────────────────────────────────────────────────── */
const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap');

*, *::before, *::after { box-sizing: border-box; }
body { background: ${T.bg}; font-family: ${T.font}; }

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(28px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes fadeIn {
  from { opacity: 0; } to { opacity: 1; }
}
@keyframes scaleIn {
  from { opacity: 0; transform: scale(0.88); }
  to   { opacity: 1; transform: scale(1); }
}
@keyframes slideRight {
  from { opacity: 0; transform: translateX(-32px); }
  to   { opacity: 1; transform: translateX(0); }
}
@keyframes slideLeft {
  from { opacity: 0; transform: translateX(32px); }
  to   { opacity: 1; transform: translateX(0); }
}
@keyframes pulse {
  0%,100% { box-shadow: 0 0 0 0 rgba(232,119,34,0.4); }
  50%      { box-shadow: 0 0 0 10px rgba(232,119,34,0); }
}
@keyframes marqueeL {
  from { transform: translateX(0%); }
  to   { transform: translateX(-50%); }
}

/* Ticker */
.ticker-wrap { overflow: hidden; white-space: nowrap; }
.ticker-inner { display: inline-flex; gap: 56px; animation: marqueeL 60s linear infinite; }
.ticker-wrap:hover .ticker-inner { animation-play-state: paused; }

/* Collapsible */
.section-body {
  overflow: hidden;
  transition: max-height 0.5s cubic-bezier(0.4,0,0.2,1), opacity 0.4s ease;
}

/* Para card */
.para-card { cursor: default; }

/* Responsive */
@media (max-width: 720px) {
  .hero-inner   { flex-direction: column !important; }
  .two-col      { grid-template-columns: 1fr !important; }
  .stats-grid   { grid-template-columns: repeat(2,1fr) !important; }
  .points-grid  { grid-template-columns: 1fr !important; }
  .desktop-only { display: none !important; }
}
@media (min-width: 721px) {
  .mobile-only { display: none !important; }
}
`;

/* ─── DATA ──────────────────────────────────────────────────────── */
const CONTENT = {
  salutation_mr: "मोहतरम जनाव अस्सलामु अलैकुम राहमतुल्लाही व बरकातुह.",
  salutation_en: "Dear Respected Readers, Assalamu Alaikum Warahmatullahi Wabarakatuh.",

  paras_mr: [
    `नबी करीम ﷺ को जब नबुवत मिली, उस वक्त जो मक्का मुकर्रमा का हाल था — वो के, बच्चीयोंको जिंदा दफनाया जाता था। औरतोंके साथ जानवरों जैसा बर्ताव किया जाता था। शराब पीना, जरा जरा सी बात पर बेगुनाहोको कत्ल करना, औरतों/गुलामोंपर जुल्म करना, औरतोंको विरासत में हिस्सा न देना, ऊंच-नीच, अमीर-गरीब, काला-गोरा होने का भेदभाव, झुट, फरेब, नाइन्साफी, नाप-तोल में कमी, गरीबोंपर कमजोरोंपर ताकतवरोंका जुल्म, सुदी निजाम से गरीबोंका खुन चुसना, जिना करना, ऐसी ऐसी बुराईमें लोग मुब्तला थे के जिसकी कोई इन्तिहा नही। लोग इन्सान से जानवर बन चुके थे।`,
    `नबुवत मिलने के बाद जिस तरह अकेले नबी करीम ﷺ ने मेहनत करके 'अम्र बिल मआरूफ और नहि अनिल मुनकर' के जरिये समाजी जिंदगीके अंदर जो भी खराबीया पैदा हुयी थी उनको मिटाया और सहाबाओंका एक बेहतरीन मुआशरा (समाज) बनाया था। ता के लोग अमन, चैन, सुकून के साथ अदुल व इन्साफकी एक मिसाल दुनिया के लिए पेश कर सके। ता के दुनिया में अच्छी तरहसे जिंदगी गुजारे और आखिरत की तयारी करे और दुनिया और आखिरत में कामयाब हो सके।`,
    `ऐसा ही हाल आज मुआशरे का हो गया है। पाच पाच सालकी बच्चीयोंके साथ रेप करके उन्हे मार दिया जाता है। औरतोंके हुकुक पामाल कर दिये जाते है। एक दुसरे का हक मारा जाता है। बच्चीयोंको पेट में ही कत्ल कर दिया जाता है। शराब, गुटखा, मावा, मटका जैसी चिजोंसे अपने सेहत, पैसोंको बरबाद करके, घरवालोंका चैन, सुकून खत्म किया जा रहा है। बेकसूर लोंगोको जानसे मारा जा रहा है। सुदी कारोबारी गरीबोंका खुन चुस रहे है। ताकतवर पैसे और औहदोंकी जोरपर गरीब मजलूमोंको डरा धमकाकर उनपर जुल्म कर रहे है। टी.व्ही., मोबाईल, इंटरनेट की वजहसे घर तबाह व बरबाद हो रहे है। बच्चोकी तरबीयतके लिए वक्त नही दिया जा रहा है। तंदुरुस्ती जैसी अजीमोशान नेअमत यू ही बरबाद कि जा रही है। घरोमे भाई भाई, मियाँ-बिवी, सास-बहु, पडोसी पडोसी के साथ लडाई, झुट, फरेब, नाप-तोल में कमी, बेहयायी, जिना, नाइन्साफी, चोरी।`,
    `इनको सबको अगर मिटाना है तो नबी करीम ﷺ की पैरवीके बगैर चारा ए कार नही। इसी तरह की बुराईयोंके मद्देनजर हम 'खुशहाल मुआशरा सोशल वेलफेअर अँड चॅरिटेबल ट्रस्ट, कराड' का आगाज करने जा रहे है। इस ट्रस्ट की जानिवसे हम हर फर्द के लिए तरबीयती (प्रॅक्टिकल) प्रोग्रामात लेकर दीन और दुनियावी तरबीयत, मदद और खिदमत अंजाम देंगे। जिसकी वजहसे हर फर्द (इन्सान) को अपने अपने जिमेदारीका अहसास दिलाया जाये और एक दुसरे के हुकुक अदा करने की कोशिश की जाये। क्यूँ के एक-एक फर्द (इन्सान) मिलकर ही एक मुआशरा (समाज) बनता होता है।`,
    `जब एक दुसरे के हुकुक अदा किये जायेंगे तो आपस झगडा ही खत्म हो जायेगा। ना ही लोगोंको अपना वक्त, पैसा इन कोर्ट कचेरियोमें खर्च करना पडेगा, नाही पोलीस और न्यायपालिका पर बोझ पडेगा और एक ऐसा मुआशरा (समाज) बनेगा, जिसमे हर इन्सान सुख, चैन, अमन के साथ दुनिया बसर करते करते आखिरत की तयारी कर ले। दुनिया वो आखिरत में कामयाब हो सके।`,
  ],

  paras_en: [
    `When the Prophet Muhammad ﷺ received prophethood, the state of Makkah was dire — daughters were buried alive, women were treated like animals. Drinking, killing the innocent over trivial matters, oppressing women and slaves, denying women their inheritance, discrimination based on caste and color, lies, deceit, injustice, short measures, the powerful exploiting the weak, usury draining the poor — people had become worse than beasts.`,
    `After receiving prophethood, the Prophet ﷺ single-handedly, through the principle of 'commanding good and forbidding evil', eliminated the evils in social life and built a model community with the Companions. So that people could live with peace, justice and equality — setting an example for the world — living rightly in this world and preparing for the hereafter.`,
    `Today our society has fallen to the same state. Girls of five years are raped and murdered. Women's rights are trampled. People's due rights are usurped. Addiction to alcohol, gutka, gambling destroys health, wealth and family peace. The innocent are killed. Moneylenders bleed the poor. The powerful oppress the vulnerable. Television, mobile and internet are destroying homes. Children receive no upbringing. Health — a great blessing — is wasted. In homes: sibling fights, marital disputes, neighbor disputes, lies, deceit, injustice and immorality.`,
    `To eliminate all these evils, there is no way except following the Prophet ﷺ. Keeping these social ills in mind, we are launching 'Khushhaal Muashara Social Welfare & Charitable Trust, Karad.' Through this Trust, we will provide practical training programmes for every individual — religious and worldly guidance, help and service — so that every person is made aware of their responsibilities, and efforts are made to fulfil each other's rights. Because it is individuals who together make a society.`,
    `When everyone fulfils each other's rights, disputes will end on their own. No one will need to waste time and money in courts, no burden will fall on police and judiciary, and a society will be built where every person lives in happiness, peace and contentment — preparing for the hereafter while living rightly in this world.`,
  ],

  mission_points_mr: [
    { icon: "📚", title: "तालीम व तरबीयत", desc: "दीनी और दुनियावी तालीम का बंदोबस्त" },
    { icon: "🤝", title: "हुकुक अदायगी", desc: "एक दुसरे के हुकुक की अदायगी" },
    { icon: "💊", title: "सेहत व सलामती", desc: "तंदुरुस्ती और मेडिकल मदद" },
    { icon: "⚖️", title: "इन्साफ व अमन", desc: "अदुल और न्यायपूर्ण समाज" },
    { icon: "🏠", title: "खानदानी मजबूती", desc: "घर और खानदान की बेहतरी" },
    { icon: "🌱", title: "समाजी खिदमत", desc: "गरीब व मजलूमोंकी मदद" },
  ],
  mission_points_en: [
    { icon: "📚", title: "Education & Training", desc: "Religious and worldly education" },
    { icon: "🤝", title: "Rights Fulfilment", desc: "Fulfilling each other's due rights" },
    { icon: "💊", title: "Health & Welfare", desc: "Healthcare and medical assistance" },
    { icon: "⚖️", title: "Justice & Peace", desc: "Fair and equitable society" },
    { icon: "🏠", title: "Family Strengthening", desc: "Improving family and home life" },
    { icon: "🌱", title: "Social Service", desc: "Helping the poor and oppressed" },
  ],

  stats: [
    { icon: "🕌", num_mr: "कराड", num_en: "Karad", label_mr: "मुख्यालय", label_en: "Headquarters" },
    { icon: "🎯", num_mr: "६ स्तम्भ", num_en: "6 Pillars", label_mr: "मिशन के", label_en: "of Mission" },
    { icon: "👥", num_mr: "समाज सेवा", num_en: "Social", label_mr: "का संकल्प", label_en: "Welfare" },
    { icon: "📖", num_mr: "दीन+दुनिया", num_en: "Deen+Duniya", label_mr: "तरबीयत", label_en: "Training" },
  ],

  ticker_mr: ["🕌 खुशहाल मुआशरा सोशल वेलफेअर अँड चॅरिटेबल ट्रस्ट, महाराष्ट्र", "✨ अम्र बिल मआरूफ • नहि अनिल मुनकर", "📚 दीन और दुनियावी तरबीयत", "🤝 हर फर्द के हुकुक की हिफाजत", "🌱 एक बेहतर मुआशरा (समाज) की तामीर"],
  ticker_en: ["🕌 Khushhaal Muashara Social Welfare & Charitable Trust, Maharashtra", "✨ Command Good • Forbid Evil", "📚 Religious & Worldly Education", "🤝 Protecting Every Individual's Rights", "🌱 Building a Better Society Together"],
};

/* ─── HELPERS ───────────────────────────────────────────────────── */
function useMobile() {
  const [m, setM] = useState(typeof window !== "undefined" ? window.innerWidth < 720 : false);
  useEffect(() => {
    const h = () => setM(window.innerWidth < 720);
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, []);
  return m;
}

function FadeIn({ children, delay = 0, dir = "up", style = {} }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } },
      { threshold: 0.10 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  const anims = { up: "fadeUp", right: "slideRight", left: "slideLeft", scale: "scaleIn", fade: "fadeIn" };
  return (
    <div ref={ref} style={{
      opacity: vis ? 1 : 0,
      animation: vis ? `${anims[dir] || "fadeUp"} 0.62s ease both` : "none",
      animationDelay: `${delay}s`,
      ...style,
    }}>
      {children}
    </div>
  );
}

function SectionHeader({ icon, titleMr, titleEn, lang, open, onClick, collapsible }) {
  return (
    <div onClick={onClick} style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "16px 22px", cursor: collapsible ? "pointer" : "default",
      background: T.navyDark,
      borderRadius: `${T.radius} ${T.radius} 0 0`,
      userSelect: "none",
      borderBottom: `3px solid ${T.saffron}`,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{
          fontSize: 22, background: `rgba(255,255,255,0.08)`,
          borderRadius: 8, padding: "5px 9px",
        }}>{icon}</span>
        <span style={{ color: T.white, fontWeight: 700, fontSize: 16 }}>
          {lang === "mr" ? titleMr : titleEn}
        </span>
      </div>
      {collapsible && (
        <span style={{
          color: T.saffron, fontSize: 20, fontWeight: 700,
          transition: "transform 0.3s ease",
          transform: open ? "rotate(180deg)" : "rotate(0deg)",
        }}>▾</span>
      )}
    </div>
  );
}

/* ─── TICKER ────────────────────────────────────────────────────── */
function Ticker({ lang }) {
  const items = lang === "mr" ? CONTENT.ticker_mr : CONTENT.ticker_en;
  const doubled = [...items, ...items];
  return (
    <div style={{
      background: T.navy,
      borderBottom: `2px solid ${T.saffron}`,
      padding: "9px 0", overflow: "hidden",
    }}>
      <div className="ticker-wrap">
        <div className="ticker-inner">
          {doubled.map((t, i) => (
            <span key={i} style={{
              color: "rgba(255,255,255,0.88)", fontSize: 13.5, fontWeight: 500,
              whiteSpace: "nowrap", padding: "0 12px",
              display: "inline-flex", alignItems: "center", gap: 8,
            }}>
              {t}
              <span style={{ color: T.saffron, margin: "0 6px", fontSize: 10 }}>◆</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── HERO BANNER ───────────────────────────────────────────────── */
function HeroBanner({ lang }) {
  return (
    <div style={{
      background: "linear-gradient(100deg, #1a3a5c 0%, #1e4570 55%, #1a3a5c 100%)",
      padding: "36px 32px 34px",
      borderBottom: `2px solid ${T.saffron}80`,
    }}>
      <div style={{
        maxWidth: 1200, margin: "0 auto",
        display: "flex", alignItems: "center",
        gap: 16,
      }} className="hero-inner">
        <div style={{
          width: 48, height: 48, borderRadius: 12,
          background: `${T.saffron}25`,
          border: `2px solid ${T.saffron}55`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 24, flexShrink: 0,
        }}>🕌</div>
        <div>
          <div style={{
            color: T.saffron, fontSize: 11.5, fontWeight: 600,
            letterSpacing: "1px", textTransform: "uppercase", marginBottom: 4,
          }}>
            {lang === "mr" ? "खुशहाल मुआशरा • कराड, महाराष्ट्र" : "Khushhaal Muashara • Karad, Maharashtra"}
          </div>
          <h1 style={{
            color: T.white,
            fontSize: "clamp(18px, 3vw, 26px)",
            fontWeight: 800, lineHeight: 1.3, margin: 0,
          }}>
            {lang === "mr" ? "ट्रस्ट के लिए पेश लुब्ज" : "Introduction to the Trust"}
          </h1>
        </div>
      </div>
    </div>
  );
}

/* ─── SALUTATION CARD ───────────────────────────────────────────── */
function SalutationCard({ lang }) {
  return (
    <FadeIn dir="up" delay={0.08}>
      <div style={{
        background: T.greenLight,
        border: `1.5px solid ${T.green}30`,
        borderLeft: `4px solid ${T.green}`,
        borderRadius: T.radiusSm,
        padding: "18px 22px",
        display: "flex", alignItems: "flex-start", gap: 14,
      }}>
        <span style={{ fontSize: 28, lineHeight: 1, flexShrink: 0 }}>🤲</span>
        <div>
          <div style={{ color: T.navy, fontWeight: 600, fontSize: 15, lineHeight: 1.6 }}>
            {lang === "mr" ? CONTENT.salutation_mr : CONTENT.salutation_en}
          </div>
          <div style={{ color: T.textLight, fontSize: 12.5, marginTop: 4 }}>
            {lang === "mr" ? "— ट्रस्ट संस्थापक" : "— Trust Founders"}
          </div>
        </div>
      </div>
    </FadeIn>
  );
}

/* ─── PARA CARD ─────────────────────────────────────────────────── */
const PARA_ACCENTS = [T.saffron, T.green, T.amber, T.navy, T.green];
const PARA_ICONS   = ["📜", "🕌", "⚠️", "🌟", "🕊️"];

function ParaCard({ text, index }) {
  return (
    <FadeIn dir="up" delay={index * 0.06}>
      <p style={{
        color: T.textMid, fontSize: 15, lineHeight: 1.9,
        fontFamily: T.font, textAlign: "justify",
        margin: 0,
      }}>{text}</p>
    </FadeIn>
  );
}

/* ─── MISSION SECTION ───────────────────────────────────────────── */
function MissionSection({ lang }) {
  const isMobile = useMobile();
  const [open, setOpen] = useState(true);
  const points = lang === "mr" ? CONTENT.mission_points_mr : CONTENT.mission_points_en;

  return (
    <div style={{
      background: T.card, borderRadius: T.radius,
      overflow: "hidden",
    }}>
      <SectionHeader
        icon="🎯"
        titleMr="हमारे मिशन के स्तम्भ"
        titleEn="Pillars of Our Mission"
        lang={lang}
        open={open}
        collapsible={isMobile}
        onClick={() => isMobile && setOpen(o => !o)}
      />
      <div className="section-body" style={{
        maxHeight: (!isMobile || open) ? "9999px" : "0px",
        opacity: (!isMobile || open) ? 1 : 0,
      }}>
        <div style={{ padding: "24px" }}>
          <div className="points-grid" style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 14,
          }}>
            {points.map((p, i) => (
              <FadeIn key={i} dir="scale" delay={i * 0.06}>
                <div style={{
                  background: T.offwhite, borderRadius: T.radiusSm,
                  border: `1.5px solid ${T.border}`,
                  padding: "18px 14px", textAlign: "center",
                  transition: "transform 0.22s, box-shadow 0.22s, border-color 0.22s",
                  cursor: "default",
                }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = "translateY(-3px)";
                    e.currentTarget.style.boxShadow = T.shadowMd;
                    e.currentTarget.style.borderColor = T.saffron;
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = "";
                    e.currentTarget.style.boxShadow = "";
                    e.currentTarget.style.borderColor = T.border;
                  }}
                >
                  <div style={{ fontSize: 28, marginBottom: 8 }}>{p.icon}</div>
                  <div style={{ color: T.navy, fontWeight: 700, fontSize: 13.5, marginBottom: 5 }}>{p.title}</div>
                  <div style={{ color: T.textLight, fontSize: 12, lineHeight: 1.5 }}>{p.desc}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── QUOTE BLOCK ───────────────────────────────────────────────── */
function QuoteBlock({ lang }) {
  return (
    <FadeIn dir="scale" delay={0.1}>
      <div style={{
        background: `${T.navy}06`,
        border: `1px solid ${T.saffron}25`,
        borderLeft: `4px solid ${T.saffron}`,
        borderRadius: T.radiusSm,
        padding: "22px 28px",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: 8, left: 14,
          fontSize: 72, color: `${T.saffron}12`,
          fontFamily: "Georgia, serif", lineHeight: 1,
          pointerEvents: "none", userSelect: "none",
        }}>"</div>
        <p style={{
          color: T.navy, fontSize: "clamp(14px, 2.2vw, 17px)",
          fontWeight: 600, lineHeight: 1.8,
          fontStyle: "italic", margin: "0 0 10px", position: "relative", zIndex: 1,
        }}>
          {lang === "mr"
            ? "क्यूँ के एक-एक फर्द (इन्सान) मिलकर ही एक मुआशरा (समाज) बनता होता है।"
            : "Because it is individuals who together make a society — one person at a time."}
        </p>
        <div style={{ color: T.saffron, fontWeight: 700, fontSize: 12.5 }}>
          — {lang === "mr" ? "ट्रस्ट का मूल सिद्धांत" : "Core Principle of the Trust"}
        </div>
      </div>
    </FadeIn>
  );
}

/* ─── STATS BAR ─────────────────────────────────────────────────── */
function StatsBar({ lang }) {
  return (
    <div style={{
      background: T.navyDark,
      borderRadius: T.radius, padding: "24px",
      boxShadow: T.shadowMd,
    }}>
      <div className="stats-grid" style={{
        display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 2,
      }}>
        {CONTENT.stats.map((s, i) => (
          <FadeIn key={i} dir="up" delay={i * 0.07}>
            <div style={{
              textAlign: "center", padding: "16px 8px",
              borderRight: i < 3 ? `1px solid rgba(255,255,255,0.1)` : "none",
            }}>
              <div style={{ fontSize: 26, marginBottom: 7 }}>{s.icon}</div>
              <div style={{ color: T.saffron, fontWeight: 800, fontSize: 15, marginBottom: 2 }}>
                {lang === "mr" ? s.num_mr : s.num_en}
              </div>
              <div style={{ color: "rgba(255,255,255,0.55)", fontSize: 11.5 }}>
                {lang === "mr" ? s.label_mr : s.label_en}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}

/* ─── CALL TO ACTION ────────────────────────────────────────────── */
function CTABanner({ lang }) {
  return (
    <FadeIn dir="up" delay={0.1}>
      <div style={{
        background: T.green,
        borderRadius: T.radius, padding: "16px 24px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        flexWrap: "wrap", gap: 12, boxShadow: T.shadowMd,
      }}>
        <div>
          <div style={{ color: T.white, fontWeight: 800, fontSize: 16 }}>
            {lang === "mr" ? "ट्रस्ट से जुड़ें" : "Join the Trust"}
          </div>
          <div style={{ color: "rgba(255,255,255,0.75)", fontSize: 13, marginTop: 2 }}>
            {lang === "mr"
              ? "एक बेहतर मुआशरा बनाने की इस मुहीम में शामिल हों।"
              : "Join this mission to build a better, more just society."}
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button style={{
            background: T.saffron, color: T.white, border: "none",
            borderRadius: 40, padding: "9px 22px", fontSize: 13,
            fontWeight: 700, cursor: "pointer", fontFamily: T.font,
            transition: "transform 0.2s",
          }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
          >
            {lang === "mr" ? "📞 संपर्क करें" : "📞 Contact Us"}
          </button>
          <button style={{
            background: "transparent", color: T.white,
            border: "2px solid rgba(255,255,255,0.5)",
            borderRadius: 40, padding: "9px 22px", fontSize: 13,
            fontWeight: 600, cursor: "pointer", fontFamily: T.font,
            transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.15)"; e.currentTarget.style.borderColor = T.white; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.5)"; }}
          >
            {lang === "mr" ? "📄 और जानें" : "📄 Learn More"}
          </button>
        </div>
      </div>
    </FadeIn>
  );
}

/* ─── FULL TEXT SECTION ─────────────────────────────────────────── */
function FullTextSection({ lang }) {
  const isMobile = useMobile();
  const [open, setOpen] = useState(true);
  const paras = lang === "mr" ? CONTENT.paras_mr : CONTENT.paras_en;

  return (
    <div style={{
      background: T.card, borderRadius: T.radius,
      overflow: "hidden",
    }}>
      <SectionHeader
        icon="📜"
        titleMr="पूर्ण संदेश — ट्रस्ट का आगाज"
        titleEn="Full Message — Founding of the Trust"
        lang={lang}
        open={open}
        collapsible={isMobile}
        onClick={() => isMobile && setOpen(o => !o)}
      />
      <div className="section-body" style={{
        maxHeight: (!isMobile || open) ? "9999px" : "0px",
        opacity: (!isMobile || open) ? 1 : 0,
      }}>
        <div style={{ padding: "24px", display: "flex", flexDirection: "column", gap: 16 }}>
          <SalutationCard lang={lang} />
          {paras.map((p, i) => (
            <ParaCard key={i} text={p} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── GLOBE FAB ─────────────────────────────────────────────────── */
function GlobeFAB({ lang, setLang }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ position: "fixed", bottom: 24, right: 24, zIndex: 999 }}>
      {open && (
        <div style={{
          position: "absolute", bottom: 62, right: 0,
          background: T.white, borderRadius: T.radiusSm,
          boxShadow: T.shadowLg, overflow: "hidden",
          minWidth: 148, border: `1px solid ${T.border}`,
          animation: "fadeUp 0.17s ease both",
        }}>
          {[{ code: "mr", label: "मराठी" }, { code: "en", label: "English" }].map(o => (
            <button key={o.code}
              onClick={() => { setLang(o.code); setOpen(false); }}
              style={{
                display: "flex", alignItems: "center", width: "100%",
                padding: "10px 16px", border: "none", cursor: "pointer",
                fontSize: ".83rem", fontWeight: lang === o.code ? 700 : 500,
                background: lang === o.code ? T.greenLight : T.white,
                color: lang === o.code ? T.green : "#555",
                borderLeft: lang === o.code ? `3px solid ${T.green}` : "3px solid transparent",
                fontFamily: T.font, transition: "background 0.12s",
              }}
            >
              {o.label}
            </button>
          ))}
        </div>
      )}
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          width: 52, height: 52, borderRadius: "50%",
          background: T.navyDark,
          border: `2px solid ${T.saffron}`,
          color: T.white, fontSize: 20, cursor: "pointer",
          boxShadow: T.shadowLg,
          display: "flex", alignItems: "center", justifyContent: "center",
          transition: "transform 0.2s",
        }}
        onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"}
        onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
      >
        🌐
      </button>
    </div>
  );
}

/* ─── MAIN COMPONENT ────────────────────────────────────────────── */
export default function TrustIntro() {
  const { lang, setLang } = useLang();

  return (
    <>
      <style>{STYLES}</style>
      <Navbar />
      <Ticker lang={lang} />
      <HeroBanner lang={lang} />

      <div style={{
        maxWidth: 1200, margin: "0 auto",
        padding: "28px 16px 60px",
        display: "flex", flexDirection: "column", gap: 24,
      }}>
        <QuoteBlock lang={lang} />
        <FullTextSection lang={lang} />
        <MissionSection lang={lang} />
        <StatsBar lang={lang} />
        <CTABanner lang={lang} />
      </div>

      <Footer />
    </>
  );
}