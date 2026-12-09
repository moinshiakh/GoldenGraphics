import React from "react";
import { useLang } from "./useLang";
import businessImgDesktop from "./assets/banner-2.png";
import businessImgMobile from "./assets/banner-2_Mobile.png";

// ---------- SVG Icons ----------
const BloodIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7" style={{ color: "#e91e8c" }}>
    <path d="M12 2C12 2 5 10.5 5 15a7 7 0 0 0 14 0C19 10.5 12 2 12 2z" />
  </svg>
);

const HeartHandIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7" style={{ color: "#16a34a" }}>
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7" style={{ color: "#2563eb" }}>
    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
  </svg>
);

const GraduationIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7" style={{ color: "#ea580c" }}>
    <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zm0 12.08L4.95 11 12 7.08 19.05 11 12 15.08z" />
    <path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z" />
  </svg>
);

const ArrowRight = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
    <path d="M9 18l6-6-6-6" />
  </svg>
);

const CallIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0">
    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
  </svg>
);

const PinIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
  </svg>
);

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-4 h-4 shrink-0">
    <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const StarIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

// ---------- Data ----------
const HADEES = [
  {
    mr: "\"खरेच, अल्लाहाने तुमच्यासाठी दीन सोपा केला आहे, कठीण केला नाही.\"",
    en: "\"Indeed, Allah has made religion easy for you, not difficult.\"",
    ref: "सहीह बुखारी: 39",
  },
  {
    mr: "\"तुमच्यापैकी सर्वोत्तम तो आहे जो आपल्या कुटुंबासाठी सर्वोत्तम आहे.\"",
    en: "\"The best of you is he who is best to his family.\"",
    ref: "तिर्मिजी: 3895",
  },
  {
    mr: "\"स्मित हास्य हे सदकाचा एक प्रकार आहे.\"",
    en: "\"A smile in the face of your brother is charity.\"",
    ref: "तिर्मिजी: 1956",
  },
  {
    mr: "\"जो माणूस दयाळू नाही त्याला दयाळूपणा दिला जात नाही.\"",
    en: "\"He who is not merciful to others will not be treated mercifully.\"",
    ref: "बुखारी: 6013",
  },
  {
    mr: "\"चांगले बोलावे किंवा गप्प राहावे — हीच खरी अक्कल.\"",
    en: "\"Speak good or remain silent — this is true wisdom.\"",
    ref: "बुखारी: 6018",
  },
];

const quickLinks = [
  {
    icon: <BloodIcon />,
    title: "BLOOD GROUP",
    subtitle: "रक्तदात्यांची यादी आणि माहिती",
    gradient: "linear-gradient(135deg, #7c3aed, #a855f7)",
    hoverGradient: "linear-gradient(135deg, #a855f7, #7c3aed)",
    shadow: "rgba(124,58,237,0.35)",
    link: "/blood-donation",
  },
  {
    icon: <HeartHandIcon />,
    title: "DONATE POOR",
    subtitle: "गरीब आणि गरजू लोकांना मदद करा",
    gradient: "linear-gradient(135deg, #16a34a, #4ade80)",
    hoverGradient: "linear-gradient(135deg, #4ade80, #16a34a)",
    shadow: "rgba(22,163,74,0.35)",
    link: "/donate-poor",
  },
  {
    icon: <PhoneIcon />,
    title: "VIP NUMBERS",
    subtitle: "महत्त्वाचे हेल्पलाईन क्रमांक एका क्लिकवर",
    gradient: "linear-gradient(135deg, #2563eb, #60a5fa)",
    hoverGradient: "linear-gradient(135deg, #60a5fa, #2563eb)",
    shadow: "rgba(37,99,235,0.35)",
    link: "/vip-numbers",
  },
  {
    icon: <GraduationIcon />,
    title: "EDUCATION UPDATE",
    subtitle: "शैक्षणिक अपडेट्स, शिष्यवृत्ती आणि नवीन माहिती",
    gradient: "linear-gradient(135deg, #ea580c, #fb923c)",
    hoverGradient: "linear-gradient(135deg, #fb923c, #ea580c)",
    shadow: "rgba(234,88,12,0.35)",
    link: "/education-portal",
  },
];

// ---------- Hadees Ticker ----------
function HadeesTicker({ isEnglish }) {
  const items = [...HADEES, ...HADEES];
  return (
    <div className="hadees-ticker-wrap w-full overflow-hidden"
      style={{
        background: "#404040",
        borderBottom: "1px solid #444",
      }}
    >
      <div className="flex items-stretch" style={{ minHeight: 44 }}>
        {/* Scrolling strip only */}
        <div className="flex-1 overflow-hidden relative">
          <div className="hadees-ticker-inner flex items-center h-full">
            {items.map((h, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-3 whitespace-nowrap"
                style={{
                  padding: "0 32px",
                  color: "rgba(255,255,255,0.88)",
                  fontSize: "16px",
                  fontFamily: "var(--site-font)",
                }}
              >
                <span style={{ color: "#d4af37", fontSize: "16px" }}>✦</span>
                {isEnglish ? h.en : h.mr}
                <span
                  className="font-bold"
                  style={{
                    color: "#d4af37", fontSize: "16px",
                    background: "rgba(212,175,55,0.14)",
                    border: "1px solid rgba(212,175,55,0.28)",
                    borderRadius: 20, padding: "1px 9px",
                  }}
                >
                  {h.ref}
                </span>
                <span style={{ color: "rgba(212,175,55,0.3)" }}>◆</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Business Advertising Banner (responsive) ----------
function BusinessCard() {
  return (
    <div className="promo-card w-full rounded-3xl overflow-hidden shadow-2xl">
      <picture className="block w-full">
        <source media="(max-width: 639px)" srcSet={businessImgMobile} />
        <img
          src={businessImgDesktop}
          alt="Golden Graphics – Design, Print & Publish"
          className="w-full h-auto max-w-full block"
          style={{ objectFit: "cover" }}
        />
      </picture>
    </div>
  );
}

// ---------- Main Home ----------
export default function Home() {
  const { lang } = useLang();
  const isEnglish = lang === "en";

  return (
    <section
      id="home"
      className="w-full bg-white overflow-hidden"
      style={{ fontFamily: "var(--site-font)" }}
    >

      {/* ═══════════════════════════════════════
          HADEES MARQUEE TICKER — sits at top
      ═══════════════════════════════════════ */}
      <HadeesTicker isEnglish={isEnglish} />

      {/* ═══════════════════════════════════════
          HERO
      ═══════════════════════════════════════ */}
      <div className="site-container py-10 md:py-14 lg:py-16">
        <div className="home-hero-grid grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

          {/* ── LEFT: Text ── */}
          <div className="home-hero-copy flex flex-col gap-5 justify-center order-1 lg:col-span-4">
            <div>
              <h1 className="site-page-title home-title text-gray-900" style={{ fontWeight: 700 }}>
                {isEnglish ? "Come together," : "एकत्र येऊया,"}
              </h1>
              <h1
                className="site-page-title home-title"
                style={{ color: "#e91e8c", fontWeight: 600 }}
              >
                {isEnglish ? "Let's build a stronger society!" : "समाज घडवूया!"}
              </h1>
            </div>

            {/* Divider */}
            <div className="flex items-center gap-2 w-36">
              <div
                className="h-0.5 flex-1 rounded-full"
                style={{ background: "linear-gradient(to right, #e91e8c, #f97316)" }}
              />
              <div className="w-2 h-2 rounded-full bg-pink-500" />
              <div
                className="h-0.5 flex-1 rounded-full"
                style={{ background: "linear-gradient(to left, #e91e8c, #f97316)" }}
              />
            </div>

            <p className="text-gray-700 leading-relaxed text-base lg:text-lg max-w-md" style={{ fontWeight: 400 }}>
              {isEnglish
                ? "We are committed to education, healthcare, employment, women's empowerment, and social unity. Together, let's create a brighter future."
                : "शिक्षण, आरोग्य, रोजगार, महिला सशक्तीकरण आणि सामाजिक एकतेसाठी आम्ही कटिबद्ध आहोत. चला, एकत्र येऊन उज्ज्वल भविष्य घडवूया."}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              <button className="cta-gradient flex items-center gap-1.5 font-bold text-white px-5 py-2.5 rounded-full shadow-lg text-sm whitespace-nowrap" style={{ fontWeight: 700 }}>
                <CallIcon />
                {isEnglish ? "Contact the helpline" : "हेल्पलाईनशी संपर्क करा"}
              </button>

              <button className="cta-outline relative overflow-hidden font-bold px-5 py-2.5 rounded-full text-sm whitespace-nowrap" style={{ fontWeight: 600 }}>
                <span className="relative z-10 flex items-center gap-1.5">
                  {isEnglish ? "Explore services" : "सेवा एक्सप्लोर करा"} <ArrowRight />
                </span>
              </button>
            </div>
          </div>

          {/* ── RIGHT: Business card full width ── */}
          <div className="home-hero-business order-2 w-full lg:col-span-8">
            <BusinessCard />
          </div>

        </div>

        {/* ── Quick link cards (commented-out section — kept as-is) ── */}
        {/* <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-8">
          {quickLinks.map((item, i) => (
            <Link key={i} to={item.link || "#"} className="quick-link-card relative overflow-hidden flex items-center gap-4 rounded-2xl px-5 py-4 text-white group cursor-pointer"
              style={{ "--grad": item.gradient, "--grad-hover": item.hoverGradient, background: item.gradient, boxShadow: `0 6px 20px ${item.shadow}` }}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 bg-white bg-opacity-20 group-hover:bg-opacity-30 transition-all relative z-10">
                {item.icon}
              </div>
              <div className="flex-1 relative z-10">
                <div className="font-black text-sm tracking-wide leading-tight">{item.title}</div>
                <div className="text-xs opacity-90 leading-snug mt-0.5">{item.subtitle}</div>
              </div>
              <div className="opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all relative z-10">
                <ArrowRight />
              </div>
            </Link>
          ))}
        </div> */}
      </div>

      <style>{`
        /* Hadees ticker animation */
        @keyframes marqueeFlow {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .hadees-ticker-inner {
          display: inline-flex;
          white-space: nowrap;
          animation: marqueeFlow 90s linear infinite;
        }
        .hadees-ticker-wrap:hover .hadees-ticker-inner {
          animation-play-state: paused;
        }
        .hadees-more-btn:hover {
          background: rgba(212,175,55,0.22) !important;
          color: #f5e17a !important;
          transform: translateY(-1px);
        }

        /* Business card shimmer */
        @keyframes shimmer {
          0%   { background-position: -600px 0; }
          100% { background-position:  600px 0; }
        }
        .biz-shimmer { animation: shimmer 3.5s linear infinite; }

        /* Live dot pulse */
        @keyframes livePulse {
          0%,100% { opacity: 1; transform: scale(1); }
          50%      { opacity: 0.5; transform: scale(1.4); }
        }
        .live-dot { animation: livePulse 1.8s ease-in-out infinite; }

        /* Check item hover */
        .check-item { transition: transform 0.18s ease, color 0.18s ease; }
        .check-item:hover { transform: translateX(4px); }
        .check-item:hover .check-dot { background: #facc15 !important; }

        /* Phone hover */
        .biz-phone { transition: color 0.18s ease; }
        .biz-phone:hover { color: #facc15 !important; }

        /* Primary helpline CTA */
        .cta-gradient {
          background-image: linear-gradient(135deg, #f97316, #e91e8c, #f97316);
          background-size: 200% 100%;
          background-position: 0% 0%;
          border: none;
          cursor: pointer;
          transition: background-position 0.5s ease, transform 0.22s ease, box-shadow 0.22s ease;
        }
        .cta-gradient:hover {
          background-position: 100% 0%;
          transform: translateY(-2px) scale(1.03);
          box-shadow: 0 8px 28px rgba(233,30,140,0.4);
        }

        /* Secondary outline CTA */
        .cta-outline {
          border: 2px solid #e91e8c;
          color: #e91e8c;
          background: transparent;
          cursor: pointer;
          transition: color 0.25s ease, transform 0.22s ease;
        }
        .cta-outline::before {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, #e91e8c, #f97316);
          transform: translateX(-101%);
          transition: transform 0.35s cubic-bezier(0.4,0,0.2,1);
          z-index: 0;
          border-radius: inherit;
        }
        .cta-outline:hover::before { transform: translateX(0); }
        .cta-outline:hover { color: #fff; transform: translateY(-2px); }

        /* Promo card lift */
        .promo-card { transition: transform 0.32s ease, box-shadow 0.32s ease; }
        .promo-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 54px rgba(0,0,0,0.28) !important;
        }
        .promo-card .bg-cover { transition: transform 0.6s ease; }
        .promo-card:hover .bg-cover { transform: scale(1.07); }

        .home-title {
          font-size: clamp(2rem, 3.2vw, 2.75rem);
          line-height: 1.2;
        }

        .home-hero-copy > p {
          font-size: var(--site-body-size);
        }

        @media (max-width: 767px) {
          .home-hero-grid { grid-template-columns: minmax(0, 1fr); }
          .home-hero-copy,
          .home-hero-business { min-width: 0; width: 100%; }
          .home-hero-business .promo-card,
          .home-hero-business picture,
          .home-hero-business img { width: 100%; max-width: 100%; }
        }

        /* Circular booking badge */
        .badge-cta {
          background-image: linear-gradient(135deg, #facc15, #f97316, #facc15);
          background-size: 200% 200%;
          background-position: 0% 0%;
          color: #1e1b4b;
          border: none;
          cursor: pointer;
          box-shadow: 0 6px 20px rgba(250,204,21,0.4);
          transition: background-position 0.5s ease, transform 0.28s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.28s ease;
        }
        .badge-cta:hover {
          background-position: 100% 100%;
          transform: scale(1.08) rotate(4deg);
          box-shadow: 0 10px 30px rgba(250,204,21,0.55);
        }

        /* Quick link cards */
        .quick-link-card {
          background-image: var(--grad);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .quick-link-card:hover {
          background-image: var(--grad-hover);
          transform: translateY(-3px) scale(1.03);
        }

        @media (prefers-reduced-motion: reduce) {
          .hadees-ticker-inner,
          .biz-shimmer,
          .live-dot,
          .cta-gradient,
          .cta-outline::before,
          .promo-card,
          .badge-cta,
          .quick-link-card { transition: none !important; animation: none !important; }
        }
      `}</style>
    </section>
  );
}