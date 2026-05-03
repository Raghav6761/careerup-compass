import { useEffect, useRef, useState } from "react";
import { useLocation, Link } from "wouter";
import ResultsWelcomeModal from "@/components/ResultsWelcomeModal";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  Home, RotateCcw, Wrench, Users, Bird, Shield, Lightbulb, Heart, Trophy, Scale, Download,
  Sparkles, Loader2, BarChart2, Database, Calculator, FileText, CheckCircle, PenLine,
  MessageCircle, Send, GraduationCap
} from "lucide-react";
import logoSrc from "@assets/image_1773997112488.png";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip
} from "recharts";
import {
  type QuestionnaireResult,
  careerAnchors,
} from "@/lib/careerAnchors";
import { apiRequest } from "@/lib/queryClient";

const anchorIconMap: Record<string, typeof Wrench> = {
  technical: Wrench,
  managerial: Users,
  autonomy: Bird,
  security: Shield,
  entrepreneurial: Lightbulb,
  service: Heart,
  challenge: Trophy,
  lifestyle: Scale
};

const anchorColorMap: Record<string, string> = {
  technical: "hsl(217, 91%, 60%)",
  managerial: "hsl(160, 84%, 39%)",
  autonomy: "hsl(43, 96%, 56%)",
  security: "hsl(280, 87%, 65%)",
  entrepreneurial: "hsl(0, 84%, 60%)",
  service: "hsl(340, 82%, 52%)",
  challenge: "hsl(25, 95%, 53%)",
  lifestyle: "hsl(190, 95%, 39%)",
};

const ANALYSIS_STEPS = [
  { icon: BarChart2, label: "קורא את פרופיל המצפנים שלך" },
  { icon: Database, label: "סורק מאגר המקצועות" },
  { icon: Calculator, label: "מחשב התאמה אישית" },
  { icon: Sparkles, label: "שולח ל-AI לניתוח" },
  { icon: Trophy, label: "AI מדרג לפי הפרופיל שלך" },
  { icon: FileText, label: "מכין את הדוח האישי שלך..." },
];

const STEP_DURATION_MS = 3500;

interface GeminiRecommendation {
  hebrewTitle: string;
  anchorId: string;
  reason: string;
  education: string;
  rank: number;
}

function OccupationCard({ occ }: { occ: GeminiRecommendation }) {
  const { rank, reason } = occ;
  const color = anchorColorMap[occ.anchorId] ?? "hsl(217, 91%, 60%)";
  const Icon = anchorIconMap[occ.anchorId] ?? Wrench;
  const anchor = careerAnchors.find(a => a.id === occ.anchorId);

  return (
    <div
      className="flex items-start gap-3 p-3 rounded-lg border border-border bg-card hover:bg-muted/30 transition-colors"
      data-testid={`occupation-card-${rank}`}
    >
      <span
        className="text-sm font-bold tabular-nums shrink-0 w-6 text-center mt-0.5"
        style={{ color }}
        data-testid={`occupation-rank-${rank}`}
      >
        {rank}
      </span>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground leading-snug" data-testid={`occupation-title-${rank}`}>
          {occ.hebrewTitle}
        </p>
        {reason && (
          <p className="text-xs text-muted-foreground mt-0.5 leading-snug" data-testid={`occupation-reason-${rank}`}>{reason}</p>
        )}
        {occ.education && (
          <div className="text-xs text-muted-foreground mt-0.5 flex items-start gap-1" data-testid={`occupation-education-${rank}`}>
            <GraduationCap className="h-3 w-3 shrink-0 mt-0.5" />
            <span className="flex-1 min-w-0"><span className="font-medium">לימודים מתאימים: </span>{occ.education}</span>
          </div>
        )}
      </div>
      <div
        className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-0.5"
        style={{ backgroundColor: `${color}20` }}
        title={anchor?.name}
      >
        <Icon className="w-3.5 h-3.5" style={{ color }} />
      </div>
    </div>
  );
}

function AnalysisScreen({ currentStep }: { currentStep: number }) {
  return (
    <div
      className="min-h-screen bg-background flex flex-col items-center justify-center p-4"
      dir="rtl"
      data-testid="analysis-screen"
    >
      <img src={logoSrc} alt="מצפן הקריירה" className="h-10 w-auto mb-8" />

      <Card className="w-full max-w-sm shadow-lg">
        <CardHeader className="pb-3 text-center">
          <div className="flex items-center justify-center gap-2 mb-1">
            <Sparkles className="w-5 h-5 text-primary animate-pulse" />
            <CardTitle className="text-lg">מנתח את הפרופיל שלך...</CardTitle>
          </div>
          <p className="text-xs text-muted-foreground">מעבד שלבי ניתוח...</p>
        </CardHeader>

        <CardContent>
          <div className="space-y-3">
            {ANALYSIS_STEPS.map((step, index) => {
              const status: "done" | "active" | "waiting" =
                index < currentStep ? "done" : index === currentStep ? "active" : "waiting";
              const StepIcon = step.icon;

              return (
                <div
                  key={index}
                  className={`flex items-center gap-3 transition-all duration-500 ${
                    status === "waiting" ? "opacity-30" : "opacity-100"
                  }`}
                  data-testid={`analysis-step-${index}`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors duration-300 ${
                      status === "done"
                        ? "bg-green-500/10"
                        : status === "active"
                        ? "bg-primary/10"
                        : "bg-muted"
                    }`}
                  >
                    {status === "done" ? (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    ) : (
                      <StepIcon
                        className={`w-4 h-4 ${
                          status === "active" ? "text-primary animate-pulse" : "text-muted-foreground"
                        }`}
                      />
                    )}
                  </div>

                  <span
                    className={`flex-1 text-sm transition-colors duration-300 ${
                      status === "done"
                        ? "text-foreground"
                        : status === "active"
                        ? "text-foreground font-medium"
                        : "text-muted-foreground"
                    }`}
                  >
                    {step.label}
                  </span>

                  {status === "active" && (
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-primary shrink-0" />
                  )}

                  <span className="sr-only" data-testid={`analysis-step-${index}-status`}>
                    {status}
                  </span>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

const RECOMMENDATIONS_CACHE_KEY = 'careerRecommendationsCache';

function hashAnchorScores(scores: Record<string, number>): string {
  const sorted = Object.keys(scores).sort().map(k => `${k}:${scores[k]}`).join(',');
  return sorted;
}

function getCachedRecommendations(scores: Record<string, number>): GeminiRecommendation[] | null {
  try {
    const raw = localStorage.getItem(RECOMMENDATIONS_CACHE_KEY);
    if (!raw) return null;
    const cache = JSON.parse(raw);
    const hash = hashAnchorScores(scores);
    if (cache.hash === hash && Array.isArray(cache.recommendations) && cache.recommendations.length > 0) {
      return cache.recommendations as GeminiRecommendation[];
    }
  } catch {
    // ignore parse errors
  }
  return null;
}

function setCachedRecommendations(scores: Record<string, number>, recommendations: GeminiRecommendation[]) {
  try {
    const hash = hashAnchorScores(scores);
    localStorage.setItem(RECOMMENDATIONS_CACHE_KEY, JSON.stringify({ hash, recommendations }));
  } catch {
    // ignore storage errors
  }
}

// Read localStorage synchronously so the first render already knows if we have cached data
function readInitialState() {
  try {
    const stored = localStorage.getItem('careerAnchorResults');
    if (!stored) return null;
    const result = JSON.parse(stored) as QuestionnaireResult;
    const cachedRecs = getCachedRecommendations(result.anchorScores);
    return { result, cachedRecs };
  } catch {
    return null;
  }
}

export default function Results() {
  const [, setLocation] = useLocation();

  // Lazy initialisers so the first render never shows the analysis screen if cache exists
  const [result, setResult] = useState<QuestionnaireResult | null>(() => readInitialState()?.result ?? null);
  const [cachedRecs, setCachedRecs] = useState<GeminiRecommendation[] | null>(() => readInitialState()?.cachedRecs ?? null);
  const [analysisPhase, setAnalysisPhase] = useState<"analyzing" | "done">(() => readInitialState()?.cachedRecs ? "done" : "analyzing");
  const [showResults, setShowResults] = useState(() => !!(readInitialState()?.cachedRecs));

  const [currentStep, setCurrentStep] = useState(0);
  const [isExportingPDF, setIsExportingPDF] = useState(false);
  const stepTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const lastStepStartTimeRef = useRef<number | null>(null);

  // Welcome modal only on first real analysis completion, not on every cache-load
  const [welcomeModalOpen, setWelcomeModalOpen] = useState(false);

  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<Array<{ role: "user" | "model"; text: string }>>([]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const chatInputRowRef = useRef<HTMLDivElement | null>(null);

  // Only used for redirect when there is no stored data (state is already initialised above)
  useEffect(() => {
    const stored = localStorage.getItem('careerAnchorResults');
    if (!stored) {
      setLocation('/');
      return;
    }
    // If result wasn't initialised (e.g. parse failed), redirect
    if (!result) {
      setLocation('/');
    }
  }, [setLocation]);

  const recommendationMutation = useMutation({
    mutationFn: async (data: { anchorScores: Record<string, number>; userProfile?: object }) => {
      const res = await apiRequest("POST", "/api/career-recommendations", data);
      return res.json() as Promise<{ recommendations: GeminiRecommendation[] }>;
    },
    onSuccess: (data, variables) => {
      setCachedRecommendations(variables.anchorScores, data.recommendations);
    },
  });

  const getUserProfile = () => {
    try { return JSON.parse(localStorage.getItem('userProfile') || '{}'); } catch { return {}; }
  };

  useEffect(() => {
    if (!result) return;
    if (cachedRecs) return;
    if (recommendationMutation.status !== "idle") return;
    const profile = getUserProfile();
    recommendationMutation.mutate({ anchorScores: result.anchorScores, userProfile: profile });
  }, [result, cachedRecs]);

  // Advance through steps 0–5 on a timer; step 6 waits for the API
  useEffect(() => {
    if (analysisPhase !== "analyzing" || !result) return;

    stepTimerRef.current = setInterval(() => {
      setCurrentStep(prev => {
        if (prev < ANALYSIS_STEPS.length - 1) return prev + 1;
        return prev;
      });
    }, STEP_DURATION_MS);

    return () => {
      if (stepTimerRef.current) clearInterval(stepTimerRef.current);
    };
  }, [analysisPhase, result]);

  // Record the timestamp when the last step first becomes active
  useEffect(() => {
    if (currentStep === ANALYSIS_STEPS.length - 1 && lastStepStartTimeRef.current === null) {
      lastStepStartTimeRef.current = Date.now();
    }
  }, [currentStep]);

  // When on last step AND API done AND at least STEP_DURATION_MS has elapsed → transition
  useEffect(() => {
    if (analysisPhase !== "analyzing") return;
    if (currentStep < ANALYSIS_STEPS.length - 1) return;
    if (recommendationMutation.isPending) return;
    if (lastStepStartTimeRef.current === null) return;

    const elapsed = Date.now() - lastStepStartTimeRef.current;
    const remaining = Math.max(0, STEP_DURATION_MS - elapsed);

    const timeout = setTimeout(() => {
      if (stepTimerRef.current) clearInterval(stepTimerRef.current);
      setAnalysisPhase("done");
    }, remaining);

    return () => clearTimeout(timeout);
  }, [currentStep, recommendationMutation.isPending, analysisPhase]);

  // Trigger fade-in and welcome modal only when transitioning from analysis (not on cache-load)
  useEffect(() => {
    if (analysisPhase === "done" && !showResults) {
      requestAnimationFrame(() => setShowResults(true));
      setWelcomeModalOpen(true);
    }
  }, [analysisPhase]);

  // Welcome message + scroll to top of chat when opened
  useEffect(() => {
    if (chatOpen) {
      if (chatMessages.length === 0) {
        setChatMessages([{ role: "model", text: "שלום! אני כאן לענות על שאלות לגבי פרופיל המצפנים שלך. מה תרצה לדעת?" }]);
      }
      setTimeout(() => chatInputRowRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 50);
    }
  }, [chatOpen]);

  const handleSendChat = async () => {
    if (!chatInput.trim() || chatLoading || !result) return;
    const userText = chatInput.trim();
    const historyBeforeSend = chatMessages;
    setChatMessages(prev => [...prev, { role: "user" as const, text: userText }]);
    setChatInput("");
    setChatLoading(true);

    const streamingIndex = historyBeforeSend.length + 1;
    setChatMessages(prev => [...prev, { role: "model" as const, text: "" }]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userText,
          history: historyBeforeSend,
          context: {
            anchorScores: result.anchorScores,
            primaryAnchorId: result.primaryAnchor.id,
            primaryAnchorName: result.primaryAnchor.name,
            secondaryAnchorName: result.secondaryAnchor?.name,
            allAnchorsRanked: result.allAnchorsRanked.map(item => ({
              id: item.anchor.id,
              name: item.anchor.name,
              score: item.score,
            })),
          },
        }),
      });

      if (!res.ok || !res.body) {
        setChatMessages(prev =>
          prev.map((m, i) => i === streamingIndex ? { ...m, text: "מצטערים, אירעה שגיאה. אנא נסה שוב." } : m)
        );
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let accumulatedText = "";
      let streamDone = false;

      while (!streamDone) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          const payload = line.slice(6).trim();
          if (payload === "[DONE]") {
            streamDone = true;
            break;
          }
          try {
            const parsed = JSON.parse(payload);
            if (parsed.error) {
              accumulatedText = "מצטערים, אירעה שגיאה. אנא נסה שוב.";
              streamDone = true;
            } else if (parsed.text) {
              accumulatedText += parsed.text;
            }
            setChatMessages(prev =>
              prev.map((m, i) => i === streamingIndex ? { ...m, text: accumulatedText } : m)
            );
          } catch {
            // ignore malformed SSE lines
          }
        }
      }

      if (!accumulatedText) {
        setChatMessages(prev =>
          prev.map((m, i) => i === streamingIndex ? { ...m, text: "מצטערים, לא התקבלה תגובה." } : m)
        );
      }
    } catch {
      setChatMessages(prev =>
        prev.map((m, i) => i === streamingIndex ? { ...m, text: "מצטערים, אירעה שגיאה. אנא נסה שוב." } : m)
      );
    } finally {
      setChatLoading(false);
    }
  };

  if (!result) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">טוען...</div>
      </div>
    );
  }

  if (analysisPhase === "analyzing") {
    return <AnalysisScreen currentStep={currentStep} />;
  }

  const getShortLabel = (name: string) => {
    const parts = name.split(' ');
    if (parts[0] === 'מצפן' && parts.length > 1) {
      return parts.slice(1).join(' ');
    }
    return parts[0];
  };

  const chartData = careerAnchors.map(anchor => ({
    anchor: getShortLabel(anchor.name),
    fullName: anchor.name,
    score: result.anchorScores[anchor.id],
    maxScore: 15
  }));

  const PrimaryIcon = anchorIconMap[result.primaryAnchor.id] || Wrench;
  const primaryColor = anchorColorMap[result.primaryAnchor.id] ?? "hsl(217, 91%, 60%)";

  const handleStartOver = () => {
    localStorage.removeItem('careerAnchorResults');
    localStorage.removeItem(RECOMMENDATIONS_CACHE_KEY);
    localStorage.removeItem('questionnaireProgress');
    localStorage.removeItem('userProfile');
    setLocation('/questionnaire');
  };

  const handleChangeAnswers = () => {
    setLocation('/questionnaire');
  };

  const handleExportPDF = async () => {
    setIsExportingPDF(true);
    const noPrintEls = document.querySelectorAll<HTMLElement>('#results-page .no-print');
    noPrintEls.forEach(el => { el.style.opacity = '0'; el.style.pointerEvents = 'none'; });
    try {
      const [{ toJpeg }, { default: jsPDF }] = await Promise.all([
        import('html-to-image'),
        import('jspdf'),
      ]);

      const pageEl = document.getElementById('results-page');
      if (!pageEl) return;

      const dataUrl = await toJpeg(pageEl, {
        quality: 0.92,
        backgroundColor: '#ffffff',
        pixelRatio: 2,
      });

      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
      const pageW = pdf.internal.pageSize.getWidth();
      const pageH = pdf.internal.pageSize.getHeight();

      const img = new Image();
      img.src = dataUrl;
      await new Promise(res => { img.onload = res; });
      const ratio = pageW / img.width;
      const scaledH = img.height * ratio;

      let yOffset = 0;
      while (yOffset < scaledH) {
        if (yOffset > 0) pdf.addPage();
        pdf.addImage(dataUrl, 'JPEG', 0, -yOffset, pageW, scaledH);
        yOffset += pageH;
      }

      pdf.save('מצפן-הקריירה-תוצאות.pdf');
    } catch (err) {
      console.error('PDF export failed:', err);
    } finally {
      noPrintEls.forEach(el => { el.style.opacity = ''; el.style.pointerEvents = ''; });
      setIsExportingPDF(false);
    }
  };

  const topCareers = cachedRecs ?? recommendationMutation.data?.recommendations ?? [];

  const anchorsInResults = Array.from(new Set(topCareers.map(c => c.anchorId)))
    .map(id => careerAnchors.find(a => a.id === id))
    .filter(Boolean) as typeof careerAnchors;

  return (
    <>
    <ResultsWelcomeModal
      open={welcomeModalOpen}
      onClose={() => setWelcomeModalOpen(false)}
    />
    <div
      id="results-page"
      className={`min-h-screen bg-background transition-all duration-300 ${
        showResults ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[10px]"
      }`}
      dir="rtl"
    >
      {/* ── Header ── */}
      <div className="py-4 px-4">
        <div className="relative max-w-4xl mx-auto">
          <div className="flex justify-center mb-4">
            <img src={logoSrc} alt="CareerUp" className="h-9 md:h-11 w-auto" data-testid="img-logo" />
          </div>

          <div className="flex items-center justify-between mb-4">
            <Link href="/" className="no-print">
              <Button variant="ghost" size="sm" className="gap-2" data-testid="button-back-home">
                <Home className="w-4 h-4" />
                <span>דף הבית</span>
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleExportPDF} disabled={isExportingPDF} className="gap-2" data-testid="button-export-pdf">
                {isExportingPDF ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                <span>{isExportingPDF ? 'מוריד PDF...' : 'ייצוא PDF'}</span>
              </Button>
              <Button variant="outline" size="sm" onClick={handleChangeAnswers} className="gap-2 no-print" data-testid="button-change-answers">
                <PenLine className="w-4 h-4" />
                <span>שנה תשובות</span>
              </Button>
              <Button variant="outline" size="sm" onClick={handleStartOver} className="gap-2 no-print" data-testid="button-start-over">
                <RotateCcw className="w-4 h-4" />
                <span>התחל מחדש</span>
              </Button>
            </div>
          </div>

          {/* ── Primary Anchor Card ── */}
          <div className="text-center mb-3">
            <Badge variant="secondary" className="mb-2">התוצאות שלך</Badge>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              מצפן הקריירה שלך
            </h1>
          </div>

          <Card className="mb-4">
            <CardContent className="p-4 md:p-6">
              <div className="flex flex-col md:flex-row items-center gap-4">
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${primaryColor}20` }}
                >
                  <PrimaryIcon className="w-10 h-10" style={{ color: primaryColor }} />
                </div>
                <div className="flex-1 text-center md:text-right">
                  <h2
                    className="text-2xl md:text-3xl font-bold text-foreground mb-1"
                    data-testid="primary-anchor-name"
                  >
                    {result.primaryAnchor.name}
                  </h2>
                  <p className="text-sm text-muted-foreground mb-2">
                    {result.primaryAnchor.nameEn}
                  </p>
                  <p className="text-muted-foreground leading-relaxed" data-testid="primary-anchor-description">
                    {result.primaryAnchor.description}
                  </p>
                </div>
              </div>
              {result.secondaryAnchor && (
                <div className="mt-4 pt-4 border-t border-border text-center md:text-right">
                  <p className="text-sm text-muted-foreground">
                    המצפן המשני שלך:{" "}
                    <span className="font-semibold text-foreground">
                      {result.secondaryAnchor.name}
                    </span>
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* ── Main Content ── */}
      <div className="container mx-auto px-4 pb-8">
        <div className="max-w-4xl mx-auto space-y-4">

          {/* ── Radar Chart Card ── */}
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl">פרופיל העוגנים שלך</CardTitle>
                {chatOpen ? (
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setChatOpen(false)}
                    className="flex items-center gap-1.5 text-sm"
                    data-testid="button-open-chat"
                  >
                    <MessageCircle className="w-4 h-4" />
                    סגור שיחה
                  </Button>
                ) : (
                  /* AI Chat button — avatar pill style */
                  <div style={{ position: "relative", display: "inline-flex", alignItems: "center" }}>
                    <button
                      onClick={() => setChatOpen(true)}
                      data-testid="button-open-chat"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        flexDirection: "row",
                        background: "linear-gradient(135deg, #2563eb 0%, #4f83f5 100%)",
                        color: "white",
                        borderRadius: "999px",
                        padding: "9px 58px 9px 16px",
                        fontSize: "15px",
                        fontWeight: 800,
                        fontFamily: "'Assistant', sans-serif",
                        border: "none",
                        cursor: "pointer",
                        boxShadow: "0 4px 16px rgba(37,99,235,0.40)",
                        gap: "10px",
                        whiteSpace: "nowrap",
                        direction: "ltr",
                        lineHeight: 1.2,
                      }}
                    >
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                        <circle cx="9" cy="11" r="1" fill="white" stroke="none"/>
                        <circle cx="12" cy="11" r="1" fill="white" stroke="none"/>
                        <circle cx="15" cy="11" r="1" fill="white" stroke="none"/>
                      </svg>
                      <span style={{ direction: "rtl", unicodeBidi: "embed" }}>שוחח עם יועץ AI</span>
                    </button>
                    {/* Dolphin avatar — white circle overflowing the right edge */}
                    <div style={{
                      position: "absolute",
                      right: -8,
                      top: "50%",
                      transform: "translateY(-50%)",
                      width: 58,
                      height: 58,
                      borderRadius: "50%",
                      border: "2.5px solid white",
                      overflow: "hidden",
                      background: "white",
                      boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
                      pointerEvents: "none",
                      flexShrink: 0,
                    }}>
                      <img
                        src="/dolphin-advisor.png"
                        alt=""
                        style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 10%", display: "block" }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-72 md:h-88 w-full" data-testid="radar-chart">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={chartData} margin={{ top: 20, right: 30, bottom: 20, left: 30 }}>
                    <PolarGrid stroke="hsl(var(--border))" />
                    <PolarAngleAxis
                      dataKey="anchor"
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }}
                    />
                    <PolarRadiusAxis
                      angle={90}
                      domain={[0, 15]}
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
                    />
                    <Tooltip
                      content={({ payload }) => {
                        if (payload && payload[0]) {
                          const data = payload[0].payload;
                          return (
                            <div className="bg-popover border border-border rounded-md p-3 shadow-lg">
                              <p className="font-semibold text-foreground">{data.fullName}</p>
                              <p className="text-muted-foreground">ציון: {data.score} / 15</p>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Radar
                      name="ציון"
                      dataKey="score"
                      stroke="hsl(var(--primary))"
                      fill="hsl(var(--primary))"
                      fillOpacity={0.3}
                      strokeWidth={2}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              {/* All 8 anchors ranked */}
              <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-2">
                {result.allAnchorsRanked.map((item, index) => {
                  const Icon = anchorIconMap[item.anchor.id] || Wrench;
                  const color = anchorColorMap[item.anchor.id] ?? primaryColor;
                  return (
                    <div
                      key={item.anchor.id}
                      className="flex items-center gap-2 p-2.5 rounded-md bg-muted/40"
                      data-testid={`anchor-rank-card-${item.anchor.id}`}
                    >
                      <div
                        className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
                        style={{ backgroundColor: `${color}20` }}
                      >
                        <Icon className="w-3.5 h-3.5" style={{ color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-muted-foreground leading-none mb-0.5">#{index + 1}</p>
                        <p className="text-xs font-medium text-foreground truncate">
                          {item.anchor.name.replace('מצפן ', '')}
                        </p>
                      </div>
                      <Badge variant="secondary" className="shrink-0 text-xs px-1.5">
                        {item.score}
                      </Badge>
                    </div>
                  );
                })}
              </div>

              {/* ── Inline AI Chat ── */}
              {chatOpen && (
                <div className="mt-4 border-t border-border pt-4" data-testid="inline-chat">
                  <div
                    className="flex flex-col gap-2 max-h-72 overflow-y-auto mb-3"
                    data-testid="chat-messages"
                  >
                    {chatMessages.map((msg, i) => {
                      const isStreamingMsg = chatLoading && msg.role === "model" && i === chatMessages.length - 1;
                      return (
                        <div
                          key={i}
                          className={cn(
                            "flex",
                            msg.role === "user" ? "justify-start" : "justify-end"
                          )}
                        >
                          <div
                            className={cn(
                              "max-w-[80%] rounded-2xl px-3 py-2 text-sm leading-relaxed whitespace-pre-wrap",
                              msg.role === "user"
                                ? "bg-primary/10 text-primary rounded-tr-sm"
                                : "bg-muted text-foreground rounded-tl-sm"
                            )}
                          >
                            {isStreamingMsg && !msg.text ? (
                              <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
                            ) : (
                              <>
                                {msg.text}
                                {isStreamingMsg && (
                                  <span className="inline-block w-0.5 h-4 bg-foreground/60 animate-pulse ml-0.5 align-middle" />
                                )}
                              </>
                            )}
                          </div>
                        </div>
                      );
                    })}
                    <div ref={chatEndRef} />
                  </div>

                  <div ref={chatInputRowRef} className="flex gap-2">
                    <Button
                      size="icon"
                      onClick={handleSendChat}
                      disabled={chatLoading || !chatInput.trim()}
                      data-testid="button-send-chat"
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                    <Input
                      value={chatInput}
                      onChange={e => setChatInput(e.target.value)}
                      onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSendChat(); } }}
                      placeholder="שאל שאלה..."
                      className="flex-1 text-right"
                      disabled={chatLoading}
                      dir="rtl"
                      data-testid="chat-input"
                    />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* ── AI Career Recommendations Card ── */}
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <CardTitle className="text-xl">20 הקריירות המומלצות לך</CardTitle>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground bg-muted/60 px-2 py-0.5 rounded-full" data-testid="badge-ai">
                      <Sparkles className="w-3 h-3" />
                      <span>AI</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    נבחרו ודורגו על ידי AI לפי פרופיל המצפנים הייחודי שלך
                  </p>
                </div>
                {topCareers.length > 0 && (
                  <Badge variant="outline" className="shrink-0 text-sm px-3 py-1" data-testid="careers-count-badge">
                    {topCareers.length} מקצועות
                  </Badge>
                )}
              </div>

              {/* Legend */}
              {anchorsInResults.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {anchorsInResults.map(anchor => {
                    const Icon = anchorIconMap[anchor.id] || Wrench;
                    const color = anchorColorMap[anchor.id] ?? primaryColor;
                    return (
                      <div
                        key={anchor.id}
                        className="flex items-center gap-1.5 text-xs text-muted-foreground"
                      >
                        <div
                          className="w-4 h-4 rounded-full flex items-center justify-center"
                          style={{ backgroundColor: `${color}25` }}
                        >
                          <Icon className="w-2.5 h-2.5" style={{ color }} />
                        </div>
                        <span>{anchor.name.replace('מצפן ', '')}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardHeader>

            <CardContent>
              {recommendationMutation.isError && (
                <div className="text-center py-8" data-testid="ai-error-state">
                  <p className="text-sm text-muted-foreground mb-3">לא ניתן לטעון המלצות כרגע</p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      recommendationMutation.mutate({ anchorScores: result.anchorScores, userProfile: getUserProfile() });
                    }}
                    data-testid="button-retry-ai"
                  >
                    נסה שוב
                  </Button>
                </div>
              )}

              {topCareers.length > 0 && (
                <div
                  className="grid grid-cols-1 md:grid-cols-2 gap-2"
                  data-testid="careers-list"
                >
                  {topCareers.map((occ) => (
                    <OccupationCard key={occ.rank} occ={occ} />
                  ))}
                </div>
              )}

              {!recommendationMutation.isError && topCareers.length === 0 && (
                <p className="text-muted-foreground text-center py-8">אין נתונים זמינים</p>
              )}
            </CardContent>
          </Card>

          {/* ── Summary Report Card ── */}
          <Card className="report-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-xl">סיכום הדוח שלך</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Score summary table */}
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-2">ציוני כל העוגנים</h3>
                  <div className="space-y-2">
                    {result.allAnchorsRanked.map((item, index) => {
                      const color = anchorColorMap[item.anchor.id] ?? primaryColor;
                      const pct = Math.round((item.score / 15) * 100);
                      return (
                        <div key={item.anchor.id} className="flex items-center gap-3">
                          <span className="text-xs text-muted-foreground w-4 text-center shrink-0">
                            {index + 1}
                          </span>
                          <span
                            className="text-sm text-foreground shrink-0 w-44 truncate text-right"
                            data-testid={`report-anchor-name-${item.anchor.id}`}
                          >
                            {item.anchor.name}
                          </span>
                          <div className="flex-1 bg-muted rounded-full h-2 overflow-hidden">
                            <div
                              className="h-2 rounded-full transition-all"
                              style={{ width: `${pct}%`, backgroundColor: color }}
                              data-testid={`report-anchor-bar-${item.anchor.id}`}
                            />
                          </div>
                          <span
                            className="text-sm font-semibold text-foreground shrink-0 w-12 text-left"
                            data-testid={`report-anchor-score-${item.anchor.id}`}
                          >
                            {item.score} / 15
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Interpretation */}
                <div className="pt-3 border-t border-border">
                  <h3 className="text-sm font-semibold text-foreground mb-2">פרשנות</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    המצפן הראשי שלך הוא <strong className="text-foreground">{result.primaryAnchor.name}</strong>{result.secondaryAnchor ? `, ומצפן משני הוא ${result.secondaryAnchor.name}` : ''}. רשימת 20 הקריירות שלמעלה נבחרה ודורגה על ידי AI על בסיס פרופיל המצפנים המלא שלך, תוך שקלול כל המצפנים לפי עוצמתם. {result.primaryAnchor.description}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

        </div>
      </div>
    </div>

    </>
  );
}
