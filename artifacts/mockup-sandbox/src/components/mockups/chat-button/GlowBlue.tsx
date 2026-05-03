export function GlowBlue() {
  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-8">
      <button
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "10px",
          background: "rgba(30,58,138,0.9)",
          color: "white",
          borderRadius: "999px",
          padding: "12px 20px 12px 24px",
          fontSize: "17px",
          fontWeight: 700,
          fontFamily: "system-ui, sans-serif",
          border: "1.5px solid rgba(96,165,250,0.5)",
          cursor: "pointer",
          boxShadow: "0 0 0 1px rgba(96,165,250,0.2), 0 0 28px rgba(59,130,246,0.6), 0 4px 16px rgba(0,0,0,0.4)",
          position: "relative",
          direction: "rtl",
          backdropFilter: "blur(8px)",
        }}
      >
        <span>שוחח עם יועץ AI</span>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(147,197,253,1)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        </svg>
        <div style={{ position: "relative", width: 52, height: 52, marginLeft: -8, marginRight: -20, marginTop: -26, marginBottom: -26, flexShrink: 0 }}>
          <img
            src="/__mockup/images/dolphin.png"
            alt="AI"
            style={{ width: 52, height: 52, objectFit: "contain", display: "block", filter: "drop-shadow(0 0 8px rgba(96,165,250,0.6))" }}
          />
        </div>
      </button>
    </div>
  );
}
