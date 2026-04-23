const ITEMS_CONTENT = {
  en: [
    "100% Water Soluble",
    "Chlorine Free",
    "Imported Quality",
    "Bio-Stimulants",
    "Precision Nutrition",
    "Eco Friendly",
    "Tested & Certified",
    "Made for Indian Soils",
  ],
  mr: [
    "100% पाण्यात विरघळणारे",
    "क्लोरीनमुक्त",
    "आयातित दर्जा",
    "बायो-स्टिम्युलंट",
    "अचूक पोषण",
    "पर्यावरणपूरक",
    "चाचणी व प्रमाणित",
    "भारतीय मातीसाठी",
  ],
  hi: [
    "100% पानी में घुलनशील",
    "क्लोरीन मुक्त",
    "आयातित गुणवत्ता",
    "बायो-स्टिम्युलेंट",
    "सटीक पोषण",
    "पर्यावरण अनुकूल",
    "परीक्षित व प्रमाणित",
    "भारतीय मिट्टी के लिए",
  ],
};

const MarqueeBanner = ({ lang = "en" }) => {
  const items = ITEMS_CONTENT[lang] || ITEMS_CONTENT.en;

  return (
    <div className="marquee-root">
      <div style={{ display: "flex", overflow: "hidden" }}>
        <div className="marquee-track">
          {[...items, ...items].map((item, i) => (
            <div key={i} className="marquee-item">
              <span className="marquee-dot" />
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MarqueeBanner;