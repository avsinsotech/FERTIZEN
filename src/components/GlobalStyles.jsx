const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Playfair+Display:wght@600;700;800&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --green:        #2d7a1f;
      --green-dark:   #1a4f12;
      --green-mid:    #3d9e2b;
      --green-light:  #eef6eb;
      --green-pale:   #f4faf2;
      --orange:       #e8670a;
      --orange-light: #fff4ec;
      --amber:        #f9d06b;
      --dark:         #141c12;
      --text:         #1e2a1b;
      --text-mid:     #4a5e45;
      --text-muted:   #7a9073;
      --border:       #d8e8d3;
      --border-light: #edf4eb;
      --white:        #ffffff;
      --off-white:    #f8fdf6;
    }

    html { scroll-behavior: smooth; font-size: 16px; }
    body {
      font-family: 'DM Sans', sans-serif;
      color: var(--text);
      background: var(--white);
      -webkit-font-smoothing: antialiased;
    }

    /* ── Navbar ── */


    /* ── Mobile right controls ── */
.nav-mobile-right {
  display: none;
  align-items: center;
  gap: 8px;
  margin-left: auto;
}

/* ── Hamburger button ── */
.nav-hamburger {
  display: flex; align-items: center; justify-content: center;
  width: 40px; height: 40px;
  background: none; border: 1.5px solid var(--border);
  border-radius: 10px; cursor: pointer;
  color: var(--text); flex-shrink: 0;
  transition: background 0.2s, border-color 0.2s;
}
.nav-hamburger:hover { background: var(--green-light); border-color: var(--green); }

/* ── Mobile overlay ── */
.nav-mobile-overlay {
  position: fixed; inset: 0;
  background: rgba(0,0,0,0.45);
  z-index: 850;
  backdrop-filter: blur(2px);
}

/* ── Mobile drawer ── */
.nav-mobile-drawer {
  position: fixed; top: 0; right: 0;
  width: min(320px, 85vw); height: 100dvh;
  background: var(--white);
  box-shadow: -8px 0 40px rgba(0,0,0,0.15);
  z-index: 900;
  display: flex; flex-direction: column;
  transform: translateX(100%);
  transition: transform 0.32s cubic-bezier(0.16, 1, 0.3, 1);
  overflow-y: auto;
}
.nav-mobile-drawer.open { transform: translateX(0); }

.nav-drawer-header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 14px 20px;
  border-bottom: 1px solid var(--border);
  flex-shrink: 0;
}

.nav-drawer-items {
  flex: 1; padding: 12px 0; overflow-y: auto;
}

.nav-drawer-item-wrap { border-bottom: 1px solid var(--border-light); }

.nav-drawer-link {
  display: flex; align-items: center; justify-content: space-between;
  width: 100%; padding: 15px 20px;
  font-family: 'DM Sans', sans-serif;
  font-size: 15px; font-weight: 500;
  color: var(--text); background: none; border: none;
  cursor: pointer; text-align: left;
  transition: color 0.15s, background 0.15s;
}
.nav-drawer-link:hover { color: var(--green); background: var(--green-light); }

.nav-drawer-dropdown {
  background: var(--off-white);
  border-top: 1px solid var(--border-light);
}
.nav-drawer-dropdown-link {
  display: block; width: 100%;
  padding: 12px 32px;
  font-family: 'DM Sans', sans-serif;
  font-size: 14px; font-weight: 400;
  color: var(--text-mid); background: none; border: none;
  cursor: pointer; text-align: left;
  border-bottom: 1px solid var(--border-light);
  transition: color 0.15s, background 0.15s;
}
.nav-drawer-dropdown-link:last-child { border-bottom: none; }
.nav-drawer-dropdown-link:hover { color: var(--green); background: var(--green-light); }

.nav-drawer-ctas {
  padding: 20px; display: flex; flex-direction: column; gap: 10px;
  border-top: 1px solid var(--border); flex-shrink: 0;
}
.nav-drawer-ctas .nav-cta-phone,
.nav-drawer-ctas .nav-cta-primary { width: 100%; }

/* ── Responsive breakpoint ── */
@media (max-width: 900px) {
  .nav-links         { display: none; }
  .nav-desktop-ctas  { display: none; }
  .nav-mobile-right  { display: flex; }

  /* Compact lang buttons in mobile top bar */
  .nav-mobile-right .lang-selector { padding: 3px 4px; }
  .nav-mobile-right .lang-btn      { padding: 4px 8px; font-size: 11px; min-height: 26px; }
}

@media (min-width: 901px) {
  .nav-mobile-right  { display: none !important; }
  .nav-desktop-ctas  { display: flex; align-items: center; gap: 4px; }
} 

    .nav-root {
      position: fixed; top: 0; left: 0; right: 0;
      z-index: 900;
      transition: background 0.3s, box-shadow 0.3s;
    }
    .nav-root.transparent {
      background: rgba(255,255,255,0.96);
      backdrop-filter: blur(16px);
      box-shadow: 0 1px 0 var(--border);
    }
    .nav-root.scrolled {
      background: rgba(255,255,255,0.98);
      backdrop-filter: blur(20px);
      box-shadow: 0 1px 0 var(--border), 0 4px 24px rgba(0,0,0,0.07);
    }
    .nav-inner {
      max-width: 1280px; margin: 0 auto;
      padding: 0 40px;
      display: flex; align-items: center;
      height: 72px; gap: 4px;
    }
    .nav-logo-wrap {
      display: flex; align-items: center; gap: 10px;
      text-decoration: none; margin-right: auto; flex-shrink: 0; cursor: pointer;
    }
    .nav-logo-icon {
      width: 42px; height: 42px; background: var(--green);
      border-radius: 11px;
      display: flex; align-items: center; justify-content: center;
    }
    .nav-logo-text { display: flex; flex-direction: column; line-height: 1; }
    .nav-logo-name {
      font-family: 'Playfair Display', serif;
      font-weight: 700; font-size: 18px;
      color: var(--green-dark); letter-spacing: -0.3px;
    }
    .nav-logo-tag {
      font-size: 10px; font-weight: 500;
      color: var(--text-muted); letter-spacing: 0.8px;
      text-transform: uppercase; margin-top: 2px;
    }
    .nav-logo-img { height: 73px; width: auto; display: block; }

    .nav-links { display: flex; align-items: center; gap: 2px; list-style: none; }
    .nav-item  { position: relative; }
    .nav-link-btn {
      display: flex; align-items: center; gap: 5px;
      padding: 8px 14px;
      font-family: 'DM Sans', sans-serif;
      font-size: 14.5px; font-weight: 500;
      color: var(--text-mid);
      background: none; border: none; cursor: pointer;
      border-radius: 8px;
      transition: color 0.2s, background 0.2s;
      white-space: nowrap;
    }
    .nav-link-btn:hover { color: var(--green); background: var(--green-light); }
    .nav-chevron { width: 13px; height: 13px; transition: transform 0.2s; opacity: 0.6; }
    .nav-item:hover .nav-chevron { transform: rotate(180deg); }

   /* ── Dropdown (FinoZen style) ── */
.nav-dropdown {
  position: absolute;
  top: calc(100% + 2px);
  left: 0;                          /* left-aligned, not centered */
  transform: translateY(-6px);
  transform-origin: top left;
  background: #ffffff;
  border: 1px solid rgba(0,0,0,0.10);
  border-radius: 6px;
  box-shadow: 0 8px 24px rgba(0,0,0,0.10);
  padding: 6px 0;
  min-width: 200px;
  opacity: 0; pointer-events: none;
  transition: opacity 0.18s cubic-bezier(0.16, 1, 0.3, 1),
              transform 0.18s cubic-bezier(0.16, 1, 0.3, 1);
  z-index: 1000;
}
.nav-item:hover .nav-dropdown {
  opacity: 1; pointer-events: all;
  transform: translateY(0);
}

/* Remove the title row entirely from JSX too, or just hide it */
.nav-dropdown-title { display: none; }

.nav-dropdown-grid {
  display: flex;
  flex-direction: column;           /* single column list */
  gap: 0;
  background: #ffffff;
}
.nav-dropdown-link {
  display: block;
  padding: 11px 20px;
  font-size: 14px; font-weight: 400;
  color: #333333;
   background: #ffffff;
  border-bottom: 1px solid rgba(0,0,0,0.06);
  border-radius: 0;
  opacity: 0; transform: translateY(4px);
  transition: color 0.15s, background 0.15s,
              opacity 0.18s cubic-bezier(0.16, 1, 0.3, 1),
              transform 0.18s cubic-bezier(0.16, 1, 0.3, 1);
}
.nav-dropdown-link:last-child { border-bottom: none; }
.nav-item:hover .nav-dropdown-link { opacity: 1; transform: translateY(0); }
.nav-item:hover .nav-dropdown-link:nth-child(1) { transition-delay: 0.03s; }
.nav-item:hover .nav-dropdown-link:nth-child(2) { transition-delay: 0.06s; }
.nav-item:hover .nav-dropdown-link:nth-child(3) { transition-delay: 0.09s; }
.nav-item:hover .nav-dropdown-link:nth-child(4) { transition-delay: 0.12s; }
.nav-item:hover .nav-dropdown-link:nth-child(5) { transition-delay: 0.15s; }
.nav-item:hover .nav-dropdown-link:nth-child(6) { transition-delay: 0.18s; }
.nav-dropdown-link:hover { color: var(--green); background: var(--green-light); }

    .nav-cta-phone {
      display: flex; align-items: center; gap: 7px;
      padding: 8px 16px;
      font-size: 13.5px; font-weight: 600;
      color: var(--green-dark);
      background: var(--green-light);
      border: 1.5px solid var(--border);
      border-radius: 50px; cursor: pointer; text-decoration: none;
      transition: background 0.2s, color 0.2s, border-color 0.2s;
      margin-left: 8px; white-space: nowrap;
    }
    .nav-cta-phone:hover { background: var(--green); color: #fff; border-color: var(--green); }
    .nav-cta-primary {
      display: flex; align-items: center; gap: 6px;
      padding: 9px 20px;
      font-size: 13.5px; font-weight: 600;
      color: #fff; background: var(--green);
      border: none; border-radius: 50px;
      cursor: pointer; text-decoration: none;
      transition: background 0.2s; margin-left: 8px; white-space: nowrap;
    }
    .nav-cta-primary:hover { background: var(--green-dark); }

    /* ── Navbar language selector ── */
    .lang-selector {
      display: flex; align-items: center; gap: 3px;
      background: var(--green-light);
      border: 1.5px solid var(--border);
      border-radius: 50px; padding: 4px 5px;
      margin-left: 10px; flex-shrink: 0;
    }
    .lang-btn {
      padding: 5px 12px;
      font-family: 'DM Sans', sans-serif;
      font-size: 12px; font-weight: 600;
      color: var(--text-muted);
      background: none; border: none; border-radius: 50px;
      cursor: pointer;
      transition: background 0.18s, color 0.18s;
      white-space: nowrap; min-height: 30px;
    }
    .lang-btn.active { background: var(--green); color: #fff; }
    .lang-btn:hover:not(.active) { color: var(--green); }

    /* ══════════════════════════════════════════════════
       HERO — WHITE BACKGROUND
    ══════════════════════════════════════════════════ */

    /* ══════════════════════════════════════════════════
   HERO — FULL-BLEED BACKGROUND SLIDESHOW
   Replace the entire HERO block in GlobalStyles.jsx
   from "/* ══ HERO — WHITE BACKGROUND" down to
   (but NOT including) "/* ── Marquee ──"
══════════════════════════════════════════════════ */

/* ── Section ── */
.hero-section {
  position: relative;
  min-height: 100vh;
  display: flex; flex-direction: column;
  align-items: stretch; overflow: hidden;
}

/* ── BG image layers ── */
@keyframes hero-zoom {
  from { transform: scale(1.06); }
  to   { transform: scale(1.00); }
}
  
.hero-bg {
  position: absolute; inset: 0; z-index: 0;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  animation: hero-zoom 6s ease forwards;
}
.hero-bg-next {
  z-index: 1;
  transition: opacity 1.2s ease;
  pointer-events: none;
}

/* ── Dark overlay — heavy on left, fades right ── */
// .hero-overlay {
//   position: absolute; inset: 0; z-index: 2; pointer-events: none;
//   background:
//     linear-gradient(
//       100deg,
//       rgba(2,8,2,0.94)  0%,
//       rgba(3,14,3,0.88) 30%,
//       rgba(4,18,4,0.72) 52%,
//       rgba(4,18,4,0.28) 72%,
//       rgba(4,18,4,0.08) 100%
//     ),
//     rgba(0,0,0,0.28);
// }

/* ── Dark overlay — lighter so background images are visible ── */
.hero-overlay {
  position: absolute; inset: 0; z-index: 2; pointer-events: none;
  background:
    linear-gradient(
      105deg,
      rgba(2, 10, 2, 0.78)  0%,
      rgba(3, 14, 3, 0.65)  30%,
      rgba(4, 18, 4, 0.42)  55%,
      rgba(4, 18, 4, 0.15)  75%,
      rgba(4, 18, 4, 0.04) 100%
    );
}

/* ── Slideshow dot indicators ── */
.hero-bg-dots {
  position: absolute; bottom: 80px; left: 50%;
  transform: translateX(-50%);
  z-index: 6;
  display: flex; align-items: center; gap: 8px;
}
.hero-bg-dot {
  width: 7px; height: 7px; border-radius: 50%;
  background: rgba(255,255,255,0.38);
  border: none; cursor: pointer; padding: 0;
  transition: background 0.3s, transform 0.3s;
}
.hero-bg-dot.active { background: #fff; transform: scale(1.45); }
.hero-bg-dot:hover:not(.active) { background: rgba(255,255,255,0.70); }

/* ── Content wrapper ── */
.hero-content {
  position: relative; z-index: 3;
  max-width: 1280px; margin: 0 auto;
  padding: 130px 40px 56px;
  width: 100%;
  display: flex; align-items: flex-start;
  justify-content: space-between; gap: 48px;
  flex: 1;
}
.hero-left  { max-width: 600px; flex: 1; }
.hero-right { flex-shrink: 0; width: 300px; position: relative; z-index: 3; }

/* ── Eyebrow ── */
.hero-eyebrow-wrap { margin-bottom: 22px; }
.hero-eyebrow {
  display: inline-flex; align-items: center; gap: 8px;
  background: rgba(0,0,0,0.35);
  border: 1px solid rgba(255,255,255,0.28);
  border-radius: 50px; padding: 7px 18px;
  backdrop-filter: blur(8px);
}
.hero-eyebrow-dot {
  width: 7px; height: 7px; border-radius: 50%;
  background: #6ee07c;
  box-shadow: 0 0 8px rgba(110,224,124,0.8);
  flex-shrink: 0;
}
.hero-eyebrow span {
  color: #fff; font-size: 13px; font-weight: 600; letter-spacing: 0.3px;
}

/* ── Headline ── */
.hero-title {
  font-family: 'Playfair Display', serif;
  font-weight: 900;
  font-size: clamp(36px, 5.2vw, 64px);
  color: #fff; line-height: 1.08;
  margin-bottom: 20px; letter-spacing: -0.8px;
  text-shadow: 0 2px 16px rgba(0,0,0,0.80), 0 1px 4px rgba(0,0,0,1);
}
.hero-title em {
  font-style: italic; color: #a5e887;
  text-shadow: 0 0 28px rgba(110,224,124,0.35), 0 2px 10px rgba(0,0,0,0.70);
}

/* ── Subtitle ── */
.hero-subtitle {
  font-size: 16.5px; font-weight: 500; line-height: 1.78;
  color: #fff;
  text-shadow: 0 1px 8px rgba(0,0,0,0.80);
  max-width: 520px; margin-bottom: 28px;
}

/* ── CTAs ── */
.hero-actions { display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 32px; }
.hero-btn-primary,
.hero-btn-dealer,
.hero-btn-ghost {
  display: inline-flex; align-items: center; gap: 8px;
  min-height: 48px;
  font-family: 'DM Sans', sans-serif; font-weight: 700;
  border-radius: 50px; cursor: pointer;
  transition: background 0.2s, transform 0.15s, border-color 0.2s, color 0.2s;
  white-space: nowrap;
}
.hero-btn-primary {
  padding: 13px 30px;
  background: var(--green); color: #fff;
  font-size: 15px; border: none;
  box-shadow: 0 6px 24px rgba(45,122,31,0.40);
}
.hero-btn-primary:hover { background: var(--green-dark); transform: translateY(-1px); }
.hero-btn-dealer {
  padding: 12px 22px;
  background: rgba(232,103,10,0.18); color: #ffc07a;
  font-size: 14.5px;
  border: 1.5px solid rgba(232,103,10,0.55);
}
.hero-btn-dealer:hover { background: rgba(232,103,10,0.32); border-color: rgba(232,103,10,0.80); }
.hero-btn-ghost {
  padding: 12px 22px;
  background: rgba(0,0,0,0.28); color: #fff;
  font-size: 14.5px;
  border: 1.5px solid rgba(255,255,255,0.40);
}
.hero-btn-ghost:hover { background: rgba(0,0,0,0.48); border-color: rgba(255,255,255,0.70); }

/* ── Stats ── */
.hero-stats { display: flex; gap: 0; flex-wrap: wrap; }
.hero-stat {
  padding: 0 28px 0 0;
  border-right: 1px solid rgba(255,255,255,0.22);
  margin-right: 28px;
}
.hero-stat:last-child { border-right: none; padding-right: 0; margin-right: 0; }
.hero-stat-num {
  font-family: 'DM Sans', sans-serif;
  font-size: 32px; font-weight: 700; color: #fff; line-height: 1;
  text-shadow: 0 2px 10px rgba(0,0,0,0.70);
}
.hero-stat-label {
  font-size: 12px; font-weight: 600;
  color: rgba(255,255,255,0.80); margin-top: 5px;
  text-shadow: 0 1px 6px rgba(0,0,0,0.60);
}

/* ── Trust bar — dark strip at bottom ── */
.hero-trust-bar {
  position: relative; z-index: 4;
  display: flex; align-items: center; justify-content: center;
  flex-wrap: wrap; gap: 0;
  background: rgba(0,0,0,0.55);
  border-top: 1px solid rgba(255,255,255,0.10);
  padding: 14px 40px 18px;
}
.hero-trust-item {
  display: flex; align-items: center; gap: 8px;
  padding: 4px 24px;
  border-right: 1px solid rgba(255,255,255,0.14);
  font-size: 12.5px; font-weight: 600; color: #fff;
  letter-spacing: 0.2px; white-space: nowrap;
}
.hero-trust-item:last-child { border-right: none; }

/* ══════════════════════════════════════════════════
   RIGHT PANEL — glass-morphism cards over the image
══════════════════════════════════════════════════ */
.hero-right-panel { display: flex; flex-direction: column; gap: 12px; width: 100%; }

/* Product card */
.hrp-product-card {
  border-radius: 16px; overflow: hidden;
  border: 1px solid rgba(255,255,255,0.18);
  background: rgba(255,255,255,0.08);
  backdrop-filter: blur(20px);
  box-shadow: 0 8px 32px rgba(0,0,0,0.30);
}
.hrp-product-header {
  background: linear-gradient(135deg, rgba(20,60,15,0.90) 0%, rgba(35,90,22,0.85) 100%);
  padding: 18px 16px;
  backdrop-filter: blur(10px);
}
.hrp-product-eyebrow {
  display: flex; align-items: center; gap: 7px;
  font-size: 10px; font-weight: 700;
  color: rgba(255,255,255,0.55);
  text-transform: uppercase; letter-spacing: 0.7px; margin-bottom: 6px;
}
.hrp-dot {
  width: 6px; height: 6px; border-radius: 50%; background: #6ee07c;
  box-shadow: 0 0 6px rgba(110,224,124,0.70); flex-shrink: 0;
}
.hrp-product-name { font-size: 14px; font-weight: 700; color: #fff; margin-bottom: 3px; }
.hrp-product-desc { font-size: 11px; color: rgba(255,255,255,0.55); margin-bottom: 14px; }
.hrp-npk-row { display: flex; gap: 8px; }
.hrp-npk-box {
  flex: 1;
  background: rgba(255,255,255,0.14);
  border: 1px solid rgba(255,255,255,0.22);
  border-radius: 8px; padding: 8px 4px; text-align: center;
}
.hrp-npk-val {
  font-family: 'DM Sans', sans-serif;
  font-size: 22px; font-weight: 700; color: #fff; line-height: 1;
}
.hrp-npk-key {
  font-size: 9px; font-weight: 700; color: rgba(255,255,255,0.50);
  margin-top: 3px; text-transform: uppercase; letter-spacing: 0.5px;
}

/* Stage card */
.hrp-stage-card {
  background: rgba(255,255,255,0.10);
  border: 1px solid rgba(255,255,255,0.18);
  border-radius: 14px; padding: 14px 16px;
  backdrop-filter: blur(20px);
  box-shadow: 0 4px 16px rgba(0,0,0,0.20);
}
.hrp-stage-title {
  font-size: 11px; font-weight: 700; color: rgba(255,255,255,0.85);
  margin-bottom: 12px; letter-spacing: 0.2px; text-transform: uppercase;
}
.hrp-stage-list  { display: flex; flex-direction: column; gap: 10px; }
.hrp-stage-row   { display: flex; flex-direction: column; gap: 5px; }
.hrp-stage-label { display: flex; align-items: center; gap: 6px; font-size: 11px; font-weight: 600; color: rgba(255,255,255,0.70); }
.hrp-stage-label.best { color: #a5e887; font-weight: 700; }
.hrp-best-badge {
  font-size: 9px; font-weight: 700;
  background: var(--green); color: #fff;
  border-radius: 50px; padding: 2px 8px; white-space: nowrap;
}
.hrp-bar-track { height: 5px; background: rgba(255,255,255,0.15); border-radius: 3px; overflow: hidden; }
.hrp-bar-fill      { height: 100%; border-radius: 3px; background: rgba(255,255,255,0.30); }
.hrp-bar-fill.best { background: #6ee07c; }

/* Dealer card */
.hrp-dealer-card {
  background: rgba(232,103,10,0.18);
  border: 1px solid rgba(232,103,10,0.40);
  border-radius: 14px; padding: 16px 16px; text-align: center;
  backdrop-filter: blur(20px);
  box-shadow: 0 4px 16px rgba(0,0,0,0.20);
}
.hrp-dealer-eyebrow { font-size: 13px; font-weight: 700; color: #ffc07a; margin-bottom: 4px; }
.hrp-dealer-sub     { font-size: 11px; color: rgba(255,200,140,0.70); margin-bottom: 12px; }
.hrp-dealer-btn {
  display: inline-block;
  background: var(--orange); border: none;
  border-radius: 50px; padding: 9px 22px;
  font-family: 'DM Sans', sans-serif; font-size: 12.5px; font-weight: 700; color: #fff;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(232,103,10,0.40);
  transition: background 0.2s, transform 0.15s;
}
.hrp-dealer-btn:hover { background: #c8570a; transform: translateY(-1px); }

/* ══════════════════════════════════════════════════
   RESPONSIVE
══════════════════════════════════════════════════ */
/* ── Hero responsive ── */
@media (max-width: 900px) {

  .hero-section {
    min-height: 100dvh;
    padding-top: 72px; /* navbar height */
  }

  .hero-content {
    flex-direction: column;
    padding: 40px 20px 24px;
    gap: 32px;
    align-items: flex-start;
    justify-content: flex-start;
  }

  /* Hide right panel card on mobile — too complex for small screens */
  .hero-right { display: none; }

  .hero-left {
    width: 100%;
    max-width: 100%;
  }

  .hero-eyebrow {
    font-size: 12px;
    padding: 7px 14px;
  }

  .hero-title {
    font-size: clamp(32px, 9vw, 52px);
    line-height: 1.15;
    margin-top: 14px;
  }

  .hero-subtitle {
    font-size: 15px;
    line-height: 1.7;
    margin-top: 14px;
    max-width: 100%;
  }

  .hero-actions {
    flex-direction: column;
    gap: 12px;
    margin-top: 24px;
    width: 100%;
  }

  .hero-btn-primary,
  .hero-btn-ghost {
    width: 100%;
    justify-content: center;
    padding: 14px 20px;
    font-size: 15px;
  }

  .hero-stats {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0;
    margin-top: 28px;
    width: 100%;
    border: 1px solid rgba(255,255,255,0.15);
    border-radius: 14px;
    overflow: hidden;
  }

  .hero-stat {
    padding: 14px 16px;
    border-right: 1px solid rgba(255,255,255,0.12);
    border-bottom: 1px solid rgba(255,255,255,0.12);
  }

  /* Last stat spans full width if odd count */
  .hero-stat:last-child:nth-child(odd) {
    grid-column: 1 / -1;
    border-right: none;
  }

  .hero-stat:nth-child(even) { border-right: none; }
  .hero-stat:nth-last-child(-n+2) { border-bottom: none; }

  .hero-stat-num   { font-size: 26px; }
  .hero-stat-label { font-size: 12px; }

  /* Dots — move above trust bar */
  .hero-bg-dots {
    bottom: 64px;
  }

  /* Trust bar — horizontal scroll on mobile */
  .hero-trust-bar {
    padding: 10px 0;
    gap: 0;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    flex-wrap: nowrap;
  }
  .hero-trust-bar::-webkit-scrollbar { display: none; }

  .hero-trust-item {
    flex-shrink: 0;
    font-size: 12px;
    padding: 8px 16px;
    white-space: nowrap;
  }
}

@media (max-width: 480px) {
  .hero-title { font-size: clamp(28px, 10vw, 40px); }

  .hero-content { padding: 32px 16px 20px; }
}

    // .hero-section {
    //   position: relative;
    //   min-height: 100vh;
    //   display: flex; flex-direction: column;
    //   align-items: stretch; overflow: hidden;
    //   background: var(--white);
    //   border-bottom: 1px solid var(--border-light);
    // }

    // /* Very subtle green tint blobs — keep visual depth without color */
    // .hero-section::before {
    //   content: "";
    //   position: absolute; inset: 0; z-index: 1; pointer-events: none;
    //   background:
    //     radial-gradient(ellipse 800px 700px at 85% 55%, rgba(45,122,31,0.06) 0%, transparent 65%),
    //     radial-gradient(ellipse 500px 400px at 5%  90%, rgba(45,122,31,0.04) 0%, transparent 60%);
    // }

    // .hero-content {
    //   position: relative; z-index: 2;
    //   max-width: 1280px; margin: 0 auto;
    //   padding: 130px 40px 56px;
    //   width: 100%;
    //   display: flex; align-items: flex-start;
    //   justify-content: space-between; gap: 48px;
    //   flex: 1;
    // }
    // .hero-left  { max-width: 600px; flex: 1; }
    // .hero-right {
    //   flex-shrink: 0; width: 300px;
    //   display: flex; flex-direction: column; gap: 0;
    //   position: relative; z-index: 2;
    // }

    // /* Eyebrow */
    // .hero-eyebrow-wrap { margin-bottom: 22px; }
    // .hero-eyebrow {
    //   display: inline-flex; align-items: center; gap: 8px;
    //   background: var(--green-light);
    //   border: 1px solid var(--border);
    //   border-radius: 50px; padding: 7px 18px;
    // }
    // .hero-eyebrow-dot {
    //   width: 7px; height: 7px; border-radius: 50%;
    //   background: var(--green); flex-shrink: 0;
    // }
    // .hero-eyebrow span {
    //   color: var(--green-dark); font-size: 13px; font-weight: 600; letter-spacing: 0.3px;
    // }

    // /* Headline — keep Playfair for brand name/em only */
    // .hero-title {
    //   font-family: 'Playfair Display', serif;
    //   font-weight: 900;
    //   font-size: clamp(36px, 5.2vw, 64px);
    //   color: var(--text); line-height: 1.1;
    //   margin-bottom: 20px; letter-spacing: -0.8px;
    // }
    // .hero-title em { font-style: italic; color: var(--green); }

    // /* Subtitle */
    // .hero-subtitle {
    //   font-size: 16.5px; font-weight: 400; line-height: 1.78;
    //   color: var(--text-mid);
    //   max-width: 520px; margin-bottom: 28px;
    // }

    // /* Cert badges */
    // .hero-cert-grid {
    //   display: grid; grid-template-columns: repeat(4, 1fr);
    //   gap: 10px; margin-bottom: 30px;
    // }
    // .hero-cert-card {
    //   display: flex; align-items: center; gap: 9px;
    //   background: var(--off-white);
    //   border: 1.5px solid var(--border-light);
    //   border-radius: 10px; padding: 10px 12px;
    //   transition: border-color 0.2s;
    // }
    // .hero-cert-card:hover { border-color: var(--green); }
    // .hero-cert-icon { font-size: 16px; flex-shrink: 0; line-height: 1; }
    // .hero-cert-top {
    //   font-size: 9px; font-weight: 700; color: var(--text-muted);
    //   text-transform: uppercase; letter-spacing: 0.6px; line-height: 1.3;
    // }
    // .hero-cert-btm { font-size: 11.5px; font-weight: 700; color: var(--text); margin-top: 1px; line-height: 1.2; }

    // /* CTAs */
    // .hero-actions { display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 32px; }
    // .hero-btn-primary,
    // .hero-btn-dealer,
    // .hero-btn-ghost {
    //   display: inline-flex; align-items: center; gap: 8px;
    //   min-height: 48px;
    //   font-family: 'DM Sans', sans-serif; font-weight: 700;
    //   border-radius: 50px; cursor: pointer;
    //   transition: background 0.2s, transform 0.15s, border-color 0.2s, color 0.2s;
    //   white-space: nowrap;
    // }
    // .hero-btn-primary {
    //   padding: 13px 30px;
    //   background: var(--green); color: #fff;
    //   font-size: 15px; border: none;
    //   box-shadow: 0 6px 24px rgba(45,122,31,0.25);
    // }
    // .hero-btn-primary:hover { background: var(--green-dark); transform: translateY(-1px); }
    // .hero-btn-dealer {
    //   padding: 12px 22px;
    //   background: var(--orange-light); color: var(--orange);
    //   font-size: 14.5px;
    //   border: 1.5px solid rgba(232,103,10,0.30);
    // }
    // .hero-btn-dealer:hover {
    //   background: #ffe0cc;
    //   border-color: rgba(232,103,10,0.60);
    // }
    // .hero-btn-ghost {
    //   padding: 12px 22px;
    //   background: var(--off-white); color: var(--text-mid);
    //   font-size: 14.5px;
    //   border: 1.5px solid var(--border);
    // }
    // .hero-btn-ghost:hover { background: var(--green-light); color: var(--green-dark); border-color: var(--green); }

    // /* Stats — DM Sans numbers, no Playfair */
    // .hero-stats { display: flex; gap: 0; flex-wrap: wrap; }
    // .hero-stat {
    //   padding: 0 28px 0 0;
    //   border-right: 1px solid var(--border);
    //   margin-right: 28px;
    // }
    // .hero-stat:last-child { border-right: none; padding-right: 0; margin-right: 0; }
    // .hero-stat-num {
    //   font-family: 'DM Sans', sans-serif;
    //   font-size: 32px; font-weight: 700; color: var(--text); line-height: 1;
    // }
    // .hero-stat-label { font-size: 12px; font-weight: 500; color: var(--text-muted); margin-top: 5px; }

    // /* Trust bar — light green strip */
    // .hero-trust-bar {
    //   position: relative; z-index: 2;
    //   display: flex; align-items: center; justify-content: center;
    //   flex-wrap: wrap; gap: 0;
    //   background: var(--green-pale);
    //   border-top: 1px solid var(--border-light);
    //   padding: 14px 40px 18px;
    // }
    // .hero-trust-item {
    //   display: flex; align-items: center; gap: 8px;
    //   padding: 4px 24px;
    //   border-right: 1px solid var(--border);
    //   font-size: 12.5px; font-weight: 600; color: var(--text-mid);
    //   letter-spacing: 0.2px; white-space: nowrap;
    // }
    // .hero-trust-item:last-child { border-right: none; }

    // /* ══════════════════════════════════════════════════
    //    RIGHT PANEL — adapts to white bg
    // ══════════════════════════════════════════════════ */
    // .hero-right-panel { display: flex; flex-direction: column; gap: 12px; width: 100%; }

    // /* Product card */
    // .hrp-product-card {
    //   border-radius: 16px; overflow: hidden;
    //   border: 1.5px solid var(--border);
    //   background: var(--white);
    //   box-shadow: 0 4px 24px rgba(45,122,31,0.10), 0 1px 4px rgba(0,0,0,0.05);
    // }
    // .hrp-product-header {
    //   background: linear-gradient(135deg, #1a4f12 0%, #2d7a1f 60%, #3d9e2b 100%);
    //   padding: 18px 16px;
    // }
    // .hrp-product-eyebrow {
    //   display: flex; align-items: center; gap: 7px;
    //   font-size: 10px; font-weight: 700;
    //   color: rgba(255,255,255,0.55);
    //   text-transform: uppercase; letter-spacing: 0.7px; margin-bottom: 6px;
    // }
    // .hrp-dot {
    //   width: 6px; height: 6px; border-radius: 50%; background: #6ee07c;
    //   box-shadow: 0 0 6px rgba(110,224,124,0.70); flex-shrink: 0;
    // }
    // .hrp-product-name { font-size: 14px; font-weight: 700; color: #fff; margin-bottom: 3px; }
    // .hrp-product-desc { font-size: 11px; color: rgba(255,255,255,0.55); margin-bottom: 14px; }
    // .hrp-npk-row { display: flex; gap: 8px; }
    // .hrp-npk-box {
    //   flex: 1;
    //   background: rgba(255,255,255,0.14);
    //   border: 1px solid rgba(255,255,255,0.22);
    //   border-radius: 8px; padding: 8px 4px; text-align: center;
    // }
    // /* NPK numbers — DM Sans, not Playfair */
    // .hrp-npk-val {
    //   font-family: 'DM Sans', sans-serif;
    //   font-size: 22px; font-weight: 700; color: #fff; line-height: 1;
    // }
    // .hrp-npk-key {
    //   font-size: 9px; font-weight: 700; color: rgba(255,255,255,0.50);
    //   margin-top: 3px; text-transform: uppercase; letter-spacing: 0.5px;
    // }

    // /* Stage card */
    // .hrp-stage-card {
    //   background: var(--white);
    //   border: 1.5px solid var(--border);
    //   border-radius: 14px; padding: 14px 16px;
    //   box-shadow: 0 2px 12px rgba(45,122,31,0.08);
    // }
    // .hrp-stage-title {
    //   font-size: 11px; font-weight: 700; color: var(--text);
    //   margin-bottom: 12px; letter-spacing: 0.2px; text-transform: uppercase;
    // }
    // .hrp-stage-list { display: flex; flex-direction: column; gap: 10px; }
    // .hrp-stage-row  { display: flex; flex-direction: column; gap: 5px; }
    // .hrp-stage-label { display: flex; align-items: center; gap: 6px; font-size: 11px; font-weight: 600; color: var(--text-mid); }
    // .hrp-stage-label.best { color: var(--green-dark); font-weight: 700; }
    // .hrp-best-badge {
    //   font-size: 9px; font-weight: 700;
    //   background: var(--green); color: #fff;
    //   border-radius: 50px; padding: 2px 8px; white-space: nowrap;
    // }
    // .hrp-bar-track { height: 5px; background: var(--border-light); border-radius: 3px; overflow: hidden; }
    // .hrp-bar-fill      { height: 100%; border-radius: 3px; background: var(--border); }
    // .hrp-bar-fill.best { background: var(--green); }

    // /* Dealer card */
    // .hrp-dealer-card {
    //   background: linear-gradient(135deg, #fff4ec 0%, #ffe8d4 100%);
    //   border: 1.5px solid rgba(232,103,10,0.25);
    //   border-radius: 14px; padding: 16px 16px; text-align: center;
    //   box-shadow: 0 4px 16px rgba(232,103,10,0.10);
    // }
    // .hrp-dealer-eyebrow { font-size: 13px; font-weight: 700; color: var(--orange); margin-bottom: 4px; }
    // .hrp-dealer-sub     { font-size: 11px; color: rgba(180,80,10,0.65); margin-bottom: 12px; }
    // .hrp-dealer-btn {
    //   display: inline-block;
    //   background: var(--orange); border: none;
    //   border-radius: 50px; padding: 9px 22px;
    //   font-family: 'DM Sans', sans-serif; font-size: 12.5px; font-weight: 700; color: #fff;
    //   cursor: pointer;
    //   box-shadow: 0 4px 14px rgba(232,103,10,0.30);
    //   transition: background 0.2s, transform 0.15s;
    // }
    // .hrp-dealer-btn:hover { background: #c8570a; transform: translateY(-1px); }

    /* ── Marquee ── */
    .marquee-root { background: var(--green-dark); overflow: hidden; padding: 14px 0; }
    .marquee-track { display: flex; gap: 0; width: max-content; animation: marquee 30s linear infinite; }
    @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
    .marquee-item { display: flex; align-items: center; gap: 12px; padding: 0 44px; font-size: 13px; font-weight: 600; color: rgba(255,255,255,0.75); letter-spacing: 1px; text-transform: uppercase; white-space: nowrap; }
    .marquee-dot { width: 5px; height: 5px; border-radius: 50%; background: #6ee07c; flex-shrink: 0; }

    /* ── Section chrome ── */
    .section-label { display: inline-flex; align-items: center; gap: 8px; background: var(--green-light); border: 1px solid var(--border); border-radius: 50px; padding: 5px 14px; font-size: 11.5px; font-weight: 700; color: var(--green); letter-spacing: 0.8px; text-transform: uppercase; margin-bottom: 14px; }
    .section-title { font-family: 'Playfair Display', serif; font-weight: 700; font-size: clamp(28px, 3.5vw, 46px); color: var(--text); line-height: 1.15; letter-spacing: -0.5px; }
    .section-title span { color: var(--green); }
    .section-body { font-size: 16px; line-height: 1.75; color: var(--text-mid); max-width: 540px; }
    .section-divider { width: 40px; height: 3px; background: var(--green); border-radius: 2px; margin: 16px 0; }

    /* ── Features ── */
    .features-section { padding: 100px 0; background: var(--white); }
    .features-inner { max-width: 1280px; margin: 0 auto; padding: 0 40px; }
    .features-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; margin-top: 56px; }
    .feature-card { background: var(--white); border: 1.5px solid var(--border-light); border-radius: 18px; padding: 32px 24px; transition: border-color 0.2s, box-shadow 0.2s; cursor: default; }
    .feature-card:hover { border-color: var(--green); box-shadow: 0 8px 32px rgba(45,122,31,0.10); }
    .feature-icon { width: 52px; height: 52px; border-radius: 14px; background: var(--green-light); display: flex; align-items: center; justify-content: center; font-size: 24px; margin-bottom: 20px; }
    .feature-title { font-size: 16px; font-weight: 600; color: var(--text); margin-bottom: 8px; }
    .feature-desc  { font-size: 13.5px; line-height: 1.65; color: var(--text-mid); }

    /* ── Stats banner — DM Sans numbers ── */
    .stats-section { background: var(--green); padding: 72px 0; }
    .stats-inner { max-width: 1280px; margin: 0 auto; padding: 0 40px; }
    .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0; }
    .stat-item { text-align: center; padding: 20px; border-right: 1px solid rgba(255,255,255,0.2); }
    .stat-item:last-child { border-right: none; }
    .stat-num {
      font-family: 'DM Sans', sans-serif;
      font-size: 48px; font-weight: 700; color: #fff; line-height: 1;
    }
    .stat-lbl  { font-size: 13px; font-weight: 500; color: rgba(255,255,255,0.65); margin-top: 8px; }

    /* ── Products ── */
    .products-section {
  background: linear-gradient(to bottom, #f9fbf8, #ffffff);
}
    .products-inner { max-width: 1280px; margin: 0 auto; padding: 0 40px; }
    .filter-row { display: flex; gap: 8px; flex-wrap: wrap; margin: 36px 0; }
    .filter-chip { padding: 8px 20px; border-radius: 50px; border: 1.5px solid var(--border); background: var(--white); font-size: 13.5px; font-weight: 500; color: var(--text-mid); cursor: pointer; transition: all 0.2s; font-family: 'DM Sans', sans-serif; }
    .filter-chip:hover, .filter-chip.active { background: var(--green); border-color: var(--green); color: #fff; }
    .products-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 28px; }
    .prod-card { background: var(--white); border: 1.5px solid var(--border-light); border-radius: 18px; overflow: hidden; cursor: pointer; transition: all 0.25s ease;, box-shadow 0.2s, transform 0.2s; }
    .prod-card:hover { border-color: var(--green); transform: translateY(-6px) scale(1.01); box-shadow: 0 20px 50px rgba(0,0,0,0.12); }
    // .prod-card-header { padding: 28px 28px 20px; position: relative;background: linear-gradient(to bottom, rgba(255,255,255,0.6), transparent); }
    
    /* ── Larger product images in cards ── */
.prod-card-header {
  padding: 20px 20px 16px;
}

/* Image container — taller and wider */
.prod-img-wrap {
  flex: 0 0 auto;
  width: 90px;
  height: 110px;
  border-radius: 12px;
  overflow: hidden;
  background: #fff;
  box-shadow: 0 4px 16px rgba(0,0,0,0.12);
  margin-top: 4px;
}

.prod-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
}
    
    .prod-type-badge { position: absolute; top: 16px; right: 16px; padding: 4px 12px; border-radius: 50px; font-size: 11px; font-weight: 700; color: #fff; }
    .prod-name { font-family: serif; font-size: 18px; font-weight: 600;line-height: 1.3; color: var(--text); margin-bottom: 6px; }
    .prod-formula { font-size: 12px; font-weight: 600; color: var(--text-muted); letter-spacing: 0.3px; }
    .prod-npk-row { display: flex; gap: 8px; margin-top: 14px; }
    .prod-npk-box {
  background: #ffffffcc;
  border: 1px solid var(--border-light);
  border-radius: 10px;
  padding: 8px 10px;
  text-align: center;
  flex: 1;
  backdrop-filter: blur(4px);
}

.prod-npk-key {
  font-size: 10px;
  font-weight: 500;
  color: var(--text-muted);
}
    /* Product card NPK numbers — DM Sans */
   .prod-npk-val {
  font-family: 'DM Sans', sans-serif;
  font-size: 17px;
  font-weight: 600;
  line-height: 1;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0;
}
    .prod-npk-key { font-size: 9px; font-weight: 600; color: var(--text-muted); margin-top: 2px; }
    .prod-card-body { padding: 0 28px 20px; }
    .prod-desc { font-size: 13.5px; line-height: 1.65; color: var(--text-mid); margin: 12px 0 14px; }
    .prod-tags { display: flex; gap: 6px; flex-wrap: wrap; }
    .prod-tag { padding: 4px 10px; background: #f1f8f2; color: #2d7a1f; border-radius: 6px; font-size: 11px; font-weight: 500; border: none; }
    .prod-card-footer { padding: 16px 28px; border-top: 1px solid rgba(0,0,0,0.06); display: flex; align-items: center; justify-content: space-between; }
    .prod-footer-label { font-size: 12px; font-weight: 500; color: var(--text-muted); }
    .prod-detail-btn { display: flex; align-items: center; gap: 5px; font-size: 13px; font-weight: 600; color: var(--green); background: none; border: none; cursor: pointer; font-family: 'DM Sans', sans-serif; transition: gap 0.2s; }
    .prod-detail-btn:hover { gap: 9px; }

    /* ── Product Modal ── */
    .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.55); z-index: 1000; display: flex; align-items: center; justify-content: center; padding: 20px; }
    .modal-box { background: var(--white); border-radius: 24px; max-width: 560px; width: 100%; max-height: 90vh; overflow-y: auto; position: relative; }
    .modal-close { position: absolute; top: 16px; right: 16px; width: 34px; height: 34px; border-radius: 50%; background: rgba(0,0,0,0.08); border: none; font-size: 16px; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: background 0.2s; }
    .modal-close:hover { background: rgba(0,0,0,0.15); }
    .modal-header { padding: 32px; border-radius: 24px 24px 0 0; }
    .modal-body { padding: 28px 32px 32px; }
    .modal-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 14px; margin-bottom: 22px; }
    .modal-info-box { background: var(--off-white); border-radius: 12px; padding: 14px; text-align: center; }
    .modal-info-label { font-size: 10.5px; font-weight: 600; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px; }
    .modal-info-val {
      font-family: 'DM Sans', sans-serif;
      font-size: 14px; font-weight: 700; color: var(--text);
    }
    .modal-apply-row { background: var(--green-light); border-radius: 12px; padding: 16px 20px; margin-bottom: 22px; display: flex; justify-content: space-between; gap: 20px; }
    .modal-apply-col .lbl { font-size: 11px; font-weight: 700; color: var(--green); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 2px; }
    .modal-apply-col .val { font-size: 15px; font-weight: 600; color: var(--text); }
    .modal-enquire-btn { width: 100%; padding: 14px; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 600; color: #fff; border: none; border-radius: 12px; cursor: pointer; transition: background 0.2s; }

    /* ── About ── */
    .about-section { padding: 100px 0; background: var(--white); }
    .about-inner { max-width: 1280px; margin: 0 auto; padding: 0 40px; display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center; }
    .about-scene-wrap { position: relative; }
    .about-scene-img { width: 100%; aspect-ratio: 4/3; object-fit: cover; border-radius: 24px; display: block; }
    .about-badge { position: absolute; bottom: -20px; left: -16px; background: var(--white); border: 1.5px solid var(--border); border-radius: 16px; padding: 16px 20px; box-shadow: 0 8px 32px rgba(0,0,0,0.10); display: flex; align-items: center; gap: 12px; }
    .about-badge-icon { width: 44px; height: 44px; border-radius: 12px; background: var(--green-light); display: flex; align-items: center; justify-content: center; font-size: 20px; }
    /* About badge number — DM Sans */
    .about-badge-num {
      font-family: 'DM Sans', sans-serif;
      font-size: 22px; font-weight: 700; color: var(--text);
    }
    .about-badge-lbl { font-size: 11.5px; color: var(--text-muted); font-weight: 500; margin-top: 2px; }
    .about-text { padding-bottom: 20px; }
    .mission-vision-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 32px; }
    .mv-card { background: var(--off-white); border: 1.5px solid var(--border-light); border-radius: 14px; padding: 22px 18px; transition: border-color 0.2s; }
    .mv-card:hover { border-color: var(--green); }
    .mv-icon { font-size: 22px; margin-bottom: 10px; }
    .mv-title { font-size: 14px; font-weight: 700; color: var(--green); margin-bottom: 6px; }
    .mv-text  { font-size: 13px; line-height: 1.65; color: var(--text-mid); }

    /* ── Crops ── */
    .crops-section { padding: 100px 0; background: var(--off-white); }
    .crops-inner   { max-width: 1280px; margin: 0 auto; padding: 0 40px; }
 
    /* Reveal animation used inside crops */
    .reveal { opacity: 0; transform: translateY(28px); transition: opacity 0.7s ease, transform 0.7s ease; }
    .reveal.visible { opacity: 1; transform: translateY(0); }
    .reveal.d1{transition-delay:0.05s} .reveal.d2{transition-delay:0.12s}
    .reveal.d3{transition-delay:0.19s} .reveal.d4{transition-delay:0.26s}
    .reveal.d5{transition-delay:0.33s} .reveal.d6{transition-delay:0.40s}
 
    /* Slider wrapper — positions arrows outside the viewport */
    .crops-slider-wrap {
      position: relative;
      display: flex;
      align-items: center;
      gap: 0;
      margin-top: 48px;
    }
 
    /* Arrow buttons */
    .crops-arrow {
      flex-shrink: 0;
      width: 44px; height: 44px;
      border-radius: 50%;
      border: 1.5px solid var(--border);
      background: var(--white);
      color: var(--text);
      display: flex; align-items: center; justify-content: center;
      cursor: pointer;
      transition: background 0.2s, border-color 0.2s, color 0.2s, transform 0.15s;
      box-shadow: 0 2px 12px rgba(0,0,0,0.08);
      z-index: 2;
    }
    .crops-arrow:hover { background: var(--green); border-color: var(--green); color: #fff; transform: scale(1.08); }
    .crops-arrow.disabled { opacity: 0.35; cursor: default; pointer-events: none; }
    .crops-arrow-prev { margin-right: 12px; }
    .crops-arrow-next { margin-left: 12px; }
 
    /* Slider viewport — clips the track */
    .crops-slider-viewport {
      flex: 1;
      overflow: hidden;
      border-radius: 16px;
      cursor: grab;
      user-select: none;
    }
    .crops-slider-viewport:active { cursor: grabbing; }
 
    /* Track — flex row of all cards */
    .crops-slider-track {
      display: flex;
      transition: transform 0.45s cubic-bezier(0.25, 0.46, 0.45, 0.94);
      will-change: transform;
    }
 
    /* Individual photo card */
    .crop-photo-card {
      position: relative;
      flex-shrink: 0;
      aspect-ratio: 3 / 4;
      overflow: hidden;
      cursor: pointer;
      padding: 0 6px;
      box-sizing: border-box;
    }
    .crop-photo-img {
      width: 100%; height: 100%;
      object-fit: cover;
      border-radius: 14px;
      display: block;
      transition: transform 0.45s ease;
      pointer-events: none;
    }
    .crop-photo-overlay {
      position: absolute;
      inset: 6px 6px 0;
      border-radius: 14px;
      background: linear-gradient(to bottom, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.65) 100%);
      transition: opacity 0.35s;
      pointer-events: none;
    }
    // .crop-photo-icon {
    //   position: absolute;
    //   top: 50%; left: 50%;
    //   transform: translate(-50%, -58%);
    //   filter: drop-shadow(0 2px 8px rgba(0,0,0,0.4));
    //   transition: transform 0.35s ease;
    //   pointer-events: none;
    // }
    .crop-photo-name {
      position: absolute;
      bottom: 16px; left: 6px; right: 6px;
      text-align: center;
      font-size: 13px; font-weight: 700;
      color: #fff; letter-spacing: 0.3px;
      text-shadow: 0 1px 6px rgba(0,0,0,0.6);
      transition: color 0.25s, letter-spacing 0.25s;
      pointer-events: none;
    }

    .crop-photo-name {
  position: absolute;
  bottom: 12px;
  left: 12px;
  color: #fff;
  font-weight: 600;
  font-size: 16px;
  z-index: 2;
}

.crop-photo-overlay {
  background: linear-gradient(to top, rgba(0,0,0,0.6), transparent);
}
    .crop-photo-card:hover .crop-photo-img    { transform: scale(1.08); }
    .crop-photo-card:hover .crop-photo-overlay { opacity: 0.75; }
    // .crop-photo-card:hover .crop-photo-icon   { transform: translate(-50%, -58%) scale(1.12); }
    .crop-photo-card:hover .crop-photo-name   { color: #a5e887; letter-spacing: 0.6px; }
 
    /* Dots */
    .crops-dots {
      display: flex; align-items: center; justify-content: center;
      gap: 8px; margin-top: 20px;
    }
    .crops-dot {
      width: 8px; height: 8px; border-radius: 50%;
      border: none; background: var(--border);
      cursor: pointer; padding: 0;
      transition: background 0.2s, width 0.3s, border-radius 0.3s;
    }
    .crops-dot.active { background: var(--green); width: 24px; border-radius: 4px; }
    .crops-dot:hover:not(.active) { background: var(--green-mid); }
 
    /* Guide panel below slider */
    .crops-guide-grid {
      display: grid; grid-template-columns: 1fr 1fr; gap: 40px;
      margin-top: 56px;
      background: var(--white);
      border: 1.5px solid var(--border-light);
      border-radius: 24px; padding: 40px;
    }
    .crops-guide-label {
      font-size: 11.5px; font-weight: 700; color: var(--green);
      text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 8px;
    }
    .crops-guide-heading {
      font-family: 'Playfair Display', serif; font-size: 22px; font-weight: 700;
      color: var(--text); margin-bottom: 20px;
    }
    .crops-method-card {
      display: flex; align-items: center; gap: 16px;
      background: var(--green-pale); border: 1.5px solid var(--border-light);
      border-radius: 14px; padding: 18px 20px; margin-bottom: 12px;
      transition: border-color 0.2s;
    }
    .crops-method-card:hover { border-color: var(--green); }
    .crops-method-title { font-size: 15px; font-weight: 700; color: var(--text); margin-bottom: 3px; }
    .crops-method-sub   { font-size: 13px; color: var(--text-muted); }
    .crops-stage-row {
      display: flex; align-items: center; gap: 12px;
      padding: 10px 0; border-bottom: 1px solid var(--border-light);
    }
    .crops-stage-row:last-child { border-bottom: none; }
    .crops-stage-dot    { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
    .crops-stage-name   { font-size: 13px; font-weight: 600; color: var(--text); min-width: 140px; }
    .crops-stage-product{ font-size: 12px; color: var(--text-muted); }
 
    @media (max-width: 768px) {
      .crops-guide-grid { grid-template-columns: 1fr; gap: 32px; padding: 24px 20px; }
      .crops-arrow { width: 36px; height: 36px; }
    }
 
    /* ── Contact ── */
    .contact-section { padding: 100px 0; background: var(--off-white); }
    .contact-inner { max-width: 1280px; margin: 0 auto; padding: 0 40px; display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: start; }
    .contact-form-card { background: var(--white); border: 1.5px solid var(--border); border-radius: 24px; padding: 44px; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .form-group { display: flex; flex-direction: column; gap: 6px; margin-bottom: 16px; }
    .form-label { font-size: 13px; font-weight: 600; color: var(--text); }
    .form-input { padding: 12px 16px; border: 1.5px solid var(--border); border-radius: 10px; font-family: 'DM Sans', sans-serif; font-size: 14.5px; color: var(--text); background: var(--white); outline: none; transition: border-color 0.2s, box-shadow 0.2s; }
    .form-input:focus { border-color: var(--green); box-shadow: 0 0 0 3px rgba(45,122,31,0.10); }
    .form-input::placeholder { color: var(--text-muted); }
    textarea.form-input { resize: vertical; min-height: 110px; }
    .form-submit { width: 100%; padding: 14px; background: var(--green); color: #fff; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 600; border: none; border-radius: 10px; cursor: pointer; transition: background 0.2s; margin-top: 4px; }
    .form-submit:hover { background: var(--green-dark); }
    .contact-info-card { display: flex; align-items: flex-start; gap: 16px; padding: 20px; background: var(--white); border: 1.5px solid var(--border-light); border-radius: 14px; margin-bottom: 14px; transition: border-color 0.2s; }
    .contact-info-card:hover { border-color: var(--green); }
    .contact-info-icon { width: 44px; height: 44px; border-radius: 12px; background: var(--green-light); display: flex; align-items: center; justify-content: center; font-size: 18px; flex-shrink: 0; }
    .contact-info-label { font-size: 11.5px; font-weight: 600; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px; }
    .contact-info-value { font-size: 15px; font-weight: 500; color: var(--text); margin-top: 3px; line-height: 1.5; }

    /* ── Footer ── */
    // .footer-root { background: var(--dark); padding: 64px 0 32px; }
    // .footer-inner { max-width: 1280px; margin: 0 auto; padding: 0 40px; }
    // .footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 48px; margin-bottom: 48px; }
    // .footer-brand-desc { font-size: 14px; line-height: 1.7; color: rgba(255,255,255,0.45); margin-top: 14px; max-width: 260px; }
    // .footer-col-title { font-size: 11.5px; font-weight: 700; color: rgba(255,255,255,0.4); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 16px; }
    // .footer-link { display: block; font-size: 14px; color: rgba(255,255,255,0.55); text-decoration: none; margin-bottom: 10px; transition: color 0.2s; cursor: pointer; background: none; border: none; text-align: left; width: 100%; font-family: 'DM Sans', sans-serif; }
    // .footer-link:hover { color: #fff; }
    // .footer-social { display: flex; gap: 10px; margin-top: 20px; }
    // .footer-social-btn { width: 36px; height: 36px; border-radius: 8px; background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: center; cursor: pointer; font-size: 13px; font-weight: 700; color: rgba(255,255,255,0.55); transition: background 0.2s, color 0.2s; }
    // .footer-social-btn:hover { background: var(--green); color: #fff; border-color: var(--green); }
    // .footer-bottom { border-top: 1px solid rgba(255, 255, 255, 0.08); padding-top: 24px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; }
    // .footer-copy { font-size: 13px; color: rgba(255,255,255,0.3); }
    // .footer-bottom-links { display: flex; gap: 20px; }
    // .footer-bottom-link { font-size: 13px; color: rgba(255,255,255,0.3); text-decoration: none; cursor: pointer; transition: color 0.2s; }
    // .footer-bottom-link:hover { color: rgba(255,255,255,0.7); }

//     /* ── Footer Root ── */
// .footer-root {
//   background: #071a0f;
//   padding: 60px 0 30px;
//   border-top: 1px solid rgba(255,255,255,0.05);
// }

// /* Container */
// .footer-inner {
//   max-width: 1200px;
//   margin: 0 auto;
//   padding: 0 24px;
// }

// /* Grid Layout */
// .footer-grid {
//   display: grid;
//   grid-template-columns: 1.6fr 1fr 1fr 1fr;
//   gap: 48px;
//   margin-bottom: 40px;
// }

// /* Logo */
// .footer-logo {
//   width: 130px;
//   margin-bottom: 12px;
// }

// /* Description */
// .footer-brand-desc {
//   font-size: 13px;
//   line-height: 1.7;
//   color: rgba(255,255,255,0.55);
//   max-width: 260px;
// }

// /* Section Titles */
// .footer-col-title {
//   font-size: 11px;
//   font-weight: 700;
//   text-transform: uppercase;
//   color: rgba(255,255,255,0.4);
//   letter-spacing: 1px;
//   margin-bottom: 18px;
// }

// /* Links */
// .footer-link {
//   display: block;
//   font-size: 13.5px;
//   color: rgba(255,255,255,0.6);
//   margin-bottom: 10px;
//   text-decoration: none;
//   transition: all 0.25s ease;
//   cursor: pointer;
// }

// .footer-link:hover {
//   color: #22c55e;
//   transform: translateX(4px);
// }

// /* Social Icons */
// .footer-social {
//   display: flex;
//   gap: 12px;
//   margin-top: 20px;
// }

// .footer-social-btn {
//   width: 34px;
//   height: 34px;
//   border-radius: 8px;
//   background: rgba(255,255,255,0.06);
//   border: 1px solid rgba(255,255,255,0.08);
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   font-size: 12px;
//   color: rgba(255,255,255,0.6);
//   cursor: pointer;
//   transition: all 0.25s ease;
// }

// .footer-social-btn:hover {
//   background: #22c55e;
//   color: #fff;
//   border-color: #22c55e;
// }

// /* Bottom Section */
// .footer-bottom {
//   border-top: 1px solid rgba(255,255,255,0.06);
//   padding-top: 20px;
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   flex-wrap: wrap;
//   gap: 12px;
// }

// /* Copyright */
// .footer-copy {
//   font-size: 12.5px;
//   color: rgba(255,255,255,0.35);
// }

// /* Bottom Links */
// .footer-bottom-links {
//   display: flex;
//   gap: 20px;
// }

// .footer-bottom-link {
//   font-size: 12.5px;
//   color: rgba(255,255,255,0.35);
//   text-decoration: none;
//   transition: color 0.2s ease;
//   cursor: pointer;
// }

// .footer-bottom-link:hover {
//   color: #ffffff;
// }

// /* ── Responsive ── */
// @media (max-width: 992px) {
//   .footer-grid {
//     grid-template-columns: 1fr 1fr;
//     gap: 32px;
//   }
// }

// @media (max-width: 600px) {
//   .footer-grid {
//     grid-template-columns: 1fr;
//   }

//   .footer-bottom {
//     flex-direction: column;
//     align-items: flex-start;
//   }

//   .footer-bottom-links {
//     flex-wrap: wrap;
//   }
// }

/* ═══════════════════════════════════════════════════════════
   FOOTER — replace the entire footer block in GlobalStyles.jsx
   ═══════════════════════════════════════════════════════════ */

/* ── Dealer strip ── */
.footer-dealer-strip {
  background: linear-gradient(90deg, #1a4f12 0%, #2d7a1f 60%, #3d9e2b 100%);
  border-bottom: 1px solid rgba(255,255,255,0.08);
}
.footer-dealer-strip-inner {
  max-width: 1280px; margin: 0 auto;
  padding: 28px 40px;
  display: flex; align-items: center;
  justify-content: space-between; gap: 24px;
  flex-wrap: wrap;
}
.footer-strip-title {
  font-family: 'Playfair Display', serif;
  font-size: 20px; font-weight: 700; color: #fff;
  margin-bottom: 4px; letter-spacing: -0.2px;
}
.footer-strip-sub {
  font-size: 13.5px; color: rgba(255,255,255,0.70);
}
.footer-strip-btn {
  flex-shrink: 0;
  padding: 12px 28px;
  background: #fff; color: var(--green-dark);
  font-family: 'DM Sans', sans-serif;
  font-size: 14px; font-weight: 700;
  border: none; border-radius: 50px;
  cursor: pointer;
  transition: background 0.2s, transform 0.15s;
  white-space: nowrap;
}
.footer-strip-btn:hover { background: #e8f5e3; transform: translateY(-1px); }

/* ── Footer root ── */
.footer-root {
  background: var(--dark);
  border-top: 1px solid rgba(255,255,255,0.05);
}
.footer-inner {
  max-width: 1280px; margin: 0 auto;
  padding: 60px 40px 32px;
}

/* ── Grid ── */
.footer-grid {
  display: grid;
  grid-template-columns: 1.8fr 1fr 1fr 1.2fr;
  gap: 52px;
  margin-bottom: 52px;
}

/* ── Brand column ── */
.footer-brand-col { padding-right: 16px; }
.footer-logo {
  height: 52px; width: auto;
  display: block; margin-bottom: 20px;
  /* Keep logo visible on dark background */
  filter: brightness(1.1);
}
.footer-brand-desc {
  font-size: 13.5px; line-height: 1.75;
  color: rgba(255,255,255,0.50);
  margin-bottom: 18px;
}

/* Trust chips */
.footer-trust-chips {
  display: flex; flex-wrap: wrap; gap: 8px;
  margin-bottom: 22px;
}
.footer-chip {
  display: inline-flex; align-items: center; gap: 5px;
  padding: 4px 11px;
  background: rgba(45,122,31,0.20);
  border: 1px solid rgba(45,122,31,0.35);
  border-radius: 50px;
  font-size: 11.5px; font-weight: 600;
  color: #a5e887;
}

/* Social icons */
.footer-social { display: flex; gap: 10px; }
.footer-social-btn {
  width: 36px; height: 36px;
  border-radius: 9px;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.10);
  display: flex; align-items: center; justify-content: center;
  color: rgba(255,255,255,0.50);
  text-decoration: none;
  transition: background 0.2s, color 0.2s, border-color 0.2s, transform 0.15s;
}
.footer-social-btn:hover {
  background: var(--green);
  color: #fff;
  border-color: var(--green);
  transform: translateY(-2px);
}

/* ── Column titles ── */
.footer-col-title {
  font-size: 10.5px; font-weight: 700;
  text-transform: uppercase; letter-spacing: 1.2px;
  color: rgba(255,255,255,0.35);
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(255,255,255,0.06);
}

/* ── Links — NO browser button styling ── */
.footer-link {
  display: block;
  background: none; border: none; outline: none;
  padding: 0; margin-bottom: 12px;
  font-family: 'DM Sans', sans-serif;
  font-size: 13.5px; font-weight: 400;
  color: rgba(255,255,255,0.55);
  text-align: left; cursor: pointer;
  transition: color 0.2s, padding-left 0.2s;
  text-decoration: none;
  width: auto;
}
.footer-link:hover {
  color: #fff;
  padding-left: 4px;
}
.footer-link:last-of-type { margin-bottom: 0; }

/* ── Address card ── */
.footer-address {
  margin-top: 24px;
  padding: 16px 18px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 12px;
}
.footer-address-label {
  font-size: 10px; font-weight: 700;
  text-transform: uppercase; letter-spacing: 1px;
  color: rgba(255,255,255,0.35);
  margin-bottom: 8px;
}
.footer-address-text {
  font-size: 12.5px; line-height: 1.75;
  color: rgba(255,255,255,0.55);
  margin-bottom: 10px;
}
.footer-phone {
  display: inline-flex; align-items: center; gap: 6px;
  font-size: 13px; font-weight: 600;
  color: #6ee07c;
  text-decoration: none;
  transition: color 0.2s;
}
.footer-phone:hover { color: #a5e887; }

/* ── Bottom bar ── */
.footer-bottom {
  border-top: 1px solid rgba(255,255,255,0.07);
  padding-top: 24px;
  display: flex; align-items: center;
  justify-content: space-between;
  flex-wrap: wrap; gap: 12px;
}
.footer-copy {
  font-size: 12.5px;
  color: rgba(255,255,255,0.28);
}
.footer-bottom-links { display: flex; gap: 24px; }
.footer-bottom-link {
  font-size: 12.5px;
  color: rgba(255,255,255,0.30);
  text-decoration: none;
  transition: color 0.2s;
}
.footer-bottom-link:hover { color: rgba(255,255,255,0.75); }

/* ── Responsive ── */
@media (max-width: 1100px) {
  .footer-grid { grid-template-columns: 1fr 1fr; gap: 40px; }
}
@media (max-width: 768px) {
  .footer-dealer-strip-inner { padding: 22px 20px; flex-direction: column; align-items: flex-start; }
  .footer-strip-btn { width: 100%; text-align: center; }
  .footer-inner { padding: 48px 20px 28px; }
  .footer-grid { grid-template-columns: 1fr; gap: 32px; }
  .footer-brand-col { padding-right: 0; }
  .footer-bottom { flex-direction: column; align-items: flex-start; }
  .footer-bottom-links { flex-wrap: wrap; gap: 16px; }
}



    /* ── Toast ── */
    .toast { position: fixed; bottom: 28px; right: 28px; z-index: 2000; background: var(--green-dark); color: #fff; padding: 14px 22px; border-radius: 12px; font-size: 14px; font-weight: 600; box-shadow: 0 8px 28px rgba(0,0,0,0.20); display: flex; align-items: center; gap: 10px; }

    /* ══════════════════════════════════════════════════
       Responsive
    ══════════════════════════════════════════════════ */
    @media (max-width: 1100px) {
      .hero-right     { display: none; }
      .hero-content   { padding: 130px 40px 60px; }
      .hero-left      { max-width: 100%; }
      .hero-cert-grid { grid-template-columns: repeat(2, 1fr); }
      .features-grid  { grid-template-columns: repeat(2, 1fr); }
      .about-inner    { grid-template-columns: 1fr; gap: 48px; }
      .contact-inner  { grid-template-columns: 1fr; gap: 48px; }
      .footer-grid    { grid-template-columns: 1fr 1fr; gap: 36px; }
      .stats-grid     { grid-template-columns: repeat(2, 1fr); }
    }
    @media (max-width: 768px) {
      .nav-links, .nav-cta-phone { display: none; }
      .lang-selector  { margin-left: 6px; }
      .lang-btn       { font-size: 11px; padding: 4px 8px; }
      .nav-inner      { padding: 0 20px; }
      .hero-content   { padding: 108px 20px 48px; gap: 0; }
      .hero-title     { font-size: clamp(28px, 7.5vw, 40px); letter-spacing: -0.5px; margin-bottom: 16px; }
      .hero-subtitle  { font-size: 15px; margin-bottom: 20px; }
      .hero-cert-grid { grid-template-columns: repeat(2, 1fr); gap: 8px; margin-bottom: 22px; }
      .hero-cert-card { padding: 8px 10px; gap: 6px; }
      .hero-actions   { flex-direction: column; gap: 10px; margin-bottom: 22px; }
      .hero-btn-primary,
      .hero-btn-dealer,
      .hero-btn-ghost { width: 100%; justify-content: center; font-size: 15px; min-height: 50px; }
      .hero-stats     { display: grid; grid-template-columns: 1fr 1fr; gap: 18px 0; }
      .hero-stat      { border-right: none; margin-right: 0; padding-right: 0; }
      .hero-stat:nth-child(odd) { border-right: 1px solid var(--border); padding-right: 16px; }
      .hero-stat-num  { font-size: 24px; }
      .hero-trust-bar { padding: 12px 16px 16px; }
      .hero-trust-item { padding: 4px 14px; font-size: 11px; border-right: none; }
      .hero-trust-item:not(:last-child) { border-right: 1px solid var(--border); }
      .features-inner, .products-inner, .about-inner, .contact-inner,
      .crops-inner, .stats-inner, .footer-inner { padding: 0 20px; }
      .footer-grid    { grid-template-columns: 1fr; gap: 28px; }
      .form-row       { grid-template-columns: 1fr; }
      .contact-form-card { padding: 28px 20px; }
      .about-badge    { left: 10px; bottom: 10px; }
      .modal-grid     { grid-template-columns: 1fr 1fr; }
      .features-grid  { grid-template-columns: 1fr; }
    }
    @media (max-width: 360px) {
      .hero-title     { font-size: 26px; }
      .hero-subtitle  { font-size: 14px; }
      .hero-cert-grid { grid-template-columns: 1fr 1fr; gap: 6px; }
      .lang-btn       { font-size: 10px; padding: 3px 7px; }
    }
  `}</style>
);

export default GlobalStyles;