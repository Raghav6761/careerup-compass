import { useState, useEffect } from "react";
import { useAuth } from "@clerk/clerk-react";
import QRCode from "qrcode";
import { CENTRAL_API_URL } from "@/lib/auth";

/**
 * One-time "Connect WhatsApp" prompt. On open it asks the central hub for a short-lived
 * signed deep link (`CRP-<code>`), shows a scannable QR of it (desktop → scan with
 * phone) AND a button (mobile / desktop-with-WhatsApp-Web). The user just sends the
 * pre-filled message; the bot links the number it arrives from (the handshake IS the
 * verification — no OTP). Shown by AccessGate when authorized but unlinked.
 *
 * Reusable template: copy into each tool alongside AccessGate. Needs the `qrcode`
 * dep + lib/auth.ts (CENTRAL_API_URL) + Clerk's useAuth.
 */

const DISMISS_KEY = "careerup_wa_connect_dismissed_until";
const DISMISS_DAYS = 7;

/** True unless the user dismissed the prompt within the last DISMISS_DAYS. */
export function shouldShowWhatsappPrompt(): boolean {
  try {
    const until = localStorage.getItem(DISMISS_KEY);
    return !until || Date.now() > Number(until);
  } catch {
    return true;
  }
}

function snoozePrompt(): void {
  try {
    localStorage.setItem(DISMISS_KEY, String(Date.now() + DISMISS_DAYS * 86_400_000));
  } catch {
    /* ignore storage errors */
  }
}

export default function ConnectWhatsAppModal({ onClose }: { onClose: () => void }) {
  const { getToken } = useAuth();
  const [deepLink, setDeepLink] = useState<string | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Mint the code + build the QR as soon as the modal opens.
  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const token = await getToken();
        const res = await fetch(`${CENTRAL_API_URL}/api/profile/link/start`, {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("link_start_failed");
        const data = (await res.json()) as { deepLink: string | null };
        if (cancelled) return;
        if (!data.deepLink) {
          setError("חיבור ה-WhatsApp אינו זמין כרגע. אנא נסו שוב מאוחר יותר.");
          setLoading(false);
          return;
        }
        const qr = await QRCode.toDataURL(data.deepLink, { width: 220, margin: 1 });
        if (cancelled) return;
        setDeepLink(data.deepLink);
        setQrDataUrl(qr);
        setLoading(false);
      } catch {
        if (!cancelled) {
          setError("שגיאה ביצירת קישור החיבור. אנא נסו שוב.");
          setLoading(false);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [getToken]);

  // deepLink is pre-fetched, so this open is synchronous → never popup-blocked.
  const handleOpen = () => {
    if (!deepLink) return;
    window.open(deepLink, "_blank");
    snoozePrompt();
    onClose();
  };

  const handleLater = () => {
    snoozePrompt();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4"
      dir="rtl"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleLater();
      }}
    >
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
        <div className="p-6 text-center">
          <div className="mx-auto mb-4 w-14 h-14 rounded-2xl bg-green-500 text-white flex items-center justify-center text-3xl">
            💬
          </div>
          <h2 className="text-xl font-bold text-foreground mb-2">
            חברו את WhatsApp לייעוץ אישי
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed mb-5">
            מאמן הקריירה ב-WhatsApp ייתן לכם ייעוץ אישי מבוסס AI לפי התוצאות שלכם, יזכיר
            לכם את הצעד הבא ויחגוג איתכם כל הישג. סרקו את הקוד עם הטלפון, או לחצו על
            הכפתור — שלחו את ההודעה שתיפתח, והמספר שלכם יאומת ויחובר אוטומטית.
          </p>

          {loading && (
            <div className="py-10 flex justify-center">
              <div className="w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full animate-spin" />
            </div>
          )}

          {error && <p className="text-sm text-red-600 mb-3">{error}</p>}

          {qrDataUrl && (
            <div className="mb-4">
              <img
                src={qrDataUrl}
                alt="WhatsApp QR"
                className="mx-auto w-44 h-44 rounded-xl border border-border p-1"
              />
              <p className="text-xs text-muted-foreground mt-2">
                סרקו עם מצלמת הטלפון כדי לפתוח את WhatsApp
              </p>
            </div>
          )}

          {deepLink && (
            <button
              onClick={handleOpen}
              className="w-full px-6 py-3 bg-green-600 text-white rounded-xl font-semibold hover:opacity-90 transition-opacity mb-2"
            >
              פתחו ב-WhatsApp בטלפון זה
            </button>
          )}
          <button
            onClick={handleLater}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            אולי מאוחר יותר
          </button>
        </div>
      </div>
    </div>
  );
}
