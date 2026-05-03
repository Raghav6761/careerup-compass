export function GlowBlue() {
  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-8">
      <button
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0px",
          background: "rgba(30,58,138,0.9)",
          color: "white",
          borderRadius: "999px",
          padding: "10px 10px 10px 28px",
          fontSize: "17px",
          fontWeight: 700,
          fontFamily: "system-ui, sans-serif",
          border: "1.5px solid rgba(96,165,250,0.5)",
          cursor: "pointer",
          boxShadow: "0 0 0 1px rgba(96,165,250,0.2), 0 0 28px rgba(59,130,246,0.6), 0 4px 16px rgba(0,0,0,0.4)",
          direction: "rtl",
          backdropFilter: "blur(8px)",
        }}
      >
        <span style={{ marginLeft: 10 }}>שוחח עם יועץ AI</span>
        <div style={{ width: 64, height: 64, flexShrink: 0, marginBottom: -10, marginTop: -10 }}>
          <img
            src="/__mockup/images/dolphin-pro.png"
            alt="AI"
            style={{ width: 64, height: 64, objectFit: "contain", display: "block", filter: "drop-shadow(0 0 8px rgba(96,165,250,0.6))" }}
          />
        </div>
      </button>
    </div>
  );
}
