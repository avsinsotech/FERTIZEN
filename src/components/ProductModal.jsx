const ProductModal = ({ product, onClose }) => {
  if (!product) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>

        {/* Modal header */}
        <div style={{ background: product.bg, padding: "32px", borderRadius: "24px 24px 0 0", position: "relative" }}>
          <button
            onClick={onClose}
            style={{ position: "absolute", top: 16, right: 16, width: 36, height: 36, borderRadius: "50%", background: "rgba(0,0,0,0.1)", border: "none", fontSize: 18, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            ✕
          </button>
          <div style={{ fontSize: 11, fontWeight: 700, color: product.accent, letterSpacing: "1px", textTransform: "uppercase", marginBottom: 8 }}>
            {product.category} · {product.tag}
          </div>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 26, color: "#0D1F12", marginBottom: 12 }}>
            {product.name}
          </h2>
          {product.npk !== "—" && (
            <div style={{ display: "flex", gap: 8 }}>
              {product.npk.split(":").map((n, i) => (
                <div key={i} style={{ background: "#fff", borderRadius: 8, padding: "8px 16px", textAlign: "center" }}>
                  <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 22, color: product.accent }}>{n.trim()}</div>
                  <div style={{ fontSize: 11, color: "#9CA3AF", fontWeight: 600 }}>{["N", "P", "K"][i]}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Modal body */}
        <div style={{ padding: "28px 32px 32px" }}>
          <p style={{ color: "#374151", fontSize: 15, lineHeight: 1.8, marginBottom: 24 }}>{product.desc}</p>

          {/* Info grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 24 }}>
            {[
              { label: "Pack Size", val: product.weight },
              { label: "Crop Stage", val: product.cropStage },
              { label: "Foliar Dose", val: product.foliar },
            ].map((d) => (
              <div key={d.label} style={{ background: "#F9F9F9", borderRadius: 12, padding: "16px", textAlign: "center" }}>
                <div style={{ color: "#9CA3AF", fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 6 }}>{d.label}</div>
                <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 15, color: "#0D1F12" }}>{d.val}</div>
              </div>
            ))}
          </div>

          {/* Benefits */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontWeight: 700, fontSize: 14, color: "#374151", marginBottom: 10 }}>Key Benefits</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {product.benefits.map((b) => (
                <span key={b} className="benefit-tag">{b}</span>
              ))}
            </div>
          </div>

          {/* Application doses */}
          <div style={{ background: "#E8F5E9", borderRadius: 12, padding: "16px 20px", marginBottom: 24, display: "flex", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: 12, color: "#4CAF50", fontWeight: 700, marginBottom: 2 }}>DRIP APPLICATION</div>
              <div style={{ fontWeight: 700, color: "#0D1F12" }}>{product.drip}</div>
            </div>
            <div style={{ width: 1, background: "#C8E6C9" }} />
            <div>
              <div style={{ fontSize: 12, color: "#4CAF50", fontWeight: 700, marginBottom: 2 }}>FOLIAR SPRAY</div>
              <div style={{ fontWeight: 700, color: "#0D1F12" }}>{product.foliar}</div>
            </div>
          </div>

          {/* CTA */}
          <button
            className="hero-btn hero-btn-primary"
            style={{ width: "100%", justifyContent: "center", fontSize: 15, background: product.accent, boxShadow: `0 8px 24px ${product.accent}40` }}
            onClick={() => {
              onClose();
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Enquire About This Product →
          </button>
        </div>

      </div>
    </div>
  );
};

export default ProductModal;