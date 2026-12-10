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
  return (
    <section
      id="home"
      className="w-full bg-white overflow-hidden"
      style={{ fontFamily: "var(--site-font)" }}
    >

      {/* ═══════════════════════════════════════
          HERO
      ═══════════════════════════════════════ */}
      <div className="site-header-frame pt-4 pb-10 md:pt-6 md:pb-14 lg:pt-8 lg:pb-16">
        <BusinessCard />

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

        /* Promo card lift */
        .promo-card { transition: transform 0.32s ease, box-shadow 0.32s ease; }
        .promo-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 54px rgba(0,0,0,0.28) !important;
        }
        .promo-card .bg-cover { transition: transform 0.6s ease; }
        .promo-card:hover .bg-cover { transform: scale(1.07); }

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
          .biz-shimmer,
          .live-dot,
          .promo-card,
          .badge-cta,
          .quick-link-card { transition: none !important; animation: none !important; }
        }
      `}</style>
    </section>
  );
}