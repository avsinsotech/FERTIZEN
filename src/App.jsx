import { useState } from "react";
import GlobalStyles from "./components/GlobalStyles";
import Navbar     from "./components/Navbar";
import Hero       from "./components/Hero";
import {Features} from "./components/Features";
import Products   from "./components/Products";
import About      from "./components/About";
import Crops      from "./components/Crops";
import Contact    from "./components/Contact";
import Footer     from "./components/Footer";
import MarqueeBanner from "./components/MarqueeBanner";

// ── Marquee strip ──────────────────────────────────────────────────────────────
const MARQUEE_ITEMS = [
  "Vitaphos NPK", "Nutridrop Series", "Radigrow", "Kalyon",
  "Folimax", "Vitanex", "Imported Quality", "100% Water Soluble",
  "Chlorine Free", "Grow with Assurance",
];

const MARQUEE_CONTENT = {
  en: [
    "100% Water Soluble", "Chlorine Free", "Imported Quality",
    "Bio-Stimulants", "Precision Nutrition", "Eco Friendly",
    "Tested & Certified", "Made for Indian Soils",
  ],
  mr: [
    "100% पाण्यात विरघळणारे", "क्लोरीनमुक्त", "आयातित दर्जा",
    "बायो-स्टिम्युलंट", "अचूक पोषण", "पर्यावरणपूरक",
    "चाचणी व प्रमाणित", "भारतीय मातीसाठी",
  ],
  hi: [
    "100% पानी में घुलनशील", "क्लोरीन मुक्त", "आयातित गुणवत्ता",
    "बायो-स्टिम्युलेंट", "सटीक पोषण", "पर्यावरण अनुकूल",
    "परीक्षित व प्रमाणित", "भारतीय मिट्टी के लिए",
  ],
};


export default function App() {
  const [enquireProduct, setEnquireProduct] = useState("");
  const [lang, setLang] = useState("en");

  const handleEnquire = (productName) => {
    setEnquireProduct(productName);
  };

  return (
    <>
      <GlobalStyles />

      {/* ✅ ONLY ONE Navbar */}
      <Navbar lang={lang} setLang={setLang} />

      <main>
        {/* ✅ ONLY ONE Hero */}
        <Hero lang={lang} setLang={setLang} />
        <MarqueeBanner lang={lang} />

        {/* <Marquee lang={lang}/> */}
        
        <Features lang={lang}/>
        
        {/* <Stats /> */}
        <Products lang={lang} onEnquire={handleEnquire} />
       <About lang={lang} />
        <Crops lang={lang} />
        <Contact lang={lang} defaultProduct={enquireProduct} />
      </main>

      <Footer lang={lang} />
    </>
  );
}