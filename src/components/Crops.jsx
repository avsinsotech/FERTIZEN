
// import { useEffect, useRef } from "react";

// const scrollTo = (id) =>
//   document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

// // ── Each crop: Unsplash photo + white SVG outline icon path ─────────────────
// const CROPS = [
//   {
//     id: "tomato", name: "Tomato",
//     photo: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=600&q=80",
//     icon: `<circle cx="32" cy="36" r="18" stroke="white" stroke-width="2" fill="none"/>
//            <path d="M32 18 Q36 8 44 10" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
//            <path d="M32 18 Q28 8 20 10" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>`,
//   },
//   {
//     id: "mango", name: "Mango",
//     photo: "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=600&q=80",
//     icon: `<path d="M32 14 C18 14 14 26 16 36 C18 46 26 52 32 52 C38 52 46 46 48 36 C50 26 46 14 32 14 Z" stroke="white" stroke-width="2" fill="none"/>
//            <path d="M32 14 L32 8" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
//            <path d="M32 8 Q38 4 42 8" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>`,
//   },
//   {
//     id: "grapes", name: "Grapes",
//     photo: "https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=600&q=80",
//     icon: `<circle cx="24" cy="26" r="6" stroke="white" stroke-width="2" fill="none"/>
//            <circle cx="36" cy="26" r="6" stroke="white" stroke-width="2" fill="none"/>
//            <circle cx="30" cy="36" r="6" stroke="white" stroke-width="2" fill="none"/>
//            <circle cx="24" cy="46" r="6" stroke="white" stroke-width="2" fill="none"/>
//            <circle cx="36" cy="46" r="6" stroke="white" stroke-width="2" fill="none"/>
//            <circle cx="30" cy="56" r="6" stroke="white" stroke-width="2" fill="none"/>
//            <path d="M30 14 L30 8 Q36 4 42 8" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>`,
//   },
//   {
//     id: "citrus", name: "Citrus",
//     photo: "https://images.unsplash.com/photo-1582979512210-99b6a53386f9?auto=format&fit=crop&w=600&q=80",
//     icon: `<circle cx="32" cy="32" r="18" stroke="white" stroke-width="2" fill="none"/>
//            <path d="M14 32 L50 32" stroke="white" stroke-width="1.5" fill="none"/>
//            <path d="M32 14 L32 50" stroke="white" stroke-width="1.5" fill="none"/>
//            <path d="M17 20 Q32 14 47 20" stroke="white" stroke-width="1.5" fill="none"/>
//            <path d="M17 44 Q32 50 47 44" stroke="white" stroke-width="1.5" fill="none"/>`,
//   },
//   {
//     id: "chilli", name: "Chilli",
//     photo: "https://images.unsplash.com/photo-1526346698789-22fd84314424?auto=format&fit=crop&w=600&q=80",
//     icon: `<path d="M32 48 C24 40 20 28 24 20 C28 12 36 12 40 20 C44 28 40 40 32 48 Z" stroke="white" stroke-width="2" fill="none"/>
//            <path d="M32 12 Q36 6 42 8" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>`,
//   },
//   {
//     id: "potato", name: "Potato",
//     photo: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=600&q=80",
//     icon: `<ellipse cx="32" cy="34" rx="16" ry="12" stroke="white" stroke-width="2" fill="none"/>
//            <circle cx="26" cy="30" r="2" stroke="white" stroke-width="1.5" fill="none"/>
//            <circle cx="36" cy="36" r="2" stroke="white" stroke-width="1.5" fill="none"/>
//            <circle cx="30" cy="40" r="2" stroke="white" stroke-width="1.5" fill="none"/>`,
//   },
//   {
//     id: "onion", name: "Onion",
//     photo: "https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=600&q=80",
//     icon: `<path d="M32 48 C18 48 14 36 18 26 C22 16 32 12 32 12 C32 12 42 16 46 26 C50 36 46 48 32 48 Z" stroke="white" stroke-width="2" fill="none"/>
//            <path d="M22 28 Q32 22 42 28" stroke="white" stroke-width="1.5" fill="none"/>
//            <path d="M19 36 Q32 30 45 36" stroke="white" stroke-width="1.5" fill="none"/>
//            <path d="M32 12 L32 6" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>`,
//   },
//   {
//     id: "sugarcane", name: "Sugarcane",
//     photo: "https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?auto=format&fit=crop&w=600&q=80",
//     icon: `<line x1="28" y1="56" x2="28" y2="8" stroke="white" stroke-width="2.5" stroke-linecap="round"/>
//            <line x1="36" y1="56" x2="36" y2="12" stroke="white" stroke-width="2.5" stroke-linecap="round"/>
//            <path d="M28 20 Q18 18 14 10" stroke="white" stroke-width="1.8" fill="none" stroke-linecap="round"/>
//            <path d="M28 30 Q18 28 14 22" stroke="white" stroke-width="1.8" fill="none" stroke-linecap="round"/>
//            <path d="M36 24 Q46 22 50 14" stroke="white" stroke-width="1.8" fill="none" stroke-linecap="round"/>
//            <path d="M36 34 Q46 32 50 26" stroke="white" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
//   },
//   {
//     id: "paddy", name: "Paddy",
//     photo: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80",
//     icon: `<line x1="32" y1="56" x2="32" y2="16" stroke="white" stroke-width="2" stroke-linecap="round"/>
//            <ellipse cx="28" cy="22" rx="5" ry="8" transform="rotate(-20 28 22)" stroke="white" stroke-width="1.8" fill="none"/>
//            <ellipse cx="36" cy="22" rx="5" ry="8" transform="rotate(20 36 22)" stroke="white" stroke-width="1.8" fill="none"/>
//            <ellipse cx="24" cy="32" rx="5" ry="8" transform="rotate(-30 24 32)" stroke="white" stroke-width="1.8" fill="none"/>
//            <ellipse cx="40" cy="32" rx="5" ry="8" transform="rotate(30 40 32)" stroke="white" stroke-width="1.8" fill="none"/>`,
//   },
//   {
//     id: "sunflower", name: "Sunflower",
//     photo: "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=600&q=80",
//     icon: `<circle cx="32" cy="30" r="10" stroke="white" stroke-width="2" fill="none"/>
//            <line x1="32" y1="8" x2="32" y2="16" stroke="white" stroke-width="2" stroke-linecap="round"/>
//            <line x1="32" y1="44" x2="32" y2="52" stroke="white" stroke-width="2" stroke-linecap="round"/>
//            <line x1="10" y1="30" x2="18" y2="30" stroke="white" stroke-width="2" stroke-linecap="round"/>
//            <line x1="46" y1="30" x2="54" y2="30" stroke="white" stroke-width="2" stroke-linecap="round"/>
//            <line x1="16" y1="16" x2="22" y2="22" stroke="white" stroke-width="2" stroke-linecap="round"/>
//            <line x1="42" y1="38" x2="48" y2="44" stroke="white" stroke-width="2" stroke-linecap="round"/>
//            <line x1="48" y1="16" x2="42" y2="22" stroke="white" stroke-width="2" stroke-linecap="round"/>
//            <line x1="22" y1="38" x2="16" y2="44" stroke="white" stroke-width="2" stroke-linecap="round"/>
//            <line x1="32" y1="40" x2="32" y2="56" stroke="white" stroke-width="2" stroke-linecap="round"/>`,
//   },
//   // {
//   //   id: "soybean", name: "Soybean",
//   //   photo: "https://images.unsplash.com/photo-1612257416648-78b28cbfdffa?auto=format&fit=crop&w=600&q=80",
//   //   icon: `<path d="M20 40 Q14 28 20 18 Q28 10 36 14 Q44 18 46 28 Q48 38 40 44 Q32 50 24 46 Z" stroke="white" stroke-width="2" fill="none"/>
//   //          <circle cx="26" cy="28" r="4" stroke="white" stroke-width="1.5" fill="none"/>
//   //          <circle cx="36" cy="28" r="4" stroke="white" stroke-width="1.5" fill="none"/>
//   //          <circle cx="31" cy="38" r="4" stroke="white" stroke-width="1.5" fill="none"/>`,
//   // },
//   {
//     id: "banana", name: "Banana",
//     photo: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=600&q=80",
//     icon: `<path d="M18 44 Q14 32 20 22 Q28 12 40 14 Q48 16 50 22 Q44 20 36 24 Q26 30 22 40 Z" stroke="white" stroke-width="2" fill="none"/>
//            <path d="M22 40 Q26 30 36 24 Q44 20 50 22" stroke="white" stroke-width="1.5" fill="none"/>`,
//   },
//   {
//     id: "strawberry", name: "Strawberry",
//     photo: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=600&q=80",
//     icon: `<path d="M32 50 C20 42 14 30 18 20 C22 12 32 12 32 12 C32 12 42 12 46 20 C50 30 44 42 32 50 Z" stroke="white" stroke-width="2" fill="none"/>
//            <path d="M32 12 Q28 6 22 8" stroke="white" stroke-width="1.8" fill="none" stroke-linecap="round"/>
//            <path d="M32 12 Q36 6 42 8" stroke="white" stroke-width="1.8" fill="none" stroke-linecap="round"/>
//            <circle cx="26" cy="28" r="2" stroke="white" stroke-width="1.5" fill="none"/>
//            <circle cx="36" cy="24" r="2" stroke="white" stroke-width="1.5" fill="none"/>
//            <circle cx="34" cy="36" r="2" stroke="white" stroke-width="1.5" fill="none"/>
//            <circle cx="24" cy="38" r="2" stroke="white" stroke-width="1.5" fill="none"/>`,
//   },
//   {
//     id: "vegetables", name: "Vegetables",
//     photo: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80",
//     icon: `<path d="M20 44 L20 28 Q20 14 32 12 Q44 14 44 28 L44 44" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
//            <path d="M26 44 L26 24" stroke="white" stroke-width="1.8" fill="none" stroke-linecap="round"/>
//            <path d="M32 44 L32 20" stroke="white" stroke-width="1.8" fill="none" stroke-linecap="round"/>
//            <path d="M38 44 L38 24" stroke="white" stroke-width="1.8" fill="none" stroke-linecap="round"/>
//            <line x1="18" y1="44" x2="46" y2="44" stroke="white" stroke-width="2" stroke-linecap="round"/>`,
//   },
//   // {
//   //   id: "floriculture", name: "Floriculture",
//   //   photo: "https://images.unsplash.com/photo-1490750967868-88df5691cc33?auto=format&fit=crop&w=600&q=80",
//   //   icon: `<circle cx="32" cy="28" r="7" stroke="white" stroke-width="2" fill="none"/>
//   //          <ellipse cx="32" cy="16" rx="5" ry="8" stroke="white" stroke-width="1.8" fill="none"/>
//   //          <ellipse cx="44" cy="24" rx="5" ry="8" transform="rotate(60 44 24)" stroke="white" stroke-width="1.8" fill="none"/>
//   //          <ellipse cx="44" cy="36" rx="5" ry="8" transform="rotate(120 44 36)" stroke="white" stroke-width="1.8" fill="none"/>
//   //          <ellipse cx="32" cy="40" rx="5" ry="8" stroke="white" stroke-width="1.8" fill="none"/>
//   //          <ellipse cx="20" cy="36" rx="5" ry="8" transform="rotate(60 20 36)" stroke="white" stroke-width="1.8" fill="none"/>
//   //          <ellipse cx="20" cy="24" rx="5" ry="8" transform="rotate(120 20 24)" stroke="white" stroke-width="1.8" fill="none"/>
//   //          <line x1="32" y1="35" x2="32" y2="56" stroke="white" stroke-width="2" stroke-linecap="round"/>`,
//   // },
//   {
//     id: "cotton", name: "Cotton",
//     photo: "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=600&q=80",
//     icon: `<circle cx="32" cy="28" r="10" stroke="white" stroke-width="2" fill="none"/>
//            <path d="M24 24 Q20 16 24 10" stroke="white" stroke-width="1.8" fill="none" stroke-linecap="round"/>
//            <path d="M32 22 Q32 12 36 8" stroke="white" stroke-width="1.8" fill="none" stroke-linecap="round"/>
//            <path d="M40 24 Q44 16 40 10" stroke="white" stroke-width="1.8" fill="none" stroke-linecap="round"/>
//            <line x1="32" y1="38" x2="32" y2="56" stroke="white" stroke-width="2" stroke-linecap="round"/>
//            <path d="M26 44 Q20 46 18 52" stroke="white" stroke-width="1.5" fill="none" stroke-linecap="round"/>
//            <path d="M38 44 Q44 46 46 52" stroke="white" stroke-width="1.5" fill="none" stroke-linecap="round"/>`,
//   },
// ];

// const STAGE_GUIDE = [
//   { stage: "Pre-flowering",       product: "Vitaphos 9:54:00 / 5:55:17",            color: "#c0392b" },
//   { stage: "Flowering",           product: "Vitaphos 7:11:37 + 3MgO",               color: "#2d7a1f" },
//   { stage: "Setting & fruit dev", product: "Nutridrop 00:49:32 / 00:40:37",         color: "#1565c0" },
//   { stage: "Fruit maturity",      product: "Nutridrop 00:09:46 / 8:00:47",          color: "#d35400" },
//   { stage: "All stages",          product: "Radigrow · Kalyon · Folimax · Vitanex", color: "#2d7a1f" },
// ];

// const Crops = () => {
//   const sectionRef = useRef(null);

//   useEffect(() => {
//     const obs = new IntersectionObserver(
//       (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
//       { threshold: 0.08 }
//     );
//     sectionRef.current?.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
//     return () => obs.disconnect();
//   }, []);

//   return (
//     <section id="crops" className="crops-section" ref={sectionRef}>
//       <div className="crops-inner">

//         {/* Heading */}
//         <div style={{ textAlign: "center" }} className="reveal">
//           <div className="section-label" style={{
//             background: "rgba(255,255,255,0.10)",
//             border: "1px solid rgba(255,255,255,0.18)",
//             color: "#4da923",
//           }}>
//             🌾 Crop Solutions
//           </div>
//           <h2 className="section-title" style={{ color: "#1a1a1a", marginTop: 14 }}>
//             Tailored for <span style={{ color: "#4da923" }}>Every Crop</span>
//           </h2>
//           <p className="section-body" style={{
//             color: "rgba(0,0,0,0.6)",
//             margin: "16px auto 0", textAlign: "center",
//           }}>
//             Whether you grow fruits, vegetables, spices or field crops — we have a nutrition program for your crop.
//           </p>
//         </div>

//         {/* ── Photo card grid ── */}
//         <div className="crops-photo-grid">
//           {CROPS.map((c, i) => (
//             <div
//               key={c.id}
//               id={c.id}
//               className={`crop-photo-card reveal d${(i % 6) + 1}`}
//               onClick={() => scrollTo("contact")}
//             >
//               {/* Real crop photo */}
//               <img
//                 src={c.photo}
//                 alt={c.name}
//                 className="crop-photo-img"
//                 loading="lazy"
//               />

//               {/* Dark gradient overlay */}
//               <div className="crop-photo-overlay" />

//               {/* White outline SVG icon */}
//               <div className="crop-photo-icon">
//                 <svg viewBox="0 0 64 64" width="56" height="56" xmlns="http://www.w3.org/2000/svg"
//                      dangerouslySetInnerHTML={{ __html: c.icon }} />
//               </div>

//               {/* Crop name — bottom */}
//               <div className="crop-photo-name">{c.name}</div>
//             </div>
//           ))}
//         </div>

//         {/* Application + Stage Guide */}
//         <div className="crops-guide-grid reveal">

//           {/* Application Methods */}
//           <div>
//             <div className="crops-guide-label">📋 Application Methods</div>
//             <h3 className="crops-guide-heading">Two Powerful Methods</h3>
//             {[
//               { method: "Foliar Spray",    icon: "💦", dose: "2–3 gm/Litre", note: "Morning or evening application" },
//               { method: "Drip Irrigation", icon: "🚿", dose: "2.5 kg/Acre",  note: "Compatible with all drip systems" },
//             ].map((m) => (
//               <div key={m.method} className="crops-method-card">
//                 <span style={{ fontSize: 24 }}>{m.icon}</span>
//                 <div>
//                   <div className="crops-method-title">{m.method}</div>
//                   <div className="crops-method-sub">{m.dose} · {m.note}</div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Stage Guide */}
//           <div>
//             <div className="crops-guide-label">📅 Crop Stage Guide</div>
//             <h3 className="crops-guide-heading">Right Product, Right Stage</h3>
//             <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
//               {STAGE_GUIDE.map((s) => (
//                 <div key={s.stage} className="crops-stage-row">
//                   <div className="crops-stage-dot" style={{ background: s.color }} />
//                   <div className="crops-stage-name">{s.stage}</div>
//                   <div className="crops-stage-product">{s.product}</div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default Crops;

import { useEffect, useRef, useState, useCallback } from "react";

const scrollTo = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

// ── Translations ──────────────────────────────────────────────────────────────
const CROPS_UI = {
  en: {
    sectionLabel: "Crop Solutions",
    title: "Tailored for",
    titleEm: "Every Crop",
    body: "Whether you grow fruits, vegetables, spices or field crops — we have a nutrition program for your crop.",
    appLabel: "Application Methods",
    appHeading: "Two Powerful Methods",
    stageLabel: "Crop Stage Guide",
    stageHeading: "Right Product, Right Stage",
    methods: [
      { method: "Foliar Spray",    dose: "2–3 gm/Litre", note: "Morning or evening application" },
      { method: "Drip Irrigation", dose: "2.5 kg/Acre",  note: "Compatible with all drip systems" },
    ],
    stages: [
      { stage: "Pre-flowering",       product: "Vitaphos 9:54:00 + TE",            color: "#c0392b" },
      { stage: "Flowering",           product: "Vitaphos 5:55:17 + TE",               color: "#2d7a1f" },
      { stage: "Setting & fruit dev", product: "Nutridrop 00:49:32 + 2.8FE + TE/ 00:40:37 + TE",         color: "#1565c0" },
      { stage: "Fruit maturity",      product: "Nutridrop 00:09:46 + TE/ 8:00:47 + TE",          color: "#d35400" },
      { stage: "All stages",          product: "7:11:37 + 3MgO + TE", color: "#2d7a1f" },
    ],
    crops: [
      { id: "tomato",      name: "Tomato" },
      { id: "mango",       name: "Mango" },
      { id: "grapes",      name: "Grapes" },
      { id: "citrus",      name: "Citrus" },
      { id: "chilli",      name: "Chilli" },
      { id: "potato",      name: "Potato" },
      { id: "onion",       name: "Onion" },
      { id: "sugarcane",   name: "Sugarcane" },
      { id: "paddy",       name: "Paddy" },
      { id: "sunflower",   name: "Sunflower" },
      { id: "banana",      name: "Banana" },
      { id: "strawberry",  name: "Strawberry" },
      { id: "vegetables",  name: "Vegetables" },
      { id: "cotton",      name: "Cotton" },
    ],
  },
  mr: {
    sectionLabel: "पीक उपाय",
    title: "प्रत्येक पिकासाठी",
    titleEm: "सानुकूल पोषण",
    body: "फळे, भाजीपाला, मसाले किंवा शेतीपीक — आमच्याकडे तुमच्या पिकासाठी पोषण कार्यक्रम आहे.",
    appLabel: "वापर पद्धती",
    appHeading: "दोन शक्तिशाली पद्धती",
    stageLabel: "पीक टप्पा मार्गदर्शिका",
    stageHeading: "योग्य उत्पादन, योग्य टप्पा",
    methods: [
      { method: "फोलियार स्प्रे",   dose: "2–3 ग्रॅम/लिटर", note: "सकाळी किंवा संध्याकाळी वापर" },
      { method: "ड्रिप सिंचन",      dose: "2.5 kg/एकर",     note: "सर्व ड्रिप प्रणालींशी सुसंगत" },
    ],
    stages: [
      { stage: "फुलोऱ्यापूर्वी",      product: "Vitaphos 9:54:00 / 5:55:17",            color: "#c0392b" },
      { stage: "फुलोरा",              product: "Vitaphos 7:11:37 + 3MgO",               color: "#2d7a1f" },
      { stage: "फल धारणा व विकास",   product: "Nutridrop 00:49:32 / 00:40:37",         color: "#1565c0" },
      { stage: "फल परिपक्वता",        product: "Nutridrop 00:09:46 / 8:00:47",          color: "#d35400" },
      { stage: "सर्व टप्पे",           product: "Radigrow · Kalyon · Folimax · Vitanex", color: "#2d7a1f" },
    ],
    crops: [
      { id: "tomato",      name: "टोमॅटो" },
      { id: "mango",       name: "आंबा" },
      { id: "grapes",      name: "द्राक्षे" },
      { id: "citrus",      name: "लिंबूवर्गीय" },
      { id: "chilli",      name: "मिरची" },
      { id: "potato",      name: "बटाटा" },
      { id: "onion",       name: "कांदा" },
      { id: "sugarcane",   name: "ऊस" },
      { id: "paddy",       name: "भात" },
      { id: "sunflower",   name: "सूर्यफूल" },
      { id: "banana",      name: "केळी" },
      { id: "strawberry",  name: "स्ट्रॉबेरी" },
      { id: "vegetables",  name: "भाजीपाला" },
      { id: "cotton",      name: "कापूस" },
    ],
  },
  hi: {
    sectionLabel: "फसल समाधान",
    title: "हर फसल के लिए",
    titleEm: "अनुकूल पोषण",
    body: "फल, सब्जियां, मसाले या खेत की फसलें — हमारे पास आपकी फसल के लिए पोषण कार्यक्रम है।",
    appLabel: "अनुप्रयोग विधियां",
    appHeading: "दो शक्तिशाली विधियां",
    stageLabel: "फसल चरण मार्गदर्शिका",
    stageHeading: "सही उत्पाद, सही चरण",
    methods: [
      { method: "फोलियार स्प्रे",   dose: "2–3 ग्राम/लीटर", note: "सुबह या शाम का अनुप्रयोग" },
      { method: "ड्रिप सिंचाई",     dose: "2.5 kg/एकड़",    note: "सभी ड्रिप प्रणालियों के साथ संगत" },
    ],
    stages: [
      { stage: "पूर्व-फूल",           product: "Vitaphos 9:54:00 / 5:55:17",            color: "#c0392b" },
      { stage: "फूल लगाव",            product: "Vitaphos 7:11:37 + 3MgO",               color: "#2d7a1f" },
      { stage: "फल लगाव और विकास",    product: "Nutridrop 00:49:32 / 00:40:37",         color: "#1565c0" },
      { stage: "फल परिपक्वता",        product: "Nutridrop 00:09:46 / 8:00:47",          color: "#d35400" },
      { stage: "सभी चरण",             product: "Radigrow · Kalyon · Folimax · Vitanex", color: "#2d7a1f" },
    ],
    crops: [
      { id: "tomato",      name: "टमाटर" },
      { id: "mango",       name: "आम" },
      { id: "grapes",      name: "अंगूर" },
      { id: "citrus",      name: "खट्टे फल" },
      { id: "chilli",      name: "मिर्च" },
      { id: "potato",      name: "आलू" },
      { id: "onion",       name: "प्याज" },
      { id: "sugarcane",   name: "गन्ना" },
      { id: "paddy",       name: "धान" },
      { id: "sunflower",   name: "सूरजमुखी" },
      { id: "banana",      name: "केला" },
      { id: "strawberry",  name: "स्ट्रॉबेरी" },
      { id: "vegetables",  name: "सब्जियां" },
      { id: "cotton",      name: "कपास" },
    ],
  },
};

// ── Icons (shared across languages) ──────────────────────────────────────────
const CROP_ICONS = {
  tomato: `<path d="M32 20 C20 20 13 28 13 37 C13 47 21 54 32 54 C43 54 51 47 51 37 C51 28 44 20 32 20Z" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
           <path d="M32 20 L32 12" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
           <path d="M32 14 C28 10 22 10 20 14" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
           <path d="M32 14 C36 10 42 10 44 14" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
           <path d="M32 13 C33 9 36 7 38 9" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>`,
  mango: `<path d="M34 13 C42 13 50 20 50 32 C50 44 42 53 32 53 C22 53 16 44 17 33 C18 22 26 13 34 13 Z" stroke="white" stroke-width="2" fill="none"/>
          <path d="M34 13 L36 6" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
          <path d="M36 6 C42 3 48 6 46 12 C42 10 38 9 36 6 Z" stroke="white" stroke-width="1.5" fill="none"/>
          <path d="M34 13 C33 25 31 40 32 53" stroke="white" stroke-width="1" fill="none" stroke-dasharray="2 2.5" opacity="0.6"/>
          <path d="M22 25 C24 19 30 15 36 15" stroke="white" stroke-width="1.2" fill="none" stroke-linecap="round" opacity="0.7"/>`,
  grapes: `<path d="M32 8 L32 4" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
           <path d="M32 5 C36 2 42 4 42 9" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
           <path d="M32 6 C28 2 22 4 22 9" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
           <circle cx="24" cy="20" r="7" stroke="white" stroke-width="2" fill="none"/>
           <circle cx="40" cy="20" r="7" stroke="white" stroke-width="2" fill="none"/>
           <circle cx="16" cy="33" r="7" stroke="white" stroke-width="2" fill="none"/>
           <circle cx="32" cy="33" r="7" stroke="white" stroke-width="2" fill="none"/>
           <circle cx="48" cy="33" r="7" stroke="white" stroke-width="2" fill="none"/>
           <circle cx="24" cy="46" r="7" stroke="white" stroke-width="2" fill="none"/>
           <circle cx="40" cy="46" r="7" stroke="white" stroke-width="2" fill="none"/>
           <circle cx="32" cy="57" r="6" stroke="white" stroke-width="2" fill="none"/>`,
  citrus: `<circle cx="32" cy="33" r="20" stroke="white" stroke-width="2" fill="none"/>
           <path d="M32 13 L32 7" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
           <path d="M32 9 C37 5 44 7 43 13 C39 12 35 10 32 9 Z" stroke="white" stroke-width="1.5" fill="none"/>
           <line x1="32" y1="13" x2="32" y2="53" stroke="white" stroke-width="1.2" opacity="0.7"/>
           <line x1="12" y1="33" x2="52" y2="33" stroke="white" stroke-width="1.2" opacity="0.7"/>
           <line x1="18" y1="19" x2="46" y2="47" stroke="white" stroke-width="1" opacity="0.5"/>
           <line x1="46" y1="19" x2="18" y2="47" stroke="white" stroke-width="1" opacity="0.5"/>
           <circle cx="32" cy="33" r="4" stroke="white" stroke-width="1.3" fill="none"/>`,
  chilli: `<path d="M32 14 L32 8" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
           <path d="M32 9 C36 5 42 6 42 11" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
           <path d="M28 14 C26 10 26 7 28 6" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
           <path d="M32 14 C38 14 44 20 44 30 C44 42 38 54 32 56 C26 54 20 42 20 30 C20 20 26 14 32 14Z" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
           <path d="M26 28 Q32 24 38 28" stroke="white" stroke-width="1.4" fill="none" stroke-linecap="round"/>
           <path d="M25 36 Q32 32 39 36" stroke="white" stroke-width="1.4" fill="none" stroke-linecap="round"/>`,
  potato: `<path d="M12 34 C11 26 15 19 22 16 C28 13 36 14 42 18 C48 22 52 30 50 38 C48 46 42 52 34 52 C22 52 13 44 12 34Z" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
           <circle cx="22" cy="26" r="3" stroke="white" stroke-width="2" fill="none"/>
           <path d="M22 23 L22 20" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
           <circle cx="40" cy="24" r="2.5" stroke="white" stroke-width="2" fill="none"/>
           <path d="M40 21.5 L40 18" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
           <circle cx="44" cy="38" r="2.5" stroke="white" stroke-width="2" fill="none"/>
           <circle cx="24" cy="42" r="2.5" stroke="white" stroke-width="2" fill="none"/>
           <circle cx="34" cy="44" r="2" stroke="white" stroke-width="1.8" fill="none"/>`,
  onion: `<path d="M32 54 C20 54 14 45 14 36 C14 26 22 18 32 18 C42 18 50 26 50 36 C50 45 44 54 32 54Z" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
          <path d="M24 18 C24 12 28 8 32 8 C36 8 40 12 40 18" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
          <path d="M32 8 L30 4" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
          <path d="M32 8 L34 4" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
          <path d="M18 34 Q32 28 46 34" stroke="white" stroke-width="1.5" fill="none" stroke-linecap="round"/>
          <path d="M16 40 Q32 34 48 40" stroke="white" stroke-width="1.5" fill="none" stroke-linecap="round"/>
          <path d="M18 46 Q32 42 46 46" stroke="white" stroke-width="1.4" fill="none" stroke-linecap="round"/>`,
  sugarcane: `<line x1="24" y1="60" x2="24" y2="4" stroke="white" stroke-width="2.5" stroke-linecap="round"/>
              <line x1="36" y1="60" x2="36" y2="8" stroke="white" stroke-width="2.5" stroke-linecap="round"/>
              <path d="M21 18 Q24 16 27 18" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
              <path d="M33 24 Q36 22 39 24" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
              <path d="M21 36 Q24 34 27 36" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
              <path d="M33 44 Q36 42 39 44" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
              <path d="M24 18 C16 14 10 16 8 10" stroke="white" stroke-width="1.8" fill="none" stroke-linecap="round"/>
              <path d="M36 24 C44 20 50 22 52 16" stroke="white" stroke-width="1.8" fill="none" stroke-linecap="round"/>
              <path d="M24 36 C14 32 8 34 6 28" stroke="white" stroke-width="1.8" fill="none" stroke-linecap="round"/>
              <path d="M36 44 C46 40 52 42 54 36" stroke="white" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
  paddy: `<path d="M32 60 L32 8" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
          <ellipse cx="26" cy="14" rx="5" ry="8.5" transform="rotate(-25 26 14)" stroke="white" stroke-width="1.8" fill="none"/>
          <ellipse cx="38" cy="14" rx="5" ry="8.5" transform="rotate(25 38 14)" stroke="white" stroke-width="1.8" fill="none"/>
          <ellipse cx="22" cy="25" rx="4.5" ry="8" transform="rotate(-30 22 25)" stroke="white" stroke-width="1.6" fill="none"/>
          <ellipse cx="42" cy="25" rx="4.5" ry="8" transform="rotate(30 42 25)" stroke="white" stroke-width="1.6" fill="none"/>
          <ellipse cx="20" cy="36" rx="4" ry="7" transform="rotate(-20 20 36)" stroke="white" stroke-width="1.5" fill="none"/>
          <ellipse cx="44" cy="36" rx="4" ry="7" transform="rotate(20 44 36)" stroke="white" stroke-width="1.5" fill="none"/>
          <ellipse cx="24" cy="47" rx="3.5" ry="6" transform="rotate(-15 24 47)" stroke="white" stroke-width="1.4" fill="none"/>
          <ellipse cx="40" cy="47" rx="3.5" ry="6" transform="rotate(15 40 47)" stroke="white" stroke-width="1.4" fill="none"/>`,
  sunflower: `<path d="M32 42 L32 62" stroke="white" stroke-width="2.2" fill="none" stroke-linecap="round"/>
              <path d="M32 52 C26 48 18 50 16 56" stroke="white" stroke-width="1.5" fill="none" stroke-linecap="round"/>
              <path d="M32 56 C38 52 46 54 48 60" stroke="white" stroke-width="1.5" fill="none" stroke-linecap="round"/>
              <ellipse cx="32" cy="16" rx="4" ry="8" stroke="white" stroke-width="1.6" fill="none"/>
              <ellipse cx="32" cy="16" rx="4" ry="8" transform="rotate(30 32 28)" stroke="white" stroke-width="1.6" fill="none"/>
              <ellipse cx="32" cy="16" rx="4" ry="8" transform="rotate(60 32 28)" stroke="white" stroke-width="1.6" fill="none"/>
              <ellipse cx="32" cy="16" rx="4" ry="8" transform="rotate(90 32 28)" stroke="white" stroke-width="1.6" fill="none"/>
              <ellipse cx="32" cy="16" rx="4" ry="8" transform="rotate(120 32 28)" stroke="white" stroke-width="1.6" fill="none"/>
              <ellipse cx="32" cy="16" rx="4" ry="8" transform="rotate(150 32 28)" stroke="white" stroke-width="1.6" fill="none"/>
              <ellipse cx="32" cy="16" rx="4" ry="8" transform="rotate(210 32 28)" stroke="white" stroke-width="1.6" fill="none"/>
              <ellipse cx="32" cy="16" rx="4" ry="8" transform="rotate(240 32 28)" stroke="white" stroke-width="1.6" fill="none"/>
              <circle cx="32" cy="28" r="9" stroke="white" stroke-width="2" fill="none"/>
              <circle cx="32" cy="28" r="5" stroke="white" stroke-width="1.2" fill="none"/>
              <circle cx="32" cy="24" r="1.2" fill="white" opacity="0.6"/>
              <circle cx="36" cy="27" r="1.2" fill="white" opacity="0.6"/>
              <circle cx="35" cy="32" r="1.2" fill="white" opacity="0.6"/>
              <circle cx="29" cy="32" r="1.2" fill="white" opacity="0.6"/>
              <circle cx="28" cy="27" r="1.2" fill="white" opacity="0.6"/>`,
  banana: `<path d="M18 52 C12 44 10 32 14 20 C16 14 20 12 22 14 C24 16 24 22 22 30 C20 38 18 46 18 52Z" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
           <path d="M28 54 C22 46 20 34 24 22 C26 16 30 14 32 16 C34 18 34 24 32 32 C30 40 28 48 28 54Z" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
           <path d="M38 52 C32 44 30 32 34 20 C36 14 40 12 42 14 C44 16 44 22 42 30 C40 38 38 46 38 52Z" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
           <path d="M22 14 C24 10 30 10 32 16" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
           <path d="M32 16 C34 10 40 10 42 14" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
           <circle cx="24" cy="12" r="2.5" stroke="white" stroke-width="2" fill="none"/>`,
  strawberry: `<path d="M32 16 C28 10 20 10 18 16" stroke="white" stroke-width="1.6" fill="none" stroke-linecap="round"/>
               <path d="M32 16 C36 10 44 10 46 16" stroke="white" stroke-width="1.6" fill="none" stroke-linecap="round"/>
               <path d="M32 16 C29 9 29 4 32 2" stroke="white" stroke-width="1.6" fill="none" stroke-linecap="round"/>
               <path d="M32 16 C35 9 35 4 32 2" stroke="white" stroke-width="1.6" fill="none" stroke-linecap="round"/>
               <path d="M25 14 C22 8 23 4 26 3" stroke="white" stroke-width="1.3" fill="none" stroke-linecap="round"/>
               <path d="M39 14 C42 8 41 4 38 3" stroke="white" stroke-width="1.3" fill="none" stroke-linecap="round"/>
               <path d="M18 22 C16 16 20 14 32 14 C44 14 48 16 46 22 C48 30 44 44 32 56 C20 44 16 30 18 22 Z" stroke="white" stroke-width="2" fill="none"/>
               <ellipse cx="24" cy="28" rx="1.8" ry="2.2" stroke="white" stroke-width="1.3" fill="none"/>
               <ellipse cx="32" cy="24" rx="1.8" ry="2.2" stroke="white" stroke-width="1.3" fill="none"/>
               <ellipse cx="40" cy="28" rx="1.8" ry="2.2" stroke="white" stroke-width="1.3" fill="none"/>
               <ellipse cx="22" cy="36" rx="1.8" ry="2.2" stroke="white" stroke-width="1.3" fill="none"/>
               <ellipse cx="32" cy="34" rx="1.8" ry="2.2" stroke="white" stroke-width="1.3" fill="none"/>
               <ellipse cx="42" cy="36" rx="1.8" ry="2.2" stroke="white" stroke-width="1.3" fill="none"/>
               <ellipse cx="26" cy="44" rx="1.8" ry="2.2" stroke="white" stroke-width="1.3" fill="none"/>
               <ellipse cx="38" cy="44" rx="1.8" ry="2.2" stroke="white" stroke-width="1.3" fill="none"/>
               <ellipse cx="32" cy="48" rx="1.8" ry="2.2" stroke="white" stroke-width="1.3" fill="none"/>`,
  vegetables: `<path d="M32 44 L32 58" stroke="white" stroke-width="2.5" fill="none" stroke-linecap="round"/>
               <path d="M32 46 L22 38" stroke="white" stroke-width="1.8" fill="none" stroke-linecap="round"/>
               <path d="M32 46 L42 38" stroke="white" stroke-width="1.8" fill="none" stroke-linecap="round"/>
               <path d="M32 42 L32 32" stroke="white" stroke-width="1.8" fill="none" stroke-linecap="round"/>
               <circle cx="22" cy="34" r="8" stroke="white" stroke-width="1.8" fill="none"/>
               <circle cx="42" cy="34" r="8" stroke="white" stroke-width="1.8" fill="none"/>
               <circle cx="32" cy="26" r="9" stroke="white" stroke-width="1.8" fill="none"/>
               <path d="M16 32 Q22 28 28 32" stroke="white" stroke-width="1" fill="none" opacity="0.5"/>
               <path d="M36 32 Q42 28 48 32" stroke="white" stroke-width="1" fill="none" opacity="0.5"/>
               <path d="M26 22 Q32 18 38 22" stroke="white" stroke-width="1" fill="none" opacity="0.5"/>`,
  cotton: `<line x1="32" y1="58" x2="32" y2="38" stroke="white" stroke-width="2.5" stroke-linecap="round"/>
           <path d="M32 50 L20 44" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
           <path d="M32 50 L44 44" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
           <path d="M32 38 C24 34 20 26 24 20 C26 16 30 16 32 22 C34 16 38 16 40 20 C44 26 40 34 32 38Z" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
           <circle cx="26" cy="26" r="5" stroke="white" stroke-width="2" fill="none"/>
           <circle cx="38" cy="26" r="5" stroke="white" stroke-width="2" fill="none"/>
           <circle cx="32" cy="32" r="5" stroke="white" stroke-width="2" fill="none"/>
           <path d="M20 44 C14 40 12 32 16 28" stroke="white" stroke-width="1.5" fill="none" stroke-linecap="round"/>
           <path d="M44 44 C50 40 52 32 48 28" stroke="white" stroke-width="1.5" fill="none" stroke-linecap="round"/>`,
};

// ── Photo URLs (shared) ───────────────────────────────────────────────────────
const CROP_PHOTOS = {
  tomato:     "https://images-prod.healthline.com/hlcmsresource/images/AN_images/tomatoes-1296x728-feature.jpg",
  mango:      "https://c.ndtvimg.com/2025-03/uimtsqco_mango-news_625x300_26_March_25.jpg?im=FeatureCrop,algorithm=dnn,width=1200,height=738",
  grapes:     "https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=600&q=80",
  citrus:     "https://images.unsplash.com/photo-1582979512210-99b6a53386f9?auto=format&fit=crop&w=600&q=80",
  chilli:     "https://images.unsplash.com/photo-1526346698789-22fd84314424?auto=format&fit=crop&w=600&q=80",
  potato:     "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=600&q=80",
  onion:      "https://plantix.net/en/library/assets/custom/crop-images/onion.jpeg",
  sugarcane:  "https://www.rumstory.co.uk/wp-content/uploads/2022/07/sugar-cane-Image-by-Corinna-Schenk-from-Pixabay-e1679148997733.jpeg",
  paddy:      "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80",
  sunflower:  "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=600&q=80",
  banana:     "https://blog-images-1.pharmeasy.in/blog/production/wp-content/uploads/2021/01/30152155/shutterstock_518328943-1.jpg",
  strawberry: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=600&q=80",
  vegetables: "https://media.istockphoto.com/id/1203599923/photo/food-background-with-assortment-of-fresh-organic-vegetables.jpg?s=612x612&w=0&k=20&c=DZy1JMfUBkllwiq1Fm_LXtxA4DMDnExuF40jD8u9Z0Q=",
  cotton:     "https://thumbs.dreamstime.com/b/cinematic-k-close-up-white-cotton-plant-glistening-morning-dew-dawn-soft-focus-highlights-purity-411802065.jpg",
};

const VISIBLE = 5;

const Crops = ({ lang = "en" }) => {
  const t = CROPS_UI[lang] || CROPS_UI.en;

  const sectionRef = useRef(null);
  const trackRef   = useRef(null);
  const [current, setCurrent]   = useState(0);
  const [dragging, setDragging] = useState(false);
  const dragStart  = useRef(null);
  const total      = t.crops.length;
  const maxIndex   = total - VISIBLE;

  // Reset slider when language changes
  useEffect(() => { setCurrent(0); }, [lang]);
  
  // Auto-slide every 5 seconds
useEffect(() => {
  const timer = setInterval(() => {
    setCurrent((c) => (c >= maxIndex ? 0 : c + 1));
  }, 5000);
  return () => clearInterval(timer);
}, [maxIndex]);

  // Scroll-reveal
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.08 }
    );
    sectionRef.current?.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const prev = useCallback(() => setCurrent((c) => Math.max(0, c - 1)), []);
  const next = useCallback(() => setCurrent((c) => Math.min(maxIndex, c + 1)), [maxIndex]);

  useEffect(() => {
    const handler = (e) => {
      if (e.key === "ArrowLeft")  prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [prev, next]);

  const onMouseDown  = (e) => { setDragging(true); dragStart.current = e.clientX; };
  const onMouseUp    = (e) => {
    if (!dragging) return;
    setDragging(false);
    const diff = dragStart.current - e.clientX;
    if (diff > 40) next();
    if (diff < -40) prev();
  };
  const onTouchStart = (e) => { dragStart.current = e.touches[0].clientX; };
  const onTouchEnd   = (e) => {
    const diff = dragStart.current - e.changedTouches[0].clientX;
    if (diff > 40) next();
    if (diff < -40) prev();
  };

  const cardPct    = 100 / VISIBLE;
  const translateX = -(current * cardPct);

  return (
    <section id="crops" className="crops-section" ref={sectionRef}>
      <div className="crops-inner">

        {/* Heading */}
        <div style={{ textAlign: "center" }} className="reveal">
          <div className="section-label" style={{
            background: "rgba(255,255,255,0.10)",
            border: "1px solid rgba(255,255,255,0.18)",
            color: "#4da923",
          }}>
            {t.sectionLabel}
          </div>
          <h2 className="section-title" style={{ color: "#1a1a1a", marginTop: 14 }}>
            {t.title} <span style={{ color: "#4da923" }}>{t.titleEm}</span>
          </h2>
          <p className="section-body" style={{ color: "rgba(0,0,0,0.6)", margin: "16px auto 0", textAlign: "center" }}>
            {t.body}
          </p>
        </div>

        {/* Slider */}
        <div className="crops-slider-wrap reveal">
          <button
            className={`crops-arrow crops-arrow-prev${current === 0 ? " disabled" : ""}`}
            onClick={prev} aria-label="Previous crops"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 4l-6 6 6 6"/>
            </svg>
          </button>

          <div
            className="crops-slider-viewport"
            onMouseDown={onMouseDown} onMouseUp={onMouseUp}
            onMouseLeave={() => setDragging(false)}
            onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}
          >
            <div
              ref={trackRef}
              className="crops-slider-track"
              style={{ transform: `translateX(${translateX}%)` }}
            >
              {t.crops.map((c) => (
                <div
                  key={c.id}
                  className="crop-photo-card"
                  style={{ flex: `0 0 ${cardPct}%` }}
                  onClick={() => scrollTo("products") }
                >
                  <img
                    src={CROP_PHOTOS[c.id]}
                    alt={c.name}
                    className="crop-photo-img"
                    loading="lazy"
                    draggable="false"
                  />
                  <div className="crop-photo-overlay" />
                  <div className="crop-photo-icon">
                    <svg viewBox="0 0 64 64" width="60" height="60" xmlns="http://www.w3.org/2000/svg"
                      dangerouslySetInnerHTML={{ __html: CROP_ICONS[c.id] }} />
                  </div>
                  <div className="crop-photo-name">{c.name}</div>
                </div>
              ))}
            </div>
          </div>

          <button
            className={`crops-arrow crops-arrow-next${current === maxIndex ? " disabled" : ""}`}
            onClick={next} aria-label="Next crops"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 4l6 6-6 6"/>
            </svg>
          </button>
        </div>

        {/* Dots */}
        <div className="crops-dots">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              className={`crops-dot${i === current ? " active" : ""}`}
              onClick={() => setCurrent(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        {/* Application + Stage Guide */}
        <div className="crops-guide-grid reveal">

          <div>
            <div className="crops-guide-label">{t.appLabel}</div>
            <h3 className="crops-guide-heading">{t.appHeading}</h3>
            {t.methods.map((m) => (
              <div key={m.method} className="crops-method-card">
                <div>
                  <div className="crops-method-title">{m.method}</div>
                  <div className="crops-method-sub">{m.dose} · {m.note}</div>
                </div>
              </div>
            ))}
          </div>

          <div>
            <div className="crops-guide-label">{t.stageLabel}</div>
            <h3 className="crops-guide-heading">{t.stageHeading}</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {t.stages.map((s) => (
                <div key={s.stage} className="crops-stage-row">
                  <div className="crops-stage-dot" style={{ background: s.color }} />
                  <div className="crops-stage-name">{s.stage}</div>
                  <div className="crops-stage-product">{s.product}</div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Crops;