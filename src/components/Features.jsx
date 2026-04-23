// const FEATURES = [
//   {
//     title: "Easy Application",
//     desc: "Foliar spray and drip compatible formulas designed for any irrigation setup. Works with all drip systems.",
//   },
//   {
//     //icon: "💰",
//     title: "Value for Money",
//     desc: "Premium imported raw materials at farmer friendly prices. Maximum return on investment per acre.",
//   },
//   {
//     //con: "⚖️",
//     title: "Balanced Nutrition",
//     desc: "Complete NPK + micronutrient profiles tailored to each crop stage from root development to fruit maturity.",
//   },
//   {
//     //icon: "📈",
//     title: "Consistent Growth",
//     desc: "Scientifically formulated for predictable, repeatable results season after season across all Indian crops.",
//   },
// ];

// export const Features = () => (
//   <section className="features-section">
//     <div className="features-inner">
//       <div style={{ textAlign: "center", maxWidth: 560, margin: "0 auto" }}>
//         <div className="section-label">Why Fertizen</div>
//         <h2 className="section-title" style={{ textAlign: "center" }}>
//           Agriculture Made Simple,<br /><span>Results Made Visible</span>
//         </h2>
//         <div className="section-divider" style={{ margin: "16px auto" }} />
//         <p className="section-body" style={{ textAlign: "center" }}>
//           Eco-friendly fertilizers that empower farmers to achieve consistent, visible growth with every application.
//         </p>
//       </div>

//       <div className="features-grid">
//         {FEATURES.map(f => (
//           <div key={f.title} className="feature-card">
//             {/* <div className="feature-icon">{f.icon}</div> */}
//             <h3 className="feature-title">{f.title}</h3>
//             <p className="feature-desc">{f.desc}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   </section>
// );

// // export const Stats = () => (
// //   <section className="stats-section">
// //     <div className="stats-inner">
// //       <div className="stats-grid">
// //         {[
// //           { num: "50K",  unit: "+", label: "Farmers Served" },
// //           { num: "11",   unit: "",  label: "Products" },
// //           { num: "12",   unit: "+", label: "Crops Supported" },
// //           { num: "100",  unit: "%", label: "Water Soluble" },
// //         ].map(s => (
// //           <div key={s.label} className="stat-item">
// //             <div className="stat-num">
// //               {s.num}<span style={{ fontSize: 24, color: "rgba(255,255,255,0.6)" }}>{s.unit}</span>
// //             </div>
// //             <div className="stat-lbl">{s.label}</div>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   </section>
// // );

const FEATURES_CONTENT = {
  en: {
    label: "Why Fertizen",
    title: "Agriculture Made Simple,",
    titleEm: "Results Made Visible",
    body: "Eco-friendly fertilizers that empower farmers to achieve consistent, visible growth with every application.",
    features: [
      { title: "Easy Application", desc: "Foliar spray and drip compatible formulas designed for any irrigation setup. Works with all drip systems." },
      { title: "Value for Money", desc: "Premium imported raw materials at farmer friendly prices. Maximum return on investment per acre." },
      { title: "Balanced Nutrition", desc: "Complete NPK + micronutrient profiles tailored to each crop stage from root development to fruit maturity." },
      { title: "Consistent Growth", desc: "Scientifically formulated for predictable, repeatable results season after season across all Indian crops." },
    ],
  },
  mr: {
    label: "फर्टिझेन का निवडा",
    title: "शेती सोपी केली,",
    titleEm: "परिणाम दिसतात",
    body: "पर्यावरणपूरक खते जी शेतकऱ्यांना प्रत्येक फवारणीत सातत्यपूर्ण, दृश्यमान वाढ मिळविण्यास सक्षम करतात.",
    features: [
      { title: "सोपे वापरणे", desc: "फोलियार स्प्रे आणि ड्रिप संगत फॉर्म्युला. कोणत्याही सिंचन प्रणालीसाठी उपयुक्त." },
      { title: "पैशाची किंमत", desc: "प्रीमियम आयात केलेल्या कच्च्या मालापासून शेतकरी-मित्र किंमतींत. प्रति एकर जास्तीत जास्त परतावा." },
      { title: "संतुलित पोषण", desc: "मूळ विकासापासून फळ परिपक्वतेपर्यंत प्रत्येक पीक टप्प्यासाठी NPK + सूक्ष्म पोषक." },
      { title: "सातत्यपूर्ण वाढ", desc: "अंदाजयोग्य, पुनरावृत्तीयोग्य परिणामांसाठी वैज्ञानिकदृष्ट्या तयार केलेले सूत्र." },
    ],
  },
  hi: {
    label: "फर्टिज़ेन क्यों चुनें",
    title: "खेती हुई आसान,",
    titleEm: "परिणाम दिखते हैं",
    body: "पर्यावरण अनुकूल उर्वरक जो किसानों को हर प्रयोग में सुसंगत, दृश्यमान विकास प्राप्त करने में सक्षम बनाते हैं।",
    features: [
      { title: "आसान उपयोग", desc: "फोलियार स्प्रे और ड्रिप संगत फॉर्मूला। किसी भी सिंचाई प्रणाली के साथ काम करता है।" },
      { title: "पैसे की कीमत", desc: "प्रीमियम आयातित कच्चे माल से किसान-अनुकूल कीमतों पर। प्रति एकर अधिकतम रिटर्न।" },
      { title: "संतुलित पोषण", desc: "जड़ विकास से फल परिपक्वता तक हर फसल चरण के लिए NPK + सूक्ष्म पोषक तत्व।" },
      { title: "निरंतर विकास", desc: "अनुमानित, दोहराने योग्य परिणामों के लिए वैज्ञानिक रूप से तैयार फॉर्मूला।" },
    ],
  },
};

export const Features = ({ lang = "en" }) => {
  const t = FEATURES_CONTENT[lang] || FEATURES_CONTENT.en;

  return (
    <section className="features-section">
      <div className="features-inner">
        <div style={{ textAlign: "center", maxWidth: 560, margin: "0 auto" }}>
          <div className="section-label">{t.label}</div>
          <h2 className="section-title" style={{ textAlign: "center" }}>
            {t.title}<br /><span>{t.titleEm}</span>
          </h2>
          <div className="section-divider" style={{ margin: "16px auto" }} />
          <p className="section-body" style={{ textAlign: "center" }}>{t.body}</p>
        </div>

        <div className="features-grid">
          {t.features.map(f => (
            <div key={f.title} className="feature-card">
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;