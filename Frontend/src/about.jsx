import { useEffect, useRef, useState } from "react";
import { useLang } from "./useLang";
import pdfCoverImg from "./assets/KhushalMuaashara_pdf.jpeg";
import article1 from "./assets/Myarticle - 1.jpeg";
import article2 from "./assets/Myarticle - 2.jpeg";
import article3 from "./assets/Myarticle - 3.jpeg";
import article4 from "./assets/Myarticle - 4.jpeg";
import article5 from "./assets/Myarticle - 5.jpeg";
import article6 from "./assets/Myarticle - 6.jpeg";
import article7 from "./assets/Myarticle - 7.jpeg";

const articleImages = [article1, article2, article3, article4, article5, article6, article7];

const GS = `
  @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;600;700;800&family=Inter:wght@400;500;600;700&display=swap');

  .about-section * { box-sizing: border-box; }

  .about-two-col {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 20px;
    align-items: stretch;
  }
  .about-col8 {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    gap: 16px;
    min-width: 0;
  }
  .about-card-book,
  .about-card-article {
    grid-column: span 3;
    min-width: 0;
  }
  .about-card-index {
    grid-column: span 6;
    min-width: 0;
  }
  .about-col4 {
    display: grid;
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .about-card {
    background: #fff;
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 1px 6px rgba(0,0,0,0.07);
    border: 1px solid rgba(0,0,0,0.06);
    display: flex;
    flex-direction: column;
    height: 420px;
    transition: transform 0.25s ease, box-shadow 0.25s ease;
  }
  .about-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 32px rgba(0,0,0,0.13);
  }

  .about-card-img {
    flex: 0 0 252px;
    height: 252px;
    overflow: hidden;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .about-card-img img {
    width: 100%; height: 100%; object-fit: cover;
    transition: transform 0.4s ease;
  }
  .about-card:hover .about-card-img img {
    transform: scale(1.05);
  }
  .about-card-icon-wrap {
    height: 100%;
    display: flex; align-items: center; justify-content: center;
    flex-direction: column;
    gap: 10px;
  }
  /* Service-style icon bubble */
  .about-icon-bubble {
    width: 52px; height: 52px;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    box-shadow: 0 4px 14px rgba(0,0,0,0.18);
    transition: transform 0.25s ease;
  }
  .about-card:hover .about-icon-bubble {
    transform: scale(1.1) translateY(-3px);
  }
  .about-icon-emoji {
    font-size: 26px;
    filter: drop-shadow(0 2px 6px rgba(0,0,0,0.15));
  }

  .about-card-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 12px 16px 14px;
    gap: 8px;
  }

  .about-badge {
    display: block;
    width: fit-content;
    margin: 0 auto;
    font-weight: 700;
    font-size: 0.82rem;
    color: var(--badge-color);
    letter-spacing: 0.3px;
    text-transform: uppercase;
    text-align: center;
  }

  .about-desc {
    margin: 0;
    color: #6b7280;
    font-size: 0.78rem;
    line-height: 1.5;
    font-weight: 400;
    text-align: center;
  }

  .about-card-footer {
    margin: 0;
    display: flex;
    justify-content: center;
  }

  .about-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    border-radius: 30px;
    padding: 6px 14px;
    font-weight: 700;
    font-size: 0.76rem;
    text-decoration: none;
    border: 2px solid var(--btn-color);
    background: transparent;
    color: var(--btn-color);
    transition: background 0.22s ease, color 0.22s ease, transform 0.18s ease, box-shadow 0.22s ease;
    cursor: pointer;
  }
  .about-btn:hover {
    background: var(--btn-color);
    color: #fff;
    transform: translateX(3px);
    box-shadow: 0 4px 14px rgba(0,0,0,0.18);
  }


  /* Google Reviews bar */
  .about-reviews-bar {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 16px;
    background: #fff;
    border-radius: 16px;
    border: 1.5px solid #e5e0d4;
    padding: 14px 24px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.06);
  }

  .review-write-btn {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    border: 2px solid #1a6b3a;
    color: #1a6b3a;
    background: transparent;
    border-radius: 30px;
    padding: 9px 20px;
    font-weight: 700;
    font-size: 0.88rem;
    text-decoration: none;
    transition: background 0.2s, color 0.2s;
    cursor: pointer;
    font-family: inherit;
  }
  .review-write-btn:hover {
    background: #1a6b3a;
    color: #fff;
  }

  /* Fade-in CTA button */
  .learn-more-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: linear-gradient(135deg, #1a6b3a, #2d9e5f);
    color: #fff;
    border-radius: 30px;
    padding: 12px 32px;
    font-weight: 700;
    font-size: 0.95rem;
    text-decoration: none;
    box-shadow: 0 4px 16px rgba(26,107,58,0.30);
    transition: transform 0.2s, box-shadow 0.2s;
    font-family: inherit;
  }
  .learn-more-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(26,107,58,0.40);
  }

  /* Article Modal */
  .article-overlay {
    position: fixed; inset: 0;
    background: rgba(0,0,0,0.72);
    z-index: 9999;
    display: flex; align-items: center; justify-content: center;
  }
  .article-modal {
    background: #fff;
    border-radius: 20px;
    overflow: hidden;
    width: min(92vw, 560px);
    box-shadow: 0 20px 60px rgba(0,0,0,0.35);
    position: relative;
  }
  .article-modal-img {
    width: 100%;
    height: 580px;
    object-fit: contain;
    background: #f5f0e8;
    display: block;
  }
  .article-modal-close {
    position: absolute; top: 12px; right: 14px;
    background: rgba(0,0,0,0.55); color: #fff;
    border: none; border-radius: 50%;
    width: 34px; height: 34px;
    font-size: 1.1rem; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
  }
  .article-nav-btn {
    position: absolute; top: 50%; transform: translateY(-50%);
    background: rgba(0,0,0,0.45); color: #fff;
    border: none; border-radius: 50%;
    width: 40px; height: 40px;
    font-size: 1.3rem; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
  }
  .article-nav-btn:hover { background: rgba(0,0,0,0.7); }
  .article-counter {
    text-align: center;
    padding: 12px 0;
    font-weight: 700;
    font-size: 1rem;
    color: #7a5c1e;
    letter-spacing: 1px;
  }

  /* Book Index embedded directly inside its Col-6 grid card */
  .book-index-panel { height:420px; min-height:420px; background:#050706; color:#f4f5f4; display:flex; flex-direction:column; overflow:hidden; border-radius:20px; font-family:'Noto Sans Devanagari',Inter,sans-serif; }
  .book-index-head { flex:0 0 auto; background:linear-gradient(135deg,#092d25,#123f34); padding:12px 14px 11px; border-bottom:1px solid rgba(255,255,255,.08); }
  .book-index-brand { display:flex;align-items:center;gap:8px;color:#e8d6a1;font-size:10px;font-weight:700; }
  .book-index-brand-icon { width:25px;height:25px;border-radius:6px;background:#d5bd79;color:#17352c;display:grid;place-items:center;font-size:15px; }
  .book-index-title-row { display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:10px; }
  .book-index-title { margin:0;font-size:19px;font-weight:800;color:#fff; }
  .book-index-tag { color:#38a875;font-size:9px;font-weight:700;letter-spacing:.5px; }
  .book-index-subtitle { margin:3px 0 9px;color:#d4e0da;font-size:11px; }
  .book-index-search-wrap { display:flex;align-items:center;gap:8px;background:#fff;border-radius:10px;padding:6px 9px;color:#66736d; }
  .book-index-search { min-width:0;width:100%;border:0;outline:0;background:#303030;color:#fff;border-radius:24px;padding:8px 12px;font:inherit;font-size:10px; }
  .book-index-content { padding:11px 10px 12px; overflow-y:auto; flex:1; min-height:0; }
  .book-index-section-title { display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;font-size:11px;font-weight:800; }
  .book-index-count { background:#242626;color:#e9ecea;border-radius:20px;padding:3px 7px;font-size:9px;white-space:nowrap; }
  .book-index-subjects { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px; }
  .book-index-subject { position:relative;text-align:left;min-width:0;min-height:78px;padding:9px 10px;background:#050706;border:1px solid #292d2b;border-radius:9px;color:#f4f4f4;cursor:pointer;transition:border-color .2s,background .2s; }
  .book-index-subject:hover { border-color:#287a5b;background:#0b1511; }
  .book-index-subject-icon { display:block;color:#398b6a;font-size:14px;margin-bottom:5px; }
  .book-index-subject-arrow { position:absolute;right:9px;top:8px;color:#cbd2ce;font-size:11px; }
  .book-index-subject-name { display:block;font-size:11px;font-weight:700;margin-bottom:4px;line-height:1.35; }
  .book-index-subject-topics { color:#b8c0bc;font-size:9px; }
  .book-index-back { border:1px solid #39775e;background:transparent;color:#cce4d7;border-radius:20px;padding:5px 10px;cursor:pointer;font:inherit;font-size:10px;margin-bottom:10px; }
  .book-index-topic-list { display:grid;grid-template-columns:1fr;gap:6px; }
  .book-index-topic { display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px;background:#101613;border:1px solid #28332d;border-radius:9px;color:#f3f5f3;text-align:left;font-size:10px; }
  .book-index-topic small { color:#aebbb3; }
  @media(max-width:560px){.book-index-panel{height:420px;min-height:420px}.book-index-subject{min-height:72px}.book-index-subject-name{font-size:10px}}

  /* Responsive */
  @media (max-width: 860px) {
    .about-two-col { grid-template-columns: 1fr; }
    .about-col8 { grid-template-columns: repeat(12, minmax(0, 1fr)); }
  }
  @media (max-width: 540px) {
    .about-col8 { grid-template-columns: 1fr; }
    .about-card-book,
    .about-card-article,
    .about-card-index { grid-column: 1 / -1; }
    .about-reviews-bar {
      flex-direction: column;
      align-items: flex-start;
      gap: 12px;
    }
    .about-section > div {
      padding-left: 16px !important;
      padding-right: 16px !important;
    }
  }
`;

const col8Cards = [
  {
    gridClass: "about-card-book",
    img: pdfCoverImg,
    imgBg: "#fff",
    bubbleGradient: "linear-gradient(135deg, #8b1a2f, #c0392b)",
    badgeBg: "#8b1a2f", badge: "आमचे पुस्तक", badgeEn: "My Book",
    desc: "PDF स्वरूपात वाचा किंवा डाउनलोड करा.", descEn: "Read or download the book in PDF format.",
    btnBg: "#8b1a2f", btnIcon: "⬇", btn: "PDF मिळवा", btnEn: "Get PDF", href: "#",
  },
  {
    gridClass: "about-card-article",
    img: null, imgIcon: "✒️",
    imgBg: "linear-gradient(135deg, #f8f0d8 0%, #ede0b8 100%)",
    bubbleGradient: "linear-gradient(135deg, #7a5c1e, #b8860b)",
    badgeBg: "#7a5c1e", badge: "माझे लेख", badgeEn: "My Article",
    desc: "विविध विषयांवरील लेख वाचा.", descEn: "Read articles on various topics.",
    btnBg: "#7a5c1e", btnIcon: "☰", btn: "लेख वाचा", btnEn: "Read Articles", href: "#", isArticle: true,
  },
  {
    gridClass: "about-card-index",
    img: null, imgIcon: "📚",
    imgBg: "linear-gradient(135deg, #e8f5ee 0%, #d0eadb 100%)",
    bubbleGradient: "linear-gradient(135deg, #1a6b3a, #2d9e5f)",
    badgeBg: "#1a6b3a", badge: "पुस्तक अनुक्रमणिका", badgeEn: "Book Index",
    desc: "एकूण 7 विषयांची अनुक्रमणिका.", descEn: "Explore the index of 7 topics.",
    topicCount: articleImages.length,
    btnBg: "#1a6b3a", btnIcon: "📖", btn: "विषय पहा", btnEn: "View Topics", href: "#", isCollection: true,
  },
];

const bookIndexSubjects = [
  { id: "islamic", title: "इस्लामिक शिक्षा", titleEn: "Islamic Education", count: 4, icon: "▣" },
  { id: "husband", title: "शौहर के हुकूक", titleEn: "Rights of Husband", count: 4, icon: "♧" },
  { id: "wife", title: "बीवी के हुकूक", titleEn: "Rights of Wife", count: 3, icon: "♡" },
  { id: "parents", title: "माता-पिता के हुकूक", titleEn: "Parents’ Rights", count: 3, icon: "♧" },
  { id: "akhlaq", title: "अखलाक और किरदार", titleEn: "Character and Conduct", count: 3, icon: "♧" },
  { id: "children", title: "बच्चों की परवरिश", titleEn: "Children’s Upbringing", count: 3, icon: "◉" },
];

const col4Card = {
  img: null, imgIcon: "🕌",
  imgBg: "linear-gradient(135deg, #fff8e8 0%, #fdecc8 100%)",
  bubbleGradient: "linear-gradient(135deg, #b8860b, #e6a817)",
  badgeBg: "#b8860b", badge: "इस्लामिक मार्गदर्शन", badgeEn: "Islamic Guidance",
  desc: "दैनंदिन जीवनासाठी इस्लामिक मार्गदर्शन आणि उपयुक्त माहिती.", descEn: "Islamic guidance and useful information for daily life.",
  btnBg: "#b8860b", btnIcon: "▶", btn: "व्हिडिओ पहा", btnEn: "Watch Video", href: "https://youtu.be/eEFsjIBaQeI?si=tuHDQrMLnrDLdH1a",
  ytEmbed: "https://www.youtube.com/embed/eEFsjIBaQeI",
};

export default function About() {
  const { lang } = useLang();
  const isEnglish = lang === "en";
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);
  const [articleOpen, setArticleOpen] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);

  const [bookIndexSearch, setBookIndexSearch] = useState("");
  const [selectedBookSubject, setSelectedBookSubject] = useState(null);

  const openArticle = () => { setSlideIndex(0); setArticleOpen(true); };
  const closeArticle = () => setArticleOpen(false);
  const prev = () => setSlideIndex(i => (i - 1 + articleImages.length) % articleImages.length);
  const next = () => setSlideIndex(i => (i + 1) % articleImages.length);


  useEffect(() => {
    const styleId = "about-styles";
    if (!document.getElementById(styleId)) {
      const el = document.createElement("style");
      el.id = styleId;
      el.textContent = GS;
      document.head.appendChild(el);
    }
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="aboutus"
      ref={sectionRef}
      className="about-section"
      style={{
        background: "linear-gradient(160deg, #faf8f3 0%, #f0ede3 100%)",
        fontFamily: "'Noto Sans Devanagari', 'Inter', sans-serif",
      }}
    >
      <style>{GS}</style>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "44px 32px 36px" }}>

        {/* ── Col-8: My Book (3) + My Article (3) + Book Index (6); Col-4: YouTube ── */}
        <div
          className="about-two-col"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(28px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          {/* Col-8: three cards arranged in a 3 + 3 + 6 grid */}
          <div className="about-col8">
            {col8Cards.map((c, i) => (
              c.isCollection ? (
                <div className={`book-index-panel ${c.gridClass}`} key={i}>
                  <div className="book-index-head">
                    <div className="book-index-brand">
                      <span className="book-index-brand-icon">▣</span>
                      <span>खुशहाल मुआशरा<br /><small>ISLAMIC KNOWLEDGE LIBRARY</small></span>
                    </div>
                    <div className="book-index-title-row">
                      <h2 className="book-index-title">Book Index</h2>
                      <span className="book-index-tag">LIBRARY</span>
                    </div>
                    <p className="book-index-subtitle">ज्ञान हासिल करें, अपनी जिंदगी बेहतर बनाएं।</p>
                    <div className="book-index-search-wrap">
                      <span>⌕</span>
                      <input className="book-index-search" value={bookIndexSearch} onChange={e => setBookIndexSearch(e.target.value)} placeholder="Search subjects..." />
                    </div>
                  </div>
                  <div className="book-index-content">
                    {selectedBookSubject ? (
                      <>
                        <button className="book-index-back" onClick={() => setSelectedBookSubject(null)}>← All subjects</button>
                        <div className="book-index-section-title">
                          <span>{isEnglish ? selectedBookSubject.titleEn : selectedBookSubject.title}</span>
                          <span className="book-index-count">{selectedBookSubject.count} Topics</span>
                        </div>
                        <div className="book-index-topic-list">
                          {Array.from({ length: selectedBookSubject.count }, (_, topicIndex) => (
                            <div className="book-index-topic" key={`${selectedBookSubject.id}-${topicIndex}`}>
                              <span>{isEnglish ? `Topic ${topicIndex + 1}` : `विषय ${topicIndex + 1}`}</span>
                              <small>↗</small>
                            </div>
                          ))}
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="book-index-section-title">
                          <span>EXPLORE SUBJECTS</span>
                          <span className="book-index-count">{bookIndexSubjects.filter(subject => `${subject.title} ${subject.titleEn}`.toLowerCase().includes(bookIndexSearch.toLowerCase())).length} Subjects</span>
                        </div>
                        <div className="book-index-subjects">
                          {bookIndexSubjects.filter(subject => `${subject.title} ${subject.titleEn}`.toLowerCase().includes(bookIndexSearch.toLowerCase())).map(subject => (
                            <button className="book-index-subject" key={subject.id} onClick={() => setSelectedBookSubject(subject)}>
                              <span className="book-index-subject-icon">{subject.icon}</span>
                              <span className="book-index-subject-arrow">↗</span>
                              <span className="book-index-subject-name">{isEnglish ? subject.titleEn : subject.title}</span>
                              <span className="book-index-subject-topics">{subject.count} Topics</span>
                            </button>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              ) : (
                <div className={`about-card ${c.gridClass}${i === 0 ? " about-card-first" : ""}`} key={i}>
                  <div className="about-card-img" style={{ background: c.imgBg }}>
                    {c.img ? (
                      <img src={c.img} alt={isEnglish ? c.badgeEn : c.badge} />
                    ) : (
                      <div className="about-card-icon-wrap">
                        <div className="about-icon-bubble" style={{ background: c.bubbleGradient }}>
                          <span style={{ fontSize: 22 }}>{c.imgIcon}</span>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="about-card-content">
                    <span className="about-badge" style={{ "--badge-color": c.badgeBg }}>
                      {isEnglish ? c.badgeEn : c.badge}
                    </span>
                    <p className="about-desc">{isEnglish ? c.descEn : c.desc}</p>
                    <div className="about-card-footer">
                      {c.isArticle ? (
                        <button onClick={openArticle} className="about-btn" style={{ "--btn-color": c.btnBg }}>
                          <span>{c.btnIcon}</span>{isEnglish ? c.btnEn : c.btn}<span style={{ fontWeight: 400 }}>›</span>
                        </button>
                      ) : (
                        <a href={c.href} className="about-btn" style={{ "--btn-color": c.btnBg }}>
                          <span>{c.btnIcon}</span>{isEnglish ? c.btnEn : c.btn}<span style={{ fontWeight: 400 }}>›</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )
            ))}
          </div>

          {/* Col-4: existing YouTube card */}
          <div className="about-col4">
            {(() => { const c = col4Card; return (
              <div className="about-card">
                <div className="about-card-img" style={{ background: c.imgBg, padding: 0 }}>
                  {c.ytEmbed ? (
                    <iframe
                      src={`${c.ytEmbed}?controls=0&modestbranding=1&rel=0`}
                      title={c.badgeEn}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      style={{ width: "100%", height: "100%", border: "none", display: "block" }}
                    />
                  ) : (
                    <div className="about-card-icon-wrap">
                      <div className="about-icon-bubble" style={{ background: c.bubbleGradient }}>
                        <span style={{ fontSize: 22 }}>{c.imgIcon}</span>
                      </div>
                    </div>
                  )}
                </div>
                <div className="about-card-content">
                  <span className="about-badge" style={{ "--badge-color": c.badgeBg }}>
                    {isEnglish ? c.badgeEn : c.badge}
                  </span>
                  <p className="about-desc">{isEnglish ? c.descEn : c.desc}</p>
                  {c.isCollection && (
                    <p className="about-desc" style={{ color: c.badgeBg, fontWeight: 700 }}>
                      {isEnglish ? `Total Topics: ${c.topicCount}` : `एकूण विषय: ${c.topicCount}`}
                    </p>
                  )}
                  <div className="about-card-footer">
                    <a href={c.href} className="about-btn" target="_blank" rel="noopener noreferrer" style={{ "--btn-color": c.btnBg }}>
                      <span>{c.btnIcon}</span>{isEnglish ? c.btnEn : c.btn}<span style={{ fontWeight: 400 }}>›</span>
                    </a>
                  </div>
                </div>
              </div>
            ); })()}
          </div>
        </div>

        {/* ── My Articles Carousel Modal ── */}
        {articleOpen && (
          <div className="article-overlay" onClick={closeArticle}>
            <div className="article-modal" onClick={e => e.stopPropagation()}>
              <button className="article-modal-close" onClick={closeArticle}>✕</button>
              <img src={articleImages[slideIndex]} alt={`Article ${slideIndex + 1}`} className="article-modal-img" />
              <button className="article-nav-btn" style={{ left: 10 }} onClick={prev}>‹</button>
              <button className="article-nav-btn" style={{ right: 10 }} onClick={next}>›</button>
              <div className="article-counter">{slideIndex + 1} / {articleImages.length}</div>
            </div>
          </div>
        )}



        {/* ── Learn About Us CTA ── */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: 28,
            opacity: visible ? 1 : 0,
            transition: "opacity 0.6s ease 0.18s",
          }}
        >
          <a href="/trust-intro" className="learn-more-btn">
            {isEnglish ? "Learn more about us" : "आमच्याबद्दल अधिक जाणून घ्या"} →
          </a>
        </div>

        {/* ── Google Reviews Bar ── */}
        <div
          className="about-reviews-bar"
          style={{
            marginTop: 24,
            opacity: visible ? 1 : 0,
            transition: "opacity 0.6s ease 0.3s",
          }}
        >
          {/* Google logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <svg width="26" height="26" viewBox="0 0 48 48">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
              <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
              <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
              <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.31-8.16 2.31-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
            </svg>
            <span style={{ fontWeight: 700, fontSize: "1rem", color: "#222" }}>Google Reviews</span>
          </div>

          <div style={{ width: 1, height: 32, background: "#ddd", flexShrink: 0 }} />

          {/* Rating */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontWeight: 800, fontSize: "1.4rem", color: "#222" }}>4.9</span>
            <div style={{ display: "flex", gap: 2 }}>
              {[...Array(5)].map((_, i) => (
                <svg key={i} width="17" height="17" viewBox="0 0 24 24" fill="#FBBC05">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              ))}
            </div>
            <span style={{ color: "#777", fontSize: "0.84rem" }}>(236 Reviews)</span>
          </div>

          <div style={{ flex: 1 }} />

          {/* Write Review */}
          <a
            href="https://g.page/r/review"
            target="_blank"
            rel="noopener noreferrer"
            className="review-write-btn"
          >
            💬 {isEnglish ? "Write a Review" : "Review द्या"} ›
          </a>
        </div>

      </div>
    </section>
  );
}