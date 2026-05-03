export function NavyPill() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-8">
      <button
        style={{
          display: "inline-flex",
          alignItems: "center",
          flexDirection: "row",
          background: "linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 100%)",
          color: "white",
          borderRadius: "999px",
          padding: "8px 8px 8px 28px",
          fontSize: "17px",
          fontWeight: 700,
          fontFamily: "system-ui, sans-serif",
          border: "none",
          cursor: "pointer",
          boxShadow: "0 4px 18px rgba(29,78,216,0.45)",
          letterSpacing: "-0.2px",
          gap: "8px",
        }}
      >
        <span>שוחח עם יועץ AI</span>
        <div style={{ width: 68, height: 68, flexShrink: 0, marginTop: -10, marginBottom: -10 }}>
          <img
            src="/__mockup/images/dolphin-transparent.png"
            alt="AI"
            style={{ width: 68, height: 68, objectFit: "contain", display: "block" }}
          />
        </div>
      </button>
    </div>
  );
}
