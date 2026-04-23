// const scrollTo = (id) =>
//   document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

// const About = () => (
//   <section id="about" className="about-section">
//     <div className="about-inner">

//       {/* Left — image with badge */}
//       <div className="about-scene-wrap">
//         <img
//           className="about-scene-img"
//           src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&q=80"
//           alt="Farmer in field"
//           onError={(e) => {
//             e.currentTarget.src = "";
//             e.currentTarget.parentElement.style.background = "var(--green-light)";
//           }}
//         />
//         <div className="about-badge">
//           {/* <div className="about-badge-icon">🌱</div> */}
//           <div>
//             <div className="about-badge-num">50K+</div>
//             <div className="about-badge-lbl">Farmers Empowered</div>
//           </div>
//         </div>
//       </div>

//       {/* Right — text */}
//       <div className="about-text">
//         <div className="section-label">About Us</div>
//         <h2 className="section-title">
//           Transforming Agriculture<br />
//           <span>One Farm at a Time</span>
//         </h2>
//         <div className="section-divider" />
//         <p className="section-body">
//           At Fertizen Agro, we are committed to transforming agriculture through innovative,
//           sustainable, and farmer-centric solutions. With a strong focus on soil health,
//           crop nutrition, and productivity, we bring science-backed technologies and
//           eco-friendly products to empower farmers and enhance yields.
//         </p>

//         <div className="mission-vision-grid">
//           {[
//             {
//               //icon: "🎯",
//               title: "Our Mission",
//               text: "Empower farmers with affordable, effective, and eco-friendly agricultural products that enhance crop yield, improve soil fertility, and promote sustainable farming practices.",
//             },
//             {
//               //icon: "🔭",
//               title: "Our Vision",
//               text: "To be a trusted global partner in agriculture, delivering innovative, sustainable, and farmer-focused solutions that ensure food security, environmental care, and farmer prosperity.",
//             },
//           ].map(item => (
//             <div key={item.title} className="mv-card">
//               <div className="mv-icon">{item.icon}</div>
//               <div className="mv-title">{item.title}</div>
//               <p className="mv-text">{item.text}</p>
//             </div>
//           ))}
//         </div>

//         <div style={{ marginTop: 36, display: "flex", gap: 14, flexWrap: "wrap" }}>
//           <button
//             style={{
//               display: "flex", alignItems: "center", gap: 8,
//               padding: "12px 24px", background: "var(--green)", color: "#fff",
//               border: "none", borderRadius: "50px",
//               fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600,
//               cursor: "pointer", transition: "background 0.2s",
//             }}
//             onMouseEnter={e => e.currentTarget.style.background = "var(--green-dark)"}
//             onMouseLeave={e => e.currentTarget.style.background = "var(--green)"}
//             onClick={() => scrollTo("contact")}
//           >
//             Get in Touch 
//           </button>
//           {/* <a
//             href="https://www.fertizenagro.in"
//             target="_blank"
//             rel="noreferrer"
//             style={{
//               display: "flex", alignItems: "center", gap: 8,
//               padding: "11px 24px",
//               background: "var(--white)", color: "var(--green)",
//               border: "1.5px solid var(--border)", borderRadius: "50px",
//               fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600,
//               cursor: "pointer", textDecoration: "none", transition: "border-color 0.2s",
//             }}
//             onMouseEnter={e => e.currentTarget.style.borderColor = "var(--green)"}
//             onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}
//           >
//             Visit Website ↗
//           </a> */}
//         </div>
//       </div>
//     </div>
//   </section>
// );

// export default About;

const scrollTo = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const ABOUT_CONTENT = {
  en: {
    sectionLabel: "About Us",
    title: "Transforming Agriculture",
    titleEm: "One Farm at a Time",
    body: "At Fertizen Agro, we are committed to transforming agriculture through innovative, sustainable, and farmer-centric solutions. With a strong focus on soil health, crop nutrition, and productivity, we bring science-backed technologies and eco-friendly products to empower farmers and enhance yields.",
    badgeLabel: "Farmers Empowered",
    cta: "Get in Touch",
    mission: {
      title: "Our Mission",
      text: "Empower farmers with affordable, effective, and eco-friendly agricultural products that enhance crop yield, improve soil fertility, and promote sustainable farming practices.",
    },
    vision: {
      title: "Our Vision",
      text: "To be a trusted global partner in agriculture, delivering innovative, sustainable, and farmer-focused solutions that ensure food security, environmental care, and farmer prosperity.",
    },
  },
  mr: {
    sectionLabel: "आमच्याबद्दल",
    title: "शेतीचे रूपांतर",
    titleEm: "एक शेत एका वेळी",
    body: "फर्टिझेन अ‍ॅग्रो येथे, आम्ही नाविन्यपूर्ण, शाश्वत आणि शेतकरी-केंद्रित उपायांद्वारे शेतीचे रूपांतर करण्यास वचनबद्ध आहोत. माती आरोग्य, पीक पोषण आणि उत्पादकतेवर मजबूत लक्ष केंद्रित करून, आम्ही शेतकऱ्यांना सक्षम करण्यासाठी विज्ञान-आधारित तंत्रज्ञान आणते.",
    badgeLabel: "शेतकरी सक्षमीकृत",
    cta: "संपर्क करा",
    mission: {
      title: "आमचे ध्येय",
      text: "परवडणाऱ्या, प्रभावी आणि पर्यावरणपूरक कृषी उत्पादनांसह शेतकऱ्यांना सक्षम करणे जे पीक उत्पादन वाढवतात, माती सुपीकता सुधारतात आणि शाश्वत शेती पद्धतींना प्रोत्साहन देतात.",
    },
    vision: {
      title: "आमची दृष्टी",
      text: "शेतीमध्ये विश्वासू जागतिक भागीदार बनणे, अन्न सुरक्षा, पर्यावरण संरक्षण आणि शेतकरी समृद्धी सुनिश्चित करणारे नाविन्यपूर्ण, शाश्वत उपाय देणे.",
    },
  },
  hi: {
    sectionLabel: "हमारे बारे में",
    title: "कृषि का परिवर्तन",
    titleEm: "एक खेत, एक बार में",
    body: "फर्टिज़ेन एग्रो में, हम नवीन, टिकाऊ और किसान-केंद्रित समाधानों के माध्यम से कृषि को बदलने के लिए प्रतिबद्ध हैं। मिट्टी के स्वास्थ्य, फसल पोषण और उत्पादकता पर मजबूत ध्यान के साथ, हम किसानों को सशक्त बनाने के लिए विज्ञान-समर्थित तकनीकें लाते हैं।",
    badgeLabel: "किसान सशक्त",
    cta: "संपर्क करें",
    mission: {
      title: "हमारा मिशन",
      text: "किसानों को किफायती, प्रभावी और पर्यावरण अनुकूल कृषि उत्पादों से सशक्त बनाना जो फसल उत्पादन बढ़ाएं, मिट्टी की उर्वरता में सुधार करें और टिकाऊ खेती को बढ़ावा दें।",
    },
    vision: {
      title: "हमारी दृष्टि",
      text: "कृषि में एक विश्वसनीय वैश्विक भागीदार बनना, खाद्य सुरक्षा, पर्यावरण देखभाल और किसान समृद्धि सुनिश्चित करने वाले नवीन, टिकाऊ समाधान प्रदान करना।",
    },
  },
};

const About = ({ lang = "en" }) => {
  const t = ABOUT_CONTENT[lang] || ABOUT_CONTENT.en;

  return (
    <section id="about" className="about-section">
      <div className="about-inner">

        {/* Left — image with badge */}
        <div className="about-scene-wrap">
          <img
            className="about-scene-img"
            src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&q=80"
            alt="Farmer in field"
            onError={(e) => {
              e.currentTarget.src = "";
              e.currentTarget.parentElement.style.background = "var(--green-light)";
            }}
          />
          <div className="about-badge">
            <div>
              <div className="about-badge-num">50K+</div>
              <div className="about-badge-lbl">{t.badgeLabel}</div>
            </div>
          </div>
        </div>

        {/* Right — text */}
        <div className="about-text">
          <div className="section-label">{t.sectionLabel}</div>
          <h2 className="section-title">
            {t.title}<br />
            <span>{t.titleEm}</span>
          </h2>
          <div className="section-divider" />
          <p className="section-body">{t.body}</p>

          <div className="mission-vision-grid">
            {[t.mission, t.vision].map(item => (
              <div key={item.title} className="mv-card">
                <div className="mv-icon">{item.icon}</div>
                <div className="mv-title">{item.title}</div>
                <p className="mv-text">{item.text}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 36, display: "flex", gap: 14, flexWrap: "wrap" }}>
            <button
              style={{
                display: "flex", alignItems: "center", gap: 8,
                padding: "12px 24px", background: "var(--green)", color: "#fff",
                border: "none", borderRadius: "50px",
                fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600,
                cursor: "pointer", transition: "background 0.2s",
              }}
              onMouseEnter={e => e.currentTarget.style.background = "var(--green-dark)"}
              onMouseLeave={e => e.currentTarget.style.background = "var(--green)"}
              onClick={() => scrollTo("contact")}
            >
              {t.cta}
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;