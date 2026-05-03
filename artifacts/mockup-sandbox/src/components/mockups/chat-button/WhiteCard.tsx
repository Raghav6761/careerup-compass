export function WhiteCard() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-12">
      <div style={{ position: "relative", display: "inline-flex" }}>
        <button
          style={{
            display: "inline-flex",
            alignItems: "center",
            flexDirection: "row",
            background: "white",
            color: "#1e3a8a",
            borderRadius: "999px",
            padding: "12px 52px 12px 20px",
            fontSize: "17px",
            fontWeight: 700,
            fontFamily: "system-ui, sans-serif",
            border: "2px solid #1d4ed8",
            cursor: "pointer",
            boxShadow: "0 2px 12px rgba(29,78,216,0.15)",
            gap: "10px",
            overflow: "visible",
            position: "relative",
          }}
        >
          {/* Chat icon — left side */}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1d4ed8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
          <span>שוחח עם יועץ AI</span>
        </button>
        {/* Dolphin — sticking out from the right edge */}
        <div style={{
          position: "absolute",
          right: -28,
          top: "50%",
          transform: "translateY(-50%)",
          width: 76,
          height: 76,
          pointerEvents: "none",
        }}>
          <img
            src="/__mockup/images/dolphin-transparent.png"
            alt=""
            style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}
          />
        </div>
      </div>
    </div>
  );
}
