export function WhiteCard() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-8">
      <button
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "10px",
          background: "white",
          color: "#1e3a8a",
          borderRadius: "999px",
          padding: "10px 16px 10px 22px",
          fontSize: "17px",
          fontWeight: 700,
          fontFamily: "system-ui, sans-serif",
          border: "2px solid #1d4ed8",
          cursor: "pointer",
          boxShadow: "0 2px 12px rgba(29,78,216,0.15)",
          position: "relative",
          direction: "rtl",
        }}
      >
        <span>שוחח עם יועץ AI</span>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1d4ed8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        </svg>
        <div style={{ position: "relative", width: 52, height: 52, marginLeft: -8, marginRight: -20, marginTop: -26, marginBottom: -26, flexShrink: 0 }}>
          <img
            src="/__mockup/images/dolphin.png"
            alt="AI"
            style={{ width: 52, height: 52, objectFit: "contain", display: "block", filter: "drop-shadow(0 2px 6px rgba(29,78,216,0.2))" }}
          />
        </div>
      </button>
    </div>
  );
}
