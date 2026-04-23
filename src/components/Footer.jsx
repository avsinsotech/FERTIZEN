import logo from "../assets/logo1.png";

const scrollTo = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

// ── Translations ──────────────────────────────────────────────────────────────
const FOOTER_UI = {
  en: {
    dealerTitle: "Become a FERTIZEN Dealer",
    dealerSub: "Join our growing network of authorised distributors across Maharashtra",
    dealerBtn: "Enquire Now →",
    brandDesc: "Science-backed, drip-compatible fertilizers engineered for Maharashtra's crops. Imported European quality, farmer-first approach.",
    chips: ["European Quality", "Drip Compatible", "Eco-Friendly"],
    productsTitle: "Products",
    products: ["Vitaphos Series", "Nutridrop Series", "Radigrow", "Kalyon", "Folimax", "Vitanex"],
    companyTitle: "Company",
    company: [
      { label: "About Us",       id: "about"    },
      { label: "Our Mission",    id: "about"    },
      { label: "Crop Solutions", id: "crops"    },
      { label: "Products",       id: "products" },
      { label: "Contact Us",     id: "contact"  },
    ],
    supportTitle: "Support",
    support: ["Application Guide", "Crop Stage Guide", "Download Brochure", "Dealer Enquiry", "FAQs"],
    addressLabel: "📍 Registered Office",
    addressText: "GAT No-1331, Shri Shanti Society,\nPawar Mala, Vadki, Haveli,\nPune – 412308, Maharashtra",
    copy: "© 2026 Fertizen Agro Pvt. Ltd. All rights reserved.",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    dealerLogin: "Dealer Login",
  },
  mr: {
    dealerTitle: "FERTIZEN डीलर व्हा",
    dealerSub: "महाराष्ट्रभर आमच्या अधिकृत वितरकांच्या वाढत्या नेटवर्कमध्ये सामील व्हा",
    dealerBtn: "चौकशी करा →",
    brandDesc: "महाराष्ट्राच्या पिकांसाठी तयार केलेली विज्ञान-आधारित, ड्रिप-संगत खते. आयातित युरोपियन दर्जा, शेतकरी-प्रथम दृष्टिकोन.",
    chips: ["युरोपियन दर्जा", "ड्रिप संगत", "पर्यावरणपूरक"],
    productsTitle: "उत्पादने",
    products: ["Vitaphos Series", "Nutridrop Series", "Radigrow", "Kalyon", "Folimax", "Vitanex"],
    companyTitle: "कंपनी",
    company: [
      { label: "आमच्याबद्दल",    id: "about"    },
      { label: "आमचे ध्येय",     id: "about"    },
      { label: "पीक उपाय",       id: "crops"    },
      { label: "उत्पादने",       id: "products" },
      { label: "संपर्क करा",     id: "contact"  },
    ],
    supportTitle: "सहाय्य",
    support: ["वापर मार्गदर्शिका", "पीक टप्पा मार्गदर्शिका", "माहितीपत्रक डाउनलोड", "डीलर चौकशी", "वारंवार विचारले प्रश्न"],
    addressLabel: "📍 नोंदणीकृत कार्यालय",
    addressText: "GAT No-1331, श्री शांती सोसायटी,\nपवार माळ, वाडकी, हवेली,\nपुणे – 412308, महाराष्ट्र",
    copy: "© 2026 Fertizen Agro Pvt. Ltd. सर्व हक्क राखीव.",
    privacy: "गोपनीयता धोरण",
    terms: "सेवा अटी",
    dealerLogin: "डीलर लॉगिन",
  },
  hi: {
    dealerTitle: "FERTIZEN डीलर बनें",
    dealerSub: "महाराष्ट्र भर में हमारे अधिकृत वितरकों के बढ़ते नेटवर्क में शामिल हों",
    dealerBtn: "पूछताछ करें →",
    brandDesc: "महाराष्ट्र की फसलों के लिए तैयार विज्ञान-समर्थित, ड्रिप-संगत उर्वरक। आयातित यूरोपीय गुणवत्ता, किसान-प्रथम दृष्टिकोण।",
    chips: ["यूरोपीय गुणवत्ता", "ड्रिप संगत", "पर्यावरण अनुकूल"],
    productsTitle: "उत्पाद",
    products: ["Vitaphos Series", "Nutridrop Series", "Radigrow", "Kalyon", "Folimax", "Vitanex"],
    companyTitle: "कंपनी",
    company: [
      { label: "हमारे बारे में",  id: "about"    },
      { label: "हमारा मिशन",     id: "about"    },
      { label: "फसल समाधान",     id: "crops"    },
      { label: "उत्पाद",         id: "products" },
      { label: "संपर्क करें",    id: "contact"  },
    ],
    supportTitle: "सहायता",
    support: ["अनुप्रयोग मार्गदर्शिका", "फसल चरण मार्गदर्शिका", "ब्रोशर डाउनलोड", "डीलर पूछताछ", "अक्सर पूछे जाने वाले प्रश्न"],
    addressLabel: "📍 पंजीकृत कार्यालय",
    addressText: "GAT No-1331, श्री शांति सोसायटी,\nपवार माला, वाडकी, हवेली,\nपुणे – 412308, महाराष्ट्र",
    copy: "© 2026 Fertizen Agro Pvt. Ltd. सर्वाधिकार सुरक्षित।",
    privacy: "गोपनीयता नीति",
    terms: "सेवा की शर्तें",
    dealerLogin: "डीलर लॉगिन",
  },
};

const SOCIAL = [
  {
    label: "YouTube", href: "https://youtube.com",
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 00.5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 002.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 002.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8zM9.75 15.5v-7l6.25 3.5-6.25 3.5z"/></svg>,
  },
  {
    label: "Facebook", href: "https://facebook.com",
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.41 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.95.93-1.95 1.88v2.27h3.32l-.53 3.5h-2.79V24C19.61 23.1 24 18.1 24 12.07z"/></svg>,
  },
  {
    label: "Instagram", href: "https://www.instagram.com/fertizen.agro?igsh=MW8wZGV5YW9hM3BlYQ==",
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85 0 3.2-.01 3.58-.07 4.85-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07-3.2 0-3.58-.01-4.85-.07-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12c0-3.2.01-3.58.07-4.85C2.38 3.86 3.9 2.31 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.7.07 7.05.01 8.33 0 8.74 0 12c0 3.26.01 3.67.07 4.95.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24c3.26 0 3.67-.01 4.95-.07 4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95 0-3.26-.01-3.67-.07-4.95-.2-4.35-2.62-6.78-6.98-6.98C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 100 12.32A6.16 6.16 0 0012 5.84zM12 16a4 4 0 110-8 4 4 0 010 8zm6.4-11.85a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z"/></svg>,
  },
  {
    label: "WhatsApp", href: "https://wa.me/919067159391",
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.18.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.92-2.19-.24-.57-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.47s1.06 2.87 1.21 3.07c.15.2 2.1 3.2 5.07 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.28.18-1.41-.07-.12-.27-.2-.57-.35zm-5.43 7.42h-.01a9.87 9.87 0 01-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37A9.86 9.86 0 012.1 12.04C2.1 6.53 6.55 2.08 12.06 2.08a9.83 9.83 0 016.97 2.89 9.83 9.83 0 012.88 6.98c-.01 5.5-4.46 9.85-9.97 9.85zm8.49-18.35A11.82 11.82 0 0012.04 0C5.43 0 .07 5.36.07 11.96a11.9 11.9 0 001.6 5.99L0 24l6.22-1.63a11.94 11.94 0 005.82 1.49h.01c6.6 0 11.96-5.36 11.96-11.97 0-3.2-1.25-6.2-3.49-8.46l.01.01z"/></svg>,
  },
];

const Footer = ({ lang = "en" }) => {
  const t = FOOTER_UI[lang] || FOOTER_UI.en;

  return (
    <footer className="footer-root">

      {/* ── Dealer CTA strip ── */}
      <div className="footer-dealer-strip">
        <div className="footer-dealer-strip-inner">
          <div>
            <div className="footer-strip-title">{t.dealerTitle}</div>
            <div className="footer-strip-sub">{t.dealerSub}</div>
          </div>
          <button className="footer-strip-btn" onClick={() => scrollTo("contact")}>
            {t.dealerBtn}
          </button>
        </div>
      </div>

      <div className="footer-inner">
        <div className="footer-grid">

          {/* ── Brand ── */}
          <div className="footer-brand-col">
            <img src={logo} alt="Fertizen Logo" className="footer-logo" />
            <p className="footer-brand-desc">{t.brandDesc}</p>
            <div className="footer-trust-chips">
              {t.chips.map(chip => (
                <span key={chip} className="footer-chip">{chip}</span>
              ))}
            </div>
            <div className="footer-social">
              {SOCIAL.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer"
                   className="footer-social-btn" aria-label={s.label}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* ── Products ── */}
          <div>
            <div className="footer-col-title">{t.productsTitle}</div>
            {t.products.map(item => (
              <button key={item} className="footer-link" onClick={() => scrollTo("products")}>
                {item}
              </button>
            ))}
          </div>

          {/* ── Company ── */}
          <div>
            <div className="footer-col-title">{t.companyTitle}</div>
            {t.company.map(item => (
              <button key={item.label} className="footer-link" onClick={() => scrollTo(item.id)}>
                {item.label}
              </button>
            ))}
          </div>

          {/* ── Support ── */}
          <div>
            <div className="footer-col-title">{t.supportTitle}</div>
            {t.support.map(item => (
              <button key={item} className="footer-link" onClick={() => scrollTo("contact")}>
                {item}
              </button>
            ))}
            <div className="footer-address">
              <div className="footer-address-label">{t.addressLabel}</div>
              <div className="footer-address-text" style={{ whiteSpace: "pre-line" }}>
                {t.addressText}
              </div>
              <a href="tel:+919067159391" className="footer-phone">
                +91 90671 59391
              </a>
            </div>
          </div>

        </div>

        {/* ── Bottom bar ── */}
        <div className="footer-bottom">
          <div className="footer-copy">{t.copy}</div>
          <div className="footer-bottom-links">
            <a className="footer-bottom-link" href="#">{t.privacy}</a>
            <a className="footer-bottom-link" href="#">{t.terms}</a>
            <button
              className="footer-bottom-link"
              onClick={() => scrollTo("contact")}
              style={{ background: "none", border: "none", cursor: "pointer", padding: 0, font: "inherit" }}
            >
              {t.dealerLogin}
            </button>
          </div>
        </div>
      </div>

    </footer>
  );
};

export default Footer;