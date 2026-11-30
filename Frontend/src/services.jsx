/**
 * Services.jsx
 *
 * IMPORTS NEEDED in your project:
 <Services />
 */

import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLang } from './useLang'

// ── Favicon SVG (white) for icon bubble
const FaviconIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" fill="none" viewBox="0 0 48 46">
    <path fill="#ffffff" d="M25.946 44.938c-.664.845-2.021.375-2.021-.698V33.937a2.26 2.26 0 0 0-2.262-2.262H10.287c-.92 0-1.456-1.04-.92-1.788l7.48-10.471c1.07-1.497 0-3.578-1.842-3.578H1.237c-.92 0-1.456-1.04-.92-1.788L10.013.474c.214-.297.556-.474.92-.474h28.894c.92 0 1.456 1.04.92 1.788l-7.48 10.471c-1.07 1.498 0 3.579 1.842 3.579h11.377c.943 0 1.473 1.088.89 1.83L25.947 44.94z"/>
  </svg>
)

// ── Per-title SVG icons (white) ─────────────────────────────────
const IconBlood = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="#fff"><path d="M12 2C12 2 5 10.5 5 15a7 7 0 0 0 14 0C19 10.5 12 2 12 2z"/></svg>
const IconHeart = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="#fff"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
const IconPhone = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="#fff"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
const IconGrad = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="#fff"><path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zm0 12.08L4.95 11 12 7.08 19.05 11 12 15.08z"/><path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z"/></svg>
const IconWorker = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="#fff"><path d="M12 2a5 5 0 1 0 0 10A5 5 0 0 0 12 2zm0 12c-5.33 0-8 2.67-8 4v2h16v-2c0-1.33-2.67-4-8-4z"/><path d="M18 2v2h-2V2h-2v4h6V2h-2z"/></svg>
const IconCart = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="#fff"><path d="M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM5.17 5H2V3H0v2h2l3.6 7.59L4.25 15A2 2 0 0 0 6 18h14v-2H6.42l1.1-2H19a2 2 0 0 0 1.75-1.03l3.24-5.88A1 1 0 0 0 23.12 5H5.17z"/></svg>
const IconRings = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="#fff"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/></svg>
const IconBuilding = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="#fff"><path d="M12 2L2 7v2h20V7L12 2zm-7 9v7H3v2h18v-2h-2v-7h-2v7h-2v-7h-2v7h-2v-7H7zm7-4a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/></svg>
const IconBriefcase = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="#fff"><path d="M20 7h-4V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2zm-10-2h4v2h-4V5zm10 14H4V9h16v10z"/></svg>
const IconPolice = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="#fff"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 4l5 2.18V11c0 3.5-2.33 6.79-5 7.93-2.67-1.14-5-4.43-5-7.93V7.18L12 5z"/></svg>
const IconHome = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="#fff"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
const IconStore = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="#fff"><path d="M20 4H4v2l8 5 8-5V4zM4 13v7h16v-7l-8 5-8-5z"/></svg>

// ── Service data ────────────────────────────────────────────────
const services = [
  {
    svgIcon: <IconBlood />,
    gradient: 'from-pink-500 to-fuchsia-700',
    glow: 'rgba(233,30,140,0.45)',
    titleColor: '#E91E8C',
    title: 'ब्लड डोनेशन',
    titleEn: 'Blood Donation',
    desc: 'रक्तदान करा आणि जीव वाचवा',
    descEn: 'Donate blood and help save lives',
    link: '/blood-donation',
  },
  {
    svgIcon: <IconHeart />,
    gradient: 'from-green-400 to-green-600',
    glow: 'rgba(22,163,74,0.45)',
    titleColor: '#16A34A',
    title: 'मदत आणि सेवा',
    titleEn: 'Help & Support',
    desc: 'गरजूंना मदत आणि सहकार्य',
    descEn: 'Support people who need help',
    link: '/donate-poor',
  },
  {
    svgIcon: <IconPhone />,
    gradient: 'from-blue-500 to-blue-700',
    glow: 'rgba(37,99,235,0.45)',
    titleColor: '#2563EB',
    title: 'हेल्पलाईन',
    titleEn: 'Helpline',
    desc: 'त्वरित संपर्क आणि सहाय्य',
    descEn: 'Quick contact and assistance',
    link: '/contact-numbers',
  },
  {
    svgIcon: <IconGrad />,
    gradient: 'from-orange-400 to-orange-600',
    glow: 'rgba(234,88,12,0.45)',
    titleColor: '#EA580C',
    title: 'शिक्षण सहाय्य',
    titleEn: 'Education Support',
    desc: 'शिक्षणासाठी मार्गदर्शन व मदत',
    descEn: 'Guidance and assistance for education',
    link: '/education-portal',
  },
  {
    svgIcon: <IconWorker />,
    gradient: 'from-blue-500 to-blue-700',
    glow: 'rgba(59,130,246,0.45)',
    titleColor: '#2563EB',
    title: 'कामगार सेवा',
    titleEn: 'Labour Service',
    desc: 'मजूर आणि कामगार सेवा व मदत',
    descEn: 'Services and support for workers',
    link: '/labour-service',
  },
  {
    svgIcon: <IconCart />,
    gradient: 'from-green-400 to-green-600',
    glow: 'rgba(22,163,74,0.45)',
    titleColor: '#16A34A',
    title: 'खरेदी-विक्री',
    titleEn: 'Sell / Buy',
    desc: 'वस्तू खरेदी-विक्री साठी प्लॅटफॉर्म',
    descEn: 'A platform to buy and sell goods',
    link: '/buy-sell',
  },
  {
    svgIcon: <IconRings />,
    gradient: 'from-pink-500 to-rose-600',
    glow: 'rgba(236,72,153,0.45)',
    titleColor: '#DB2777',
    title: 'विवाह संबंधित',
    titleEn: 'Marriage Topic',
    desc: 'रिश्ते शोध, माहिती आणि संपर्क सुविधा',
    descEn: 'Find profiles, information, and contact options',
    link: '/marriage-profiles',
  },
  {
    svgIcon: <IconBuilding />,
    gradient: 'from-orange-400 to-orange-600',
    glow: 'rgba(234,88,12,0.45)',
    titleColor: '#EA580C',
    title: 'नगरपालिका तक्रार',
    titleEn: 'Municipal Complaint',
    desc: 'तक्रार नोंदवा आणि निराकरण मिळवा',
    descEn: 'Submit a complaint and get it resolved',
    link: '/complaint-portal',
  },
  {
    svgIcon: <IconBriefcase />,
    gradient: 'from-purple-500 to-violet-700',
    glow: 'rgba(124,58,237,0.45)',
    titleColor: '#7C3AED',
    title: 'रोजगार उपक्रम',
    titleEn: 'Employment',
    desc: 'रोजगाराच्या संधी उपलब्ध करून देणे',
    descEn: 'Connecting people with employment opportunities',
    link: '/job-portal',
  },
  {
    svgIcon: <IconPolice />,
    gradient: 'from-teal-400 to-teal-600',
    glow: 'rgba(13,148,136,0.45)',
    titleColor: '#0D9488',
    title: 'पोलिस मित्र',
    titleEn: 'Help Police',
    desc: 'पोलिसांना सहकार्य आणि जनजागृती उपक्रम',
    descEn: 'Public awareness and community support for police',
    link: '/police-mitr',
  },
  {
    svgIcon: <IconHome />,
    gradient: 'from-cyan-500 to-blue-600',
    glow: 'rgba(6,182,212,0.45)',
    titleColor: '#0891B2',
    title: 'KM घरगुती उद्योग',
    titleEn: 'KM Home Business',
    desc: 'समाजात एकता आणि स्वच्छता वाढवणे',
    descEn: 'Promoting unity and cleanliness in the community',
    link: '/women-entrepreneur',
  },
  {
    svgIcon: <IconStore />,
    gradient: 'from-red-500 to-rose-700',
    glow: 'rgba(220,38,38,0.45)',
    titleColor: '#DC2626',
    title: 'KM मार्ट',
    titleEn: 'KM Mart',
    desc: 'आपदीमध्ये त्वरित मदत आणि सहकार्य',
    descEn: 'Immediate help and support in emergencies',
    link: '/delivery-home',
  },
]

// ── Keyframe styles (injected once) ─────────────────────────────
const STYLES = `
  @keyframes fadeSlideUp {
    from { opacity: 0; transform: translateY(28px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes iconPop {
    0%   { transform: scale(0.6) rotate(-10deg); opacity: 0; }
    70%  { transform: scale(1.15) rotate(4deg); }
    100% { transform: scale(1) rotate(0deg); opacity: 1; }
  }
  @keyframes shimmer {
    0%   { background-position: -200% center; }
    100% { background-position:  200% center; }
  }
  @keyframes pulse-ring {
    0%   { box-shadow: 0 0 0 0px var(--glow); }
    70%  { box-shadow: 0 0 0 8px transparent; }
    100% { box-shadow: 0 0 0 0px transparent; }
  }
  .service-card {
    animation: fadeSlideUp 0.55s cubic-bezier(.22,.68,0,1.2) both;
  }
  .service-card:hover .icon-bubble {
    animation: pulse-ring 1s ease infinite;
    transform: scale(1.08) translateY(-3px);
    transition: transform 0.25s ease;
  }
  .service-card .icon-bubble {
    transition: transform 0.25s ease;
  }
  .icon-enter {
    animation: iconPop 0.5s cubic-bezier(.22,.68,0,1.2) both;
  }
  .shimmer-title {
    background-size: 200% auto;
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`

// ── Component ────────────────────────────────────────────────────
export default function Services() {
  const sectionRef = useRef(null)
  const { lang } = useLang()

  // Inject keyframes once
  useEffect(() => {
    if (document.getElementById('svc-styles')) return
    const tag = document.createElement('style')
    tag.id = 'svc-styles'
    tag.textContent = STYLES
    document.head.appendChild(tag)
  }, [])

  return (
    <section
      id="service"
      ref={sectionRef}
      className="relative py-14 px-4 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg,#f0f4ff 0%,#fafafa 50%,#fff5f0 100%)',
      }}
    >
      {/* Decorative background blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle,#6366f1,transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle,#f97316,transparent 70%)' }}
      />

      {/* ── Section heading ── */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px" }}>
      <div className="flex items-center gap-3 justify-center mb-10">
        <span className="flex-1 max-w-20 h-px bg-gradient-to-r from-transparent via-red-400 to-red-500" />
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-red-500 shadow-sm shadow-red-300" />
          <h2
            className="text-2xl tracking-tight text-gray-800"
            style={{ fontFamily: "'Noto Sans Devanagari', sans-serif", fontWeight: 300 }}
          >
            {lang === 'en' ? 'Our key areas of work' : 'आमचे प्रमुख कार्यक्षेत्र'}
          </h2>
          <span className="w-2 h-2 rounded-full bg-red-500 shadow-sm shadow-red-300" />
        </div>
        <span className="flex-1 max-w-20 h-px bg-gradient-to-l from-transparent via-red-400 to-red-500" />
      </div>
      </div>

      {/* ── Grid: 6 cards per row → 2 rows of 6 (12 total) ── */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px" }}>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
        {services.map((svc, i) => (
          <ServiceCard
            key={i}
            svc={svc}
            lang={lang}
            delay={i * 70}
          />
        ))}
      </div>
      </div>
    </section>
  )
}

// ── Individual card ──────────────────────────────────────────────
function ServiceCard({ svc, lang, delay }) {
  const navigate = useNavigate()
  const title = lang === 'en' ? (svc.titleEn || svc.title) : svc.title
  const desc  = lang === 'en' ? (svc.descEn  || svc.desc)  : svc.desc
  return (
    <div
      onClick={() => svc.link && navigate(svc.link)}
      className="service-card group relative bg-white rounded-2xl p-4 flex flex-col items-center text-center
                 border border-gray-100 cursor-pointer
                 hover:border-transparent hover:-translate-y-1
                 transition-all duration-300 ease-out"
      style={{
        animationDelay: `${delay}ms`,
        // ── hover shadow via CSS var trick (Tailwind can't do dynamic glow) ──
        '--glow': svc.glow,
        boxShadow: '0 1px 3px 0 rgba(0,0,0,0.03),',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.boxShadow = `0 4px 12px 0 ${svc.glow.replace('0.45', '0.18')}`
      }}
      onMouseLeave={e => {
        e.currentTarget.style.boxShadow = '0 1px 3px 0 rgba(0,0,0,0.03)'
      }}
    >
      {/* Gradient top-border accent */}
      <div
        className={`absolute top-0 left-4 right-4 h-0.5 rounded-b-full bg-gradient-to-r ${svc.gradient}
                    opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
      />

      {/* Icon bubble */}
      <div
        className={`icon-bubble icon-enter mb-3 w-7 h-7 rounded-full bg-gradient-to-br ${svc.gradient} flex items-center justify-center shadow-md`}
        style={{ animationDelay: `${delay + 120}ms` }}
      >
        {svc.svgIcon}
      </div>

      {/* Title */}
      <p
        className="leading-tight mb-1.5 uppercase tracking-wide"
        style={{ color: svc.titleColor, fontFamily: "'Noto Sans Devanagari', sans-serif", fontWeight: 700,
          fontSize: "0.75rem",
          overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 1, WebkitBoxOrient: "vertical", whiteSpace: "normal" }}
      >
        {title}
      </p>

      {/* Description */}
      <p
        style={{ fontFamily: "'Noto Sans Devanagari', sans-serif", fontWeight: 400,
          fontSize: "0.7rem", color: "#6b7280", lineHeight: 1.4,
          overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", whiteSpace: "normal" }}
      >
        {desc}
      </p>
    </div>
  )
}