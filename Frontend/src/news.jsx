import { useState, useEffect, useRef } from "react";
import { useLang } from "./useLang";

import img1 from "./assets/News - 1.jpeg";
import img2 from "./assets/News - 2.jpeg";
import img3 from "./assets/News - 3.jpeg";
import img4 from "./assets/News - 4.jpeg";
import img5 from "./assets/News - 5.jpeg";
import img6 from "./assets/News - 6.jpeg";
import img7 from "./assets/News - 7.jpeg";

const UPCOMING_EVENTS = [
  {
    date: "15 ऑगस्ट 2025", dateEn: "15 Aug 2025",
    title: "स्वातंत्र्य दिन रक्तदान शिबिर", titleEn: "Independence Day Blood Donation Camp",
    place: "कराड, सातारा", placeEn: "Karad, Satara",
    color: "#dc2626",
  },
  {
    date: "22 ऑगस्ट 2025", dateEn: "22 Aug 2025",
    title: "महिला उद्योजकता कार्यशाळा", titleEn: "Women Entrepreneurship Workshop",
    place: "पुणे", placeEn: "Pune",
    color: "#7c3aed",
  },
  {
    date: "5 सप्टेंबर 2025", dateEn: "5 Sep 2025",
    title: "शिक्षक दिन विशेष कार्यक्रम", titleEn: "Teachers' Day Special Programme",
    place: "कराड", placeEn: "Karad",
    color: "#0891b2",
  },
  {
    date: "2 ऑक्टोबर 2025", dateEn: "2 Oct 2025",
    title: "गांधी जयंती स्वच्छता अभियान", titleEn: "Gandhi Jayanti Cleanliness Drive",
    place: "सातारा जिल्हा", placeEn: "Satara District",
    color: "#1a7a3c",
  },
  {
    date: "10 नोव्हेंबर 2025", dateEn: "10 Nov 2025",
    title: "युवा नेतृत्व प्रशिक्षण शिबिर", titleEn: "Youth Leadership Training Camp",
    place: "कराड", placeEn: "Karad",
    color: "#e87722",
  },
];

const GS = `
  @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;600;700;800&family=Inter:wght@500;600;700;800&display=swap');

  .gallery-root * { box-sizing: border-box; }

  @keyframes galleryFadeIn {
    from { opacity: 0; transform: scale(1.03); }
    to   { opacity: 1; transform: scale(1); }
  }
  @keyframes progressBar {
    from { width: 0%; }
    to   { width: 100%; }
  }
  @keyframes descFadeIn {
    from { opacity: 0; transform: translateY(8px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .gallery-img-enter { animation: galleryFadeIn 0.5s cubic-bezier(.4,0,.2,1) both; }
  .gallery-desc-enter { animation: descFadeIn 0.4s ease 0.1s both; }

  .gallery-nav-btn {
    width: 42px; height: 42px;
    border-radius: 50%;
    border: none;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: transform 0.18s, opacity 0.18s, background 0.18s;
    flex-shrink: 0;
  }
  .gallery-nav-btn:hover { transform: scale(1.1); }
  .gallery-nav-btn:active { transform: scale(0.93); }

  .gallery-dot {
    height: 7px; border-radius: 4px;
    cursor: pointer;
    transition: all 0.3s ease;
    border: none;
    padding: 0;
  }
  .gallery-dot.active { width: 28px; }
  .gallery-dot:not(.active) { width: 7px; opacity: 0.4; }
  .gallery-dot:hover:not(.active) { opacity: 0.72; }

  .gallery-thumb {
    width: 56px; height: 42px;
    border-radius: 7px;
    object-fit: cover;
    cursor: pointer;
    border: 2.5px solid transparent;
    transition: all 0.22s;
    flex-shrink: 0;
    opacity: 0.55;
  }
  .gallery-thumb.active { opacity: 1; transform: scale(1.07); }
  .gallery-thumb:hover:not(.active) { opacity: 0.82; }

  .progress-bar-track {
    width: 100%; height: 3px;
    background: rgba(0,0,0,0.08);
    border-radius: 2px;
    overflow: hidden;
  }
  .progress-bar-fill {
    height: 100%; border-radius: 2px;
  }

  .event-item:hover { background: #f0ede6 !important; }

  /* ── Responsive ── */
  @media (max-width: 900px) {
    .gi-grid { grid-template-columns: 1fr !important; }
    .gi-upcoming { order: 2; }
  }
  @media (max-width: 768px) {
    .gallery-img-col { height: 260px !important; }
    .gallery-title   { font-size: 16px !important; }
    .gallery-desc    { font-size: 13px !important; }
    .gallery-thumbs  { display: none !important; }
    .gallery-controls-row { flex-wrap: wrap; gap: 10px !important; }
  }
  @media (max-width: 480px) {
    .gallery-img-col { height: 220px !important; }
  }
`;

const slides = [
  {
    img: img1,
    date: "9 मे 2020", dateEn: "9 May 2020",
    tag: "राशन वितरण", tagEn: "Ration Distribution",
    tagColor: "#e87722",
    title: "जरुरतमंदोंको 27 राशन किट बांटे गये!",
    titleEn: "27 Ration Kits Distributed to the Needy!",
    desc: [
      "कोविड-19 महामारीच्या कठीण काळात खुशहाल मुआशरा ट्रस्टने समाजातील गरजू कुटुंबांना मदत केली.",
      "ट्रस्टच्या वतीने 27 राशन किट तयार करण्यात आल्या आणि त्या थेट गरजू घरांपर्यंत पोहोचवण्यात आल्या.",
      "प्रत्येक किटमध्ये तांदूळ, डाळ, तेल, साखर आणि इतर जीवनावश्यक वस्तूंचा समावेश होता.",
      "हा उपक्रम सामाजिक बांधिलकी आणि मानवतेच्या भावनेने राबविण्यात आला.",
    ],
    descEn: [
      "During the difficult period of the COVID-19 pandemic, Khushhaal Muashara Trust extended a helping hand to needy families.",
      "On behalf of the Trust, 27 ration kits were prepared and delivered directly to the homes of those in need.",
      "Each kit contained rice, lentils, cooking oil, sugar, and other essential daily commodities.",
      "This initiative was carried out with a spirit of social responsibility and deep humanitarian concern.",
    ],
  },
  {
    img: img2,
    date: "15 ऑक्टोबर 2019", dateEn: "15 October 2019",
    tag: "सामाजिक जागृती", tagEn: "Social Awareness",
    tagColor: "#0d2236",
    title: "महिला सुरक्षा व न्यायासाठी जनजागृती मोहीम",
    titleEn: "Public Awareness Campaign for Women's Safety & Justice",
    desc: [
      "खुशहाल मुआशरा सोशल वेलफेअर ट्रस्टने महिला सुरक्षेसाठी एक महत्त्वाची जनजागृती मोहीम राबवली.",
      "या मोहिमेत दारूबंदी, अश्लील साहित्यावर बंदी आणि बलात्काऱ्यांना कठोर शिक्षेची मागणी करण्यात आली.",
      "ट्रस्टच्या सदस्यांनी फलक हाती घेऊन 'Delay in Justice means Injustice' हा संदेश जनतेपर्यंत पोहोचवला.",
      "या आंदोलनाने शहरात मोठ्या प्रमाणावर जनजागृती निर्माण केली आणि समाजातून सकारात्मक प्रतिसाद मिळाला.",
    ],
    descEn: [
      "Khushhaal Muashara Social Welfare Trust organised an important public awareness campaign for women's safety.",
      "The campaign called for a ban on alcohol and obscene content, and demanded strict punishment for rapists.",
      "Trust members held banners conveying the powerful message: 'Delay in Justice means Injustice'.",
      "The demonstration created widespread awareness in the city and received a strong positive response from the community.",
    ],
  },
  {
    img: img3,
    date: "12 जून 2022", dateEn: "12 June 2022",
    tag: "पुस्तक प्रकाशन", tagEn: "Book Launch",
    tagColor: "#1a7a3c",
    title: "खुशहाल मुआशरा पुस्तकाचे भव्य प्रकाशन सोहळा",
    titleEn: "Grand Launch Ceremony of Khushhaal Muashara Book",
    desc: [
      "खुशहाल मुआशरा ट्रस्टने 'खुशहाल मुआशरा - सुसंपन्न समाज' या महत्त्वपूर्ण पुस्तकाचे प्रकाशन केले.",
      "या कार्यक्रमात राजकीय, सामाजिक आणि धार्मिक क्षेत्रातील मान्यवर व्यक्तींनी उपस्थिती दर्शविली.",
      "व्यासपीठावर सर्व सदस्यांनी पुस्तक हाती घेऊन या ऐतिहासिक क्षणाचे साक्षीदार झाले.",
      "हे पुस्तक मानवतेच्या दृष्टिकोनातून सामाजिक जीवन कसे समृद्ध करावे याचा मार्गदर्शक दस्तावेज आहे.",
    ],
    descEn: [
      "Khushhaal Muashara Trust launched its landmark publication 'Khushhaal Muashara – Prosperous Society'.",
      "The event was attended by distinguished dignitaries from political, social, and religious spheres.",
      "All members on the stage held the book together, bearing witness to this historic and momentous occasion.",
      "This book serves as a guiding document on how to enrich social life from a humanitarian perspective.",
    ],
  },
  {
    img: img4,
    date: "10 मे 2024", dateEn: "10 May 2024",
    tag: "स्वच्छता अभियान", tagEn: "Cleanliness Drive",
    tagColor: "#0891b2",
    title: "200+ स्वयंसेवकांसह स्वच्छता शिबिर यशस्वी",
    titleEn: "Cleanliness Camp Successful with 200+ Volunteers",
    desc: [
      "खुशहाल मुआशरा ट्रस्टने कराड शहरात एक भव्य स्वच्छता अभियान राबवले.",
      "200 पेक्षा अधिक स्वयंसेवकांनी उत्साहाने सहभाग घेऊन परिसर स्वच्छ केला.",
      "नागरिकांना ओला व सुका कचरा वेगळा करण्याचे महत्त्व पटवून देण्यात आले.",
      "या उपक्रमामुळे समाजात एकतेची भावना वाढली आणि तरुण पिढी प्रेरित झाली.",
    ],
    descEn: [
      "Khushhaal Muashara Trust organised a grand cleanliness drive across Karad city.",
      "More than 200 volunteers enthusiastically participated and cleaned the surrounding areas.",
      "Citizens were educated on the importance of separating wet and dry waste properly.",
      "The initiative strengthened community unity and inspired the younger generation to act.",
    ],
  },
  {
    img: img5,
    date: "28 एप्रिल 2024", dateEn: "28 April 2024",
    tag: "करिअर विकास", tagEn: "Career Development",
    tagColor: "#7c3aed",
    title: "युवांसाठी रोजगार प्रशिक्षण शिबिर संपन्न",
    titleEn: "Employment Training Camp Held for Youth",
    desc: [
      "ट्रस्टने युवांसाठी करिअर मार्गदर्शन व रोजगार कौशल्य विकास शिबिर आयोजित केले.",
      "संगणक, संभाषण कौशल्य व व्यावसायिक प्रशिक्षण देण्यात आले.",
      "50 पेक्षा अधिक युवकांना प्रमाणपत्र देण्यात आले व रोजगार मिळवण्यात मदत झाली.",
      "उद्योग क्षेत्रातील तज्ज्ञांनी मार्गदर्शन केले आणि करिअरच्या संधी सांगितल्या.",
    ],
    descEn: [
      "The Trust organised a career guidance and employment skill development camp for youth.",
      "Training in computers, communication skills and vocational skills was provided.",
      "More than 50 youth received certificates and were helped to secure employment.",
      "Industry experts mentored participants and shared valuable career opportunities.",
    ],
  },
  {
    img: img6,
    date: "22 मार्च 2024", dateEn: "22 March 2024",
    tag: "आरोग्य सेवा", tagEn: "Healthcare",
    tagColor: "#dc2626",
    title: "500+ रुग्णांना मोफत आरोग्य तपासणी शिबिर",
    titleEn: "Free Health Check-up Camp for 500+ Patients",
    desc: [
      "खुशहाल मुआशरा ट्रस्टने मोफत आरोग्य तपासणी शिबिर आयोजित केले.",
      "500 पेक्षा अधिक रुग्णांना मोफत आरोग्य तपासणी व औषधे देण्यात आली.",
      "15 तज्ज्ञ डॉक्टरांनी स्वयंसेवी तत्त्वावर रक्त, साखर, रक्तदाब व डोळे तपासणी केली.",
      "गरजू रुग्णांना तीन महिन्यांचे मोफत औषध पुरवण्यात आले.",
    ],
    descEn: [
      "Khushhaal Muashara Trust organised a free health check-up camp for the community.",
      "More than 500 patients received free health check-ups and medicines.",
      "15 specialist doctors voluntarily conducted blood, sugar, blood pressure and eye tests.",
      "Needy patients were provided three months of free medication to support their recovery.",
    ],
  },
  {
    img: img7,
    date: "1 जानेवारी 2025", dateEn: "1 January 2025",
    tag: "नवीन उपक्रम", tagEn: "New Initiative",
    tagColor: "#1a7a3c",
    title: "नवीन वर्षात नवीन संकल्प — समाज उभारणीचा",
    titleEn: "New Year, New Resolve — Building a Better Society",
    desc: [
      "खुशहाल मुआशरा ट्रस्टने नवीन वर्षाच्या प्रारंभी एक नवीन सामाजिक उपक्रम सुरू केला.",
      "समाजातील सर्व घटकांनी या उपक्रमात उत्साहाने सहभाग घेतला.",
      "शिक्षण, आरोग्य, रोजगार आणि महिला सशक्तीकरण या चार क्षेत्रांवर लक्ष केंद्रित करण्यात आले.",
      "ट्रस्टने येत्या वर्षात अधिक व्यापक उपक्रम राबवण्याचा संकल्प केला.",
    ],
    descEn: [
      "Khushhaal Muashara Trust launched a new social initiative at the start of the new year.",
      "All sections of the community enthusiastically participated in this initiative.",
      "Focus was placed on four key areas: education, healthcare, employment and women's empowerment.",
      "The Trust resolved to carry out even broader initiatives in the coming year.",
    ],
  },
];

const AUTO_INTERVAL = 5000;

export default function News() {
  const { lang } = useLang();
  const isEn = lang === "en";
  const [current, setCurrent] = useState(0);
  const [animKey, setAnimKey] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const timerRef = useRef(null);

  const goTo = (idx) => {
    if (idx === current) return;
    setCurrent(idx);
    setAnimKey(k => k + 1);
    setProgressKey(k => k + 1);
  };

  const goNext = () => goTo((current + 1) % slides.length);
  const goPrev = () => goTo((current - 1 + slides.length) % slides.length);

  useEffect(() => {
    if (paused) return;
    timerRef.current = setTimeout(goNext, AUTO_INTERVAL);
    return () => clearTimeout(timerRef.current);
  }, [current, paused]);

  const slide = slides[current];
  const C = slide.tagColor;

  return (
    <>
      <style>{GS}</style>
      <section
        id="initiatives"
        className="gallery-root"
        style={{
          background: "linear-gradient(160deg, #f4f1eb 0%, #ede8db 100%)",
          padding: "48px 16px",
          fontFamily: "'Noto Sans Devanagari', 'Inter', sans-serif",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>

          {/* ── Section heading ── */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: 32 }}>
            <div style={{ height: 2, width: 60, background: `linear-gradient(90deg, transparent, ${C})` }} />
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: C, flexShrink: 0 }} />
            <h2 style={{ margin: 0, fontSize: "clamp(18px,3vw,24px)", fontWeight: 800, color: "#1a1a1a", whiteSpace: "nowrap" }}>
              {isEn ? "Gallery & Initiatives" : "गॅलरी आणि उपक्रम"}
            </h2>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: C, flexShrink: 0 }} />
            <div style={{ height: 2, width: 60, background: `linear-gradient(90deg, ${C}, transparent)` }} />
          </div>

          {/* ── 2fr / 1fr grid — align stretch so both columns match height ── */}
          <div
            className="gi-grid"
            style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 24, alignItems: "stretch" }}
          >

            {/* ══════════════════════════════
                col-8 — Gallery card
            ══════════════════════════════ */}
            <div
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              style={{
                borderRadius: 24,
                overflow: "hidden",
                boxShadow: "0 8px 48px rgba(0,0,0,0.14)",
                background: "#fff",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* ── Full-width image ── */}
              <div
                className="gallery-img-col"
                style={{
                  width: "100%",
                  height: 420,
                  position: "relative",
                  overflow: "hidden",
                  background: "#111",
                  flexShrink: 0,
                }}
              >
                <img
                  key={animKey}
                  src={slide.img}
                  alt={isEn ? slide.titleEn : slide.title}
                  className="gallery-img-enter"
                  style={{
                    width: "100%", height: "100%",
                    objectFit: "cover",
                    display: "block",
                    position: "absolute", inset: 0,
                  }}
                />
                {/* Gradient overlay */}
                <div style={{
                  position: "absolute", inset: 0,
                  background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.1) 55%, transparent 100%)",
                  pointerEvents: "none",
                }} />
                {/* Tag pill — top left */}
                <div style={{
                  position: "absolute", top: 16, left: 16,
                  background: C,
                  borderRadius: 20, padding: "5px 16px",
                  fontSize: 12, fontWeight: 700, color: "#fff",
                  letterSpacing: "0.4px",
                }}>
                  {isEn ? slide.tagEn : slide.tag}
                </div>
                {/* Counter — top right */}
                <div style={{
                  position: "absolute", top: 16, right: 16,
                  background: "rgba(0,0,0,0.5)",
                  borderRadius: 20, padding: "4px 12px",
                  fontSize: 12, color: "#fff", fontWeight: 600,
                  backdropFilter: "blur(4px)",
                }}>
                  {current + 1} / {slides.length}
                </div>
                {/* Date — bottom left */}
                <div style={{
                  position: "absolute", bottom: 16, left: 16,
                  background: "rgba(255,255,255,0.9)",
                  borderRadius: 10, padding: "5px 14px",
                  fontSize: 12, fontWeight: 700, color: "#333",
                  backdropFilter: "blur(6px)",
                }}>
                  📅 {isEn ? slide.dateEn : slide.date}
                </div>
                {/* Prev / Next arrows over image */}
                <button
                  className="gallery-nav-btn"
                  onClick={goPrev}
                  style={{
                    position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)",
                    background: "rgba(255,255,255,0.88)", color: "#333",
                    backdropFilter: "blur(4px)",
                  }}
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                    <path d="M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6z"/>
                  </svg>
                </button>
                <button
                  className="gallery-nav-btn"
                  onClick={goNext}
                  style={{
                    position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)",
                    background: C, color: "#fff",
                  }}
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                    <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/>
                  </svg>
                </button>
              </div>

              {/* ── Info panel below image ── */}
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  padding: "24px 28px 22px",
                }}
              >
                {/* Title */}
                <h3
                  key={animKey + "-title"}
                  className="gallery-title gallery-desc-enter"
                  style={{
                    margin: "0 0 16px",
                    fontSize: 20,
                    fontWeight: 800,
                    color: "#111",
                    lineHeight: 1.4,
                  }}
                >
                  {isEn ? slide.titleEn : slide.title}
                </h3>

                {/* Description as paragraph */}
                <p
                  key={animKey + "-desc"}
                  className="gallery-desc gallery-desc-enter"
                  style={{
                    margin: 0,
                    flex: 1,
                    fontSize: 14.5,
                    color: "#555",
                    lineHeight: 1.85,
                  }}
                >
                  {(isEn ? slide.descEn : slide.desc).join(" ")}
                </p>

                {/* ── Controls row ── */}
                <div style={{ marginTop: 20 }}>
                  {/* Progress bar */}
                  <div className="progress-bar-track">
                    <div
                      key={progressKey + "-" + current}
                      className="progress-bar-fill"
                      style={{
                        background: C,
                        animation: paused ? "none" : `progressBar ${AUTO_INTERVAL}ms linear forwards`,
                        width: paused ? "0%" : undefined,
                      }}
                    />
                  </div>

                  {/* Thumbnails + dots row */}
                  <div
                    className="gallery-controls-row"
                    style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 14, gap: 12 }}
                  >
                    {/* Thumbnails */}
                    <div className="gallery-thumbs" style={{ display: "flex", gap: 7 }}>
                      {slides.map((s, i) => (
                        <img
                          key={i}
                          src={s.img}
                          alt=""
                          className={`gallery-thumb ${i === current ? "active" : ""}`}
                          onClick={() => goTo(i)}
                          style={{ borderColor: i === current ? C : "transparent" }}
                        />
                      ))}
                    </div>

                    {/* Dots */}
                    <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                      {slides.map((_, i) => (
                        <button
                          key={i}
                          className={`gallery-dot ${i === current ? "active" : ""}`}
                          onClick={() => goTo(i)}
                          style={{ background: i === current ? C : "#bbb", cursor: "pointer" }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>{/* end col-8 */}

            {/* ══════════════════════════════
                col-4 — Upcoming Events (unchanged)
            ══════════════════════════════ */}
            <div
              className="gi-upcoming"
              style={{
                borderRadius: 20,
                background: "#fff",
                boxShadow: "0 4px 24px rgba(0,0,0,0.10)",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Header */}
              <div style={{
                background: "linear-gradient(135deg, #1a5c2e, #143f20)",
                padding: "18px 20px",
                flexShrink: 0,
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 20 }}>📅</span>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: "1rem", color: "#fff" }}>
                      {isEn ? "Upcoming Events" : "आगामी कार्यक्रम"}
                    </div>
                    <div style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.7)", marginTop: 2 }}>
                      {isEn ? "Stay updated with our activities" : "आमच्या उपक्रमांशी जोडलेले राहा"}
                    </div>
                  </div>
                </div>
              </div>

              {/* Events list — flex: 1 so it fills remaining height */}
              <div style={{ padding: "8px 0", flex: 1, overflowY: "auto" }}>
                {UPCOMING_EVENTS.map((ev, i) => (
                  <div key={i} className="event-item" style={{
                    padding: "14px 18px",
                    borderBottom: i < UPCOMING_EVENTS.length - 1 ? "1px solid #f0ede6" : "none",
                    cursor: "pointer",
                    transition: "background 0.15s",
                  }}>
                    <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                      <div style={{
                        width: 44, height: 44, borderRadius: 10, flexShrink: 0,
                        background: ev.color + "18",
                        border: `1.5px solid ${ev.color}40`,
                        display: "flex", flexDirection: "column",
                        alignItems: "center", justifyContent: "center",
                      }}>
                        <span style={{ fontSize: 11, fontWeight: 800, color: ev.color, lineHeight: 1 }}>
                          {(isEn ? ev.dateEn : ev.date).split(" ")[0]}
                        </span>
                        <span style={{ fontSize: 9, color: ev.color, opacity: 0.8 }}>
                          {(isEn ? ev.dateEn : ev.date).split(" ").slice(1).join(" ")}
                        </span>
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 700, fontSize: "0.82rem", color: "#1a1a1a", lineHeight: 1.35, marginBottom: 4 }}>
                          {isEn ? ev.titleEn : ev.title}
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: "0.72rem", color: "#777" }}>
                          <span>📍</span>
                          <span>{isEn ? ev.placeEn : ev.place}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer CTA */}
              <div style={{ padding: "12px 18px", borderTop: "1px solid #f0ede6", background: "#fafaf8", flexShrink: 0 }}>
                <button style={{
                  width: "100%", padding: "10px", borderRadius: 10,
                  background: "linear-gradient(135deg, #1a5c2e, #143f20)",
                  border: "none", color: "#fff", fontWeight: 700,
                  fontSize: "0.82rem", cursor: "pointer",
                  fontFamily: "'Noto Sans Devanagari','Inter',sans-serif",
                }}>
                  {isEn ? "View All Events →" : "सर्व कार्यक्रम पहा →"}
                </button>
              </div>
            </div>{/* end col-4 */}

          </div>{/* end grid */}
        </div>
      </section>
    </>
  );
}