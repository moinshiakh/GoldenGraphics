import { useState, useEffect } from "react";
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
  @keyframes galleryFadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
  .gallery-root * { box-sizing: border-box; }
  .gi-grid { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr); gap: 22px; align-items: stretch; }
  .gi-panel { min-width: 0; min-height: 490px; border: 1px solid rgba(20, 63, 32, .1); border-radius: 22px; background: #fff; box-shadow: 0 12px 32px rgba(37, 45, 28, .11); overflow: hidden; }
  .gi-panel-header { min-height: 74px; padding: 16px 20px; display: flex; align-items: center; justify-content: space-between; gap: 14px; }
  .gi-past-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; padding: 18px; }
  .gi-past-card { display: flex; min-width: 0; flex-direction: column; overflow: hidden; border: 1px solid #e8e8e2; border-radius: 14px; background: #fff; color: #20231f; text-align: left; font: inherit; cursor: pointer; transition: transform .2s ease, box-shadow .2s ease; animation: galleryFadeIn .35s ease both; }
  .gi-past-card:hover { transform: translateY(-3px); box-shadow: 0 8px 20px rgba(0,0,0,.12); }
  .gi-past-card:focus-visible, .gi-event-card:focus-visible, .gi-control:focus-visible, .gi-dot:focus-visible, .gi-modal-close:focus-visible { outline: 3px solid #e87722; outline-offset: 3px; }
  .gi-past-image { display: block; width: 100%; height: 190px; object-fit: cover; background: #eee; }
  .gi-past-copy { display: flex; min-height: 170px; flex: 1; flex-direction: column; padding: 13px 14px 15px; }
  .gi-past-date { margin-bottom: 8px; color: #6b716b; font-size: .8rem; font-weight: 700; }
  .gi-past-title { display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 3; color: #272b27; font-size: .98rem; font-weight: 800; line-height: 1.55; }
  .gi-read-more { margin-top: auto; padding-top: 12px; color: #176334; font-size: .82rem; font-weight: 800; }
  .gi-controls { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 0 18px 17px; }
  .gi-control { display: inline-flex; width: 38px; height: 38px; align-items: center; justify-content: center; border: 1px solid #dfe5df; border-radius: 50%; background: #fff; color: #174e2b; cursor: pointer; }
  .gi-control:hover { background: #edf5ee; }
  .gi-dots { display: flex; align-items: center; gap: 7px; }
  .gi-dot { width: 9px; height: 9px; padding: 0; border: 0; border-radius: 99px; background: #c7cec7; cursor: pointer; }
  .gi-dot.active { width: 24px; background: #176334; }
  .gi-event-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; padding: 18px; }
  .gi-event-card { display: flex; min-height: 178px; flex-direction: column; align-items: flex-start; padding: 16px 13px; border: 1px solid #eceee8; border-radius: 14px; background: #fff; color: #1d241e; text-align: left; font: inherit; cursor: pointer; transition: border-color .2s, background .2s, transform .2s; }
  .gi-event-card:hover { transform: translateY(-2px); border-color: #b7d0bc; background: #f7faf6; }
  .gi-event-icon { margin-bottom: 12px; font-size: 30px; line-height: 1; }
  .gi-event-title { font-size: .93rem; font-weight: 800; line-height: 1.55; }
  .gi-event-date, .gi-event-place { margin-top: 10px; color: #525c53; font-size: .79rem; font-weight: 700; line-height: 1.45; }
  .gi-event-place { margin-top: 5px; color: #737b73; font-weight: 500; }
  .gi-modal-backdrop { position: fixed; z-index: 10000; inset: 0; display: flex; align-items: center; justify-content: center; padding: 20px; background: rgba(15, 23, 18, .66); }
  .gi-modal { position: relative; width: min(520px, 100%); max-height: min(85vh, 760px); overflow-y: auto; border-radius: 20px; background: #fff; box-shadow: 0 24px 80px rgba(0,0,0,.3); }
  .gi-modal--landscape { display: grid; width: min(920px, 100%); grid-template-columns: minmax(0, 1.05fr) minmax(0, .95fr); align-items: stretch; }
  .gi-modal-image { display: block; width: 100%; max-height: min(50vh, 420px); object-fit: contain; background: #f3f4f1; }
  .gi-modal--landscape .gi-modal-image { height: 100%; max-height: min(75vh, 600px); }
  .gi-modal-copy { padding: 24px 26px 28px; }
  .gi-modal--landscape .gi-modal-copy { align-self: center; }
  .gi-modal-title { margin: 0 42px 10px 0; color: #1d241e; font-size: 1.25rem; font-weight: 800; line-height: 1.55; }
  .gi-modal-meta { margin: 0 0 16px; color: #5b665c; font-size: .9rem; font-weight: 700; line-height: 1.6; }
  .gi-modal-copy p { margin: 0 0 10px; color: #454d46; font-size: 1rem; line-height: 1.8; }
  .gi-modal-close { position: absolute; z-index: 1; top: 12px; right: 12px; display: grid; width: 40px; height: 40px; place-items: center; border: 0; border-radius: 50%; background: #fff; color: #202820; box-shadow: 0 2px 12px rgba(0,0,0,.2); font-size: 24px; cursor: pointer; }
  @media (max-width: 1050px) { .gi-grid { grid-template-columns: 1fr; } .gi-panel { min-height: 0; } }
  @media (max-width: 680px) { .gi-past-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; padding: 14px; } .gi-past-card:last-child { display: none; } .gi-past-image { height: 160px; } .gi-past-copy { min-height: 155px; padding: 11px; } .gi-event-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 9px; padding: 14px; } .gi-event-card { min-height: 165px; padding: 13px 11px; } }
  @media (max-width: 680px) { .gi-modal--landscape { display: flex; flex-direction: column; } .gi-modal--landscape .gi-modal-image { height: auto; max-height: min(48vh, 360px); } }
  @media (max-width: 440px) { .gi-past-grid, .gi-event-grid { grid-template-columns: 1fr; } .gi-past-card:not(:first-child) { display: none; } .gi-past-image { height: 205px; } .gi-event-card { min-height: 140px; } .gi-panel-header { padding: 14px; } .gi-controls { padding-inline: 14px; } .gi-modal-copy { padding: 20px; } }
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
  const [paused, setPaused] = useState(false);
  const [selectedDetail, setSelectedDetail] = useState(null);
  const [modalImageOrientation, setModalImageOrientation] = useState(null);

  const goTo = (index) => setCurrent((index + slides.length) % slides.length);
  const goNext = () => goTo(current + 1);
  const goPrev = () => goTo(current - 1);
  const openDetail = (detail) => {
    setModalImageOrientation(null);
    setSelectedDetail(detail);
  };

  useEffect(() => {
    if (paused || selectedDetail) return undefined;
    const timer = window.setTimeout(() => setCurrent((index) => (index + 1) % slides.length), AUTO_INTERVAL);
    return () => window.clearTimeout(timer);
  }, [current, paused, selectedDetail]);

  useEffect(() => {
    if (!selectedDetail) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setSelectedDetail(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selectedDetail]);

  const visibleSlides = [0, 1, 2].map((offset) => slides[(current + offset) % slides.length]);
  const eventIcons = ["🩺", "⚙️", "🧹", "📚", "🤝"];

  return (
    <>
      <style>{GS}</style>
      <section id="initiatives" className="gallery-root" style={{ background: "linear-gradient(160deg, #f4f1eb 0%, #ede8db 100%)", padding: "24px 0 24px", fontFamily: "var(--site-font)" }}>
        <div className="site-container">
          <div className="flex items-center gap-3 justify-center mb-10">
            <span className="flex-1 max-w-20 h-px bg-gradient-to-r from-transparent via-red-400 to-red-500" />
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500 shadow-sm shadow-red-300" />
              <h2 className="site-section-title tracking-tight text-gray-800">
                {isEn ? "Gallery & Initiatives" : "गॅलरी आणि उपक्रम"}
              </h2>
              <span className="w-2 h-2 rounded-full bg-red-500 shadow-sm shadow-red-300" />
            </div>
            <span className="flex-1 max-w-20 h-px bg-gradient-to-l from-transparent via-red-400 to-red-500" />
          </div>

          <div className="gi-grid">
            <section className="gi-panel" aria-label={isEn ? "Completed programmes" : "आयोजित कार्यक्रम"} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
              <header className="gi-panel-header" style={{ background: "linear-gradient(110deg, #14552d, #0d3d22)" }}>
                <h3 style={{ margin: 0, color: "#fff", fontSize: "1.08rem", fontWeight: 800, lineHeight: 1.5 }}>
                  {isEn ? "Completed Programmes" : "आयोजित कार्यक्रम"}
                </h3>
                <span style={{ color: "#e5f1e7", fontSize: ".83rem", fontWeight: 700, whiteSpace: "nowrap" }}>
                  {isEn ? "Past events" : "मागील कार्यक्रम"}
                </span>
              </header>
              <div className="gi-past-grid" aria-live="polite">
                {visibleSlides.map((item, offset) => {
                  const slideIndex = (current + offset) % slides.length;
                  return (
                    <button className="gi-past-card" type="button" key={`${slideIndex}-${current}`} onClick={() => openDetail({ type: "slide", item })} aria-label={`${isEn ? "Read about" : "माहिती वाचा"}: ${isEn ? item.titleEn : item.title}`}>
                      <img className="gi-past-image" src={item.img} alt={isEn ? item.titleEn : item.title} loading="lazy" />
                      <span className="gi-past-copy">
                        <span className="gi-past-date">{isEn ? item.dateEn : item.date}</span>
                        <span className="gi-past-title">{isEn ? item.titleEn : item.title}</span>
                        <span className="gi-read-more">{isEn ? "Read more →" : "अधिक वाचा →"}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="gi-controls">
                <button className="gi-control" type="button" onClick={goPrev} aria-label={isEn ? "Previous programmes" : "मागील कार्यक्रम"}>
                  <span aria-hidden="true">‹</span>
                </button>
                <div className="gi-dots" aria-label={isEn ? "Choose programme page" : "कार्यक्रम निवडा"}>
                  {slides.map((item, index) => (
                    <button key={index} className={`gi-dot${index === current ? " active" : ""}`} type="button" onClick={() => goTo(index)} aria-label={`${isEn ? "Show programme" : "कार्यक्रम दाखवा"} ${index + 1}`} aria-current={index === current ? "true" : undefined} />
                  ))}
                </div>
                <button className="gi-control" type="button" onClick={goNext} aria-label={isEn ? "Next programmes" : "पुढील कार्यक्रम"}>
                  <span aria-hidden="true">›</span>
                </button>
              </div>
            </section>

            <section className="gi-panel" aria-label={isEn ? "Upcoming events" : "आगामी कार्यक्रम"}>
              <header className="gi-panel-header" style={{ background: "linear-gradient(110deg, #9f1239, #780c2a)" }}>
                <h3 style={{ margin: 0, color: "#fff", fontSize: "1.08rem", fontWeight: 800, lineHeight: 1.5 }}>
                  {isEn ? "Upcoming Events" : "आगामी कार्यक्रम"}
                </h3>
                <span style={{ color: "#ffe4ea", fontSize: ".83rem", fontWeight: 700, whiteSpace: "nowrap" }}>
                  {isEn ? "Join us" : "आमच्यासोबत सहभागी व्हा"}
                </span>
              </header>
              <div className="gi-event-grid">
                {UPCOMING_EVENTS.map((event, index) => (
                  <button className="gi-event-card" key={`${event.date}-${event.title}`} type="button" onClick={() => openDetail({ type: "event", item: event, index })}>
                    <span className="gi-event-icon" aria-hidden="true">{eventIcons[index % eventIcons.length]}</span>
                    <span className="gi-event-title">{isEn ? event.titleEn : event.title}</span>
                    <span className="gi-event-date">▣ &nbsp;{isEn ? event.dateEn : event.date}</span>
                    <span className="gi-event-place">⌖ &nbsp;{isEn ? event.placeEn : event.place}</span>
                  </button>
                ))}
              </div>
            </section>
          </div>
        </div>
      </section>

      {selectedDetail && (
        <div className="gi-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedDetail(null); }}>
          <div className={`gi-modal${modalImageOrientation === "landscape" ? " gi-modal--landscape" : ""}`} role="dialog" aria-modal="true" aria-labelledby="gi-modal-title">
            <button className="gi-modal-close" type="button" onClick={() => setSelectedDetail(null)} aria-label={isEn ? "Close details" : "माहिती बंद करा"}>×</button>
            {selectedDetail.type === "slide" && <img className="gi-modal-image" src={selectedDetail.item.img} alt="" onLoad={(event) => setModalImageOrientation(event.currentTarget.naturalWidth >= event.currentTarget.naturalHeight ? "landscape" : "portrait")} />}
            <div className="gi-modal-copy">
              <h3 className="gi-modal-title" id="gi-modal-title">
                {selectedDetail.type === "slide"
                  ? (isEn ? selectedDetail.item.titleEn : selectedDetail.item.title)
                  : (isEn ? selectedDetail.item.titleEn : selectedDetail.item.title)}
              </h3>
              <div className="gi-modal-meta">
                {selectedDetail.type === "slide"
                  ? `${isEn ? selectedDetail.item.dateEn : selectedDetail.item.date} · ${isEn ? selectedDetail.item.tagEn : selectedDetail.item.tag}`
                  : `${isEn ? selectedDetail.item.dateEn : selectedDetail.item.date} · ${isEn ? selectedDetail.item.placeEn : selectedDetail.item.place}`}
              </div>
              {selectedDetail.type === "slide"
                ? <p>{(isEn ? selectedDetail.item.descEn : selectedDetail.item.desc).slice(0, 2).join(" ")}</p>
                : <p>{isEn
                  ? `${selectedDetail.item.titleEn} is scheduled for ${selectedDetail.item.dateEn} in ${selectedDetail.item.placeEn}. Contact the Trust for participation and programme details.`
                  : `${selectedDetail.item.title} ${selectedDetail.item.date} रोजी ${selectedDetail.item.place} येथे आयोजित केला आहे. सहभाग आणि कार्यक्रमाच्या माहितीसाठी ट्रस्टशी संपर्क साधा.`}</p>}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
