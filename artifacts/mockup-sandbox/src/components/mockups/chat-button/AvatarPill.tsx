export function AvatarPill() {
  return (
    <>
      {/* Load Assistant — Hebrew-optimized Google Font */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Assistant:wght@400;700;800&display=swap"
      />
      <div
        style={{
          minHeight: "100vh",
          background: "#f1f5f9",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "48px",
        }}
      >
        {/* Outer wrapper — overflow visible so dolphin bleeds out */}
        <div style={{ position: "relative", display: "inline-flex", alignItems: "center" }}>

          {/* The pill button */}
          <button
            style={{
              display: "inline-flex",
              alignItems: "center",
              flexDirection: "row",
              background: "linear-gradient(135deg, #2563eb 0%, #4f83f5 100%)",
              color: "white",
              borderRadius: "999px",
              /* right pad leaves room for the overflowing dolphin circle */
              padding: "12px 68px 12px 18px",
              fontSize: "22px",
              fontWeight: 800,
              fontFamily: "'Assistant', sans-serif",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 6px 24px rgba(37,99,235,0.40)",
              gap: "14px",
              whiteSpace: "nowrap",
              direction: "ltr",
            }}
          >
            {/* Chat bubble icon — plain circle outline, NO fill */}
            <div style={{
              width: 44,
              height: 44,
              borderRadius: "50%",
              border: "2.5px solid rgba(255,255,255,0.75)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              background: "transparent",
            }}>
              <svg
                width="24" height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {/* Three dots speech bubble */}
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                <circle cx="9"  cy="12" r="1" fill="white" stroke="none"/>
                <circle cx="12" cy="12" r="1" fill="white" stroke="none"/>
                <circle cx="15" cy="12" r="1" fill="white" stroke="none"/>
              </svg>
            </div>

            {/* Hebrew + AI text — RTL so "AI" sits to the left of Hebrew words */}
            <span style={{ direction: "rtl", unicodeBidi: "embed" }}>
              שוחח עם יועץ AI
            </span>
          </button>

          {/* Dolphin avatar — circular clip + white border ring, NO white fill */}
          <div style={{
            position: "absolute",
            right: -10,
            top: "50%",
            transform: "translateY(-50%)",
            width: 78,
            height: 78,
            borderRadius: "50%",
            border: "3px solid white",
            overflow: "hidden",
            flexShrink: 0,
            pointerEvents: "none",
            /* transparent background — dolphin image fills it */
            background: "transparent",
            boxShadow: "0 3px 12px rgba(0,0,0,0.18)",
          }}>
            <img
              src="/__mockup/images/dolphin-transparent.png"
              alt=""
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center 10%",
                display: "block",
              }}
            />
          </div>

        </div>
      </div>
    </>
  );
}
