// import { useState, useEffect } from "react";
// import productBag from "../assets/product-bag.jpeg";

// const scrollTo = (id) =>
//   document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

// const LANG_CONTENT = {
//   en: {
//     eyebrow:    "Trusted by Maharashtra Farmers",
//     headline1:  "FERTIZEN,",
//     headlineEm: "Grow with Assurance",
//     subtitle:
//       "FERTIZEN delivers science backed, clog free fertilizers built for drip and fertigation systems. European quality inputs. Maharashtra tested results. From seedling to yield.",
//     cta1:      "Explore Products",
//     cta2:      "Become a Dealer",
//     cta3:      "Talk to an Expert",
//     // certBadges: [
//     //   ["🇪🇺", "EUROPEAN",    "Raw Materials"  ],
//     //   ["💧",  "DRIP SYSTEM", "Compatible"     ],
//     //   ["🔬",  "LAB",         "Tested Purity"  ],
//     //   ["✅",  "100%",        "Water Soluble"  ],
//     // ],
//     trust: [
//       "European Raw Materials",
//       "Drip & Fertigation Ready",
//       "Clog Free Formula",
//       "Lab Tested Purity",
//       "Eco Friendly",
//     ],
//     productPanel: {
//       eyebrow:    "Featured Product",
//       name:       "Vitaphos NPK 9:54:00 TE",
//       desc:       "High P formula · Drip compatible",
//       stageLabel: "Crop stage suitability",
//       stages: [
//         { label: "Vegetative", pct: 45 },
//         { label: "Flowering",  pct: 68 },
//         { label: "Fruit Set",  pct: 100, best: true },
//         { label: "Ripening",   pct: 52  },
//       ],
//       dealerEyebrow: "Become a Dealer",
//       dealerSub:     "Distributor enquiries welcome",
//       dealerCta:     "Apply Now →",
//       bestLabel:     "Best",
//     },
//   },
//   mr: {
//     eyebrow:    "महाराष्ट्रातील शेतकऱ्यांचा विश्वास",
//     headline1:  "फर्टिझेन,",
//     headlineEm: "विश्वासासह प्रगती करा",
//     subtitle:
//       "FERTIZEN ड्रिप व फर्टिगेशनसाठी तयार केलेली क्लॉग फ्री, विज्ञान आधारित खते देते. युरोपियन दर्जाचे घटक. महाराष्ट्रात सिद्ध परिणाम.",
//     cta1:      "उत्पादने पहा",
//     cta2:      "डीलर व्हा",
//     cta3:      "तज्ज्ञाशी बोला",
//     // certBadges: [
//     //   ["🇪🇺", "युरोपियन",   "कच्चा माल"   ],
//     //   ["💧",  "ड्रिप",      "सुसंगत"      ],
//     //   ["🔬",  "प्रयोगशाळा", "चाचणी"       ],
//     //   ["✅",  "१००%",       "जलविद्राव्य" ],
//     // ],
//     trust: ["युरोपियन कच्चा माल","ड्रिप व फर्टिगेशन","क्लॉग फ्री","प्रयोगशाळा चाचणी","पर्यावरणपूरक"],
//     productPanel: {
//       eyebrow: "विशेष उत्पादन", name: "Vitaphos NPK 9:54:00 TE",
//       desc: "हाय P फॉर्म्युला · ड्रिप संगत", stageLabel: "पिक टप्पा उपयुक्तता",
//       stages: [{label:"वनस्पतिज",pct:45},{label:"फुलोरा",pct:68},{label:"फलधारणा",pct:100,best:true},{label:"पक्वता",pct:52}],
//       dealerEyebrow:"डीलर व्हा", dealerSub:"वितरक चौकशी स्वागत", dealerCta:"अर्ज करा →", bestLabel:"सर्वोत्तम",
//     },
//   },
//   hi: {
//     eyebrow:    "महाराष्ट्र के किसानों का भरोसा",
//     headline1:  "फर्टिज़ेन,",
//     headlineEm: "भरोसे के साथ बढ़ें",
//     subtitle:
//       "FERTIZEN ड्रिप और फर्टिगेशन सिस्टम के लिए बने क्लॉग फ्री उर्वरक। यूरोपीय गुणवत्ता के कच्चे माल। महाराष्ट्र में परखे परिणाम।",
//     cta1:      "उत्पाद देखें",
//     cta2:      "डीलर बनें",
//     cta3:      "विशेषज्ञ से बात करें",
//     // certBadges: [
//     //   ["🇪🇺","यूरोपीय","कच्चा माल"],["💧","ड्रिप","संगत"],["🔬","प्रयोगशाला","परीक्षित"],["✅","१००%","जल-घुलनशील"],
//     // ],
//     trust: ["यूरोपीय कच्चा माल","ड्रिप व फर्टिगेशन","क्लॉग फ्री","प्रयोगशाला परीक्षित","पर्यावरण अनुकूल"],
//     productPanel: {
//       eyebrow:"विशेष उत्पाद", name:"Vitaphos NPK 9:54:00 TE",
//       desc:"हाय P फॉर्मूला · ड्रिप संगत", stageLabel:"फसल चरण उपयुक्तता",
//       stages:[{label:"वानस्पतिक",pct:45},{label:"फूल लगाव",pct:68},{label:"फल लगाव",pct:100,best:true},{label:"पकाव",pct:52}],
//       dealerEyebrow:"डीलर बनें", dealerSub:"वितरक पूछताछ स्वागत है", dealerCta:"आवेदन करें →", bestLabel:"सर्वश्रेष्ठ",
//     },
//   },
// };

// const STATS = [
//   { num: "11",  en: "Products",        mr: "उत्पादने",    hi: "उत्पाद"      },
//   { num: "12+", en: "Crops Supported", mr: "पिके",        hi: "फसलें"       },
//   { num: "15+", en: "Yrs Experience",  mr: "वर्षे अनुभव", hi: "वर्ष अनुभव" },
// ];

// // const CertBadges = ({ badges }) => (
// //   <div className="hero-cert-grid">
// //     {badges.map(([icon, top, btm]) => (
// //       <div key={top} className="hero-cert-card">
// //         <span className="hero-cert-icon">{icon}</span>
// //         <div>
// //           <div className="hero-cert-top">{top}</div>
// //           <div className="hero-cert-btm">{btm}</div>
// //         </div>
// //       </div>
// //     ))}
// //   </div>
// // );

// const RightPanel = ({ t }) => {
//   const p = t.productPanel;
//   return (
//     <div className="hero-right-panel">

//       {/* ── Product card with image ── */}
//       <div className="hrp-product-card">
//         <div className="hrp-product-header">

//           {/* Top row: eyebrow + NPK chips */}
//           <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
//             <div>
//               <div className="hrp-product-eyebrow">
//                 <span className="hrp-dot" />{p.eyebrow}
//               </div>
//               <div className="hrp-product-name">{p.name}</div>
//               <div className="hrp-product-desc">{p.desc}</div>
//             </div>
//           </div>

//           {/* Image + NPK row side by side */}
//           <div style={{ display: "flex", alignItems: "flex-end", gap: 14, marginTop: 10 }}>

//             {/* Product bag image */}
//             <div style={{
//               flex: "0 0 auto",
//               width: 90, height: 110,
//               borderRadius: 12,
//               overflow: "hidden",
//               background: "rgba(255,255,255,0.12)",
//               border: "1px solid rgba(255,255,255,0.20)",
//               boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
//               display: "flex", alignItems: "center", justifyContent: "center",
//             }}>
//               <img
//                 src={productBag}
//                 alt="Fertizen Product"
//                 style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }}
//               />
//             </div>

//             {/* NPK boxes */}
//             <div className="hrp-npk-row" style={{ flex: 1 }}>
//               {[["9","N"],["54","P"],["0","K"]].map(([val, key]) => (
//                 <div key={key} className="hrp-npk-box">
//                   <div className="hrp-npk-val">{val}</div>
//                   <div className="hrp-npk-key">{key}</div>
//                 </div>
//               ))}
//             </div>
//           </div>

//         </div>
//       </div>

//       {/* Stage suitability */}
//       <div className="hrp-stage-card">
//         <div className="hrp-stage-title">{p.stageLabel}</div>
//         <div className="hrp-stage-list">
//           {p.stages.map((s) => (
//             <div key={s.label} className="hrp-stage-row">
//               <span className={`hrp-stage-label${s.best ? " best" : ""}`}>
//                 {s.label}
//                 {s.best && <span className="hrp-best-badge">{p.bestLabel}</span>}
//               </span>
//               <div className="hrp-bar-track">
//                 <div className={`hrp-bar-fill${s.best ? " best" : ""}`} style={{ width: `${s.pct}%` }} />
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Dealer card */}
//       <div className="hrp-dealer-card">
//         <div className="hrp-dealer-eyebrow">{p.dealerEyebrow}</div>
//         <div className="hrp-dealer-sub">{p.dealerSub}</div>
//         <button className="hrp-dealer-btn" onClick={() => scrollTo("contact")}>{p.dealerCta}</button>
//       </div>

//     </div>
//   );
// };

// // lang + setLang come from the parent (App.jsx) — same state shared with Navbar
// const Hero = ({ lang, setLang }) => {
//   const [visible, setVisible] = useState(false);

//   useEffect(() => {
//     const timer = setTimeout(() => setVisible(true), 80);
//     return () => clearTimeout(timer);
//   }, []);

//   const t = LANG_CONTENT[lang] || LANG_CONTENT.en;

//   const fadeIn = (delay) => ({
//     opacity:    visible ? 1 : 0,
//     transform:  visible ? "translateY(0)" : "translateY(22px)",
//     transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
//   });

//   return (
//     <section id="home" className="hero-section">
//       <div className="hero-content">

//         {/* LEFT */}
//         <div className="hero-left">

//           {/* Eyebrow only — no lang switcher here */}
//           <div className="hero-eyebrow-wrap" style={fadeIn(0.05)}>
//             <div className="hero-eyebrow">
//               <div className="hero-eyebrow-dot" />
//               <span>{t.eyebrow}</span>
//             </div>
//           </div>

//           <h1 className="hero-title" style={fadeIn(0.18)}>
//             {t.headline1}<br />
//             <em>{t.headlineEm}</em>
//           </h1>

//           <p className="hero-subtitle" style={fadeIn(0.28)}>{t.subtitle}</p>

//           <div className="hero-actions" style={fadeIn(0.46)}>
//             <button className="hero-btn-primary" onClick={() => scrollTo("products")}>
//               {t.cta1}
//               <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
//                 <path d="M2 7h10M7 2l5 5-5 5"/>
//               </svg>
//             </button>
//             {/* <button className="hero-btn-dealer" onClick={() => scrollTo("contact")}>
//               <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
//                 <rect x="2" y="3" width="10" height="9" rx="1.5"/>
//                 <path d="M5 3V2a2 2 0 014 0v1"/><path d="M7 7v2"/>
//               </svg>
//               {t.cta2}
//             </button> */}
//             <button className="hero-btn-ghost" onClick={() => scrollTo("contact")}>
//               <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
//                 <path d="M2 2h3l1.5 3.5-1.8 1.1a8 8 0 003.7 3.7L9.5 8.5 13 10v3a1 1 0 01-1 1A11 11 0 012 3a1 1 0 011-1z"/>
//               </svg>
//               {t.cta3}
//             </button>
//           </div>

//           <div className="hero-stats" style={fadeIn(0.58)}>
//             {STATS.map((s) => (
//               <div key={s.en} className="hero-stat">
//                 <div className="hero-stat-num">{s.num}</div>
//                 <div className="hero-stat-label">{s[lang] || s.en}</div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* RIGHT */}
//         <div className="hero-right" style={fadeIn(0.28)}>
//           <RightPanel t={t} />
//         </div>

//       </div>

//       {/* Trust bar */}
//       <div className="hero-trust-bar">
//         {t.trust.map((label, i) => (
//           <div key={i} className="hero-trust-item">
//             <span>{label}</span>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Hero;

import { useState, useEffect } from "react";
import productBag from "../assets/pb.jpeg";

const scrollTo = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

// const BG_SLIDES = [
//   { url: "https://t4.ftcdn.net/jpg/03/57/54/77/360_F_357547735_aTZvm1ec8Uzgsd1aTukmFiOw4iXX2aKS.jpg", pos: "center 40%" },
//   { url: "https://finozen.co.in/wp-content/uploads/2023/09/Drip-Application-New.jpg", pos: "center 30%" },
//   { url: "https://t3.ftcdn.net/jpg/15/20/56/68/360_F_1520566864_eotnOsoKbNWuQlKPXPRzDqKz0II1jARE.jpg", pos: "center 60%" },
//   { url: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1920&q=85", pos: "center 50%" },
//   { url: "https://i.pinimg.com/564x/ca/7c/fe/ca7cfec4f3ba0dea102d2be17edf5b34.jpg", pos: "center 55%" },
//   { url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1920&q=85", pos: "center 70%" },
// ];

const BG_SLIDES = [

    { url: "https://previews.123rf.com/images/parinyabinsuk/parinyabinsuk1205/parinyabinsuk120500011/13510818-grape-garden.jpg", pos: "center 60%" },

  // Lush green wheat field — golden hour

  // Drip irrigation close-up on farm
   { url: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1920&q=90", pos: "center 50%" },

  // Aerial green farmland rows
   { url: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1920&q=90", pos: "center 55%" },
     { url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1920&q=90", pos: "center 55%" },
       { url: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=1920&q=90", pos: "center 60%" },



  // Farmer walking through crop rows
  // { url: "https://img.freepik.com/free-photo/top-view-ripe-fresh-tomatoes-with-water-drops-black-background_141793-3432.jpg", pos: "center 55%" },

  // Green terraced farm landscape
  // { url: "https://images5.alphacoders.com/368/thumb-1920-368817.jpg", pos: "center 70%" },

    // { url: "https://png.pngtree.com/thumb_back/fh260/background/20241018/pngtree-sunlight-s-impact-on-ripening-grapes-in-vineyards-for-winemaking-the-image_16412887.jpg", pos: "center 95%" },

      // { url: "https://t4.ftcdn.net/jpg/02/75/25/69/360_F_275256966_ycN3olfZetq8rbSxUh5ER8aRxW6NLBNA.jpg", pos: "center 70%" },

];

const LANG_CONTENT = {
  en: {
    eyebrow: "Trusted by Maharashtra Farmers",
    headline1: "FERTIZEN,", headlineEm: "Grow with Assurance",
    subtitle: "FERTIZEN delivers science backed, clog free fertilizers built for drip and fertigation systems. European quality inputs. Maharashtra tested results. From seedling to yield.",
    cta1: "Explore Products", cta3: "Talk to an Expert",
    trust: ["European Raw Materials","Drip & Fertigation Ready","Clog Free Formula","Lab Tested Purity","Eco Friendly"],
    productPanel: {
      eyebrow: "Featured Product", name: "Vitaphos NPK 9:54:00 TE",
      desc: "High P formula · Drip compatible", stageLabel: "Crop stage suitability",
      stages: [
        { label: "Vegetative", pct: 45 },
        { label: "Flowering",  pct: 68 },
        { label: "Fruit Set",  pct: 100, best: true },
        { label: "Ripening",   pct: 52  },
      ],
      dealerEyebrow: "Become a Dealer", dealerSub: "Distributor enquiries welcome",
      dealerCta: "Apply Now →", bestLabel: "Best",
    },
  },
  mr: {
    eyebrow: "महाराष्ट्रातील शेतकऱ्यांचा विश्वास",
    headline1: "फर्टिझेन,", headlineEm: "विश्वासासह प्रगती करा",
    subtitle: "FERTIZEN ड्रिप व फर्टिगेशनसाठी तयार केलेली क्लॉग फ्री, विज्ञान आधारित खते देते. युरोपियन दर्जाचे घटक. महाराष्ट्रात सिद्ध परिणाम.",
    cta1: "उत्पादने पहा", cta3: "तज्ज्ञाशी बोला",
    trust: ["युरोपियन कच्चा माल","ड्रिप व फर्टिगेशन","क्लॉग फ्री","प्रयोगशाळा चाचणी","पर्यावरणपूरक"],
    productPanel: {
      eyebrow: "विशेष उत्पादन", name: "Vitaphos NPK 9:54:00 TE",
      desc: "हाय P फॉर्म्युला · ड्रिप संगत", stageLabel: "पिक टप्पा उपयुक्तता",
      stages: [{label:"वनस्पतिज",pct:45},{label:"फुलोरा",pct:68},{label:"फलधारणा",pct:100,best:true},{label:"पक्वता",pct:52}],
      dealerEyebrow:"डीलर व्हा", dealerSub:"वितरक चौकशी स्वागत", dealerCta:"अर्ज करा →", bestLabel:"सर्वोत्तम",
    },
  },
  hi: {
    eyebrow: "महाराष्ट्र के किसानों का भरोसा",
    headline1: "फर्टिज़ेन,", headlineEm: "भरोसे के साथ बढ़ें",
    subtitle: "FERTIZEN ड्रिप और फर्टिगेशन सिस्टम के लिए बने क्लॉग फ्री उर्वरक। यूरोपीय गुणवत्ता के कच्चे माल। महाराष्ट्र में परखे परिणाम।",
    cta1: "उत्पाद देखें", cta3: "विशेषज्ञ से बात करें",
    trust: ["यूरोपीय कच्चा माल","ड्रिप व फर्टिगेशन","क्लॉग फ्री","प्रयोगशाला परीक्षित","पर्यावरण अनुकूल"],
    productPanel: {
      eyebrow:"विशेष उत्पाद", name:"Vitaphos NPK 9:54:00 TE",
      desc:"हाय P फॉर्मूला · ड्रिप संगत", stageLabel:"फसल चरण उपयुक्तता",
      stages:[{label:"वानस्पतिक",pct:45},{label:"फूल लगाव",pct:68},{label:"फल लगाव",pct:100,best:true},{label:"पकाव",pct:52}],
      dealerEyebrow:"डीलर बनें", dealerSub:"वितरक पूछताछ स्वागत है", dealerCta:"आवेदन करें →", bestLabel:"सर्वश्रेष्ठ",
    },
  },
};

const STATS = [
  { num: "11",  en: "Products",        mr: "उत्पादने",    hi: "उत्पाद"      },
  { num: "12+", en: "Crops Supported", mr: "पिके",        hi: "फसलें"       },
  { num: "15+", en: "Yrs Experience",  mr: "वर्षे अनुभव", hi: "वर्ष अनुभव" },
];

const RightPanel = ({ t }) => {
  const p = t.productPanel;
  return (
    <div className="hero-right-panel">
      <div className="hrp-product-card">
        <div className="hrp-product-header">
          <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", gap:10 }}>
            <div>
              <div className="hrp-product-eyebrow"><span className="hrp-dot" />{p.eyebrow}</div>
              <div className="hrp-product-name">{p.name}</div>
              <div className="hrp-product-desc">{p.desc}</div>
            </div>
          </div>
          <div style={{ display:"flex", alignItems:"flex-end", gap:14, marginTop:10 }}>
            <div style={{
              flex:"0 0 auto", width:90, height:110, borderRadius:12, overflow:"hidden",
              background:"rgba(255,255,255,0.12)", border:"1px solid rgba(255,255,255,0.20)",
              boxShadow:"0 8px 24px rgba(0,0,0,0.25)", display:"flex",
              alignItems:"center", justifyContent:"center",
            }}>
              <img src={productBag} alt="Fertizen Product"
                style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"center top" }} />
            </div>
            <div className="hrp-npk-row" style={{ flex:1 }}>
              {[["9","N"],["54","P"],["0","K"]].map(([val,key]) => (
                <div key={key} className="hrp-npk-box">
                  <div className="hrp-npk-val">{val}</div>
                  <div className="hrp-npk-key">{key}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="hrp-stage-card">
        <div className="hrp-stage-title">{p.stageLabel}</div>
        <div className="hrp-stage-list">
          {p.stages.map((s) => (
            <div key={s.label} className="hrp-stage-row">
              <span className={`hrp-stage-label${s.best?" best":""}`}>
                {s.label}
                {s.best && <span className="hrp-best-badge">{p.bestLabel}</span>}
              </span>
              <div className="hrp-bar-track">
                <div className={`hrp-bar-fill${s.best?" best":""}`} style={{ width:`${s.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="hrp-dealer-card">
        <div className="hrp-dealer-eyebrow">{p.dealerEyebrow}</div>
        <div className="hrp-dealer-sub">{p.dealerSub}</div>
        <button className="hrp-dealer-btn" onClick={() => scrollTo("contact")}>{p.dealerCta}</button>
      </div>
    </div>
  );
};

const Hero = ({ lang }) => {
  const [visible, setVisible] = useState(false);
  const [bgIndex, setBgIndex] = useState(0);
   const [bgNext,  setBgNext]  = useState(0);
  //const [bgNext,  setBgNext]  = useState(1 % BG_SLIDES.length); // ← safe init
  const [fading,  setFading]  = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const next = (bgIndex + 1) % BG_SLIDES.length;
      setBgNext(next);
      setFading(true);
      setTimeout(() => { setBgIndex(next); setFading(false); }, 1200);
    }, 5000);
    return () => clearInterval(interval);
  }, [bgIndex]);

  const goTo = (i) => {
    if (i === bgIndex) return;
    setBgNext(i);
    setFading(true);
    setTimeout(() => { setBgIndex(i); setFading(false); }, 1200);
  };

  const t = LANG_CONTENT[lang] || LANG_CONTENT.en;

  const fadeIn = (delay) => ({
    opacity:   visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(22px)",
    transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
  });

  return (
    <section id="home" className="hero-section">

      <div className="hero-bg" style={{
        backgroundImage:    `url('${BG_SLIDES[bgIndex].url}')`,
        backgroundPosition: BG_SLIDES[bgIndex].pos,
      }} />
      <div className="hero-bg hero-bg-next" style={{
        backgroundImage:    `url('${BG_SLIDES[bgNext].url}')`,
        backgroundPosition: BG_SLIDES[bgNext].pos,
        opacity: fading ? 1 : 0,
      }} />
      <div className="hero-overlay" />

       <div className="hero-bg-dots">
        {BG_SLIDES.map((_, i) => (
          <button key={i} className={`hero-bg-dot${i === bgIndex ? " active" : ""}`}
            onClick={() => goTo(i)} aria-label={`Slide ${i + 1}`} />
        ))}
      </div> 

      <div className="hero-content">

        {/* LEFT */}
        <div className="hero-left">
          <div className="hero-eyebrow-wrap" style={fadeIn(0.05)}>
            <div className="hero-eyebrow">
              <div className="hero-eyebrow-dot" />
              <span>{t.eyebrow}</span>
            </div>
          </div>

          <h1 className="hero-title" style={fadeIn(0.18)}>
            {t.headline1}<br /><em>{t.headlineEm}</em>
          </h1>

          <p className="hero-subtitle" style={fadeIn(0.28)}>{t.subtitle}</p>

          <div className="hero-actions" style={fadeIn(0.46)}>
            <button className="hero-btn-primary" onClick={() => scrollTo("products")}>
              {t.cta1}
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="M2 7h10M7 2l5 5-5 5"/>
              </svg>
            </button>
            <button className="hero-btn-ghost" onClick={() => scrollTo("contact")}>
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M2 2h3l1.5 3.5-1.8 1.1a8 8 0 003.7 3.7L9.5 8.5 13 10v3a1 1 0 01-1 1A11 11 0 012 3a1 1 0 011-1z"/>
              </svg>
              {t.cta3}
            </button>
          </div>

          <div className="hero-stats" style={fadeIn(0.58)}>
            {STATS.map((s) => (
              <div key={s.en} className="hero-stat">
                <div className="hero-stat-num">{s.num}</div>
                <div className="hero-stat-label">{s[lang] || s.en}</div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — hidden on mobile */}
        <div className="hero-right" style={fadeIn(0.28)}>
          <RightPanel t={t} />
        </div>

      </div>

      {/* Trust bar */}
      <div className="hero-trust-bar">
        {t.trust.map((label, i) => (
          <div key={i} className="hero-trust-item">
            <span>{label}</span>
          </div>
        ))}
      </div>

    </section>
  );
};

export default Hero;