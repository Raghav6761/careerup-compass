export function NavyPill() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-8">
      <button
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0px",
          background: "linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 100%)",
          color: "white",
          borderRadius: "999px",
          padding: "10px 10px 10px 28px",
          fontSize: "17px",
          fontWeight: 700,
          fontFamily: "system-ui, sans-serif",
          border: "none",
          cursor: "pointer",
          boxShadow: "0 4px 18px rgba(29,78,216,0.45)",
          direction: "rtl",
          letterSpacing: "-0.2px",
        }}
      >
        <span style={{ marginLeft: 10 }}>שוחח עם יועץ AI</span>
        <div style={{ width: 64, height: 64, flexShrink: 0, marginBottom: -10, marginTop: -10 }}>
          <img
            src="/__mockup/images/dolphin-pro.png"
            alt="AI"
            style={{ width: 64, height: 64, objectFit: "contain", display: "block", filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.25))" }}
          />
        </div>
      </button>
    </div>
  );
}
