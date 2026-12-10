import { useState, useEffect, useRef } from "react";
import Navbar from "./navbar";
import Footer from "./footer";
import { useLang } from "./useLang";

/* ── Design Tokens ── */
const T = {
  bg: "#f0f4f8",
  card: "#ffffff",
  border: "#dde3ed",
  navy: "#0d2236",
  navyDark: "#07151f",
  green: "#1a7a3c",
  amber: "#e87722",
  saffron: "#f59e0b",
  red: "#dc2626",
  purple: "#6d28d9",
  cyan: "#0891b2",
  gold: "#b7791f",
  pink: "#e91e8c",
  softNavy: "#e8edf5",
  softGreen: "#e6f4ec",
  softAmber: "#fef3e2",
  softPurple: "#ede9fe",
  softCyan: "#e0f2fe",
  font: "var(--site-font)",
  shadow: "0 2px 12px rgba(13,34,54,0.10)",
  shadowMd: "0 4px 24px rgba(13,34,54,0.14)",
  shadowLg: "0 8px 40px rgba(13,34,54,0.18)",
  radius: "12px",
};

/* ── Translations ── */
const LANG = {
  en: {
    title: "Education Department",
    subtitle: "खुशहाल मुशायरा Social Welfare & Charitable Trust, Maharashtra",
    tagline: "Empowering communities through quality education & skill development",
    educators: "Our Educators",
    upcomingPrograms: "Upcoming Programs & Notices",
    achievements: "Student Achievements",
    eduTips: "Education Tips & Information",
    stats: ["Active Students", "Educators", "Programs", "Success Rate"],
    statVals: ["2,450", "38", "126", "94%"],
    prev: "← Prev",
    next: "Next →",
    readFull: "READ FULL ARTICLE",
    moreArticles: "More Articles",
    minRead: "min read",
    searchPh: "Search articles...",
  },
  mr: {
    title: "शिक्षण विभाग",
    subtitle: "खुशहाल मुशायरा सामाजिक कल्याण व धर्मादाय ट्रस्ट, महाराष्ट्र",
    tagline: "दर्जेदार शिक्षण व कौशल्य विकासाद्वारे समाजाचे सशक्तीकरण",
    educators: "आमचे शिक्षक",
    upcomingPrograms: "आगामी कार्यक्रम व नोटिसा",
    achievements: "विद्यार्थ्यांच्या उपलब्धी",
    eduTips: "शिक्षण टिप्स व माहिती",
    stats: ["सक्रिय विद्यार्थी", "शिक्षक", "कार्यक्रम", "यश दर"],
    statVals: ["२,४५०", "३८", "१२६", "९४%"],
    prev: "← मागे",
    next: "पुढे →",
    readFull: "संपूर्ण लेख वाचा",
    moreArticles: "अधिक लेख",
    minRead: "मिनिट वाचन",
    searchPh: "लेख शोधा...",
  },
};

/* ── Category badge colors ── */
const CAT_COLOR = {
  ADMISSION:    { bg: "#e91e8c", text: "#fff" },
  SCHOLARSHIPS: { bg: "#1a1a3e", text: "#fff" },
  "EXAM PREP":  { bg: "#1a1a3e", text: "#fff" },
  "E-LEARNING": { bg: "#1a1a3e", text: "#fff" },
  SCHEMES:      { bg: "#1a7a3c", text: "#fff" },
  "CAREER GUIDE":{ bg: "#e87722", text: "#fff" },
};

/* ── Articles Data ── */
const ARTICLES = [
  {
    id: 1,
    cat: "ADMISSION",
    title_en: "Best Colleges in Maharashtra After 12th: Arts, Science & Commerce Guide",
    title_mr: "बारावीनंतर महाराष्ट्रातील सर्वोत्तम महाविद्यालये: कला, विज्ञान व वाणिज्य मार्गदर्शन",
    desc_en: "Struggling to select the right college after completing your 12th standard? Here is a comprehensive guide to the top universities, grade rankings, and admission thresholds in Pune, Mumbai, and Nagpur for engineering, medical, commerce, and humanities.",
    desc_mr: "बारावी पूर्ण केल्यानंतर योग्य महाविद्यालय निवडण्यात अडचण येत आहे? पुणे, मुंबई आणि नागपूरमधील अभियांत्रिकी, वैद्यकीय, वाणिज्य आणि मानविकीसाठी शीर्ष विद्यापीठे, श्रेणी क्रमवारी आणि प्रवेश उंबरठ्याचे सर्वसमावेशक मार्गदर्शन.",
    date_en: "June 8, 2026",
    date_mr: "जून ८, २०२६",
    readTime: 6,
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=900&q=80",
    featured: true,
  },
  {
    id: 2,
    cat: "SCHOLARSHIPS",
    title_en: "Top 10 Scholarships for Maharashtra Students in 2026",
    title_mr: "२०२६ मध्ये महाराष्ट्र विद्यार्थ्यांसाठी शीर्ष १० शिष्यवृत्ती",
    desc_en: "A complete list of government and private scholarships available for students in Maharashtra, including eligibility criteria, application deadlines, and award amounts.",
    desc_mr: "महाराष्ट्रातील विद्यार्थ्यांसाठी उपलब्ध सरकारी आणि खाजगी शिष्यवृत्तींची संपूर्ण यादी, पात्रता निकष, अर्ज अंतिम तारखा आणि पुरस्कार रक्कम.",
    date_en: "May 22, 2026",
    date_mr: "मे २२, २०२६",
    readTime: 5,
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80",
  },
  {
    id: 3,
    cat: "EXAM PREP",
    title_en: "How to Crack MPSC Rajyaseva in First Attempt",
    title_mr: "पहिल्याच प्रयत्नात MPSC राज्यसेवा कसे उत्तीर्ण व्हावे",
    desc_en: "Expert strategies, study plans, and time management tips from toppers who cleared MPSC Rajyaseva in their first attempt. Includes subject-wise preparation guide.",
    desc_mr: "पहिल्याच प्रयत्नात MPSC राज्यसेवा उत्तीर्ण झालेल्या टॉपर्सकडून तज्ञ धोरणे, अभ्यास योजना आणि वेळ व्यवस्थापन टिप्स. विषयनिहाय तयारी मार्गदर्शिका समाविष्ट.",
    date_en: "May 15, 2026",
    date_mr: "मे १५, २०२६",
    readTime: 8,
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&q=80",
  },
  {
    id: 4,
    cat: "E-LEARNING",
    title_en: "Best Free Online Learning Platforms for Students in 2026",
    title_mr: "२०२६ मध्ये विद्यार्थ्यांसाठी सर्वोत्तम मोफत ऑनलाइन शिक्षण प्लॅटफॉर्म",
    desc_en: "Explore the top free e-learning platforms including SWAYAM, NPTEL, Khan Academy, and Coursera that offer certified courses for school and college students.",
    desc_mr: "SWAYAM, NPTEL, Khan Academy आणि Coursera सह शीर्ष मोफत ई-लर्निंग प्लॅटफॉर्म एक्सप्लोर करा जे शाळा आणि महाविद्यालयीन विद्यार्थ्यांसाठी प्रमाणित अभ्यासक्रम देतात.",
    date_en: "May 10, 2026",
    date_mr: "मे १०, २०२६",
    readTime: 4,
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&q=80",
  },
  {
    id: 5,
    cat: "SCHEMES",
    title_en: "Maharashtra Government Education Schemes You Must Know",
    title_mr: "महाराष्ट्र सरकारच्या शिक्षण योजना ज्या तुम्हाला माहित असणे आवश्यक आहे",
    desc_en: "A detailed overview of state government schemes like Rajarshi Shahu Maharaj Scholarship, EBC Scholarship, and Minority Scholarship for students from all backgrounds.",
    desc_mr: "राजर्षी शाहू महाराज शिष्यवृत्ती, EBC शिष्यवृत्ती आणि अल्पसंख्याक शिष्यवृत्ती यासारख्या राज्य सरकारच्या योजनांचे सर्व पार्श्वभूमीच्या विद्यार्थ्यांसाठी तपशीलवार विहंगावलोकन.",
    date_en: "April 28, 2026",
    date_mr: "एप्रिल २८, २०२६",
    readTime: 7,
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&q=80",
  },
  {
    id: 6,
    cat: "CAREER GUIDE",
    title_en: "Career Options After 12th Science: Complete Roadmap 2026",
    title_mr: "बारावी विज्ञानानंतर करिअर पर्याय: संपूर्ण रोडमॅप २०२६",
    desc_en: "From engineering and medicine to data science and biotechnology — a complete career roadmap for science students after 12th with salary insights and top colleges.",
    desc_mr: "अभियांत्रिकी आणि वैद्यकशास्त्रापासून डेटा सायन्स आणि बायोटेक्नॉलॉजीपर्यंत — पगाराची माहिती आणि शीर्ष महाविद्यालयांसह बारावी विज्ञान विद्यार्थ्यांसाठी संपूर्ण करिअर रोडमॅप.",
    date_en: "April 18, 2026",
    date_mr: "एप्रिल १८, २०२६",
    readTime: 9,
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&q=80",
  },
  {
    id: 7,
    cat: "EXAM PREP",
    title_en: "JEE Main 2026: Important Topics, Weightage & Last-Minute Tips",
    title_mr: "JEE Main २०२६: महत्त्वाचे विषय, वेटेज आणि शेवटच्या क्षणाच्या टिप्स",
    desc_en: "Chapter-wise weightage analysis, most important topics, and last-minute revision strategies for JEE Main 2026 from IIT alumni and coaching experts.",
    desc_mr: "IIT माजी विद्यार्थी आणि कोचिंग तज्ञांकडून JEE Main 2026 साठी अध्यायनिहाय वेटेज विश्लेषण, सर्वात महत्त्वाचे विषय आणि शेवटच्या क्षणाच्या उजळणी धोरणे.",
    date_en: "April 5, 2026",
    date_mr: "एप्रिल ५, २०२६",
    readTime: 6,
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=80",
  },
];

const FILTER_CATS = ["ALL", "ADMISSION", "SCHOLARSHIPS", "EXAM PREP", "E-LEARNING", "SCHEMES", "CAREER GUIDE"];

/* ── Keyframes ── */
const KEYFRAMES = `
@keyframes fadeUp { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
@keyframes shimmer { 0%{background-position:200% center} 100%{background-position:-200% center} }
* { box-sizing: border-box; }
@media (max-width: 640px) {
  .edu-featured { grid-template-columns: minmax(0, 1fr) !important; }
  .edu-featured-image { min-height: 220px !important; }
  .edu-featured-copy { padding: 24px 20px !important; }
}
`;

/* ── FadeIn wrapper ── */
function FadeIn({ children, delay = 0 }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVis(true); obs.disconnect(); }
    }, { threshold: 0.06 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} style={{
      animation: vis ? `fadeUp 0.5s ease ${delay}s both` : "none",
      opacity: vis ? 1 : 0,
    }}>
      {children}
    </div>
  );
}

/* ── Category Badge ── */
function CatBadge({ cat }) {
  const c = CAT_COLOR[cat] || { bg: "#1a1a3e", text: "#fff" };
  return (
    <span style={{
      background: c.bg, color: c.text,
      fontSize: "0.65rem", fontWeight: 800,
      padding: "4px 10px", borderRadius: 20,
      letterSpacing: "0.6px", textTransform: "uppercase",
      display: "inline-block",
    }}>
      {cat}
    </span>
  );
}

/* ── Featured Article ── */
function FeaturedArticle({ article, lang, L }) {
  const [hov, setHov] = useState(false);
  return (
    <div style={{
      background: "#fff", borderRadius: 16,
      overflow: "hidden",
      boxShadow: hov ? T.shadowLg : T.shadowMd,
      border: "1px solid #eee",
      display: "grid", gridTemplateColumns: "58% 1fr",
      transition: "box-shadow 0.22s ease",
      marginBottom: 40,
    }}
      className="edu-featured"
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      {/* Left: image */}
      <div className="edu-featured-image" style={{ position: "relative", overflow: "hidden", minHeight: 380 }}>
        <img
          src={article.image}
          alt={article[`title_${lang}`]}
          style={{
            width: "100%", height: "100%", objectFit: "cover", display: "block",
            transform: hov ? "scale(1.04)" : "scale(1)",
            transition: "transform 0.5s ease",
          }}
        />
        <div style={{ position: "absolute", top: 16, left: 16 }}>
          <CatBadge cat={article.cat} />
        </div>
      </div>

      {/* Right: content */}
      <div className="edu-featured-copy" style={{ padding: "36px 40px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
        {/* Date + read time */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#888", fontSize: "0.82rem" }}>
            <span>📅</span>
            <span>{article[`date_${lang}`]}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#888", fontSize: "0.82rem" }}>
            <span>🕐</span>
            <span>{article.readTime} {L.minRead}</span>
          </div>
        </div>

        {/* Title */}
        <h2 className="site-section-title" style={{ margin: 0, color: T.navy, fontFamily: T.font }}>
          {article[`title_${lang}`]}
        </h2>

        {/* Description */}
        <p style={{
          margin: 0, fontSize: "0.9rem", color: "#555",
          lineHeight: 1.7, fontFamily: T.font,
        }}>
          {article[`desc_${lang}`]}
        </p>

        {/* Read more */}
        <div style={{ marginTop: 8 }}>
          <button style={{
            background: "none", border: "none", padding: 0,
            fontWeight: 800, fontSize: "0.82rem", color: T.navy,
            letterSpacing: "1.5px", textTransform: "uppercase",
            cursor: "pointer", fontFamily: T.font,
            borderBottom: `2px solid ${T.navy}`,
            paddingBottom: 2,
            transition: "color 0.18s, border-color 0.18s",
          }}
            onMouseEnter={e => { e.currentTarget.style.color = T.pink; e.currentTarget.style.borderColor = T.pink; }}
            onMouseLeave={e => { e.currentTarget.style.color = T.navy; e.currentTarget.style.borderColor = T.navy; }}
          >
            {L.readFull}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Article Card (grid) ── */
function ArticleCard({ article, lang, L, index }) {
  const [hov, setHov] = useState(false);
  return (
    <FadeIn delay={index * 0.06}>
      <div
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          background: "#fff", borderRadius: 12,
          overflow: "hidden", cursor: "pointer",
          boxShadow: hov ? T.shadowLg : T.shadow,
          border: `1px solid ${hov ? "#ddd" : "#eee"}`,
          transform: hov ? "translateY(-4px)" : "translateY(0)",
          transition: "all 0.25s ease",
        }}
      >
        {/* Image */}
        <div style={{ position: "relative", overflow: "hidden", height: 200 }}>
          <img
            src={article.image}
            alt={article[`title_${lang}`]}
            style={{
              width: "100%", height: "100%", objectFit: "cover", display: "block",
              transform: hov ? "scale(1.06)" : "scale(1)",
              transition: "transform 0.4s ease",
            }}
          />
          <div style={{ position: "absolute", top: 12, left: 12 }}>
            <CatBadge cat={article.cat} />
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: "16px 18px 20px" }}>
          <h3 style={{
            margin: "0 0 8px", fontSize: "0.95rem", fontWeight: 800,
            color: T.navy, lineHeight: 1.35, fontFamily: T.font,
            display: "-webkit-box", WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical", overflow: "hidden",
          }}>
            {article[`title_${lang}`]}
          </h3>
          <p style={{
            margin: "0 0 12px", fontSize: "0.8rem", color: "#666",
            lineHeight: 1.6, fontFamily: T.font,
            display: "-webkit-box", WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical", overflow: "hidden",
          }}>
            {article[`desc_${lang}`]}
          </p>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontSize: "0.72rem", color: "#aaa" }}>{article[`date_${lang}`]}</span>
            <span style={{ fontSize: "0.72rem", color: "#aaa" }}>🕐 {article.readTime} {L.minRead}</span>
          </div>
        </div>
      </div>
    </FadeIn>
  );
}

/* ── Main Component ── */
export default function Education() {
  const { lang } = useLang();
  const [activeCat, setActiveCat] = useState("ALL");
  const [search, setSearch] = useState("");
  const L = LANG[lang];

  const featured = ARTICLES.find(a => a.featured);
  const rest = ARTICLES.filter(a => !a.featured);

  const filtered = rest.filter(a => {
    const matchCat = activeCat === "ALL" || a.cat === activeCat;
    const q = search.toLowerCase();
    const matchSearch = !q ||
      a[`title_${lang}`].toLowerCase().includes(q) ||
      a[`desc_${lang}`].toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  const showFeatured = activeCat === "ALL" && !search;

  return (
    <div style={{ fontFamily: T.font, background: "#f7f8fa", minHeight: "100vh" }}>
      <style>{KEYFRAMES}</style>
      <Navbar />

      {/* ── Banner ── */}
      <div style={{
        background: "linear-gradient(135deg, #fff7ed 0%, #ffedd5 55%, #fff7ed 100%)",
        borderBottom: "2px solid #fed7aa",
        padding: "32px 0 26px",
      }}>
        <div className="site-container" style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 48, height: 48, borderRadius: "50%", background: "#ffedd5", border: "2px solid #fed7aa", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, flexShrink: 0 }}>🎓</div>
          <div>
            <div className="site-page-title" style={{ fontWeight: 900, color: "#9a3412", marginBottom: 4, letterSpacing: "0.5px", fontFamily: T.font }}>
              {lang === "mr" ? L.title : L.title}
            </div>
            <div className="site-page-subtitle" style={{ color: "#c2410c", fontFamily: T.font }}>{L.tagline}</div>
          </div>
        </div>
      </div>

      <main className="site-container" style={{ paddingBlock: "32px 80px" }}>

        {/* ── Filter pills + Search ── */}
        <div style={{
          background: "#fff", borderRadius: 50,
          padding: "10px 16px", marginBottom: 32,
          boxShadow: T.shadow,
          display: "flex", alignItems: "center",
          justifyContent: "space-between", flexWrap: "wrap", gap: 10,
        }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {FILTER_CATS.map(cat => {
              const active = activeCat === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCat(cat)}
                  style={{
                    padding: "8px 18px", borderRadius: 50,
                    border: active ? "none" : "1.5px solid #ddd",
                    background: active ? "#EA580C" : "#fff",
                    color: active ? "#fff" : "#444",
                    fontWeight: active ? 700 : 500,
                    fontSize: "0.85rem", cursor: "pointer",
                    transition: "all 0.18s ease",
                    boxShadow: active ? "0 4px 14px rgba(234,88,12,0.25)" : "none",
                  }}
                  onMouseEnter={e => { if (!active) { e.currentTarget.style.borderColor = "#EA580C"; e.currentTarget.style.color = "#EA580C"; } }}
                  onMouseLeave={e => { if (!active) { e.currentTarget.style.borderColor = "#ddd"; e.currentTarget.style.color = "#444"; } }}
                >
                  {cat === "ALL" ? (lang === "mr" ? "सर्व" : "All") : cat.charAt(0) + cat.slice(1).toLowerCase().replace(" prep", " Prep").replace("e-learning", "E-Learning").replace("career guide", "Career Guide")}
                </button>
              );
            })}
          </div>

          {/* Search */}
          <div style={{
            display: "flex", alignItems: "center", gap: 8,
            border: "1.5px solid #e8e8e8", borderRadius: 50,
            padding: "8px 16px", background: "#fafafa", minWidth: 220,
          }}>
            <span style={{ color: "#aaa", fontSize: 14 }}>🔍</span>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder={L.searchPh}
              style={{
                border: "none", outline: "none", background: "transparent",
                fontSize: "0.85rem", color: "#333", width: "100%",
                fontFamily: T.font,
              }}
            />
          </div>
        </div>

        {/* ── Featured Article ── */}
        {showFeatured && featured && (
          <FeaturedArticle article={featured} lang={lang} L={L} />
        )}

        {/* ── More Articles ── */}
        <div style={{ marginBottom: 20 }}>
          <div style={{
            display: "flex", alignItems: "center", gap: 10,
            marginBottom: 24,
          }}>
            <div style={{ width: 4, height: 28, background: "#EA580C", borderRadius: 2 }} />
            <h2 className="site-section-title" style={{ margin: 0, color: T.navy, fontFamily: T.font }}>
              {L.moreArticles}
            </h2>
          </div>

          {filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 16px", color: "#bbb" }}>
              <div style={{ fontSize: "2.5rem", marginBottom: 12 }}>📭</div>
              <div style={{ fontSize: "1rem", fontWeight: 600 }}>
                {lang === "mr" ? "कोणतेही लेख सापडले नाहीत" : "No articles found"}
              </div>
            </div>
          ) : (
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 320px), 1fr))",
              gap: 24,
            }}>
              {filtered.map((article, i) => (
                <ArticleCard key={article.id} article={article} lang={lang} L={L} index={i} />
              ))}
            </div>
          )}
        </div>

      </main>

      <Footer />
    </div>
  );
}
