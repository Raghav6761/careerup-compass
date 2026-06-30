import { useCallback, useEffect, useState, type ReactNode } from "react";
import { useAuth, useClerk, UserButton } from "@clerk/clerk-react";
import { CENTRAL_API_URL, isProductionDomain, redirectToHubSignIn } from "@/lib/auth";
import ConnectWhatsAppModal, { shouldShowWhatsappPrompt } from "@/components/ConnectWhatsAppModal";

/**
 * Hard access gate — wraps the entire tool. Nobody sees the app until they are
 * (a) signed in AND (b) confirmed to hold ACTIVE access by the central hub
 * (`GET /api/user/me` → { isActive, isExpired }). Mirrors the hub's own
 * AuthGuard + useUserAccess so the tools enforce the same paywall.
 *
 * Reusable template: copy into each tool and wrap <App>'s content with it. Only
 * depends on lib/auth.ts (CENTRAL_API_URL, isProductionDomain,
 * redirectToHubSignIn), which every tool already ships. Fails CLOSED — any error
 * verifying access blocks entry rather than granting it.
 */

type DeniedReason = "inactive" | "expired" | "not_found" | "error";
type GateState =
  | { status: "loading" }
  | { status: "unauthenticated" }
  | { status: "authorized"; whatsappLinked: boolean }
  | { status: "denied"; reason: DeniedReason };

const DENIED_TEXT: Record<DeniedReason, { title: string; body: string }> = {
  expired: {
    title: "תקופת הגישה שלך הסתיימה",
    body: "תוקף הגישה שלך לפלטפורמה פג. לחידוש הגישה פנה אלינו.",
  },
  inactive: {
    title: "חשבונך אינו פעיל",
    body: "חשבונך הושהה. לפרטים נוספים פנה אלינו.",
  },
  not_found: {
    title: "אין לך גישה לכלי זה",
    body: "לא נמצאה גישה פעילה עם פרטיך. לפרטים פנה אלינו.",
  },
  error: {
    title: "שגיאה בבדיקת הגישה",
    body: "אירעה שגיאה בעת בדיקת הרשאות הגישה שלך. נסה שוב.",
  },
};

function Centered({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 py-12" dir="rtl">
      <div className="w-full max-w-sm text-center">{children}</div>
    </div>
  );
}

function Spinner({ label }: { label: string }) {
  return (
    <Centered>
      <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
      <p className="text-muted-foreground font-medium">{label}</p>
    </Centered>
  );
}

export default function AccessGate({ children }: { children: ReactNode }) {
  const { isLoaded, isSignedIn, getToken } = useAuth();
  const { openSignIn, signOut } = useClerk();
  const [state, setState] = useState<GateState>({ status: "loading" });
  const [showWaModal, setShowWaModal] = useState(false);

  const startSignIn = useCallback(() => {
    // Prod subdomains bounce to the hub's shared sign-in; localhost uses the modal.
    if (isProductionDomain) redirectToHubSignIn();
    else openSignIn();
  }, [openSignIn]);

  // Not signed in → send to sign-in.
  useEffect(() => {
    if (!isLoaded) return;
    if (!isSignedIn) {
      setState({ status: "unauthenticated" });
      startSignIn();
    }
  }, [isLoaded, isSignedIn, startSignIn]);

  // Signed in → verify ACTIVE access against the central hub.
  useEffect(() => {
    if (!isLoaded || !isSignedIn) return;
    let cancelled = false;
    setState({ status: "loading" });
    void (async () => {
      try {
        const token = await getToken();
        const res = await fetch(`${CENTRAL_API_URL}/api/user/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (cancelled) return;
        if (res.status === 401) {
          setState({ status: "denied", reason: "not_found" });
          return;
        }
        if (!res.ok) {
          setState({ status: "denied", reason: "error" });
          return;
        }
        const data = await res.json();
        if (data.isActive && !data.isExpired) {
          setState({ status: "authorized", whatsappLinked: !!data.whatsappLinked });
        } else {
          setState({ status: "denied", reason: data.isExpired ? "expired" : "inactive" });
        }
      } catch {
        if (!cancelled) setState({ status: "denied", reason: "error" });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [isLoaded, isSignedIn, getToken]);

  // Once authorized, nudge unlinked users to connect WhatsApp (unless recently dismissed).
  useEffect(() => {
    if (state.status === "authorized" && !state.whatsappLinked && shouldShowWhatsappPrompt()) {
      setShowWaModal(true);
    }
  }, [state]);

  if (state.status === "authorized") {
    return (
      <>
        {children}
        {/* Persistent account control — shown on every screen of the tool, not
            just the landing. Pinned top-left (the logo sits top-right). */}
        <div className="fixed top-5 left-6 z-50">
          <UserButton afterSignOutUrl={window.location.origin} />
        </div>
        {showWaModal && <ConnectWhatsAppModal onClose={() => setShowWaModal(false)} />}
      </>
    );
  }

  if (!isLoaded || state.status === "loading") return <Spinner label="טוען..." />;

  if (state.status === "unauthenticated") {
    if (isProductionDomain) return <Spinner label="מעביר לכניסה..." />;
    return (
      <Centered>
        <h1 className="text-2xl font-bold text-foreground mb-3">יש להתחבר כדי להמשיך</h1>
        <p className="text-muted-foreground mb-6">גישה לכלי זה מוגבלת למשתמשים מורשים.</p>
        <button
          onClick={startSignIn}
          className="px-6 py-2.5 bg-primary text-white rounded-xl font-semibold hover:opacity-90 transition-opacity"
        >
          התחבר
        </button>
      </Centered>
    );
  }

  // denied
  const { title, body } = DENIED_TEXT[state.reason];
  return (
    <Centered>
      <div className="mb-6 w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mx-auto">
        <svg
          className="w-8 h-8 text-red-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
          />
        </svg>
      </div>
      <h1 className="text-2xl font-bold text-foreground mb-3">{title}</h1>
      <p className="text-muted-foreground text-base leading-relaxed">{body}</p>
      <div className="mt-8 flex flex-col gap-3 items-center">
        {state.reason === "error" && (
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2.5 bg-primary text-white rounded-xl font-semibold hover:opacity-90 transition-opacity"
          >
            נסה שוב
          </button>
        )}
        <button
          onClick={() => void signOut()}
          className="text-sm text-muted-foreground hover:text-foreground underline underline-offset-2 transition-colors"
        >
          התנתק / החלף משתמש
        </button>
      </div>
    </Centered>
  );
}
