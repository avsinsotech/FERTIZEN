// // import { useState } from "react";

// // const PRODUCTS = [
// //   {
// //     id: 1, name: "Vitaphos 9:54:00 + TE", category: "Powder",
// //     tag: "Early Growth", accent: "#c0392b", bg: "#fdf2f0",
// //     npk: ["9", "54", "00"],
// //     weight: "2.5 Kg", cropStage: "Pre-flowering",
// //     foliar: "2–3 gm/Litre", drip: "2.5 kg/Acre",
// //     desc: "Specially designed for early growth stages with high Phosphorous and complete micronutrient support (TE). High Phosphorous encourages shoot and root development and improves water absorption.",
// //     benefits: ["Root development", "Shoot growth", "Water absorption"],
// //   },
// //   {
// //     id: 2, name: "Vitaphos 5:55:17 + TE", category: "Powder",
// //     tag: "Pre-flowering", accent: "#1565c0", bg: "#eff6ff",
// //     npk: ["5", "55", "17"],
// //     weight: "2.5 Kg", cropStage: "Pre-flowering, Flowering",
// //     foliar: "2–3 gm/Litre", drip: "2.5 kg/Acre",
// //     desc: "Fine powdered water-soluble NPK supplying Nitrogen, high Phosphorous, Potash and essential micronutrients (Zn, B, Fe, Cu, Mn). Sodium and chlorine-free.",
// //     benefits: ["Overall health", "Crop safety", "Chlorine free"],
// //   },
// //   {
// //     id: 3, name: "Vitaphos 7:11:37 + 3MgO + TE", category: "Powder",
// //     tag: "All Stages", accent: "#2d7a1f", bg: "#eef6eb",
// //     npk: ["7", "11", "37"],
// //     weight: "2.5 Kg", cropStage: "All Stages",
// //     foliar: "2–3 gm/Litre", drip: "2.5 kg/Acre",
// //     desc: "Balanced NPK with Magnesium Oxide and trace elements. Boosts chlorophyll production, keeps foliage green and healthy for longer, ensures higher yields with premium-quality produce.",
// //     benefits: ["Chlorophyll boost", "Green foliage", "Higher yields"],
// //   },
// //   {
// //     id: 4, name: "Nutridrop 00:49:32 + 2.8Fe + TE", category: "Powder",
// //     tag: "Setting & Fruit", accent: "#c0392b", bg: "#fdf2f0",
// //     npk: ["00", "49", "32"],
// //     weight: "2.5 Kg", cropStage: "Setting & fruit development",
// //     foliar: "2–3 gm/Litre", drip: "2.5 kg/Acre",
// //     desc: "High Phosphorous, Potash & Ferrous (Fe) fertilizer providing 100% available nutrients. Fast-acting, supports root development, flowering, fruit setting and maturity.",
// //     benefits: ["Fruit setting", "Fast-acting", "Root development"],
// //   },
// //   {
// //     id: 5, name: "Nutridrop 00:40:37 + TE", category: "Powder",
// //     tag: "Fruit Development", accent: "#1565c0", bg: "#eff6ff",
// //     npk: ["00", "40", "37"],
// //     weight: "1.5 Kg", cropStage: "Setting & fruit development",
// //     foliar: "2–3 gm/Litre", drip: "2.5 kg/Acre",
// //     desc: "Rich in Phosphorous and Potash with trace elements. Enhances the transition from flower initiation to fruit development — ideal for achieving quality flowers, better fruit set.",
// //     benefits: ["Quality flowers", "Better fruit set", "Improved yields"],
// //   },
// //   {
// //     id: 6, name: "Nutridrop 00:09:46 + TE", category: "Powder",
// //     tag: "Fruit Maturity", accent: "#d35400", bg: "#fff8f3",
// //     npk: ["00", "09", "46"],
// //     weight: "2.5 Kg", cropStage: "Fruit maturity",
// //     foliar: "2–3 gm/Litre", drip: "2.5 kg/Acre",
// //     desc: "High Potassium formula with vital micronutrients. Promotes balanced growth, improves crop immunity and enhances fruit size, color, taste, and uniform ripening.",
// //     benefits: ["Fruit color", "Uniform ripening", "Crop immunity"],
// //   },
// //   {
// //     id: 7, name: "Nutridrop 8:00:47 + TE", category: "Powder",
// //     tag: "Fruit Maturity", accent: "#2d7a1f", bg: "#eef6eb",
// //     npk: ["8", "00", "47"],
// //     weight: "2.5 Kg", cropStage: "Fruit maturity",
// //     foliar: "2–3 gm/Litre", drip: "2.5 kg/Acre",
// //     desc: "Enriched with Nitrogen and high Potassium. Strengthens crops, increases resistance against stress, enhances fruit size, color, taste, and uniform ripening.",
// //     benefits: ["Stress resistance", "Fruit quality", "N + K balance"],
// //   },
// //   {
// //     id: 8, name: "Radigrow", category: "Liquid",
// //     tag: "Root Booster", accent: "#1565c0", bg: "#eff6ff",
// //     npk: null, weight: "1L / 5L",
// //     cropStage: "All Stages", foliar: "—", drip: "1–5 Litre (crop dependent)",
// //     desc: "Promotes vigorous root development and overall plant growth. Stimulates faster germination, stronger seedling establishment, and enhances nutrient absorption (NPK & micronutrients).",
// //     benefits: ["Root vigor", "Fast germination", "Water retention"],
// //   },
// //   {
// //     id: 9, name: "Kalyon", category: "Liquid",
// //     tag: "Potassium", accent: "#d35400", bg: "#fff8f3",
// //     npk: null, weight: "1L / 5L",
// //     cropStage: "All Stages", foliar: "—", drip: "1–5 Litre (crop dependent)",
// //     desc: "Recommended for foliar spray and drip application across all crops to prevent and correct nutrient deficiencies, particularly during stages of high Potassium demand.",
// //     benefits: ["Stress resistance", "Crop quality", "K correction"],
// //   },
// //   {
// //     id: 10, name: "Folimax", category: "Liquid",
// //     tag: "Photosynthesis", accent: "#7b1fa2", bg: "#f9f0fd",
// //     npk: null, weight: "250ml / 500ml / 1L / 5L",
// //     cropStage: "All Stages", foliar: "2–3 ml/Litre", drip: "1–5 Litre (crop dependent)",
// //     desc: "Enhances the photosynthetic process in plants, improves stress tolerance, and supports higher flower and fruit set. Regular application leads to increased crop yields.",
// //     benefits: ["Photosynthesis", "Stress tolerance", "Higher yield"],
// //   },
// //   {
// //     id: 11, name: "Vitanex", category: "Liquid",
// //     tag: "Growth Booster", accent: "#2d7a1f", bg: "#eef6eb",
// //     npk: null, weight: "250ml / 500ml / 1L / 5L",
// //     cropStage: "All Stages", foliar: "2–3 ml/Litre", drip: "1–5 Litre (crop dependent)",
// //     desc: "Promotes rapid root and shoot growth. Encourages profuse flowering, better fruit set, reduces flower & fruit drop. Enhances tolerance against drought, heat, salinity.",
// //     benefits: ["Shoot growth", "Drought tolerance", "Fruit retention"],
// //   },
// // ];

// // const Products = ({ onEnquire }) => {
// //   const [filter, setFilter] = useState("All");
// //   const [modal, setModal]   = useState(null);

// //   const filtered = filter === "All" ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);

// //   const handleEnquire = (p) => {
// //     setModal(null);
// //     if (onEnquire) onEnquire(p.name);
// //     document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
// //   };

// //   return (
// //     <section id="products" className="products-section">
// //       <div className="products-inner">

// //         {/* Heading */}
// //         <div style={{ maxWidth: 560 }}>
// //           <div className="section-label">🧪 Our Products</div>
// //           <h2 className="section-title">
// //             High-Performance<br /><span>Fertilizer Range</span>
// //           </h2>
// //           <div className="section-divider" />
// //           <p className="section-body">
// //             From early growth to fruit maturity — a complete nutrition solution for every crop stage.
// //             All products are 100% water soluble and imported quality.
// //           </p>
// //         </div>

// //         {/* Filter chips */}
// //         <div className="filter-row">
// //           {["All", "Powder", "Liquid"].map(f => (
// //             <button
// //               key={f}
// //               className={`filter-chip ${filter === f ? "active" : ""}`}
// //               onClick={() => setFilter(f)}
// //             >
// //               {f === "All" ? "🌾 All Products" : f === "Powder" ? "🔬 Powder (WSF)" : "💧 Liquid"}
// //             </button>
// //           ))}
// //           <span style={{ marginLeft: "auto", fontSize: 13, color: "var(--text-muted)", alignSelf: "center" }}>
// //             {filtered.length} product{filtered.length !== 1 ? "s" : ""}
// //           </span>
// //         </div>

// //         {/* Grid */}
// //         <div className="products-grid">
// //           {filtered.map(p => (
// //             <div key={p.id} className="prod-card" onClick={() => setModal(p)}>
// //               <div className="prod-card-header" style={{ background: p.bg }}>
// //                 <div className="prod-type-badge" style={{ background: p.accent }}>
// //                   {p.tag}
// //                 </div>
// //                 <div style={{ fontSize: 10, fontWeight: 700, color: p.accent, letterSpacing: "0.8px", textTransform: "uppercase", marginBottom: 6 }}>
// //                   {p.category} Fertilizer
// //                 </div>
// //                 <div className="prod-name">{p.name}</div>
// //                 {p.npk ? (
// //                   <div className="prod-npk-row">
// //                     {["N","P","K"].map((key, i) => (
// //                       <div key={key} className="prod-npk-box">
// //                         <div className="prod-npk-val" style={{ color: p.accent }}>{p.npk[i]}</div>
// //                         <div className="prod-npk-key">{key}</div>
// //                       </div>
// //                     ))}
// //                   </div>
// //                 ) : (
// //                   <div style={{ marginTop: 10, background: "rgba(255,255,255,0.7)", borderRadius: 8, padding: "8px 12px", fontSize: 12, color: "var(--text-muted)" }}>
// //                     Liquid bio-stimulant · {p.weight}
// //                   </div>
// //                 )}
// //               </div>

// //               <div className="prod-card-body">
// //                 <p className="prod-desc">{p.desc.substring(0, 100)}…</p>
// //                 <div className="prod-tags">
// //                   {p.benefits.map(b => <span key={b} className="prod-tag">{b}</span>)}
// //                 </div>
// //               </div>

// //               <div className="prod-card-footer">
// //                 <span className="prod-footer-label">Pack: <strong style={{ color: "var(--text)" }}>{p.weight}</strong></span>
// //                 <button className="prod-detail-btn">
// //                   View Details
// //                   <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
// //                     <path d="M2 6h8M6 2l4 4-4 4"/>
// //                   </svg>
// //                 </button>
// //               </div>
// //             </div>
// //           ))}
// //         </div>
// //       </div>

// //       {/* ── Modal ── */}
// //       {modal && (
// //         <div className="modal-overlay" onClick={() => setModal(null)}>
// //           <div className="modal-box" onClick={e => e.stopPropagation()}>
// //             <button className="modal-close" onClick={() => setModal(null)}>✕</button>

// //             <div className="modal-header" style={{ background: modal.bg }}>
// //               <div style={{ fontSize: 10, fontWeight: 700, color: modal.accent, letterSpacing: "0.8px", textTransform: "uppercase", marginBottom: 8 }}>
// //                 {modal.category} · {modal.tag}
// //               </div>
// //               <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 24, color: "var(--text)", marginBottom: 12, lineHeight: 1.2 }}>
// //                 {modal.name}
// //               </div>
// //               {modal.npk && (
// //                 <div style={{ display: "flex", gap: 10 }}>
// //                   {["N","P","K"].map((key, i) => (
// //                     <div key={key} style={{ background: "#fff", borderRadius: 10, padding: "8px 16px", textAlign: "center", flex: 1 }}>
// //                       <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 22, color: modal.accent }}>{modal.npk[i]}</div>
// //                       <div style={{ fontSize: 10, color: "var(--text-muted)", fontWeight: 600 }}>{key}</div>
// //                     </div>
// //                   ))}
// //                 </div>
// //               )}
// //             </div>

// //             <div className="modal-body">
// //               <p style={{ color: "var(--text-mid)", fontSize: 15, lineHeight: 1.75, marginBottom: 22 }}>{modal.desc}</p>

// //               <div className="modal-grid">
// //                 {[
// //                   { label: "Pack Size",   val: modal.weight },
// //                   { label: "Crop Stage",  val: modal.cropStage },
// //                   { label: "Foliar Dose", val: modal.foliar },
// //                 ].map(d => (
// //                   <div key={d.label} className="modal-info-box">
// //                     <div className="modal-info-label">{d.label}</div>
// //                     <div className="modal-info-val">{d.val}</div>
// //                   </div>
// //                 ))}
// //               </div>

// //               <div className="modal-apply-row">
// //                 <div className="modal-apply-col">
// //                   <div className="lbl">Foliar Spray</div>
// //                   <div className="val">{modal.foliar}</div>
// //                 </div>
// //                 <div style={{ width: 1, background: "var(--border)" }} />
// //                 <div className="modal-apply-col">
// //                   <div className="lbl">Drip Application</div>
// //                   <div className="val">{modal.drip}</div>
// //                 </div>
// //               </div>

// //               <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 22 }}>
// //                 {modal.benefits.map(b => <span key={b} className="prod-tag">{b}</span>)}
// //               </div>

// //               <button
// //                 className="modal-enquire-btn"
// //                 style={{ background: modal.accent }}
// //                 onClick={() => handleEnquire(modal)}
// //               >
// //                 Enquire About This Product →
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       )}
// //     </section>
// //   );
// // };

// // export default Products;

// import { useState } from "react";
// import productBag from "../assets/pb.jpeg";

// const PRODUCTS = [
//   {
//     id: 1, name: "Vitaphos 9:54:00 + TE", category: "Powder",
//     tag: "Early Growth", accent: "#c0392b", bg: "#fdf2f0",
//     npk: ["9", "54", "00"],
//     weight: "2.5 Kg", cropStage: "Pre-flowering",
//     foliar: "2–3 gm/Litre", drip: "2.5 kg/Acre",
//     desc: "Specially designed for early growth stages with high Phosphorous and complete micronutrient support (TE). High Phosphorous encourages shoot and root development and improves water absorption.",
//     benefits: ["Root development", "Shoot growth", "Water absorption"],
//   },
//   {
//     id: 2, name: "Vitaphos 5:55:17 + TE", category: "Powder",
//     tag: "Pre-flowering", accent: "#1565c0", bg: "#eff6ff",
//     npk: ["5", "55", "17"],
//     weight: "2.5 Kg", cropStage: "Pre-flowering, Flowering",
//     foliar: "2–3 gm/Litre", drip: "2.5 kg/Acre",
//     desc: "Fine powdered water-soluble NPK supplying Nitrogen, high Phosphorous, Potash and essential micronutrients (Zn, B, Fe, Cu, Mn). Sodium and chlorine-free.",
//     benefits: ["Overall health", "Crop safety", "Chlorine free"],
//   },
//   {
//     id: 3, name: "Vitaphos 7:11:37 + 3MgO + TE", category: "Powder",
//     tag: "All Stages", accent: "#2d7a1f", bg: "#eef6eb",
//     npk: ["7", "11", "37"],
//     weight: "2.5 Kg", cropStage: "All Stages",
//     foliar: "2–3 gm/Litre", drip: "2.5 kg/Acre",
//     desc: "Balanced NPK with Magnesium Oxide and trace elements. Boosts chlorophyll production, keeps foliage green and healthy for longer, ensures higher yields with premium-quality produce.",
//     benefits: ["Chlorophyll boost", "Green foliage", "Higher yields"],
//   },
//   {
//     id: 4, name: "Nutridrop 00:49:32 + 2.8Fe + TE", category: "Powder",
//     tag: "Setting & Fruit", accent: "#c0392b", bg: "#fdf2f0",
//     npk: ["00", "49", "32"],
//     weight: "2.5 Kg", cropStage: "Setting & fruit development",
//     foliar: "2–3 gm/Litre", drip: "2.5 kg/Acre",
//     desc: "High Phosphorous, Potash & Ferrous (Fe) fertilizer providing 100% available nutrients. Fast-acting, supports root development, flowering, fruit setting and maturity.",
//     benefits: ["Fruit setting", "Fast-acting", "Root development"],
//   },
//   {
//     id: 5, name: "Nutridrop 00:40:37 + TE", category: "Powder",
//     tag: "Fruit Development", accent: "#1565c0", bg: "#eff6ff",
//     npk: ["00", "40", "37"],
//     weight: "1.5 Kg", cropStage: "Setting & fruit development",
//     foliar: "2–3 gm/Litre", drip: "2.5 kg/Acre",
//     desc: "Rich in Phosphorous and Potash with trace elements. Enhances the transition from flower initiation to fruit development — ideal for achieving quality flowers, better fruit set.",
//     benefits: ["Quality flowers", "Better fruit set", "Improved yields"],
//   },
//   {
//     id: 6, name: "Nutridrop 00:09:46 + TE", category: "Powder",
//     tag: "Fruit Maturity", accent: "#d35400", bg: "#fff8f3",
//     npk: ["00", "09", "46"],
//     weight: "2.5 Kg", cropStage: "Fruit maturity",
//     foliar: "2–3 gm/Litre", drip: "2.5 kg/Acre",
//     desc: "High Potassium formula with vital micronutrients. Promotes balanced growth, improves crop immunity and enhances fruit size, color, taste, and uniform ripening.",
//     benefits: ["Fruit color", "Uniform ripening", "Crop immunity"],
//   },
//   {
//     id: 7, name: "Nutridrop 8:00:47 + TE", category: "Powder",
//     tag: "Fruit Maturity", accent: "#2d7a1f", bg: "#eef6eb",
//     npk: ["8", "00", "47"],
//     weight: "2.5 Kg", cropStage: "Fruit maturity",
//     foliar: "2–3 gm/Litre", drip: "2.5 kg/Acre",
//     desc: "Enriched with Nitrogen and high Potassium. Strengthens crops, increases resistance against stress, enhances fruit size, color, taste, and uniform ripening.",
//     benefits: ["Stress resistance", "Fruit quality", "N + K balance"],
//   },
//   {
//     id: 8, name: "Radigrow", category: "Liquid",
//     tag: "Root Booster", accent: "#1565c0", bg: "#eff6ff",
//     npk: null, weight: "1L / 5L",
//     cropStage: "All Stages", foliar: "—", drip: "1–5 Litre (crop dependent)",
//     desc: "Promotes vigorous root development and overall plant growth. Stimulates faster germination, stronger seedling establishment, and enhances nutrient absorption (NPK & micronutrients).",
//     benefits: ["Root vigor", "Fast germination", "Water retention"],
//   },
//   {
//     id: 9, name: "Kalyon", category: "Liquid",
//     tag: "Potassium", accent: "#d35400", bg: "#fff8f3",
//     npk: null, weight: "1L / 5L",
//     cropStage: "All Stages", foliar: "—", drip: "1–5 Litre (crop dependent)",
//     desc: "Recommended for foliar spray and drip application across all crops to prevent and correct nutrient deficiencies, particularly during stages of high Potassium demand.",
//     benefits: ["Stress resistance", "Crop quality", "K correction"],
//   },
//   {
//     id: 10, name: "Folimax", category: "Liquid",
//     tag: "Photosynthesis", accent: "#7b1fa2", bg: "#f9f0fd",
//     npk: null, weight: "250ml / 500ml / 1L / 5L",
//     cropStage: "All Stages", foliar: "2–3 ml/Litre", drip: "1–5 Litre (crop dependent)",
//     desc: "Enhances the photosynthetic process in plants, improves stress tolerance, and supports higher flower and fruit set. Regular application leads to increased crop yields.",
//     benefits: ["Photosynthesis", "Stress tolerance", "Higher yield"],
//   },
//   {
//     id: 11, name: "Vitanex", category: "Liquid",
//     tag: "Growth Booster", accent: "#2d7a1f", bg: "#eef6eb",
//     npk: null, weight: "250ml / 500ml / 1L / 5L",
//     cropStage: "All Stages", foliar: "2–3 ml/Litre", drip: "1–5 Litre (crop dependent)",
//     desc: "Promotes rapid root and shoot growth. Encourages profuse flowering, better fruit set, reduces flower & fruit drop. Enhances tolerance against drought, heat, salinity.",
//     benefits: ["Shoot growth", "Drought tolerance", "Fruit retention"],
//   },
// ];

// const Products = ({ onEnquire }) => {
//   const [filter, setFilter] = useState("All");
//   const [modal, setModal]   = useState(null);

//   const filtered = filter === "All" ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);

//   const handleEnquire = (p) => {
//     setModal(null);
//     if (onEnquire) onEnquire(p.name);
//     document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
//   };

//   return (
//     <section id="products" className="products-section">
//       <div className="products-inner">

//         {/* Heading */}
//         <div style={{ maxWidth: 560 }}>
//           <div className="section-label">🧪 Our Products</div>
//           <h2 className="section-title">
//             High-Performance<br /><span>Fertilizer Range</span>
//           </h2>
//           <div className="section-divider" />
//           <p className="section-body">
//             From early growth to fruit maturity — a complete nutrition solution for every crop stage.
//             All products are 100% water soluble and imported quality.
//           </p>
//         </div>

//         {/* Filter chips */}
//         <div className="filter-row">
//           {["All", "Powder", "Liquid"].map(f => (
//             <button
//               key={f}
//               className={`filter-chip ${filter === f ? "active" : ""}`}
//               onClick={() => setFilter(f)}
//             >
//               {f === "All" ? "All Products" : f === "Powder" ? "Powder (WSF)" : "Liquid"}
//             </button>
//           ))}
//           <span style={{ marginLeft: "auto", fontSize: 13, color: "var(--text-muted)", alignSelf: "center" }}>
//             {filtered.length} product{filtered.length !== 1 ? "s" : ""}
//           </span>
//         </div>

//         {/* Grid */}
//         <div className="products-grid">
//           {filtered.map(p => (
//             <div key={p.id} className="prod-card" onClick={() => setModal(p)}>
//               <div className="prod-card-header" style={{ background: p.bg }}>

//                 <div className="prod-type-badge" style={{ background: p.accent }}>
//                   {p.tag}
//                 </div>

//                 <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>

//                   {/* Product bag image */}
//                   <div style={{
//                     flex: "0 0 auto",
//                     width: 72, height: 88,
//                     borderRadius: 10,
//                     overflow: "hidden",
//                     background: "#fff",
//                     border: `1.5px solid ${p.accent}22`,
//                     boxShadow: "0 4px 16px rgba(0,0,0,0.12)",
//                     marginTop: 4,
//                   }}>
//                     <img
//                       src={productBag}
//                       alt={p.name}
//                       style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }}
//                     />
//                   </div>

//                   {/* Name + NPK */}
//                   <div style={{ flex: 1, minWidth: 0, paddingTop: 2 }}>
//                     <div style={{ fontSize: 10, fontWeight: 700, color: p.accent, letterSpacing: "0.8px", textTransform: "uppercase", marginBottom: 5 }}>
//                       {p.category} Fertilizer
//                     </div>
//                     <div className="prod-name">{p.name}</div>
//                     {p.npk ? (
//                       <div className="prod-npk-row" style={{ marginTop: 10 }}>
//                         {["N", "P", "K"].map((key, i) => (
//                           <div key={key} className="prod-npk-box">
//                             <div className="prod-npk-val" style={{ color: p.accent }}>{p.npk[i]}</div>
//                             <div className="prod-npk-key">{key}</div>
//                           </div>
//                         ))}
//                       </div>
//                     ) : (
//                       <div style={{ marginTop: 8, background: "rgba(255,255,255,0.7)", borderRadius: 8, padding: "6px 10px", fontSize: 11, color: "var(--text-muted)" }}>
//                         Liquid bio-stimulant · {p.weight}
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               </div>

//               <div className="prod-card-body">
//                 <p className="prod-desc">{p.desc.substring(0, 100)}…</p>
//                 <div className="prod-tags">
//                   {p.benefits.map(b => <span key={b} className="prod-tag">{b}</span>)}
//                 </div>
//               </div>

//               <div className="prod-card-footer">
//                 <span className="prod-footer-label">Pack: <strong style={{ color: "var(--text)" }}>{p.weight}</strong></span>
//                 <button className="prod-detail-btn">
//                   View Details
//                   <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
//                     <path d="M2 6h8M6 2l4 4-4 4"/>
//                   </svg>
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* ── Modal ── */}
//       {modal && (
//         <div className="modal-overlay" onClick={() => setModal(null)}>
//           <div className="modal-box" onClick={e => e.stopPropagation()}>
//             <button className="modal-close" onClick={() => setModal(null)}>✕</button>

//             <div className="modal-header" style={{ background: modal.bg }}>
//               <div style={{ display: "flex", gap: 18, alignItems: "flex-start" }}>

//                 {/* Product image */}
//                 <div style={{
//                   flex: "0 0 auto",
//                   width: 90, height: 110,
//                   borderRadius: 12, overflow: "hidden",
//                   background: "#fff",
//                   border: `1.5px solid ${modal.accent}30`,
//                   boxShadow: "0 6px 20px rgba(0,0,0,0.14)",
//                 }}>
//                   <img
//                     src={productBag}
//                     alt={modal.name}
//                     style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }}
//                   />
//                 </div>

//                 {/* Info */}
//                 <div style={{ flex: 1, minWidth: 0 }}>
//                   <div style={{ fontSize: 10, fontWeight: 700, color: modal.accent, letterSpacing: "0.8px", textTransform: "uppercase", marginBottom: 8 }}>
//                     {modal.category} · {modal.tag}
//                   </div>
//                   <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 20, color: "var(--text)", marginBottom: 12, lineHeight: 1.2 }}>
//                     {modal.name}
//                   </div>

//                   {/* NPK boxes — DM Sans numbers */}
//                   {modal.npk && (
//                     <div style={{ display: "flex", gap: 8 }}>
//                       {["N", "P", "K"].map((key, i) => (
//                         <div key={key} style={{ background: "#fff", borderRadius: 8, padding: "6px 12px", textAlign: "center", flex: 1 }}>
//                           <div style={{
//                             fontFamily: "'DM Sans', sans-serif",
//                             fontWeight: 700,
//                             fontSize: 20,
//                             lineHeight: 1,
//                             color: modal.accent,
//                             fontVariantNumeric: "tabular-nums",
//                           }}>
//                             {modal.npk[i]}
//                           </div>
//                           <div style={{ fontSize: 10, color: "var(--text-muted)", fontWeight: 600, marginTop: 3, letterSpacing: "0.5px" }}>
//                             {key}
//                           </div>
//                         </div>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>

//             <div className="modal-body">
//               <p style={{ color: "var(--text-mid)", fontSize: 15, lineHeight: 1.75, marginBottom: 22 }}>{modal.desc}</p>

//               <div className="modal-grid">
//                 {[
//                   { label: "Pack Size",   val: modal.weight },
//                   { label: "Crop Stage",  val: modal.cropStage },
//                   { label: "Foliar Dose", val: modal.foliar },
//                 ].map(d => (
//                   <div key={d.label} className="modal-info-box">
//                     <div className="modal-info-label">{d.label}</div>
//                     <div className="modal-info-val">{d.val}</div>
//                   </div>
//                 ))}
//               </div>

//               <div className="modal-apply-row">
//                 <div className="modal-apply-col">
//                   <div className="lbl">Foliar Spray</div>
//                   <div className="val">{modal.foliar}</div>
//                 </div>
//                 <div style={{ width: 1, background: "var(--border)" }} />
//                 <div className="modal-apply-col">
//                   <div className="lbl">Drip Application</div>
//                   <div className="val">{modal.drip}</div>
//                 </div>
//               </div>

//               <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 22 }}>
//                 {modal.benefits.map(b => <span key={b} className="prod-tag">{b}</span>)}
//               </div>

//               <button
//                 className="modal-enquire-btn"
//                 style={{ background: modal.accent }}
//                 onClick={() => handleEnquire(modal)}
//               >
//                 Enquire About This Product →
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </section>
//   );
// };

// export default Products;

import { useState } from "react";

import imgVitaphos1   from "../assets/vitaphos-mockup-pink.png";
import imgVitaphos2   from "../assets/vitaphos-mockup-blue.png";
import imgVitaphos3   from "../assets/vitaphos-mockup-green.png";
import imgNutridrop1  from "../assets/Nutridrop-mockup-pink.png";
import imgNutridrop2  from "../assets/Nutridrop-mockup-blue.png";
import imgNutridrop3  from "../assets/Nutridrop-mockup-orange.png";
import imgNutridrop4  from "../assets/Nutridrop-mockup-green.png";
import imgRadigrow    from "../assets/Radigrow blue.png";
import imgKalyon      from "../assets/kalyon.png";
import imgFolimax     from "../assets/Folimax_r.png";
import imgVitanex     from "../assets/vitanex.png";

const PLACEHOLDER = "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=200&q=80";

const IMAGES = {
  vitaphos1: imgVitaphos1, vitaphos2: imgVitaphos2, vitaphos3: imgVitaphos3,
  nutridrop1: imgNutridrop1, nutridrop2: imgNutridrop2, nutridrop3: imgNutridrop3, nutridrop4: imgNutridrop4,
  radigrow: imgRadigrow, kalyon: imgKalyon, folimax: imgFolimax, vitanex: imgVitanex,
};

// ── Translations ──────────────────────────────────────────────────────────────
const UI = {
  en: {
    sectionLabel: "Our Products",
    title: "High-Performance",
    titleEm: "Fertilizer Range",
    body: "From early growth to fruit maturity — a complete nutrition solution for every crop stage. All products are 100% water soluble and imported quality.",
    filterAll: "All Products", filterPowder: "Powder (WSF)", filterLiquid: "Liquid",
    product: "product", products: "products",
    packLabel: "Pack", viewDetails: "View Details",
    modalCategory: (cat, tag) => `${cat} · ${tag}`,
    packSize: "Pack Size", cropStage: "Crop Stage", foliarDose: "Foliar Dose",
    foliarSpray: "Foliar Spray", dripApp: "Drip Application",
    enquireBtn: "Enquire About This Product →",
    liquidBio: "Liquid bio-stimulant",
  },
  mr: {
    sectionLabel: "🧪 आमची उत्पादने",
    title: "उच्च-कार्यक्षमता",
    titleEm: "खत श्रेणी",
    body: "लवकर वाढीपासून फळ परिपक्वतेपर्यंत — प्रत्येक पीक टप्प्यासाठी संपूर्ण पोषण उपाय. सर्व उत्पादने 100% पाण्यात विरघळणारी आणि आयातित दर्जाची.",
    filterAll: "सर्व उत्पादने", filterPowder: "पावडर (WSF)", filterLiquid: "द्रव",
    product: "उत्पादन", products: "उत्पादने",
    packLabel: "पॅक", viewDetails: "तपशील पहा",
    modalCategory: (cat, tag) => `${cat} · ${tag}`,
    packSize: "पॅक आकार", cropStage: "पीक टप्पा", foliarDose: "फोलियार मात्रा",
    foliarSpray: "फोलियार स्प्रे", dripApp: "ड्रिप वापर",
    enquireBtn: "या उत्पादनाबद्दल चौकशी करा →",
    liquidBio: "द्रव बायो-स्टिम्युलंट",
  },
  hi: {
    sectionLabel: "🧪 हमारे उत्पाद",
    title: "उच्च-प्रदर्शन",
    titleEm: "उर्वरक श्रृंखला",
    body: "शुरुआती विकास से फल परिपक्वता तक — हर फसल चरण के लिए संपूर्ण पोषण समाधान। सभी उत्पाद 100% पानी में घुलनशील और आयातित गुणवत्ता के हैं।",
    filterAll: "सभी उत्पाद", filterPowder: "पाउडर (WSF)", filterLiquid: "तरल",
    product: "उत्पाद", products: "उत्पाद",
    packLabel: "पैक", viewDetails: "विवरण देखें",
    modalCategory: (cat, tag) => `${cat} · ${tag}`,
    packSize: "पैक आकार", cropStage: "फसल चरण", foliarDose: "फोलियार खुराक",
    foliarSpray: "फोलियार स्प्रे", dripApp: "ड्रिप अनुप्रयोग",
    enquireBtn: "इस उत्पाद के बारे में पूछताछ करें →",
    liquidBio: "तरल बायो-स्टिम्युलेंट",
  },
};

const PRODUCTS = {
  en: [
    {
      id: 1, name: "Vitaphos 9:54:00 + TE", category: "Powder",
      tag: "Early Growth", accent: "#c0392b", bg: "#fdf2f0", npk: ["9","54","00"],
      weight: "2.5 Kg", cropStage: "Pre-flowering", foliar: "2–3 gm/Litre", drip: "2.5 kg/Acre",
      desc: "Specially designed for early growth stages with high Phosphorous and complete micronutrient support (TE). Encourages shoot and root development and improves water absorption.",
      benefits: ["Root development", "Shoot growth", "Water absorption"], image: IMAGES.vitaphos1,
    },
    {
      id: 2, name: "Vitaphos 5:55:17 + TE", category: "Powder",
      tag: "Pre-flowering", accent: "#1565c0", bg: "#eff6ff", npk: ["5","55","17"],
      weight: "2.5 Kg", cropStage: "Pre-flowering, Flowering", foliar: "2–3 gm/Litre", drip: "2.5 kg/Acre",
      desc: "Fine powdered water-soluble NPK supplying Nitrogen, high Phosphorous, Potash and essential micronutrients (Zn, B, Fe, Cu, Mn). Sodium and chlorine-free.",
      benefits: ["Overall health", "Crop safety", "Chlorine free"], image: IMAGES.vitaphos2,
    },
    {
      id: 3, name: "Vitaphos 7:11:37 + 3MgO + TE", category: "Powder",
      tag: "All Stages", accent: "#2d7a1f", bg: "#eef6eb", npk: ["7","11","37"],
      weight: "2.5 Kg", cropStage: "All Stages", foliar: "2–3 gm/Litre", drip: "2.5 kg/Acre",
      desc: "Balanced NPK enriched with Magnesium Oxide and trace elements. Boosts chlorophyll production, keeps foliage green and healthy, ensures higher yields with premium-quality produce.",
      benefits: ["Chlorophyll boost", "Green foliage", "Higher yields"], image: IMAGES.vitaphos3,
    },
    {
      id: 4, name: "Nutridrop 00:49:32 + 2.8Fe + TE", category: "Powder",
      tag: "Setting & Fruit", accent: "#c0392b", bg: "#fdf2f0", npk: ["00","49","32"],
      weight: "2.5 Kg", cropStage: "Setting & fruit development", foliar: "2–3 gm/Litre", drip: "2.5 kg/Acre",
      desc: "High Phosphorous, Potash & Ferrous (Fe) fertilizer providing 100% available nutrients. Fast-acting, supports root development, flowering, fruit setting and maturity.",
      benefits: ["Fruit setting", "Fast-acting", "Root development"], image: IMAGES.nutridrop1,
    },
    {
      id: 5, name: "Nutridrop 00:40:37 + TE", category: "Powder",
      tag: "Fruit Development", accent: "#1565c0", bg: "#eff6ff", npk: ["00","40","37"],
      weight: "1.5 Kg", cropStage: "Setting & fruit development", foliar: "2–3 gm/Litre", drip: "2.5 kg/Acre",
      desc: "Rich in Phosphorous and Potash with trace elements. Enhances transition from flower initiation to fruit development — ideal for quality flowers and better fruit set.",
      benefits: ["Quality flowers", "Better fruit set", "Improved yields"], image: IMAGES.nutridrop2,
    },
    {
      id: 6, name: "Nutridrop 00:09:46 + TE", category: "Powder",
      tag: "Fruit Maturity", accent: "#d35400", bg: "#fff8f3", npk: ["00","09","46"],
      weight: "2.5 Kg", cropStage: "Fruit maturity", foliar: "2–3 gm/Litre", drip: "2.5 kg/Acre",
      desc: "High Potassium formula with vital micronutrients. Promotes balanced growth, improves crop immunity and enhances fruit size, color, taste, and uniform ripening.",
      benefits: ["Fruit color", "Uniform ripening", "Crop immunity"], image: IMAGES.nutridrop3,
    },
    {
      id: 7, name: "Nutridrop 8:00:47 + TE", category: "Powder",
      tag: "Fruit Maturity", accent: "#2d7a1f", bg: "#eef6eb", npk: ["8","00","47"],
      weight: "2.5 Kg", cropStage: "Fruit maturity", foliar: "2–3 gm/Litre", drip: "2.5 kg/Acre",
      desc: "Enriched with Nitrogen and high Potassium. Strengthens crops, increases resistance against stress, enhances fruit size, color, taste, and uniform ripening.",
      benefits: ["Stress resistance", "Fruit quality", "N + K balance"], image: IMAGES.nutridrop4,
    },
    {
      id: 8, name: "Radigrow", category: "Liquid",
      tag: "Root Booster", accent: "#1565c0", bg: "#eff6ff", npk: null, weight: "1L / 5L",
      cropStage: "All Stages", foliar: "—", drip: "1–5 Litre (crop dependent)",
      desc: "Promotes vigorous root development and overall plant growth. Stimulates faster germination, stronger seedling establishment, and enhances nutrient absorption.",
      benefits: ["Root vigor", "Fast germination", "Water retention"], image: IMAGES.radigrow,
    },
    {
      id: 9, name: "Kalyon", category: "Liquid",
      tag: "Potassium", accent: "#d35400", bg: "#fff8f3", npk: null, weight: "1L / 5L",
      cropStage: "All Stages", foliar: "—", drip: "1–5 Litre (crop dependent)",
      desc: "Recommended for foliar spray and drip application across all crops to prevent and correct nutrient deficiencies, particularly during high Potassium demand stages.",
      benefits: ["Stress resistance", "Crop quality", "K correction"], image: IMAGES.kalyon,
    },
    {
      id: 10, name: "Folimax", category: "Liquid",
      tag: "Photosynthesis", accent: "#7b1fa2", bg: "#f9f0fd", npk: null, weight: "250ml / 500ml / 1L / 5L",
      cropStage: "All Stages", foliar: "2–3 ml/Litre", drip: "1–5 Litre (crop dependent)",
      desc: "Enhances the photosynthetic process in plants, improves stress tolerance, and supports higher flower and fruit set. Regular application leads to increased crop yields.",
      benefits: ["Photosynthesis", "Stress tolerance", "Higher yield"], image: IMAGES.folimax,
    },
    {
      id: 11, name: "Vitanex", category: "Liquid",
      tag: "Growth Booster", accent: "#2d7a1f", bg: "#eef6eb", npk: null, weight: "250ml / 500ml / 1L / 5L",
      cropStage: "All Stages", foliar: "2–3 ml/Litre", drip: "1–5 Litre (crop dependent)",
      desc: "Promotes rapid root and shoot growth. Encourages profuse flowering, better fruit set, reduces flower & fruit drop. Enhances tolerance against drought, heat, salinity.",
      benefits: ["Shoot growth", "Drought tolerance", "Fruit retention"], image: IMAGES.vitanex,
    },
  ],
  mr: [
    {
      id: 1, name: "Vitaphos 9:54:00 + TE", category: "पावडर",
      tag: "लवकर वाढ", accent: "#c0392b", bg: "#fdf2f0", npk: ["9","54","00"],
      weight: "2.5 Kg", cropStage: "फुलोऱ्यापूर्वी", foliar: "2–3 ग्रॅम/लिटर", drip: "2.5 kg/एकर",
      desc: "लवकर वाढीच्या टप्प्यांसाठी उच्च फॉस्फरस आणि संपूर्ण सूक्ष्म पोषक (TE) सहित विशेषतः तयार केलेले. कोंब व मुळांच्या विकासास प्रोत्साहन देते आणि पाण्याचे शोषण सुधारते.",
      benefits: ["मुळांचा विकास", "कोंब वाढ", "पाणी शोषण"], image: IMAGES.vitaphos1,
    },
    {
      id: 2, name: "Vitaphos 5:55:17 + TE", category: "पावडर",
      tag: "फुलोऱ्यापूर्वी", accent: "#1565c0", bg: "#eff6ff", npk: ["5","55","17"],
      weight: "2.5 Kg", cropStage: "फुलोऱ्यापूर्वी, फुलोरा", foliar: "2–3 ग्रॅम/लिटर", drip: "2.5 kg/एकर",
      desc: "नायट्रोजन, उच्च फॉस्फरस, पोटाश आणि आवश्यक सूक्ष्म पोषक (Zn, B, Fe, Cu, Mn) पुरवणारे पाण्यात विरघळणारे NPK. सोडियम आणि क्लोरीनमुक्त.",
      benefits: ["एकूण आरोग्य", "पीक सुरक्षा", "क्लोरीनमुक्त"], image: IMAGES.vitaphos2,
    },
    {
      id: 3, name: "Vitaphos 7:11:37 + 3MgO + TE", category: "पावडर",
      tag: "सर्व टप्पे", accent: "#2d7a1f", bg: "#eef6eb", npk: ["7","11","37"],
      weight: "2.5 Kg", cropStage: "सर्व टप्पे", foliar: "2–3 ग्रॅम/लिटर", drip: "2.5 kg/एकर",
      desc: "मॅग्नेशियम ऑक्साईड आणि ट्रेस घटकांनी समृद्ध संतुलित NPK. क्लोरोफिल उत्पादन वाढवते, पर्णसंभार हिरवा ठेवते आणि उच्च उत्पादन सुनिश्चित करते.",
      benefits: ["क्लोरोफिल वाढ", "हिरवे पान", "उच्च उत्पादन"], image: IMAGES.vitaphos3,
    },
    {
      id: 4, name: "Nutridrop 00:49:32 + 2.8Fe + TE", category: "पावडर",
      tag: "फल धारणा", accent: "#c0392b", bg: "#fdf2f0", npk: ["00","49","32"],
      weight: "2.5 Kg", cropStage: "फल धारणा व विकास", foliar: "2–3 ग्रॅम/लिटर", drip: "2.5 kg/एकर",
      desc: "100% उपलब्ध पोषक देणारे उच्च फॉस्फरस, पोटाश आणि फेरस (Fe) खत. जलद कार्य करणारे, मुळांचा विकास, फुलोरा, फल धारणा आणि परिपक्वता यास समर्थन देते.",
      benefits: ["फल धारणा", "जलद कार्य", "मुळांचा विकास"], image: IMAGES.nutridrop1,
    },
    {
      id: 5, name: "Nutridrop 00:40:37 + TE", category: "पावडर",
      tag: "फल विकास", accent: "#1565c0", bg: "#eff6ff", npk: ["00","40","37"],
      weight: "1.5 Kg", cropStage: "फल धारणा व विकास", foliar: "2–3 ग्रॅम/लिटर", drip: "2.5 kg/एकर",
      desc: "ट्रेस घटकांसह फॉस्फरस आणि पोटाशने समृद्ध. फूल सुरुवातीपासून फल विकासापर्यंतचे संक्रमण वाढवते — दर्जेदार फुले आणि चांगल्या फल धारणेसाठी आदर्श.",
      benefits: ["दर्जेदार फुले", "चांगली फल धारणा", "सुधारित उत्पादन"], image: IMAGES.nutridrop2,
    },
    {
      id: 6, name: "Nutridrop 00:09:46 + TE", category: "पावडर",
      tag: "फल परिपक्वता", accent: "#d35400", bg: "#fff8f3", npk: ["00","09","46"],
      weight: "2.5 Kg", cropStage: "फल परिपक्वता", foliar: "2–3 ग्रॅम/लिटर", drip: "2.5 kg/एकर",
      desc: "आवश्यक सूक्ष्म पोषकांसह उच्च पोटॅशियम फॉर्म्युला. संतुलित वाढीस प्रोत्साहन देते, पीक प्रतिकारशक्ती सुधारते आणि फळाचा आकार, रंग, चव आणि एकसमान पक्वता वाढवते.",
      benefits: ["फळाचा रंग", "एकसमान पक्वता", "पीक प्रतिकारशक्ती"], image: IMAGES.nutridrop3,
    },
    {
      id: 7, name: "Nutridrop 8:00:47 + TE", category: "पावडर",
      tag: "फल परिपक्वता", accent: "#2d7a1f", bg: "#eef6eb", npk: ["8","00","47"],
      weight: "2.5 Kg", cropStage: "फल परिपक्वता", foliar: "2–3 ग्रॅम/लिटर", drip: "2.5 kg/एकर",
      desc: "नायट्रोजन आणि उच्च पोटॅशियमने समृद्ध. पिके मजबूत करते, तणावाविरूद्ध प्रतिकार वाढवते, फळाचा आकार, रंग, चव आणि एकसमान पक्वता वाढवते.",
      benefits: ["तणाव प्रतिकार", "फळ दर्जा", "N + K संतुलन"], image: IMAGES.nutridrop4,
    },
    {
      id: 8, name: "Radigrow", category: "द्रव",
      tag: "मूळ वाढवणारे", accent: "#1565c0", bg: "#eff6ff", npk: null, weight: "1L / 5L",
      cropStage: "सर्व टप्पे", foliar: "—", drip: "1–5 लिटर (पीकानुसार)",
      desc: "जोमदार मूळ विकास आणि एकूण वनस्पती वाढीस प्रोत्साहन देते. जलद उगवण, मजबूत रोपे स्थापना आणि पोषक शोषण वाढवते.",
      benefits: ["मूळ जोम", "जलद उगवण", "पाणी धारण"], image: IMAGES.radigrow,
    },
    {
      id: 9, name: "Kalyon", category: "द्रव",
      tag: "पोटॅशियम", accent: "#d35400", bg: "#fff8f3", npk: null, weight: "1L / 5L",
      cropStage: "सर्व टप्पे", foliar: "—", drip: "1–5 लिटर (पीकानुसार)",
      desc: "उच्च पोटॅशियम मागणीच्या टप्प्यांमध्ये पोषक कमतरता टाळण्यासाठी आणि दुरुस्त करण्यासाठी सर्व पिकांवर फोलियार स्प्रे आणि ड्रिप वापरासाठी शिफारस केलेले.",
      benefits: ["तणाव प्रतिकार", "पीक दर्जा", "K दुरुस्ती"], image: IMAGES.kalyon,
    },
    {
      id: 10, name: "Folimax", category: "द्रव",
      tag: "प्रकाशसंश्लेषण", accent: "#7b1fa2", bg: "#f9f0fd", npk: null, weight: "250ml / 500ml / 1L / 5L",
      cropStage: "सर्व टप्पे", foliar: "2–3 ml/लिटर", drip: "1–5 लिटर (पीकानुसार)",
      desc: "वनस्पतींमधील प्रकाशसंश्लेषण प्रक्रिया वाढवते, तणाव सहनशीलता सुधारते आणि जास्त फूल व फल धारणेस समर्थन देते.",
      benefits: ["प्रकाशसंश्लेषण", "तणाव सहनशीलता", "उच्च उत्पादन"], image: IMAGES.folimax,
    },
    {
      id: 11, name: "Vitanex", category: "द्रव",
      tag: "वाढ वाढवणारे", accent: "#2d7a1f", bg: "#eef6eb", npk: null, weight: "250ml / 500ml / 1L / 5L",
      cropStage: "सर्व टप्पे", foliar: "2–3 ml/लिटर", drip: "1–5 लिटर (पीकानुसार)",
      desc: "जलद मूळ आणि कोंब वाढीस प्रोत्साहन देते. भरपूर फुलोरा, चांगली फल धारणा, फूल व फळ गळ कमी करते. दुष्काळ, उष्णता, क्षारतेविरूद्ध सहनशीलता वाढवते.",
      benefits: ["कोंब वाढ", "दुष्काळ सहनशीलता", "फळ धारण"], image: IMAGES.vitanex,
    },
  ],
  hi: [
    {
      id: 1, name: "Vitaphos 9:54:00 + TE", category: "पाउडर",
      tag: "शुरुआती विकास", accent: "#c0392b", bg: "#fdf2f0", npk: ["9","54","00"],
      weight: "2.5 Kg", cropStage: "पूर्व-फूल", foliar: "2–3 ग्राम/लीटर", drip: "2.5 kg/एकड़",
      desc: "उच्च फॉस्फोरस और पूर्ण सूक्ष्म पोषक (TE) के साथ शुरुआती विकास चरणों के लिए विशेष रूप से तैयार। अंकुर और जड़ विकास को प्रोत्साहित करता है और जल अवशोषण में सुधार करता है।",
      benefits: ["जड़ विकास", "अंकुर वृद्धि", "जल अवशोषण"], image: IMAGES.vitaphos1,
    },
    {
      id: 2, name: "Vitaphos 5:55:17 + TE", category: "पाउडर",
      tag: "पूर्व-फूल", accent: "#1565c0", bg: "#eff6ff", npk: ["5","55","17"],
      weight: "2.5 Kg", cropStage: "पूर्व-फूल, फूल लगाव", foliar: "2–3 ग्राम/लीटर", drip: "2.5 kg/एकड़",
      desc: "नाइट्रोजन, उच्च फॉस्फोरस, पोटाश और आवश्यक सूक्ष्म पोषक (Zn, B, Fe, Cu, Mn) प्रदान करने वाला पानी में घुलनशील NPK। सोडियम और क्लोरीन मुक्त।",
      benefits: ["समग्र स्वास्थ्य", "फसल सुरक्षा", "क्लोरीन मुक्त"], image: IMAGES.vitaphos2,
    },
    {
      id: 3, name: "Vitaphos 7:11:37 + 3MgO + TE", category: "पाउडर",
      tag: "सभी चरण", accent: "#2d7a1f", bg: "#eef6eb", npk: ["7","11","37"],
      weight: "2.5 Kg", cropStage: "सभी चरण", foliar: "2–3 ग्राम/लीटर", drip: "2.5 kg/एकड़",
      desc: "मैग्नीशियम ऑक्साइड और ट्रेस तत्वों से समृद्ध संतुलित NPK। क्लोरोफिल उत्पादन बढ़ाता है, पत्तियां हरी रखता है और उच्च उत्पादन सुनिश्चित करता है।",
      benefits: ["क्लोरोफिल वृद्धि", "हरी पत्तियां", "उच्च उत्पादन"], image: IMAGES.vitaphos3,
    },
    {
      id: 4, name: "Nutridrop 00:49:32 + 2.8Fe + TE", category: "पाउडर",
      tag: "फल लगाव", accent: "#c0392b", bg: "#fdf2f0", npk: ["00","49","32"],
      weight: "2.5 Kg", cropStage: "फल लगाव और विकास", foliar: "2–3 ग्राम/लीटर", drip: "2.5 kg/एकड़",
      desc: "100% उपलब्ध पोषक प्रदान करने वाला उच्च फॉस्फोरस, पोटाश और फेरस (Fe) उर्वरक। तेज़-असरदार, जड़ विकास, फूल लगाव, फल सेटिंग और परिपक्वता को समर्थन देता है।",
      benefits: ["फल लगाव", "तेज़ असर", "जड़ विकास"], image: IMAGES.nutridrop1,
    },
    {
      id: 5, name: "Nutridrop 00:40:37 + TE", category: "पाउडर",
      tag: "फल विकास", accent: "#1565c0", bg: "#eff6ff", npk: ["00","40","37"],
      weight: "1.5 Kg", cropStage: "फल लगाव और विकास", foliar: "2–3 ग्राम/लीटर", drip: "2.5 kg/एकड़",
      desc: "ट्रेस तत्वों के साथ फॉस्फोरस और पोटाश से भरपूर। फूल शुरुआत से फल विकास तक संक्रमण बढ़ाता है — गुणवत्तापूर्ण फूल और बेहतर फल लगाव के लिए आदर्श।",
      benefits: ["गुणवत्तापूर्ण फूल", "बेहतर फल लगाव", "बेहतर उत्पादन"], image: IMAGES.nutridrop2,
    },
    {
      id: 6, name: "Nutridrop 00:09:46 + TE", category: "पाउडर",
      tag: "फल परिपक्वता", accent: "#d35400", bg: "#fff8f3", npk: ["00","09","46"],
      weight: "2.5 Kg", cropStage: "फल परिपक्वता", foliar: "2–3 ग्राम/लीटर", drip: "2.5 kg/एकड़",
      desc: "आवश्यक सूक्ष्म पोषकों के साथ उच्च पोटेशियम फॉर्मूला। संतुलित विकास को बढ़ावा देता है, फसल प्रतिरक्षा में सुधार करता है और फल का आकार, रंग, स्वाद और एकसमान पकाव बढ़ाता है।",
      benefits: ["फल का रंग", "एकसमान पकाव", "फसल प्रतिरक्षा"], image: IMAGES.nutridrop3,
    },
    {
      id: 7, name: "Nutridrop 8:00:47 + TE", category: "पाउडर",
      tag: "फल परिपक्वता", accent: "#2d7a1f", bg: "#eef6eb", npk: ["8","00","47"],
      weight: "2.5 Kg", cropStage: "फल परिपक्वता", foliar: "2–3 ग्राम/लीटर", drip: "2.5 kg/एकड़",
      desc: "नाइट्रोजन और उच्च पोटेशियम से समृद्ध। फसलें मजबूत करता है, तनाव के प्रति प्रतिरोध बढ़ाता है, फल का आकार, रंग, स्वाद और एकसमान पकाव बढ़ाता है।",
      benefits: ["तनाव प्रतिरोध", "फल गुणवत्ता", "N + K संतुलन"], image: IMAGES.nutridrop4,
    },
    {
      id: 8, name: "Radigrow", category: "तरल",
      tag: "जड़ बूस्टर", accent: "#1565c0", bg: "#eff6ff", npk: null, weight: "1L / 5L",
      cropStage: "सभी चरण", foliar: "—", drip: "1–5 लीटर (फसल अनुसार)",
      desc: "जोरदार जड़ विकास और समग्र पौधे की वृद्धि को बढ़ावा देता है। तेज़ अंकुरण, मजबूत पौधे स्थापना और पोषक अवशोषण को बढ़ाता है।",
      benefits: ["जड़ जोश", "तेज़ अंकुरण", "जल धारण"], image: IMAGES.radigrow,
    },
    {
      id: 9, name: "Kalyon", category: "तरल",
      tag: "पोटेशियम", accent: "#d35400", bg: "#fff8f3", npk: null, weight: "1L / 5L",
      cropStage: "सभी चरण", foliar: "—", drip: "1–5 लीटर (फसल अनुसार)",
      desc: "उच्च पोटेशियम मांग के चरणों के दौरान पोषक कमियों को रोकने और सुधारने के लिए सभी फसलों पर फोलियार स्प्रे और ड्रिप अनुप्रयोग के लिए अनुशंसित।",
      benefits: ["तनाव प्रतिरोध", "फसल गुणवत्ता", "K सुधार"], image: IMAGES.kalyon,
    },
    {
      id: 10, name: "Folimax", category: "तरल",
      tag: "प्रकाश संश्लेषण", accent: "#7b1fa2", bg: "#f9f0fd", npk: null, weight: "250ml / 500ml / 1L / 5L",
      cropStage: "सभी चरण", foliar: "2–3 ml/लीटर", drip: "1–5 लीटर (फसल अनुसार)",
      desc: "पौधों में प्रकाश संश्लेषण प्रक्रिया को बढ़ाता है, तनाव सहनशीलता में सुधार करता है, और अधिक फूल और फल लगाव को समर्थन देता है।",
      benefits: ["प्रकाश संश्लेषण", "तनाव सहनशीलता", "उच्च उत्पादन"], image: IMAGES.folimax,
    },
    {
      id: 11, name: "Vitanex", category: "तरल",
      tag: "विकास बूस्टर", accent: "#2d7a1f", bg: "#eef6eb", npk: null, weight: "250ml / 500ml / 1L / 5L",
      cropStage: "सभी चरण", foliar: "2–3 ml/लीटर", drip: "1–5 लीटर (फसल अनुसार)",
      desc: "तेज़ जड़ और अंकुर वृद्धि को बढ़ावा देता है। भरपूर फूल लगाव, बेहतर फल सेटिंग, फूल और फल गिरना कम करता है। सूखा, गर्मी, लवणता के प्रति सहनशीलता बढ़ाता है।",
      benefits: ["अंकुर वृद्धि", "सूखा सहनशीलता", "फल धारण"], image: IMAGES.vitanex,
    },
  ],
};

// ── Filter label maps ─────────────────────────────────────────────────────────
const CATEGORY_MAP = {
  en: { "Powder": "Powder", "Liquid": "Liquid" },
  mr: { "पावडर": "Powder", "द्रव": "Liquid" },
  hi: { "पाउडर": "Powder", "तरल": "Liquid" },
};

const Products = ({ lang = "en", onEnquire }) => {
  const [filter, setFilter] = useState("All");
  const [modal, setModal]   = useState(null);

  const u = UI[lang] || UI.en;
  const products = PRODUCTS[lang] || PRODUCTS.en;

  const filtered = filter === "All"
    ? products
    : products.filter(p => CATEGORY_MAP[lang]?.[p.category] === filter);

  const handleEnquire = (p) => {
    setModal(null);
    if (onEnquire) onEnquire(p.name);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="products" className="products-section">
      <div className="products-inner">

        {/* Heading */}
        <div style={{ maxWidth: 560 }}>
          <div className="section-label">{u.sectionLabel}</div>
          <h2 className="section-title">
            {u.title}<br /><span>{u.titleEm}</span>
          </h2>
          <div className="section-divider" />
          <p className="section-body">{u.body}</p>
        </div>

        {/* Filter chips */}
        <div className="filter-row">
          {["All", "Powder", "Liquid"].map(f => (
            <button
              key={f}
              className={`filter-chip ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f === "All" ? u.filterAll : f === "Powder" ? u.filterPowder : u.filterLiquid}
            </button>
          ))}
          <span style={{ marginLeft: "auto", fontSize: 13, color: "var(--text-muted)", alignSelf: "center" }}>
            {filtered.length} {filtered.length !== 1 ? u.products : u.product}
          </span>
        </div>

        {/* Grid */}
        <div className="products-grid">
          {filtered.map(p => (
            <div key={p.id} className="prod-card" onClick={() => setModal(p)}>
              <div className="prod-card-header" style={{ background: p.bg }}>
                <div className="prod-type-badge" style={{ background: p.accent }}>{p.tag}</div>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                  <div style={{
                    flex: "0 0 auto", width: 170, height: 180, borderRadius: 12, overflow: "hidden",
                    background: "#fff", border: `1.5px solid ${p.accent}22`,
                    boxShadow: "0 4px 16px rgba(0,0,0,0.12)", marginTop: 4,display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <img src={p.image} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "center" }} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0, paddingTop: 2 }}>
                    <div style={{ fontSize: 10, fontWeight: 700, color: p.accent, letterSpacing: "0.8px", textTransform: "uppercase", marginBottom: 5 }}>
                      {p.category} Fertilizer
                    </div>
                    <div className="prod-name">{p.name}</div>
                    {p.npk ? (
                      <div className="prod-npk-row" style={{ marginTop: 10 }}>
                        {["N", "P", "K"].map((key, i) => (
                          <div key={key} className="prod-npk-box">
                            <div className="prod-npk-val" style={{ color: p.accent }}>{p.npk[i]}</div>
                            <div className="prod-npk-key">{key}</div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div style={{ marginTop: 8, background: "rgba(255,255,255,0.7)", borderRadius: 8, padding: "6px 10px", fontSize: 11, color: "var(--text-muted)" }}>
                        {u.liquidBio} · {p.weight}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="prod-card-body">
                <p className="prod-desc">{p.desc.substring(0, 100)}…</p>
                <div className="prod-tags">
                  {p.benefits.map(b => <span key={b} className="prod-tag">{b}</span>)}
                </div>
              </div>

              <div className="prod-card-footer">
                <span className="prod-footer-label">{u.packLabel}: <strong style={{ color: "var(--text)" }}>{p.weight}</strong></span>
                <button className="prod-detail-btn">
                  {u.viewDetails}
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                    <path d="M2 6h8M6 2l4 4-4 4"/>
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Modal ── */}
      {modal && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setModal(null)}>✕</button>

            <div className="modal-header" style={{ background: modal.bg }}>
              <div style={{ display: "flex", gap: 18, alignItems: "flex-start" }}>
                <div style={{
                  flex: "0 0 auto", width: 90, height: 110, borderRadius: 12, overflow: "hidden",
                  background: "#fff", border: `1.5px solid ${modal.accent}30`,
                  boxShadow: "0 6px 20px rgba(0,0,0,0.14)",
                }}>
                  <img src={modal.image} alt={modal.name} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: modal.accent, letterSpacing: "0.8px", textTransform: "uppercase", marginBottom: 8 }}>
                    {u.modalCategory(modal.category, modal.tag)}
                  </div>
                  <div style={{ fontFamily: "serif", fontWeight: 800, fontSize: 20, color: "var(--text)", marginBottom: 12, lineHeight: 1.2 }}>
                    {modal.name}
                  </div>
                  {modal.npk && (
                    <div style={{ display: "flex", gap: 8 }}>
                      {["N", "P", "K"].map((key, i) => (
                        <div key={key} style={{ background: "#fff", borderRadius: 8, padding: "6px 12px", textAlign: "center", flex: 1 }}>
                          <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 20, lineHeight: 1, color: modal.accent, fontVariantNumeric: "tabular-nums" }}>
                            {modal.npk[i]}
                          </div>
                          <div style={{ fontSize: 10, color: "var(--text-muted)", fontWeight: 600, marginTop: 3, letterSpacing: "0.5px" }}>{key}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="modal-body">
              <p style={{ color: "var(--text-mid)", fontSize: 15, lineHeight: 1.75, marginBottom: 22 }}>{modal.desc}</p>

              <div className="modal-grid">
                {[
                  { label: u.packSize,   val: modal.weight },
                  { label: u.cropStage,  val: modal.cropStage },
                  { label: u.foliarDose, val: modal.foliar },
                ].map(d => (
                  <div key={d.label} className="modal-info-box">
                    <div className="modal-info-label">{d.label}</div>
                    <div className="modal-info-val">{d.val}</div>
                  </div>
                ))}
              </div>

              <div className="modal-apply-row">
                <div className="modal-apply-col">
                  <div className="lbl">{u.foliarSpray}</div>
                  <div className="val">{modal.foliar}</div>
                </div>
                <div style={{ width: 1, background: "var(--border)" }} />
                <div className="modal-apply-col">
                  <div className="lbl">{u.dripApp}</div>
                  <div className="val">{modal.drip}</div>
                </div>
              </div>

              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 22 }}>
                {modal.benefits.map(b => <span key={b} className="prod-tag">{b}</span>)}
              </div>

              <button className="modal-enquire-btn" style={{ background: modal.accent }} onClick={() => handleEnquire(modal)}>
                {u.enquireBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Products;