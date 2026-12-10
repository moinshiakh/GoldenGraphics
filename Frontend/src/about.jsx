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
  .book-index-panel { height:420px; min-height:420px; background:#f8fbf8; color:#26352a; display:flex; flex-direction:column; overflow:hidden; border:1px solid #e5eee7; border-radius:20px; font-family:'Noto Sans Devanagari',Inter,sans-serif; }
  .book-index-head { flex:0 0 auto; background:#eff6f0; padding:10px 12px 9px; border-bottom:1px solid #e1ebe3; }
  .book-index-brand { display:flex;align-items:center;gap:8px;color:#58715e;font-size:10px;font-weight:700; }
  .book-index-brand-icon { width:25px;height:25px;border-radius:6px;background:#deebdf;color:#43664b;display:grid;place-items:center;font-size:15px; }
  .book-index-title-row { display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:7px; }
  .book-index-title { margin:0;font-size:19px;font-weight:800;color:#23482d; }
  .book-index-tag { color:#6f9877;font-size:9px;font-weight:700;letter-spacing:.5px; }
  .book-index-subtitle { margin:3px 0 6px;color:#66766a;font-size:11px; }
  .book-index-search-wrap { display:flex;align-items:center;gap:8px;background:transparent;border-radius:10px;padding:0;color:#66736d; }
  .book-index-search { min-width:0;width:100%;border:1px solid #dce7de;outline:0;background:#fff;color:#2d3b30;border-radius:9px;padding:7px 10px;font:inherit;font-size:10px;transition:border-color .2s,box-shadow .2s; }
  .book-index-search:focus { border-color:#83ad8a;box-shadow:0 0 0 2px rgba(131,173,138,.16); }
  .book-index-content { padding:8px 8px 6px; overflow-y:auto; flex:1; min-height:0; }
  .book-index-section-title { display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;font-size:11px;font-weight:800; }
  .book-index-count { background:#e9f1ea;color:#526c57;border-radius:20px;padding:3px 7px;font-size:9px;white-space:nowrap; }
  .book-index-subjects { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px; }
  .book-index-subject { position:relative;text-align:left;min-width:0;min-height:74px;padding:7px 8px;background:#fff;border:1px solid #e2eae3;border-radius:9px;color:#29392d;cursor:pointer;transition:border-color .2s,background .2s; }
  .book-index-subject:hover { border-color:#82ad89;background:#f4f9f4; }
  .book-index-subject-icon { display:block;color:#72977a;font-size:14px;margin-bottom:3px; }
  .book-index-subject-arrow { position:absolute;right:9px;top:8px;color:#87968a;font-size:11px; }
  .book-index-subject-name { display:block;font-size:11px;font-weight:700;margin-bottom:2px;line-height:1.35; }
  .book-index-subject-topics { color:#77847a;font-size:9px; }
  .book-index-back { border:1px solid #ccddce;background:#f3f8f3;color:#4f6c55;border-radius:20px;padding:4px 9px;cursor:pointer;font:inherit;font-size:10px;margin-bottom:6px; }
  .book-index-topic-list { display:grid;grid-template-columns:1fr;gap:6px; }
  .book-index-topic { display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px;background:#fff;border:1px solid #e2eae3;border-radius:9px;color:#29392d;text-align:left;font-size:10px; }
  .book-index-topic small { color:#778c7b; }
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
  btnBg: "#b8860b", btnIcon: "▶", btn: "व्हिडिओ पहा", btnEn: "Watch Video", href: "https://www.youtube.com/@Khush-halMuaashra",
  ytEmbed: "https://www.youtube.com/embed/videoseries?list=UUfWcto0Ygr42F__51iK3FHA",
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
        fontFamily: "var(--site-font)",
      }}
    >
      <style>{GS}</style>
      <div className="site-container" style={{ paddingTop: 24, paddingBottom: 16 }}>
        <div className="flex items-center gap-3 justify-center mb-6">
          <span className="flex-1 max-w-20 h-px bg-gradient-to-r from-transparent via-red-400 to-red-500" />
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-500 shadow-sm shadow-red-300" />
            <h2
              className="site-section-title tracking-tight text-gray-800"
              style={{ fontFamily: "var(--site-font)" }}
            >
              {isEnglish ? "About Us" : "आमच्याबद्दल"}
            </h2>
            <span className="w-2 h-2 rounded-full bg-red-500 shadow-sm shadow-red-300" />
          </div>
          <span className="flex-1 max-w-20 h-px bg-gradient-to-l from-transparent via-red-400 to-red-500" />
        </div>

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
                      src={`${c.ytEmbed}&controls=0&modestbranding=1&rel=0`}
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

      </div>
    </section>
  );
}