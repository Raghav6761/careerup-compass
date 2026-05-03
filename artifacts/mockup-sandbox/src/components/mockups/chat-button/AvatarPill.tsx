export function AvatarPill() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-16">
      {/* Outer wrapper with overflow visible so dolphin circle can bleed out */}
      <div style={{ position: "relative", display: "inline-flex", alignItems: "center" }}>

        {/* The pill button */}
        <button
          style={{
            display: "inline-flex",
            alignItems: "center",
            flexDirection: "row",
            background: "linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)",
            color: "white",
            borderRadius: "999px",
            /* left pad for icon, right pad to leave room for avatar circle */
            padding: "14px 70px 14px 20px",
            fontSize: "19px",
            fontWeight: 800,
            fontFamily: "'Rubik', 'Segoe UI', system-ui, sans-serif",
            border: "none",
            cursor: "pointer",
            boxShadow: "0 6px 24px rgba(37,99,235,0.45)",
            letterSpacing: "0px",
            gap: "14px",
            whiteSpace: "nowrap",
          }}
        >
          {/* Speech-bubble chat icon — left side, inside a subtle circle */}
          <div style={{
            width: 40,
            height: 40,
            borderRadius: "50%",
            border: "2px solid rgba(255,255,255,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="12" r="1.2" fill="white"/>
              <circle cx="12" cy="12" r="1.2" fill="white"/>
              <circle cx="15" cy="12" r="1.2" fill="white"/>
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
          </div>

          <span>שוחח עם יועץ AI</span>
        </button>

        {/* Dolphin avatar circle — overflows the right edge of the pill */}
        <div style={{
          position: "absolute",
          right: -10,
          top: "50%",
          transform: "translateY(-50%)",
          width: 74,
          height: 74,
          borderRadius: "50%",
          background: "white",
          border: "3px solid white",
          boxShadow: "0 4px 16px rgba(0,0,0,0.18)",
          overflow: "hidden",
          flexShrink: 0,
          pointerEvents: "none",
        }}>
          <img
            src="/__mockup/images/dolphin-transparent.png"
            alt=""
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center top",
              display: "block",
            }}
          />
        </div>

      </div>
    </div>
  );
}
