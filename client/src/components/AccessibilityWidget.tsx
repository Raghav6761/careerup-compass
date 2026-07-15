import { useState, useEffect, useCallback } from "react";
import { Accessibility, X, ZoomIn, Sun, Link2, PauseCircle, Circle } from "lucide-react";

type Settings = {
  largeText: boolean;
  highContrast: boolean;
  highlightLinks: boolean;
  stopAnimations: boolean;
  grayscale: boolean;
};

const DEFAULT_SETTINGS: Settings = {
  largeText: false,
  highContrast: false,
  highlightLinks: false,
  stopAnimations: false,
  grayscale: false,
};

const STORAGE_KEY = "a11y-settings";

function applySettings(settings: Settings) {
  const root = document.documentElement;
  root.classList.toggle("a11y-large-text", settings.largeText);
  root.classList.toggle("a11y-high-contrast", settings.highContrast);
  root.classList.toggle("a11y-highlight-links", settings.highlightLinks);
  root.classList.toggle("a11y-stop-animations", settings.stopAnimations);
  root.classList.toggle("a11y-grayscale", settings.grayscale);
}

export default function AccessibilityWidget() {
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState<Settings>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? { ...DEFAULT_SETTINGS, ...JSON.parse(stored) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  useEffect(() => {
    applySettings(settings);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  }, [settings]);

  const toggle = useCallback((key: keyof Settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const reset = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
  }, []);

  const activeCount = Object.values(settings).filter(Boolean).length;

  return (
    <>
      <style>{`
        .a11y-large-text { font-size: 120% !important; }
        .a11y-high-contrast { filter: contrast(1.5); }
        .a11y-highlight-links a { outline: 2px solid #f59e0b !important; outline-offset: 2px !important; }
        .a11y-stop-animations *, .a11y-stop-animations *::before, .a11y-stop-animations *::after {
          animation-duration: 0.001ms !important;
          transition-duration: 0.001ms !important;
        }
        .a11y-grayscale { filter: grayscale(1); }
        .a11y-high-contrast.a11y-grayscale { filter: contrast(1.5) grayscale(1); }
      `}</style>

      {/* Sticky trigger button — tab shape anchored to left edge */}
      <button
        onClick={() => setOpen(v => !v)}
        aria-label="הגדרות נגישות"
        data-testid="button-accessibility-toggle"
        style={{ zIndex: 9999, borderRadius: "0 12px 12px 0" }}
        className="fixed left-0 top-1/2 -translate-y-1/2 w-12 h-16 bg-[#1e2a3b] text-white shadow-lg flex items-center justify-center hover:bg-[#2d3f57] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <Accessibility className="w-6 h-6" />
        {activeCount > 0 && (
          <span className="absolute top-2 right-1 w-4 h-4 rounded-full bg-amber-500 text-white text-[9px] font-bold flex items-center justify-center">
            {activeCount}
          </span>
        )}
      </button>

      {/* Panel */}
      {open && (
        <div
          dir="rtl"
          style={{ zIndex: 9998 }}
          className="fixed left-14 top-1/2 -translate-y-1/2 w-72 rounded-2xl shadow-2xl overflow-hidden border border-border bg-background"
          data-testid="panel-accessibility"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-[#1e2a3b] text-white">
            <h2 className="font-bold text-base">הגדרות נגישות</h2>
            <button
              onClick={() => setOpen(false)}
              aria-label="סגור"
              className="p-1 rounded hover:bg-white/20 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Toggles */}
          <div className="p-4 space-y-3">
            {([
              { key: "largeText",       label: "הגדלת טקסט",      Icon: ZoomIn },
              { key: "highContrast",    label: "ניגודיות גבוהה",   Icon: Sun },
              { key: "highlightLinks",  label: "הדגשת קישורים",   Icon: Link2 },
              { key: "stopAnimations",  label: "עצירת אנימציות",  Icon: PauseCircle },
              { key: "grayscale",       label: "גווני אפור",       Icon: Circle },
            ] as { key: keyof Settings; label: string; Icon: typeof ZoomIn }[]).map(({ key, label, Icon }) => (
              <div key={key} className="flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-foreground">{label}</span>
                <div className="flex items-center gap-2">
                  <Icon className="w-4 h-4 text-muted-foreground shrink-0" />
                  <button
                    role="switch"
                    aria-checked={settings[key]}
                    aria-label={label}
                    data-testid={`toggle-a11y-${key}`}
                    onClick={() => toggle(key)}
                    className={`relative inline-flex w-10 h-6 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      settings[key] ? "bg-primary" : "bg-muted"
                    }`}
                  >
                    <span
                      className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all ${
                        settings[key] ? "right-1" : "right-5"
                      }`}
                    />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Reset */}
          <div className="px-4 pb-3">
            <button
              onClick={reset}
              data-testid="button-a11y-reset"
              className="w-full py-2 rounded-lg border border-border text-sm text-foreground hover:bg-muted transition-colors"
            >
              איפוס הגדרות
            </button>
          </div>

          {/* Accessibility declaration link */}
          <div className="px-4 pb-4 text-center">
            <a
              href="https://careerup.co.il/accessibility"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm underline text-muted-foreground hover:text-foreground transition-colors"
              data-testid="link-accessibility-declaration"
            >
              הצהרת נגישות
            </a>
          </div>
        </div>
      )}
    </>
  );
}
