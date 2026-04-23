const SceneSVG = ({ id }) => {
  if (id === "lush") return <LushFields />;
  if (id === "rain") return <RainSeason />;
  if (id === "harvest") return <GoldenHarvest />;
  if (id === "night") return <NightFarm />;
  return null;
};

/* ─────────────────────────────────────────────
   SCENE 1 — Lush Fields  (deep green + sunrise)
───────────────────────────────────────────── */
const LushFields = () => (
  <>
    <style>{`
      @keyframes fz-float1 {
        0%,100% { transform: translateY(0px); }
        50%      { transform: translateY(-10px); }
      }
      @keyframes fz-float2 {
        0%,100% { transform: translateY(0px); }
        50%      { transform: translateY(-16px); }
      }
      @keyframes fz-sway {
        0%,100% { transform: rotate(-4deg); }
        50%      { transform: rotate(4deg); }
      }
      @keyframes fz-shimmer {
        0%,100% { opacity: 0.12; }
        50%      { opacity: 0.35; }
      }
      @keyframes fz-twinkle {
        0%,100% { opacity: 0.25; }
        50%      { opacity: 0.9; }
      }
      @keyframes fz-drift {
        0%   { transform: translateX(0px) translateY(0px); }
        50%  { transform: translateX(14px) translateY(-8px); }
        100% { transform: translateX(0px) translateY(0px); }
      }
    `}</style>
    <svg
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <defs>
        <linearGradient id="lush-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#041a0a" />
          <stop offset="55%"  stopColor="#0A5E1E" />
          <stop offset="100%" stopColor="#1B7A35" />
        </linearGradient>
        <linearGradient id="lush-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#1B7A35" />
          <stop offset="100%" stopColor="#062E10" />
        </linearGradient>
        <radialGradient id="lush-sun-glow" cx="85%" cy="22%" r="30%">
          <stop offset="0%"   stopColor="#F57C20" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#F57C20" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Sky */}
      <rect width="800" height="600" fill="url(#lush-sky)" />
      <rect width="800" height="600" fill="url(#lush-sun-glow)" />

      {/* Rolling hills */}
      <ellipse cx="160"  cy="520" rx="320" ry="120" fill="#0d5c22" opacity="0.55" />
      <ellipse cx="640"  cy="530" rx="300" ry="110" fill="#0b5020" opacity="0.5"  />
      <ellipse cx="400"  cy="560" rx="500" ry="90"  fill="#083d17" opacity="0.6"  />
      <rect    x="0"     y="520"  width="800" height="80" fill="url(#lush-ground)" />

      {/* Sun core + glow ring */}
      <circle cx="682" cy="130" r="60"  fill="#F57C20" opacity="0.10"
              style={{ animation: "fz-shimmer 4s ease-in-out infinite" }} />
      <circle cx="682" cy="130" r="38"  fill="#F57C20" opacity="0.18" />
      <circle cx="682" cy="130" r="22"  fill="#FFB74D" opacity="0.50" />
      <circle cx="682" cy="130" r="11"  fill="#FFE082" opacity="0.85" />

      {/* Floating pollen/particles */}
      <g style={{ animation: "fz-float1 3.2s ease-in-out infinite" }}>
        <circle cx="110"  cy="160" r="3"   fill="#a8e6b0" opacity="0.45" />
        <circle cx="330"  cy="120" r="2.5" fill="#c8f0cc" opacity="0.40" />
        <circle cx="570"  cy="200" r="3.5" fill="#a8e6b0" opacity="0.42" />
        <circle cx="740"  cy="140" r="2"   fill="#c8f0cc" opacity="0.35" />
      </g>
      <g style={{ animation: "fz-float2 4.5s ease-in-out infinite 0.6s" }}>
        <circle cx="210"  cy="240" r="2"   fill="#c8f0cc" opacity="0.32" />
        <circle cx="450"  cy="170" r="2.5" fill="#a8e6b0" opacity="0.38" />
        <circle cx="660"  cy="210" r="2"   fill="#c8f0cc" opacity="0.30" />
      </g>
      <g style={{ animation: "fz-drift 6s ease-in-out infinite 1s" }}>
        <circle cx="280" cy="300" r="2"   fill="#a8e6b0" opacity="0.28" />
        <circle cx="520" cy="280" r="1.5" fill="#c8f0cc" opacity="0.25" />
      </g>

      {/* Plant stalks */}
      {[
        { x: 60,  delay: "0s",    rx: 9,  ry: 5,  rot: -15 },
        { x: 82,  delay: "0.3s",  rx: 7,  ry: 4,  rot: 10  },
        { x: 680, delay: "0.8s",  rx: 10, ry: 5,  rot: -20 },
        { x: 702, delay: "0.5s",  rx: 7,  ry: 4,  rot: 15  },
        { x: 380, delay: "1.1s",  rx: 8,  ry: 4,  rot: -8  },
        { x: 400, delay: "0.2s",  rx: 6,  ry: 3,  rot: 12  },
        { x: 200, delay: "0.7s",  rx: 9,  ry: 5,  rot: -5  },
        { x: 560, delay: "1.3s",  rx: 7,  ry: 4,  rot: 8   },
      ].map(({ x, delay, rx, ry, rot }, i) => (
        <g key={i} style={{
          transformOrigin: `${x}px 520px`,
          animation: `fz-sway ${2.4 + i * 0.15}s ease-in-out infinite ${delay}`,
        }}>
          <path
            d={`M${x},520 Q${x - 5},${ 440 - i * 8} ${x - 2},${390 - i * 10}`}
            stroke={i % 2 === 0 ? "#4caf50" : "#388e3c"}
            strokeWidth={i % 2 === 0 ? 2.5 : 2}
            fill="none"
          />
          <ellipse
            cx={x - 2} cy={390 - i * 10}
            rx={rx} ry={ry}
            fill={i % 2 === 0 ? "#66bb6a" : "#4caf50"}
            transform={`rotate(${rot},${x - 2},${390 - i * 10})`}
          />
        </g>
      ))}

      {/* Dew sparkles on ground */}
      {[180, 350, 530, 700].map((cx, i) => (
        <circle key={i} cx={cx} cy={530 + i * 2} r="3" fill="#a8e6b0" opacity="0.45"
                style={{ animation: `fz-twinkle ${2 + i * 0.4}s ease-in-out infinite ${i * 0.3}s` }} />
      ))}
    </svg>
  </>
);

/* ─────────────────────────────────────────────
   SCENE 2 — Rain Season  (blue-dark + rainfall)
───────────────────────────────────────────── */
const RainSeason = () => (
  <>
    <style>{`
      @keyframes fz-rain {
        0%   { transform: translateY(-30px); opacity: 0; }
        15%  { opacity: 0.65; }
        85%  { opacity: 0.55; }
        100% { transform: translateY(620px); opacity: 0; }
      }
      @keyframes fz-ripple {
        0%   { r: 4px;  opacity: 0.6; }
        100% { r: 22px; opacity: 0;   }
      }
      @keyframes fz-cloud-drift {
        0%,100% { transform: translateX(0px); }
        50%     { transform: translateX(18px); }
      }
    `}</style>
    <svg
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <defs>
        <linearGradient id="rain-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#040e1a" />
          <stop offset="100%" stopColor="#0d2b45" />
        </linearGradient>
        <linearGradient id="rain-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#0d2b45" />
          <stop offset="100%" stopColor="#020810" />
        </linearGradient>
      </defs>

      <rect width="800" height="600" fill="url(#rain-sky)" />

      {/* Clouds */}
      <g opacity="0.22" style={{ animation: "fz-cloud-drift 7s ease-in-out infinite" }}>
        <ellipse cx="160" cy="110" rx="100" ry="38" fill="#90caf9" />
        <ellipse cx="205" cy="95"  rx="70"  ry="30" fill="#bbdefb" />
        <ellipse cx="115" cy="102" rx="60"  ry="26" fill="#90caf9" />
      </g>
      <g opacity="0.18" style={{ animation: "fz-cloud-drift 9s ease-in-out infinite 2.5s" }}>
        <ellipse cx="530" cy="90"  rx="110" ry="34" fill="#90caf9" />
        <ellipse cx="575" cy="78"  rx="75"  ry="28" fill="#bbdefb" />
        <ellipse cx="480" cy="84"  rx="65"  ry="24" fill="#90caf9" />
      </g>
      <g opacity="0.14" style={{ animation: "fz-cloud-drift 11s ease-in-out infinite 5s" }}>
        <ellipse cx="760" cy="130" rx="90"  ry="30" fill="#90caf9" />
        <ellipse cx="795" cy="118" rx="60"  ry="24" fill="#bbdefb" />
      </g>

      {/* Rain — 3 offset layers */}
      {[0, 0.38, 0.76].map((offset, layer) => (
        <g key={layer} style={{ animation: `fz-rain 1.3s linear infinite ${offset}s` }}>
          {[70, 165, 255, 345, 430, 520, 610, 695, 760].map((x, i) => (
            <line key={i}
              x1={x + layer * 12} y1={0}
              x2={x + layer * 12 - 5} y2={22}
              stroke="#64b5f6" strokeWidth={1 + (i % 2) * 0.3}
              opacity={0.45 + (i % 3) * 0.08}
            />
          ))}
        </g>
      ))}

      {/* Ground + puddles */}
      <rect x="0" y="520" width="800" height="80" fill="url(#rain-ground)" />
      {[130, 340, 520, 700].map((cx, i) => (
        <circle key={i} cx={cx} cy={535 + i * 3} r="4" fill="none"
                stroke="#64b5f6" strokeWidth="1" opacity="0.3"
                style={{ animation: `fz-ripple 2.${i}s ease-out infinite ${i * 0.5}s` }} />
      ))}

      {/* Green shoots */}
      {[
        { x: 340, delay: "0s"   },
        { x: 362, delay: "0.6s" },
        { x: 480, delay: "1.2s" },
        { x: 200, delay: "0.3s" },
        { x: 620, delay: "0.9s" },
      ].map(({ x, delay }, i) => (
        <g key={i} style={{
          transformOrigin: `${x}px 520px`,
          animation: `fz-sway ${3 + i * 0.2}s ease-in-out infinite ${delay}`,
        }}>
          <path d={`M${x},520 Q${x - 4},${480} ${x - 1},${455}`}
                stroke="#4caf50" strokeWidth="2" fill="none" />
          <ellipse cx={x - 1} cy={453} rx="8" ry="4"
                   fill="#66bb6a" transform={`rotate(${-10 + i * 5},${x - 1},453)`} />
        </g>
      ))}
    </svg>
  </>
);

/* ─────────────────────────────────────────────
   SCENE 3 — Golden Harvest  (amber + wheat)
───────────────────────────────────────────── */
const GoldenHarvest = () => (
  <>
    <style>{`
      @keyframes fz-sun-spin {
        from { transform: rotate(0deg);   }
        to   { transform: rotate(360deg); }
      }
      @keyframes fz-mote {
        0%,100% { transform: translateY(0px) translateX(0px); opacity: 0.3; }
        50%     { transform: translateY(-20px) translateX(10px); opacity: 0.7; }
      }
    `}</style>
    <svg
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <defs>
        <linearGradient id="harvest-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#2b1200" />
          <stop offset="45%"  stopColor="#7a3a08" />
          <stop offset="100%" stopColor="#c46010" />
        </linearGradient>
        <linearGradient id="harvest-field" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#c46010" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#2b1200" />
        </linearGradient>
        <radialGradient id="harvest-sun-glow" cx="50%" cy="20%" r="35%">
          <stop offset="0%"   stopColor="#FFB74D" stopOpacity="0.30" />
          <stop offset="100%" stopColor="#F57C20" stopOpacity="0"    />
        </radialGradient>
      </defs>

      <rect width="800" height="600" fill="url(#harvest-sky)" />
      <rect width="800" height="600" fill="url(#harvest-sun-glow)" />

      {/* Sun */}
      <circle cx="400" cy="115" r="80"  fill="#F57C20" opacity="0.10"
              style={{ animation: "fz-shimmer 5s ease-in-out infinite" }} />
      <circle cx="400" cy="115" r="52"  fill="#F57C20" opacity="0.18" />
      <circle cx="400" cy="115" r="32"  fill="#FFB74D" opacity="0.45" />
      <circle cx="400" cy="115" r="17"  fill="#FFE082" opacity="0.85" />
      <circle cx="400" cy="115" r="8"   fill="#FFF9C4" opacity="1"    />

      {/* Rotating sun rays */}
      <g style={{ transformOrigin: "400px 115px", animation: "fz-sun-spin 22s linear infinite" }}>
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i * 30 * Math.PI) / 180;
          const x1 = 400 + Math.cos(angle) * 38;
          const y1 = 115 + Math.sin(angle) * 38;
          const x2 = 400 + Math.cos(angle) * 58;
          const y2 = 115 + Math.sin(angle) * 58;
          return (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
                  stroke="#FFB74D" strokeWidth="2" opacity="0.35" />
          );
        })}
      </g>

      {/* Field ground */}
      <rect x="0" y="450" width="800" height="150" fill="url(#harvest-field)" />
      <ellipse cx="400" cy="455" rx="500" ry="55" fill="#7a3a08" opacity="0.35" />

      {/* Wheat stalks */}
      {[
        { x: 70,  h: 90, delay: "0s",    col: "#e6a817" },
        { x: 95,  h: 80, delay: "0.25s", col: "#c8860a" },
        { x: 170, h: 95, delay: "0.5s",  col: "#e6a817" },
        { x: 200, h: 82, delay: "0.1s",  col: "#c8860a" },
        { x: 300, h: 88, delay: "0.7s",  col: "#e6a817" },
        { x: 325, h: 78, delay: "0.35s", col: "#c8860a" },
        { x: 460, h: 92, delay: "0.9s",  col: "#e6a817" },
        { x: 490, h: 80, delay: "0.15s", col: "#c8860a" },
        { x: 580, h: 90, delay: "0.6s",  col: "#e6a817" },
        { x: 610, h: 82, delay: "0.4s",  col: "#c8860a" },
        { x: 700, h: 94, delay: "0.8s",  col: "#e6a817" },
        { x: 728, h: 78, delay: "0.2s",  col: "#c8860a" },
      ].map(({ x, h, delay, col }, i) => (
        <g key={i} style={{
          transformOrigin: `${x}px 460px`,
          animation: `fz-sway ${2.1 + (i % 4) * 0.2}s ease-in-out infinite ${delay}`,
        }}>
          <path d={`M${x},460 Q${x + 3},${460 - h * 0.6} ${x},${460 - h}`}
                stroke={col} strokeWidth="2" fill="none" />
          <ellipse cx={x} cy={460 - h}
                   rx={i % 2 === 0 ? 5 : 4} ry={i % 2 === 0 ? 14 : 11}
                   fill="#F9A825"
                   transform={`rotate(${-8 + (i % 5) * 4},${x},${460 - h})`} />
        </g>
      ))}

      {/* Floating harvest dust motes */}
      {[
        { cx: 180, cy: 320, r: 2.5, delay: "0s"   },
        { cx: 320, cy: 290, r: 2,   delay: "0.7s"  },
        { cx: 470, cy: 340, r: 3,   delay: "1.4s"  },
        { cx: 610, cy: 310, r: 2,   delay: "0.4s"  },
        { cx: 740, cy: 280, r: 2.5, delay: "1.1s"  },
        { cx: 100, cy: 360, r: 2,   delay: "0.9s"  },
      ].map(({ cx, cy, r, delay }, i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="#FFE082" opacity="0.4"
                style={{ animation: `fz-mote ${3 + i * 0.5}s ease-in-out infinite ${delay}` }} />
      ))}
    </svg>
  </>
);

/* ─────────────────────────────────────────────
   SCENE 4 — Night Farm  (deep navy + fireflies)
───────────────────────────────────────────── */
const NightFarm = () => (
  <>
    <style>{`
      @keyframes fz-firefly {
        0%   { transform: translate(0px,  0px);  opacity: 0.2; }
        25%  { transform: translate(12px,-8px);  opacity: 0.9; }
        50%  { transform: translate(22px, 4px);  opacity: 0.5; }
        75%  { transform: translate(8px,  14px); opacity: 0.85;}
        100% { transform: translate(0px,  0px);  opacity: 0.2; }
      }
      @keyframes fz-moonbeam {
        0%,100% { opacity: 0.06; }
        50%     { opacity: 0.14; }
      }
    `}</style>
    <svg
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <defs>
        <linearGradient id="night-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#010810" />
          <stop offset="100%" stopColor="#04121f" />
        </linearGradient>
        <linearGradient id="night-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#041a0a" />
          <stop offset="100%" stopColor="#010810" />
        </linearGradient>
        <radialGradient id="night-moon-glow" cx="78%" cy="18%" r="18%">
          <stop offset="0%"   stopColor="#FFF9C4" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#FFF9C4" stopOpacity="0"    />
        </radialGradient>
      </defs>

      <rect width="800" height="600" fill="url(#night-sky)" />
      <rect width="800" height="600" fill="url(#night-moon-glow)" />

      {/* Stars */}
      {[
        [55,  30, 1.3, "0s"  ], [125, 18, 1.0, "0.3s"], [200, 42, 1.6, "0.7s"],
        [290, 22, 1.0, "0.1s"], [370, 14, 1.9, "0.9s"], [450, 35, 1.2, "0.4s"],
        [530, 20, 1.0, "1.1s"], [610, 30, 1.5, "0.6s"], [695, 15, 1.2, "0.2s"],
        [750, 44, 1.0, "0.8s"], [160, 60, 1.0, "0.5s"], [440, 55, 1.2, "1.3s"],
        [700, 52, 1.0, "0.7s"], [340, 75, 1.1, "0.9s"], [80,  80, 1.0, "1.5s"],
        [590, 65, 1.3, "0.2s"], [240, 88, 1.0, "1.0s"], [490, 80, 1.4, "0.4s"],
      ].map(([cx, cy, r, delay], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill={i % 5 === 0 ? "#90caf9" : "#fff"}
                style={{ animation: `fz-twinkle ${1.8 + (i % 5) * 0.3}s ease-in-out infinite ${delay}` }} />
      ))}

      {/* Crescent moon */}
      <circle cx="692" cy="105" r="45" fill="#0a1e32" />
      <circle cx="674" cy="92"  r="38" fill="#FFF9C4" opacity="0.82" />
      <circle cx="660" cy="82"  r="30" fill="#010810" />

      {/* Moonbeam shaft */}
      <polygon
        points="674,130 660,600 688,600"
        fill="#FFF9C4" opacity="0.04"
        style={{ animation: "fz-moonbeam 5s ease-in-out infinite" }}
      />

      {/* Ground */}
      <rect x="0" y="490" width="800" height="110" fill="url(#night-ground)" />
      <ellipse cx="200" cy="496" rx="260" ry="35" fill="#020d18" opacity="0.8" />
      <ellipse cx="620" cy="500" rx="240" ry="28" fill="#020d18" opacity="0.7" />

      {/* Moonlit plant silhouettes */}
      {[
        { x: 90,  delay: "0s",    sw: 2.5, h: 110 },
        { x: 115, delay: "1.0s",  sw: 2,   h: 90  },
        { x: 260, delay: "0.5s",  sw: 2,   h: 100 },
        { x: 640, delay: "0.8s",  sw: 2.5, h: 115 },
        { x: 665, delay: "1.5s",  sw: 2,   h: 92  },
        { x: 480, delay: "1.2s",  sw: 2,   h: 105 },
      ].map(({ x, delay, sw, h }, i) => (
        <g key={i} style={{
          transformOrigin: `${x}px 490px`,
          animation: `fz-sway ${4 + i * 0.3}s ease-in-out infinite ${delay}`,
        }}>
          <path d={`M${x},490 Q${x - 5},${490 - h * 0.55} ${x - 2},${490 - h}`}
                stroke="#1a4a2e" strokeWidth={sw} fill="none" />
          <ellipse cx={x - 2} cy={490 - h}
                   rx={8 + i % 3} ry={4 + i % 2}
                   fill="#1e5c38"
                   transform={`rotate(${-10 + i * 4},${x - 2},${490 - h})`} />
        </g>
      ))}

      {/* Fireflies */}
      {[
        { cx: 240, cy: 360, delay: "0s",    dur: "3.5s" },
        { cx: 360, cy: 320, delay: "0.8s",  dur: "4.2s" },
        { cx: 500, cy: 380, delay: "1.6s",  dur: "3.8s" },
        { cx: 420, cy: 340, delay: "0.4s",  dur: "5.0s" },
        { cx: 290, cy: 400, delay: "1.2s",  dur: "3.2s" },
        { cx: 560, cy: 310, delay: "2.0s",  dur: "4.5s" },
        { cx: 150, cy: 370, delay: "0.6s",  dur: "3.9s" },
        { cx: 650, cy: 350, delay: "1.8s",  dur: "4.1s" },
      ].map(({ cx, cy, delay, dur }, i) => (
        <circle key={i} cx={cx} cy={cy} r="2.8" fill="#CCFF90" opacity="0.75"
                style={{ animation: `fz-firefly ${dur} ease-in-out infinite ${delay}` }} />
      ))}
    </svg>
  </>
);

export default SceneSVG;