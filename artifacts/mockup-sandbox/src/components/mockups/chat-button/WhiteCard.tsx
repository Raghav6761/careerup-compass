export function WhiteCard() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-8">
      <button
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0px",
          background: "white",
          color: "#1e3a8a",
          borderRadius: "999px",
          padding: "10px 10px 10px 28px",
          fontSize: "17px",
          fontWeight: 700,
          fontFamily: "system-ui, sans-serif",
          border: "2px solid #1d4ed8",
          cursor: "pointer",
          boxShadow: "0 2px 12px rgba(29,78,216,0.15)",
          direction: "rtl",
        }}
      >
        <span style={{ marginLeft: 10 }}>שוחח עם יועץ AI</span>
        <div style={{ width: 64, height: 64, flexShrink: 0, marginBottom: -10, marginTop: -10 }}>
          <img
            src="/__mockup/images/dolphin-pro.png"
            alt="AI"
            style={{ width: 64, height: 64, objectFit: "contain", display: "block", filter: "drop-shadow(0 2px 6px rgba(29,78,216,0.2))" }}
          />
        </div>
      </button>
    </div>
  );
}
