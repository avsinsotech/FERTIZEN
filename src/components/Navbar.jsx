// import { useState, useEffect } from "react";
// import logo from "../assets/logo1.png";

// const NAV_ITEMS = [
//   { label: "Home", id: "home" },
//   {
//     label: "Products", id: "products",
//     dropdown: {
//       title: "Our Range",
//       links: ["Vitaphos 9:54:00 TE","Vitaphos 5:55:17 TE","Vitaphos 7:11:37 MgO","Nutridrop 00:49:32","Nutridrop 00:40:37","Nutridrop 8:00:47"],
//     },
//   },
//   {
//     label: "Crops", id: "crops",
//     dropdown: {
//       title: "Crop Solutions",
//       links: ["Fruits","Vegetables","Field Crops","Plantation","Spices","Floriculture"],
//     },
//   },
//   { label: "About",   id: "about"   },
//   { label: "Contact", id: "contact" },
// ];

// const NAV_LABELS = {
//   en: { home: "Home", products: "Products", crops: "Crops", about: "About", contact: "Contact", quote: "Get Quote" },
//   mr: { home: "मुख्यपृष्ठ", products: "उत्पादने", crops: "पिके", about: "आमच्याबद्दल", contact: "संपर्क", quote: "कोटेशन" },
//   hi: { home: "होम", products: "उत्पाद", crops: "फसलें", about: "हमारे बारे में", contact: "संपर्क", quote: "कोटेशन" },
// };

// const scrollTo = (id) => {
//   document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
// };

// const Navbar = ({ lang, setLang }) => {
//   const [scrolled,     setScrolled]     = useState(false);
//   const [menuOpen,     setMenuOpen]     = useState(false);
//   const [openDropdown, setOpenDropdown] = useState(null);

//   const labels = NAV_LABELS[lang] || NAV_LABELS.en;

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 60);
//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   // Close menu on resize to desktop
//   useEffect(() => {
//     const onResize = () => { if (window.innerWidth > 900) setMenuOpen(false); };
//     window.addEventListener("resize", onResize);
//     return () => window.removeEventListener("resize", onResize);
//   }, []);

//   // Lock body scroll when menu open
//   useEffect(() => {
//     document.body.style.overflow = menuOpen ? "hidden" : "";
//     return () => { document.body.style.overflow = ""; };
//   }, [menuOpen]);

//   const handleNav = (id) => {
//     scrollTo(id);
//     setMenuOpen(false);
//     setOpenDropdown(null);
//   };

//   const NAV_ITEMS_LABELED = NAV_ITEMS.map(item => ({
//     ...item,
//     label: labels[item.id] || item.label,
//   }));

//   return (
//     <>
//       <nav className={`nav-root ${scrolled ? "scrolled" : "transparent"}`}>
//         <div className="nav-inner">

//           {/* Logo */}
//           <div className="nav-logo-wrap" onClick={() => handleNav("home")} style={{ cursor: "pointer" }}>
//             <img src={logo} alt="Fertizen Logo" className="nav-logo-img" />
//           </div>

//           {/* Desktop nav links */}
//           <ul className="nav-links">
//             {NAV_ITEMS_LABELED.map((item) => (
//               <li key={item.id} className="nav-item">
//                 <button className="nav-link-btn" onClick={() => scrollTo(item.id)}>
//                   {item.label}
//                   {item.dropdown && (
//                     <svg className="nav-chevron" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
//                       <path d="M3 5l3.5 3.5L10 5"/>
//                     </svg>
//                   )}
//                 </button>
//                 {item.dropdown && (
//                   <div className="nav-dropdown">
//                     <div className="nav-dropdown-title">{item.dropdown.title}</div>
//                     <div className="nav-dropdown-grid">
//                       {item.dropdown.links.map((link) => (
//                         <button key={link} className="nav-dropdown-link" onClick={() => scrollTo(item.id)}>
//                           {link}
//                         </button>
//                       ))}
//                     </div>
//                   </div>
//                 )}
//               </li>
//             ))}
//           </ul>

//           {/* Desktop CTAs */}
//           <div className="nav-desktop-ctas">
//             <a className="nav-cta-phone" href="tel:+919067159391">
//               <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
//                 <path d="M2 2h3l1.5 3.5-1.8 1.1a8 8 0 003.7 3.7L9.5 8.5 13 10v3a1 1 0 01-1 1A11 11 0 012 3a1 1 0 011-1z"/>
//               </svg>
//               +91 90671 59391
//             </a>
//             <button className="nav-cta-primary" onClick={() => scrollTo("contact")}>
//               {labels.quote}
//               <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
//                 <path d="M2 6.5h9M7 2l4.5 4.5L7 11"/>
//               </svg>
//             </button>
//             <div className="lang-selector">
//               {[["en","EN"],["mr","मराठी"],["hi","हिंदी"]].map(([code, label]) => (
//                 <button key={code} className={`lang-btn ${lang === code ? "active" : ""}`} onClick={() => setLang(code)}>
//                   {label}
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Mobile right side — lang + hamburger */}
//           <div className="nav-mobile-right">
//             <div className="lang-selector">
//               {[["en","EN"],["mr","म"],["hi","हि"]].map(([code, label]) => (
//                 <button key={code} className={`lang-btn ${lang === code ? "active" : ""}`} onClick={() => setLang(code)}>
//                   {label}
//                 </button>
//               ))}
//             </div>
//             <button
//               className="nav-hamburger"
//               onClick={() => setMenuOpen(o => !o)}
//               aria-label="Toggle menu"
//             >
//               {menuOpen ? (
//                 <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
//                   <path d="M4 4l14 14M18 4L4 18"/>
//                 </svg>
//               ) : (
//                 <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
//                   <path d="M3 6h16M3 11h16M3 16h16"/>
//                 </svg>
//               )}
//             </button>
//           </div>

//         </div>
//       </nav>

//       {/* Mobile drawer overlay */}
//       {menuOpen && (
//         <div className="nav-mobile-overlay" onClick={() => setMenuOpen(false)} />
//       )}

//       {/* Mobile drawer */}
//       <div className={`nav-mobile-drawer ${menuOpen ? "open" : ""}`}>

//         {/* Drawer header */}
//         <div className="nav-drawer-header">
//           <img src={logo} alt="Fertizen" className="nav-logo-img" style={{ height: 52 }} />
//           <button className="nav-hamburger" onClick={() => setMenuOpen(false)}>
//             <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
//               <path d="M4 4l14 14M18 4L4 18"/>
//             </svg>
//           </button>
//         </div>

//         {/* Drawer nav items */}
//         <div className="nav-drawer-items">
//           {NAV_ITEMS_LABELED.map((item) => (
//             <div key={item.id} className="nav-drawer-item-wrap">
//               <button
//                 className="nav-drawer-link"
//                 onClick={() => {
//                   if (item.dropdown) {
//                     setOpenDropdown(openDropdown === item.id ? null : item.id);
//                   } else {
//                     handleNav(item.id);
//                   }
//                 }}
//               >
//                 {item.label}
//                 {item.dropdown && (
//                   <svg
//                     width="14" height="14" viewBox="0 0 13 13" fill="none"
//                     stroke="currentColor" strokeWidth="2" strokeLinecap="round"
//                     style={{ transition: "transform 0.2s", transform: openDropdown === item.id ? "rotate(180deg)" : "rotate(0deg)" }}
//                   >
//                     <path d="M3 5l3.5 3.5L10 5"/>
//                   </svg>
//                 )}
//               </button>

//               {item.dropdown && openDropdown === item.id && (
//                 <div className="nav-drawer-dropdown">
//                   {item.dropdown.links.map((link) => (
//                     <button key={link} className="nav-drawer-dropdown-link" onClick={() => handleNav(item.id)}>
//                       {link}
//                     </button>
//                   ))}
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>

//         {/* Drawer CTAs */}
//         <div className="nav-drawer-ctas">
//           <a className="nav-cta-phone" href="tel:+919067159391" style={{ justifyContent: "center" }}>
//             <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
//               <path d="M2 2h3l1.5 3.5-1.8 1.1a8 8 0 003.7 3.7L9.5 8.5 13 10v3a1 1 0 01-1 1A11 11 0 012 3a1 1 0 011-1z"/>
//             </svg>
//             +91 90671 59391
//           </a>
//           <button className="nav-cta-primary" style={{ justifyContent: "center" }} onClick={() => handleNav("contact")}>
//             {labels.quote}
//             <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
//               <path d="M2 6.5h9M7 2l4.5 4.5L7 11"/>
//             </svg>
//           </button>
//         </div>

//       </div>
//     </>
//   );
// };

// export default Navbar;

import { useState, useEffect } from "react";
import logo from "../assets/logo1.png";

const NAV_LABELS = {
  en: {
    home: "Home", products: "Products", crops: "Crops",
    about: "About", contact: "Contact", quote: "Get Quote",
    productsDropdown: {
      title: "Our Range",
      links: ["Vitaphos 9:54:00 TE","Vitaphos 5:55:17 TE","Vitaphos 7:11:37 MgO","Nutridrop 00:49:32","Nutridrop 00:40:37","Nutridrop 8:00:47"],
    },
    cropsDropdown: {
      title: "Crop Solutions",
      links: ["Fruits","Vegetables","Field Crops","Plantation","Spices","Floriculture"],
    },
  },
  mr: {
    home: "मुख्यपृष्ठ", products: "उत्पादने", crops: "पिके",
    about: "आमच्याबद्दल", contact: "संपर्क", quote: "कोटेशन",
    productsDropdown: {
      title: "आमची श्रेणी",
      links: ["Vitaphos 9:54:00 TE","Vitaphos 5:55:17 TE","Vitaphos 7:11:37 MgO","Nutridrop 00:49:32","Nutridrop 00:40:37","Nutridrop 8:00:47"],
    },
    cropsDropdown: {
      title: "पीक उपाय",
      links: ["फळे","भाजीपाला","शेतीपीक","लागवड","मसाले","फुलशेती"],
    },
  },
  hi: {
    home: "होम", products: "उत्पाद", crops: "फसलें",
    about: "हमारे बारे में", contact: "संपर्क", quote: "कोटेशन",
    productsDropdown: {
      title: "हमारी श्रृंखला",
      links: ["Vitaphos 9:54:00 TE","Vitaphos 5:55:17 TE","Vitaphos 7:11:37 MgO","Nutridrop 00:49:32","Nutridrop 00:40:37","Nutridrop 8:00:47"],
    },
    cropsDropdown: {
      title: "फसल समाधान",
      links: ["फल","सब्जियां","खेत की फसलें","बागान","मसाले","फूलों की खेती"],
    },
  },
};

const scrollTo = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const Navbar = ({ lang, setLang }) => {
  const [scrolled,     setScrolled]     = useState(false);
  const [menuOpen,     setMenuOpen]     = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const t = NAV_LABELS[lang] || NAV_LABELS.en;

  // Build nav items dynamically from current language
  const NAV_ITEMS = [
    { label: t.home,     id: "home"     },
    { label: t.products, id: "products", dropdown: t.productsDropdown },
    { label: t.crops,    id: "crops",    dropdown: t.cropsDropdown    },
    { label: t.about,    id: "about"    },
    { label: t.contact,  id: "contact"  },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 900) setMenuOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const handleNav = (id) => {
    scrollTo(id);
    setMenuOpen(false);
    setOpenDropdown(null);
  };

  return (
    <>
      <nav className={`nav-root ${scrolled ? "scrolled" : "transparent"}`}>
        <div className="nav-inner">

          {/* Logo */}
          <div className="nav-logo-wrap" onClick={() => handleNav("home")} style={{ cursor: "pointer" }}>
            <img src={logo} alt="Fertizen Logo" className="nav-logo-img" />
          </div>

          {/* Desktop nav links */}
          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.id} className="nav-item">
                <button className="nav-link-btn" onClick={() => scrollTo(item.id)}>
                  {item.label}
                  {item.dropdown && (
                    <svg className="nav-chevron" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M3 5l3.5 3.5L10 5"/>
                    </svg>
                  )}
                </button>
                {item.dropdown && (
                  <div className="nav-dropdown">
                    <div className="nav-dropdown-title">{item.dropdown.title}</div>
                    <div className="nav-dropdown-grid">
                      {item.dropdown.links.map((link) => (
                        <button key={link} className="nav-dropdown-link" onClick={() => scrollTo(item.id)}>
                          {link}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>

          {/* Desktop CTAs */}
          <div className="nav-desktop-ctas">
            <a className="nav-cta-phone" href="tel:+919067159391">
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M2 2h3l1.5 3.5-1.8 1.1a8 8 0 003.7 3.7L9.5 8.5 13 10v3a1 1 0 01-1 1A11 11 0 012 3a1 1 0 011-1z"/>
              </svg>
              +91 90671 59391
            </a>
            <button className="nav-cta-primary" onClick={() => scrollTo("contact")}>
              {t.quote}
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="M2 6.5h9M7 2l4.5 4.5L7 11"/>
              </svg>
            </button>
            <div className="lang-selector">
              {[["en","EN"],["mr","मराठी"],["hi","हिंदी"]].map(([code, label]) => (
                <button key={code} className={`lang-btn ${lang === code ? "active" : ""}`} onClick={() => setLang(code)}>
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile right side */}
          <div className="nav-mobile-right">
            <div className="lang-selector">
              {[["en","EN"],["mr","म"],["hi","हि"]].map(([code, label]) => (
                <button key={code} className={`lang-btn ${lang === code ? "active" : ""}`} onClick={() => setLang(code)}>
                  {label}
                </button>
              ))}
            </div>
            <button className="nav-hamburger" onClick={() => setMenuOpen(o => !o)} aria-label="Toggle menu">
              {menuOpen ? (
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <path d="M4 4l14 14M18 4L4 18"/>
                </svg>
              ) : (
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <path d="M3 6h16M3 11h16M3 16h16"/>
                </svg>
              )}
            </button>
          </div>

        </div>
      </nav>

      {/* Overlay */}
      {menuOpen && (
        <div className="nav-mobile-overlay" onClick={() => setMenuOpen(false)} />
      )}

      {/* Mobile drawer */}
      <div className={`nav-mobile-drawer ${menuOpen ? "open" : ""}`}>

        <div className="nav-drawer-header">
          <img src={logo} alt="Fertizen" className="nav-logo-img" style={{ height: 52 }} />
          <button className="nav-hamburger" onClick={() => setMenuOpen(false)}>
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <path d="M4 4l14 14M18 4L4 18"/>
            </svg>
          </button>
        </div>

        <div className="nav-drawer-items">
          {NAV_ITEMS.map((item) => (
            <div key={item.id} className="nav-drawer-item-wrap">
              <button
                className="nav-drawer-link"
                onClick={() => {
                  if (item.dropdown) {
                    setOpenDropdown(openDropdown === item.id ? null : item.id);
                  } else {
                    handleNav(item.id);
                  }
                }}
              >
                {item.label}
                {item.dropdown && (
                  <svg
                    width="14" height="14" viewBox="0 0 13 13" fill="none"
                    stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                    style={{ transition: "transform 0.2s", transform: openDropdown === item.id ? "rotate(180deg)" : "rotate(0deg)" }}
                  >
                    <path d="M3 5l3.5 3.5L10 5"/>
                  </svg>
                )}
              </button>

              {item.dropdown && openDropdown === item.id && (
                <div className="nav-drawer-dropdown">
                  {item.dropdown.links.map((link) => (
                    <button key={link} className="nav-drawer-dropdown-link" onClick={() => handleNav(item.id)}>
                      {link}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="nav-drawer-ctas">
          <a className="nav-cta-phone" href="tel:+919067159391" style={{ justifyContent: "center" }}>
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M2 2h3l1.5 3.5-1.8 1.1a8 8 0 003.7 3.7L9.5 8.5 13 10v3a1 1 0 01-1 1A11 11 0 012 3a1 1 0 011-1z"/>
            </svg>
            +91 90671 59391
          </a>
          <button className="nav-cta-primary" style={{ justifyContent: "center" }} onClick={() => handleNav("contact")}>
            {t.quote}
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <path d="M2 6.5h9M7 2l4.5 4.5L7 11"/>
            </svg>
          </button>
        </div>

      </div>
    </>
  );
};

export default Navbar;