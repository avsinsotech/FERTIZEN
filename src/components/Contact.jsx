import { useState } from "react";

// ── Translations ──────────────────────────────────────────────────────────────
const CONTACT_UI = {
  en: {
    sectionLabel: "Enquiry",
    title: "Ready to",
    titleEm: "Grow Better?",
    body: "Our agronomists will recommend the right product for your crop, soil, and growth stage.",
    fields: {
      fullName: "Full Name *", fullNamePh: "Your name",
      phone: "Phone Number *", phonePh: "+91 XXXXX XXXXX",
      email: "Email Address", emailPh: "your@email.com",
      crop: "Crop Type *", cropPh: "Select your crop…",
      product: "Product of Interest", productPh: "Select a product…",
      message: "Message (optional)", messagePh: "Tell us about your farm area, current issues, or anything else…",
      submit: "Send Enquiry →",
    },
    errors: {
      name: "Name is required",
      phone: "Phone is required",
      crop: "Please select a crop",
    },
    success: {
      title: "Enquiry Received!",
      body: (name, phone) => `Thank you, ${name}! Our team will contact you at ${phone} within 24 hours.`,
      again: "Submit Another Enquiry",
    },
    info: {
      title: "Contact Information",
      sub: "Reach us directly or visit our Pune office.",
      hours: "Mon – Sat · 9am to 6pm",
      callTitle: "Call Us Directly",
    },
    crops: [
      "Tomato","Mango","Grapes","Citrus","Chilli","Potato",
      "Onion","Sugarcane","Paddy","Sunflower","Soybean","Banana",
      "Strawberry","Vegetables","Floriculture","Cotton","Other",
    ],
    contactCards: [
      { label: "Phone",   value: "+91 90671 59391\n+91 96759 30155" },
      { label: "Email",   value: "fertizenagro@gmail.com" },
      { label: "Website", value: "fertizen.avsinsotech.com" },
      { label: "Address", value: "GAT No-1331, Shri Shanti Society, Pawar Mala,\nVadki, Haveli, Pune – 412308, Maharashtra" },
    ],
  },
  mr: {
    sectionLabel: "चौकशी",
    title: "तयार आहात का",
    titleEm: "अधिक चांगले पिकवायला?",
    body: "आमचे कृषी तज्ञ तुमच्या पीक, माती आणि वाढीच्या टप्प्यासाठी योग्य उत्पादनाची शिफारस करतील.",
    fields: {
      fullName: "पूर्ण नाव *", fullNamePh: "तुमचे नाव",
      phone: "फोन नंबर *", phonePh: "+91 XXXXX XXXXX",
      email: "ईमेल पत्ता", emailPh: "your@email.com",
      crop: "पीक प्रकार *", cropPh: "तुमचे पीक निवडा…",
      product: "आवडीचे उत्पादन", productPh: "उत्पादन निवडा…",
      message: "संदेश (पर्यायी)", messagePh: "तुमच्या शेताचे क्षेत्र, सध्याच्या समस्या किंवा इतर काही सांगा…",
      submit: "चौकशी पाठवा →",
    },
    errors: {
      name: "नाव आवश्यक आहे",
      phone: "फोन नंबर आवश्यक आहे",
      crop: "कृपया पीक निवडा",
    },
    success: {
      title: "चौकशी मिळाली!",
      body: (name, phone) => `धन्यवाद, ${name}! आमची टीम 24 तासांत ${phone} वर संपर्क करेल.`,
      again: "आणखी एक चौकशी करा",
    },
    info: {
      title: "संपर्क माहिती",
      sub: "थेट संपर्क करा किंवा आमच्या पुणे कार्यालयाला भेट द्या.",
      hours: "सोम – शनि · सकाळी 9 ते संध्याकाळी 6",
      callTitle: "थेट कॉल करा",
    },
    crops: [
      "टोमॅटो","आंबा","द्राक्षे","लिंबूवर्गीय","मिरची","बटाटा",
      "कांदा","ऊस","भात","सूर्यफूल","सोयाबीन","केळी",
      "स्ट्रॉबेरी","भाजीपाला","फुलशेती","कापूस","इतर",
    ],
    contactCards: [
      { label: "फोन",     value: "+91 90671 59391\n+91 96759 30155" },
      { label: "ईमेल",   value: "sales@fertizenagro.in" },
      { label: "वेबसाइट", value: "www.fertizenagro.in" },
      { label: "पत्ता",  value: "GAT No-1331, श्री शांती सोसायटी, पवार माळ,\nवाडकी, हवेली, पुणे – 412308, महाराष्ट्र" },
    ],
  },
  hi: {
    sectionLabel: "पूछताछ",
    title: "तैयार हैं",
    titleEm: "बेहतर उगाने के लिए?",
    body: "हमारे कृषि विशेषज्ञ आपकी फसल, मिट्टी और विकास चरण के लिए सही उत्पाद की सिफारिश करेंगे।",
    fields: {
      fullName: "पूरा नाम *", fullNamePh: "आपका नाम",
      phone: "फोन नंबर *", phonePh: "+91 XXXXX XXXXX",
      email: "ईमेल पता", emailPh: "your@email.com",
      crop: "फसल प्रकार *", cropPh: "अपनी फसल चुनें…",
      product: "पसंदीदा उत्पाद", productPh: "उत्पाद चुनें…",
      message: "संदेश (वैकल्पिक)", messagePh: "अपने खेत का क्षेत्र, वर्तमान समस्याएं या कुछ और बताएं…",
      submit: "पूछताछ भेजें →",
    },
    errors: {
      name: "नाम आवश्यक है",
      phone: "फोन नंबर आवश्यक है",
      crop: "कृपया फसल चुनें",
    },
    success: {
      title: "पूछताछ मिल गई!",
      body: (name, phone) => `धन्यवाद, ${name}! हमारी टीम 24 घंटों में ${phone} पर संपर्क करेगी।`,
      again: "एक और पूछताछ भेजें",
    },
    info: {
      title: "संपर्क जानकारी",
      sub: "सीधे संपर्क करें या हमारे पुणे कार्यालय आएं।",
      hours: "सोम – शनि · सुबह 9 से शाम 6 बजे",
      callTitle: "सीधे कॉल करें",
    },
    crops: [
      "टमाटर","आम","अंगूर","खट्टे फल","मिर्च","आलू",
      "प्याज","गन्ना","धान","सूरजमुखी","सोयाबीन","केला",
      "स्ट्रॉबेरी","सब्जियां","फूलों की खेती","कपास","अन्य",
    ],
    contactCards: [
      { label: "फोन",    value: "+91 90671 59391\n+91 96759 30155" },
      { label: "ईमेल",  value: "sales@fertizenagro.in" },
      { label: "वेबसाइट", value: "www.fertizenagro.in" },
      { label: "पता",   value: "GAT No-1331, श्री शांति सोसायटी, पवार माला,\nवाडकी, हवेली, पुणे – 412308, महाराष्ट्र" },
    ],
  },
};

const PRODUCTS_LIST = [
  "Vitaphos 9:54:00 + TE", "Vitaphos 5:55:17 + TE", "Vitaphos 7:11:37 + 3MgO + TE",
  "Nutridrop 00:49:32 + 2.8Fe + TE", "Nutridrop 00:40:37 + TE",
  "Nutridrop 00:09:46 + TE", "Nutridrop 8:00:47 + TE",
  "Radigrow", "Kalyon", "Folimax", "Vitanex", "Not sure — need recommendation",
];

const Contact = ({ defaultProduct = "", lang = "en" }) => {
  const t = CONTACT_UI[lang] || CONTACT_UI.en;

  const [form, setForm] = useState({
    name: "", phone: "", email: "", crop: "", product: defaultProduct, message: "",
  });
  const [errors, setErrors]     = useState({});
  const [submitted, setSubmitted] = useState(false);

  if (defaultProduct && form.product !== defaultProduct && !submitted) {
    setForm(f => ({ ...f, product: defaultProduct }));
  }

  const set = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.value }));

  const validate = () => {
    const err = {};
    if (!form.name.trim())  err.name  = t.errors.name;
    if (!form.phone.trim()) err.phone = t.errors.phone;
    if (!form.crop)         err.crop  = t.errors.crop;
    return err;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validate();
    if (Object.keys(err).length) { setErrors(err); return; }
    setErrors({});
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section id="contact" className="contact-section">
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px", textAlign: "center" }}>
          <div style={{ maxWidth: 480, margin: "0 auto", background: "var(--white)", borderRadius: 24, padding: "60px 40px", border: "1.5px solid var(--border)" }}>
            <div style={{ fontSize: 56, marginBottom: 20 }}>✅</div>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 26, color: "var(--text)", marginBottom: 12 }}>
              {t.success.title}
            </h3>
            <p style={{ color: "var(--text-mid)", fontSize: 15, lineHeight: 1.7, marginBottom: 28 }}>
              {t.success.body(form.name, form.phone)}
            </p>
            <button
              style={{
                background: "var(--green)", color: "#fff", border: "none", borderRadius: 10,
                padding: "12px 28px", fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 600, cursor: "pointer",
              }}
              onClick={() => { setSubmitted(false); setForm({ name: "", phone: "", email: "", crop: "", product: "", message: "" }); }}
            >
              {t.success.again}
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="contact-section">
      <div className="contact-inner">

        {/* Left — form */}
        <div>
          <div className="section-label">{t.sectionLabel}</div>
          <h2 className="section-title">
            {t.title} <span>{t.titleEm}</span>
          </h2>
          <div className="section-divider" />
          <p className="section-body" style={{ marginBottom: 36 }}>{t.body}</p>

          <div className="contact-form-card">
            <form onSubmit={handleSubmit} noValidate>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">{t.fields.fullName}</label>
                  <input className="form-input" placeholder={t.fields.fullNamePh} value={form.name} onChange={set("name")} />
                  {errors.name && <span style={{ fontSize: 12, color: "#c0392b" }}>{errors.name}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">{t.fields.phone}</label>
                  <input className="form-input" placeholder={t.fields.phonePh} value={form.phone} onChange={set("phone")} />
                  {errors.phone && <span style={{ fontSize: 12, color: "#c0392b" }}>{errors.phone}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">{t.fields.email}</label>
                  <input className="form-input" type="email" placeholder={t.fields.emailPh} value={form.email} onChange={set("email")} />
                </div>
                <div className="form-group">
                  <label className="form-label">{t.fields.crop}</label>
                  <select className="form-input" value={form.crop} onChange={set("crop")} style={{ cursor: "pointer" }}>
                    <option value="">{t.fields.cropPh}</option>
                    {t.crops.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  {errors.crop && <span style={{ fontSize: 12, color: "#c0392b" }}>{errors.crop}</span>}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">{t.fields.product}</label>
                <select className="form-input" value={form.product} onChange={set("product")} style={{ cursor: "pointer" }}>
                  <option value="">{t.fields.productPh}</option>
                  {PRODUCTS_LIST.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">{t.fields.message}</label>
                <textarea className="form-input" rows={3} placeholder={t.fields.messagePh} value={form.message} onChange={set("message")} />
              </div>

              <button type="submit" className="form-submit">
                {t.fields.submit}
              </button>

            </form>
          </div>
        </div>

        {/* Right — info cards */}
        <div>
          <div style={{ marginBottom: 32 }}>
            <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 22, color: "var(--text)", marginBottom: 6 }}>
              {t.info.title}
            </div>
            <p style={{ fontSize: 14, color: "var(--text-muted)", lineHeight: 1.7 }}>
              {t.info.sub}
            </p>
          </div>

          {t.contactCards.map(c => (
            <div key={c.label} className="contact-info-card">
              <div>
                <div className="contact-info-label">{c.label}</div>
                <div className="contact-info-value" style={{ whiteSpace: "pre-line" }}>{c.value}</div>
              </div>
            </div>
          ))}

          <div style={{
            background: "var(--green-dark)", borderRadius: 16, padding: "24px",
            marginTop: 8, textAlign: "center",
          }}>
            <div style={{ color: "#a5e887", fontSize: 12, fontWeight: 700, letterSpacing: "0.8px", textTransform: "uppercase", marginBottom: 8 }}>
              {t.info.hours}
            </div>
            <div style={{ color: "#fff", fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 20, marginBottom: 4 }}>
              {t.info.callTitle}
            </div>
            <a href="tel:+919067159391" style={{ color: "rgba(255,255,255,0.75)", fontSize: 15, textDecoration: "none" }}>
              +91 90671 59391
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;