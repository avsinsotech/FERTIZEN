// import { useEffect, useRef, useState } from "react";
// import { STATS } from "../constants/data";

// const useCountUp = (target, duration = 1800, active = false) => {
//   const [count, setCount] = useState(0);
//   const hasRun = useRef(false);

//   useEffect(() => {
//     if (!active || hasRun.current) return;
//     hasRun.current = true;

//     const numeric = parseInt(target.replace(/\D/g, ""), 10);
//     if (!numeric) { setCount(target); return; }

//     const suffix = target.replace(/[\d]/g, "");
//     const start = Date.now();

//     const tick = () => {
//       const elapsed = Date.now() - start;
//       const progress = Math.min(elapsed / duration, 1);
//       // ease out quart
//       const eased = 1 - Math.pow(1 - progress, 4);
//       const current = Math.floor(eased * numeric);
//       setCount(current + suffix);
//       if (progress < 1) requestAnimationFrame(tick);
//     };
//     requestAnimationFrame(tick);
//   }, [active, target, duration]);

//   return count || "0";
// };

// const StatItem = ({ value, label, index, active }) => {
//   const displayed = useCountUp(value, 1600, active);
//   return (
//     <div
//       className={`stat-card zoom-in d${index + 1} ${active ? "visible" : ""}`}
//     >
//       <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 44, color: "#F57C20", lineHeight: 1 }}>
//         {displayed}
//       </div>
//       <div style={{ color: "rgba(255,255,255,0.75)", fontSize: 15, marginTop: 8, fontWeight: 500 }}>
//         {label}
//       </div>
//     </div>
//   );
// };

// const StatsBanner = () => {
//   const [active, setActive] = useState(false);
//   const ref = useRef(null);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => { if (entry.isIntersecting) setActive(true); },
//       { threshold: 0.3 }
//     );
//     if (ref.current) observer.observe(ref.current);
//     return () => observer.disconnect();
//   }, []);

//   return (
//     <div
//       ref={ref}
//       style={{ background: "linear-gradient(135deg, #0A5E1E, #1B7A35)", padding: "60px 40px" }}
//     >
//       <div
//         className="stats-grid"
//         style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24, maxWidth: 1000, margin: "0 auto" }}
//       >
//         {STATS.map((s, i) => (
//           <StatItem key={i} value={s.value} label={s.label} index={i} active={active} />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default StatsBanner;

import { useEffect, useRef, useState } from "react";

const STATS = [
  { num: 10000, suffix: "+", label: "Farmers Served",     symbol: "" },
  { num: 11,    suffix: "",  label: "Products in Range",  symbol: "" },
  { num: 8,     suffix: "",  label: "States Covered",     symbol: "" },
  { num: 15,    suffix: "+", label: "Years of Excellence",symbol: "" },
];

const useCounter = (target, active) => {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    const duration = 1800;
    const steps    = 60;
    const step     = target / steps;
    let current    = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { setVal(target); clearInterval(timer); }
      else setVal(Math.round(current));
    }, duration / steps);
    return () => clearInterval(timer);
  }, [target, active]);
  return val;
};

const StatItem = ({ num, suffix, label, active }) => {
  const val = useCounter(num, active);
  return (
    <div className="stat-item">
      <div className="stat-num">
        {val >= 1000 ? `${(val / 1000).toFixed(0)}K` : val}
        <span className="stat-unit">{suffix}</span>
      </div>
      <div className="stat-lbl">{label}</div>
    </div>
  );
};

const StatsBanner = () => {
  const [active, setActive] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setActive(true); },
      { threshold: 0.4 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="stats-section" ref={ref}>
      <div className="stats-inner">
        <div className="stats-grid">
          {STATS.map((s) => (
            <StatItem key={s.label} {...s} active={active} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsBanner;