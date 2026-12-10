import { useEffect, useState } from "react";

const reviews = [
  { name: "Sameer Shaikh", text: "दुसऱ्यांसाठी खूप मदत.", tone: "blue", avatar: "SS" },
  { name: "Ayesha Pathan", text: "क्वालिटी समाजसेवा उपक्रम.", tone: "rose", avatar: "AP" },
  { name: "Imran Sayyad", text: "रोजगार मार्गदर्शन उत्कृष्ट आहे.", tone: "green", avatar: "IS" },
  { name: "Farhan Khan", text: "छान सेवा आणि नियमित मदत.", tone: "sand", avatar: "FK" },
  { name: "Zainab Sheikh", text: "सर्वांसाठी उपयुक्त उपक्रम.", tone: "purple", avatar: "ZS" },
  { name: "Rahul Patil", text: "समाजासाठी सकारात्मक काम.", tone: "blue", avatar: "RP" },
];

export default function GoogleReviews() {
  const [start, setStart] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const timer = window.setInterval(() => {
      setStart((current) => (current + 1) % reviews.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const visibleReviews = [
    reviews[start],
    reviews[(start + 1) % reviews.length],
    reviews[(start + 2) % reviews.length],
  ];

  const move = (direction) => {
    setStart((current) => (current + direction + reviews.length) % reviews.length);
  };

  return (
    <section
      className="google-reviews-section"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Google reviews carousel"
    >
      <style>{`
        .google-reviews-section {
          width: 100%;
          background: #fff;
          border-top: 1px solid #edf0ed;
          border-bottom: 1px solid #edf0ed;
          padding: 14px 0;
          font-family: var(--site-font);
        }
        .google-reviews-strip {
          max-width: var(--site-container-width);
          height: 84px;
          margin: 0 auto;
          padding: 0 16px;
          display: grid;
          grid-template-columns: 150px 190px minmax(0, 1fr) 34px;
          align-items: center;
        }
        .google-reviews-brand,
        .google-reviews-score {
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
        }
        .google-reviews-brand { border-right: 1px solid #e6e8e6; }
        .google-reviews-brand span {
          color: #222;
          font-size: 15px;
          font-weight: 800;
          margin-top: -3px;
        }
        .google-reviews-score { border-right: 1px solid #e6e8e6; }
        .google-reviews-score strong {
          color: #222;
          font-size: 24px;
          line-height: 1;
        }
        .google-reviews-score small {
          color: #666;
          font-size: 11px;
          margin-top: 7px;
        }
        .google-stars { color: #fbbc05; letter-spacing: 1px; }
        .google-review-window {
          min-width: 0;
          overflow: hidden;
        }
        .google-review-track {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          transition: transform .35s ease, opacity .35s ease;
        }
        .google-review-card {
          height: 60px;
          min-width: 0;
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 0 12px;
          border-right: 1px solid #e6e8e6;
        }
        .google-review-card:last-child { border-right: 0; }
        .google-review-avatar {
          width: 44px;
          height: 44px;
          flex: 0 0 44px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          color: #fff;
          font-size: 12px;
          font-weight: 900;
          border: 2px solid #fff;
          box-shadow: 0 2px 7px rgba(0,0,0,.16);
        }
        .google-review-avatar.blue { background: linear-gradient(135deg,#dceaf0,#8bb1bf); }
        .google-review-avatar.rose { background: linear-gradient(135deg,#f1c2c2,#c86c86); }
        .google-review-avatar.green { background: linear-gradient(135deg,#d5dfb8,#7d9c68); }
        .google-review-avatar.sand { background: linear-gradient(135deg,#eee0c3,#b28b5d); }
        .google-review-avatar.purple { background: linear-gradient(135deg,#dfcae8,#966dab); }
        .google-review-copy { min-width: 0; line-height: 1.15; }
        .google-review-copy strong {
          display: block;
          color: #222;
          font-size: 12px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .google-review-copy .google-stars { display: block; font-size: 11px; margin-top: 3px; }
        .google-review-copy small {
          display: block;
          color: #777;
          font-size: 9px;
          margin-top: 4px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .google-review-next {
          width: 28px;
          height: 28px;
          border: 0;
          border-radius: 50%;
          background: #f1f4f1;
          color: #26704a;
          cursor: pointer;
          font-size: 20px;
          line-height: 24px;
          box-shadow: 0 1px 4px rgba(0,0,0,.12);
        }
        @media (max-width: 760px) {
          .google-reviews-strip {
            height: 76px;
            grid-template-columns: 110px 130px minmax(180px,1fr) 32px;
            overflow-x: auto;
            padding: 0 8px;
          }
          .google-reviews-brand { min-width: 110px; }
          .google-reviews-score { min-width: 130px; }
          .google-review-track { grid-template-columns: repeat(3, 180px); }
          .google-review-card { height: 58px; padding: 0 8px; }
          .google-review-avatar { width: 38px; height: 38px; flex-basis: 38px; }
        }
      `}</style>

      <div className="google-reviews-strip">
        <div className="google-reviews-brand">
          <svg width="74" height="27" viewBox="0 0 272 92" aria-label="Google">
            <text x="0" y="72" fill="#4285F4" fontFamily="Arial" fontSize="82" fontWeight="700">G</text>
            <text x="58" y="72" fill="#EA4335" fontFamily="Arial" fontSize="82" fontWeight="700">o</text>
            <text x="108" y="72" fill="#FBBC05" fontFamily="Arial" fontSize="82" fontWeight="700">o</text>
            <text x="158" y="72" fill="#4285F4" fontFamily="Arial" fontSize="82" fontWeight="700">g</text>
            <text x="208" y="72" fill="#34A853" fontFamily="Arial" fontSize="82" fontWeight="700">l</text>
            <text x="224" y="72" fill="#EA4335" fontFamily="Arial" fontSize="82" fontWeight="700">e</text>
          </svg>
          <span>Reviews</span>
        </div>

        <div className="google-reviews-score">
          <strong>4.8 <span className="google-stars" style={{ fontSize: 14 }}>★★★★★</span></strong>
          <small>250+ Google Reviews</small>
        </div>

        <div className="google-review-window">
          <div className="google-review-track" key={start}>
            {visibleReviews.map((review) => (
              <article className="google-review-card" key={review.name}>
                <div className={`google-review-avatar ${review.tone}`}>{review.avatar}</div>
                <div className="google-review-copy">
                  <strong>{review.name}</strong>
                  <span className="google-stars">★★★★★</span>
                  <small>{review.text}</small>
                </div>
              </article>
            ))}
          </div>
        </div>

        <button className="google-review-next" type="button" onClick={() => move(1)} aria-label="Next reviews">›</button>
      </div>
    </section>
  );
}
