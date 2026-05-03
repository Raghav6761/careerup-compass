export function NavyPill() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-8">
      <button
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "10px",
          background: "linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 100%)",
          color: "white",
          borderRadius: "999px",
          padding: "12px 20px 12px 24px",
          fontSize: "17px",
          fontWeight: 700,
          fontFamily: "system-ui, sans-serif",
          border: "none",
          cursor: "pointer",
          boxShadow: "0 4px 18px rgba(29,78,216,0.45)",
          position: "relative",
          overflow: "visible",
          direction: "rtl",
          letterSpacing: "-0.2px",
        }}
      >
        <span>שוחח עם יועץ AI</span>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        </svg>
        <div style={{ position: "relative", width: 52, height: 52, marginLeft: -8, marginRight: -20, marginTop: -26, marginBottom: -26, flexShrink: 0 }}>
          <img
            src="/__mockup/images/dolphin.png"
            alt="AI"
            style={{ width: 52, height: 52, objectFit: "contain", display: "block", filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.25))" }}
          />
        </div>
      </button>
    </div>
  );
}
