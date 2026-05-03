import { useEffect } from "react";
import confetti from "canvas-confetti";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import dolphinImg from "@assets/Dolphin_1777809287984.png";

interface ResultsWelcomeModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ResultsWelcomeModal({ open, onClose }: ResultsWelcomeModalProps) {
  useEffect(() => {
    if (!open) return;

    const fire = () => {
      confetti({
        particleCount: 120,
        spread: 90,
        origin: { y: 0.5 },
        zIndex: 9999,
      });
    };

    const t1 = setTimeout(fire, 100);
    const t2 = setTimeout(() => {
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { x: 0.2, y: 0.6 },
        zIndex: 9999,
      });
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { x: 0.8, y: 0.6 },
        zIndex: 9999,
      });
    }, 500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      dir="rtl"
      data-testid="welcome-modal-backdrop"
    >
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        className="relative z-10 w-full max-w-md mx-4 bg-background rounded-2xl shadow-2xl border border-border overflow-hidden"
        data-testid="welcome-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="welcome-modal-title"
      >
        <button
          onClick={onClose}
          className="absolute top-3 left-3 z-20 p-1.5 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          data-testid="button-welcome-modal-close"
          aria-label="סגור"
        >
          <X size={18} />
        </button>

        <div className="flex justify-center pt-4 pb-1">
          <img
            src={dolphinImg}
            alt="CareerUp avatar"
            className="h-36 w-auto object-contain drop-shadow-lg"
          />
        </div>

        <div className="p-6 pt-2 space-y-5">
          <h2
            id="welcome-modal-title"
            className="text-2xl font-bold text-foreground text-center"
            data-testid="welcome-modal-title"
          >
            🎉 ברכות, סיימת!
          </h2>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <p className="font-semibold text-foreground text-base">🧭 מה מצפן הקריירה מצא לך?</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                הניתוח זיהה את &apos;מצפן הקריירה&apos; שלך — הצירוף האישי של כישורים, ערכים ומניעים שמגדיר אותך. זה לא אקראי — זה מה שבאמת מדליק אותך בעבודה 🔥
              </p>
            </div>

            <div className="space-y-1.5">
              <p className="font-semibold text-foreground text-base">🚀 20 מקצועות? אל תיבהל!</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                כן, זה נשמע הרבה — אבל זו רק נקודת ההתחלה. לאורך התהליך עם CareerUp הרשימה תצטמצם ותתכוונן, עד שנגיע יחד לכיוון קריירה אחד ומדויק בשבילך 🎯
              </p>
            </div>

            <div className="space-y-1.5 p-3 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800">
              <p className="font-semibold text-blue-700 dark:text-blue-300 text-base">📥 חשוב לפני שממשיכים:</p>
              <p className="text-sm text-blue-700 dark:text-blue-300 leading-relaxed">
                הורד את התוצאות ל-PDF (כפתור ההורדה בדף) — תזדקק לו להמשך התהליך עם CareerUp.
              </p>
            </div>
          </div>

          <Button
            className="w-full text-base font-semibold py-5"
            onClick={onClose}
            data-testid="button-welcome-modal-confirm"
          >
            הבנתי, בוא נתחיל! 🚀
          </Button>
        </div>
      </div>
    </div>
  );
}
