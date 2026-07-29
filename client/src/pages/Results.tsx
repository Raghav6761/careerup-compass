import TutorialVideoButton from "@/components/TutorialVideoButton";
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
  MessageCircle, Send, Star, TrendingUp, Building2, Network, Coffee, AlertTriangle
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
  hasCombinedAnchors,
  getAnchorPct,
} from "@/lib/careerAnchors";
import { useAuth } from "@clerk/clerk-react";
import { CENTRAL_API_URL } from "@/lib/auth";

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
  { icon: Database, label: "מנתח את עוצמת העוגנים" },
  { icon: Calculator, label: "מחשב התאמה אישית" },
  { icon: Sparkles, label: "שולח ל-AI לניתוח" },
  { icon: Trophy, label: "AI מעמיק בפרופיל שלך" },
  { icon: FileText, label: "מכין את הדוח האישי שלך..." },
];

const INSIGHT_FIELDS = [
  { key: "mostImportant",  label: "מה הכי חשוב לך בתפקיד?",    icon: Star,          bgClass: "bg-yellow-100 dark:bg-yellow-900/40", iconClass: "text-yellow-600 dark:text-yellow-400" },
  { key: "negotiation",    label: "על מה תתמקח בחוזה?",         icon: Scale,         bgClass: "bg-blue-100 dark:bg-blue-900/40",    iconClass: "text-blue-600 dark:text-blue-400" },
  { key: "promotionType",  label: "סוג הקידום שישמח אותך",       icon: TrendingUp,    bgClass: "bg-green-100 dark:bg-green-900/40",  iconClass: "text-green-600 dark:text-green-400" },
  { key: "orgType",        label: "גודל וסוג ארגון מתאים",       icon: Building2,     bgClass: "bg-purple-100 dark:bg-purple-900/40",iconClass: "text-purple-600 dark:text-purple-400" },
  { key: "centralization", label: "רמת ריכוזיות מועדפת",         icon: Network,       bgClass: "bg-orange-100 dark:bg-orange-900/40",iconClass: "text-orange-600 dark:text-orange-400" },
  { key: "workCulture",    label: "תרבות וסביבת עבודה",          icon: Coffee,        bgClass: "bg-pink-100 dark:bg-pink-900/40",    iconClass: "text-pink-600 dark:text-pink-400" },
  { key: "redFlag",        label: "דגל אדום — ממה להיזהר",       icon: AlertTriangle, bgClass: "bg-red-100 dark:bg-red-900/40",      iconClass: "text-red-600 dark:text-red-400" },
] as const;

const INSIGHT_GROUPS: { label: string; icon: typeof AlertTriangle; keys: string[] }[] = [
  { label: "הסבר פסיכולוגי",        icon: Lightbulb,     keys: ["mostImportant"] },
  { label: "סביבת עבודה מתאימה",    icon: Building2,     keys: ["orgType", "centralization", "workCulture"] },
  { label: "דפוסי החלטות קריירה",   icon: TrendingUp,    keys: ["negotiation", "promotionType"] },
  { label: "סיכונים אפשריים",       icon: AlertTriangle, keys: ["redFlag"] },
];

const STEP_DURATION_MS = 3500;

interface AnchorInsights {
  mostImportant: string;
  negotiation: string;
  promotionType: string;
  orgType: string;
  centralization: string;
  workCulture: string;
  redFlag: string;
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

const INSIGHTS_CACHE_KEY = 'careerInsightsCache';

function hashAnchorScores(scores: Record<string, number>): string {
  return Object.keys(scores).sort().map(k => `${k}:${scores[k]}`).join(',');
}

function getCachedInsights(scores: Record<string, number>): AnchorInsights | null {
  try {
    const raw = localStorage.getItem(INSIGHTS_CACHE_KEY);
    if (!raw) return null;
    const cache = JSON.parse(raw);
    if (cache.hash === hashAnchorScores(scores) && cache.insights) {
      return cache.insights as AnchorInsights;
    }
  } catch { /* ignore */ }
  return null;
}

function saveInsightsToCache(scores: Record<string, number>, insights: AnchorInsights) {
  try {
    localStorage.setItem(INSIGHTS_CACHE_KEY, JSON.stringify({ hash: hashAnchorScores(scores), insights }));
  } catch { /* ignore */ }
}

// Read localStorage synchronously so the first render already knows if we have cached data
function readInitialState() {
  try {
    const stored = localStorage.getItem('careerAnchorResults');
    if (!stored) return null;
    const result = JSON.parse(stored) as QuestionnaireResult;
    const cachedInsights = getCachedInsights(result.anchorScores);
    return { result, cachedInsights };
  } catch {
    return null;
  }
}

export default function Results() {
  const [, setLocation] = useLocation();
  const { isSignedIn, getToken } = useAuth();

  // Lazy initialisers so the first render never shows the analysis screen if cache exists
  const [result, setResult] = useState<QuestionnaireResult | null>(() => readInitialState()?.result ?? null);
  const [cachedInsights, setCachedInsights] = useState<AnchorInsights | null>(() => readInitialState()?.cachedInsights ?? null);
  const [analysisPhase, setAnalysisPhase] = useState<"analyzing" | "done">(() => readInitialState()?.cachedInsights ? "done" : "analyzing");
  const [showResults, setShowResults] = useState(() => !!(readInitialState()?.cachedInsights));

  const [currentStep, setCurrentStep] = useState(0);
  const [isExportingPDF, setIsExportingPDF] = useState(false);
  const stepTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const lastStepStartTimeRef = useRef<number | null>(null);

  const [welcomeModalOpen, setWelcomeModalOpen] = useState(false);
  // Confetti only fires the very first time the report is seen
  const [showConfetti, setShowConfetti] = useState(false);

  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<Array<{ role: "user" | "model"; text: string }>>([]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const chatInputRowRef = useRef<HTMLDivElement | null>(null);

  const [scoresChatOpen, setScoresChatOpen] = useState(false);
  const [scoresChatMessages, setScoresChatMessages] = useState<Array<{ role: "user" | "model"; text: string }>>([]);
  const [scoresChatInput, setScoresChatInput] = useState("");
  const [scoresChatLoading, setScoresChatLoading] = useState(false);
  const scoresChatEndRef = useRef<HTMLDivElement | null>(null);
  const scoresChatInputRowRef = useRef<HTMLDivElement | null>(null);

  const [insightsChatOpen, setInsightsChatOpen] = useState(false);
  const [insightsChatMessages, setInsightsChatMessages] = useState<Array<{ role: "user" | "model"; text: string }>>([]);
  const [insightsChatInput, setInsightsChatInput] = useState("");
  const [insightsChatLoading, setInsightsChatLoading] = useState(false);
  const insightsChatEndRef = useRef<HTMLDivElement | null>(null);
  const insightsChatInputRowRef = useRef<HTMLDivElement | null>(null);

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

  const insightsMutation = useMutation({
    mutationFn: async (data: { anchorScores: Record<string, number>; userProfile?: object }) => {
      let authToken: string | null = null;
      try { authToken = await getToken(); } catch { /* not signed in */ }
      const res = await fetch("/api/anchor-insights", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
        },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) {
        const text = (await res.text()) || res.statusText;
        throw new Error(`${res.status}: ${text}`);
      }
      return res.json() as Promise<{ insights: AnchorInsights }>;
    },
    onSuccess: (data, variables) => {
      setCachedInsights(data.insights);
      saveInsightsToCache(variables.anchorScores, data.insights);
    },
  });

  const getUserProfile = () => {
    try { return JSON.parse(localStorage.getItem('userProfile') || '{}'); } catch { return {}; }
  };

  useEffect(() => {
    if (!result) return;
    if (cachedInsights) return;
    if (insightsMutation.status !== "idle") return;
    const profile = getUserProfile();
    insightsMutation.mutate({ anchorScores: result.anchorScores, userProfile: profile });
  }, [result, cachedInsights]);

  // ── Persist the completed assessment to the central hub (auth + storage). ──
  // Fires once the insights step has *settled* (success → row with insights;
  // error/local-dev with no Gemini → row with null insights), so a missing AI
  // layer never blocks the save. Deduped via a localStorage marker so a page
  // refresh re-rendering an already-saved result never inserts a duplicate row.
  const centralSavedRef = useRef(false);
  useEffect(() => {
    if (centralSavedRef.current) return;
    if (!result || !isSignedIn) return;
    if (insightsMutation.isPending) return;
    const insightsSettled =
      insightsMutation.status === "success" || insightsMutation.status === "error" || !!cachedInsights;
    if (!insightsSettled) return; // idle + no cache = still waiting for the insights trigger

    const profile = getUserProfile();
    // status/goal/education/ageRange are required by the schema — skip the save
    // for incomplete/preview states instead of sending a request that would 400.
    if (!profile.status || !profile.goal || !profile.education || !profile.ageRange) return;

    const saveHash = hashAnchorScores(result.anchorScores);
    try {
      if (localStorage.getItem("compassCentralSaved") === saveHash) {
        centralSavedRef.current = true;
        return;
      }
    } catch { /* ignore */ }

    centralSavedRef.current = true;
    void (async () => {
      try {
        const token = await getToken();
        if (!token) {
          centralSavedRef.current = false;
          return;
        }

        let answers: Record<string, number> = {};
        try {
          answers = JSON.parse(localStorage.getItem("questionnaireProgress") || "{}").answers || {};
        } catch { /* ignore */ }

        const s = result.anchorScores;
        const round = (n: number) => Math.round(n ?? 0); // a tie-breaker can make a score X.5
        const tie = (result as { tieBreaker?: { used: boolean; anchorId: string | null } }).tieBreaker;
        const ins = cachedInsights;

        const payload = {
          answers,
          tieBreakerUsed: tie?.used ?? false,
          tieBreakerAnchorId: tie?.anchorId ?? null,
          scoreTechnical: round(s.technical),
          scoreManagerial: round(s.managerial),
          scoreAutonomy: round(s.autonomy),
          scoreSecurity: round(s.security),
          scoreEntrepreneurial: round(s.entrepreneurial),
          scoreService: round(s.service),
          scoreChallenge: round(s.challenge),
          scoreLifestyle: round(s.lifestyle),
          primaryAnchorId: result.primaryAnchor.id,
          secondaryAnchorId: result.secondaryAnchor?.id ?? null,
          isCombined: hasCombinedAnchors(result),
          status: profile.status,
          goal: profile.goal,
          education: profile.education,
          educationDetails: profile.educationDetails || null,
          ageRange: profile.ageRange,
          passions: profile.passions || null,
          currentRole: profile.currentRole || null,
          cvText: profile.cvText || null,
          cvFileName: profile.cvFileName || null,
          insightMostImportant: ins?.mostImportant ?? null,
          insightNegotiation: ins?.negotiation ?? null,
          insightPromotionType: ins?.promotionType ?? null,
          insightOrgType: ins?.orgType ?? null,
          insightCentralization: ins?.centralization ?? null,
          insightWorkCulture: ins?.workCulture ?? null,
          insightRedFlag: ins?.redFlag ?? null,
          source: "careerup_web",
        };

        const resp = await fetch(`${CENTRAL_API_URL}/api/compass/results`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
          body: JSON.stringify(payload),
        });
        if (resp.ok) {
          try { localStorage.setItem("compassCentralSaved", saveHash); } catch { /* ignore */ }
        } else {
          centralSavedRef.current = false; // allow a retry on a later settle/re-render
        }
      } catch (err) {
        // Non-blocking: saving to the hub must never break the results UI.
        console.warn("compass: central save failed", err);
        centralSavedRef.current = false;
      }
    })();
  }, [result, isSignedIn, insightsMutation.status, insightsMutation.isPending, cachedInsights, getToken]);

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
    if (insightsMutation.isPending) return;
    if (lastStepStartTimeRef.current === null) return;

    const elapsed = Date.now() - lastStepStartTimeRef.current;
    const remaining = Math.max(0, STEP_DURATION_MS - elapsed);

    const timeout = setTimeout(() => {
      if (stepTimerRef.current) clearInterval(stepTimerRef.current);
      setAnalysisPhase("done");
    }, remaining);

    return () => clearTimeout(timeout);
  }, [currentStep, insightsMutation.isPending, analysisPhase]);

  // Trigger fade-in and welcome modal whenever results become ready
  useEffect(() => {
    if (analysisPhase !== "done") return;
    if (!showResults) {
      requestAnimationFrame(() => setShowResults(true));
    }
    // Welcome modal + confetti only on the very first visit (tracked in localStorage)
    const confettiKey = "careerConfettiShown";
    const isFirstTime = !localStorage.getItem(confettiKey);
    if (!isFirstTime) {
      setShowConfetti(false);
      return;
    }
    localStorage.setItem(confettiKey, "1");
    setShowConfetti(true);
    // Give the page a moment to paint before opening the modal
    const delay = showResults ? 500 : 50;
    const t = setTimeout(() => setWelcomeModalOpen(true), delay);
    return () => clearTimeout(t);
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

  useEffect(() => {
    if (scoresChatOpen) {
      if (scoresChatMessages.length === 0) {
        setScoresChatMessages([{ role: "model", text: "שלום! אני כאן לענות על שאלות לגבי ציוני המצפנים שלך. מה תרצה לדעת?" }]);
      }
      setTimeout(() => scoresChatInputRowRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 50);
    }
  }, [scoresChatOpen]);

  useEffect(() => {
    if (insightsChatOpen) {
      if (insightsChatMessages.length === 0) {
        setInsightsChatMessages([{ role: "model", text: "שלום! אני כאן לענות על שאלות לגבי התובנות בפרופיל שלך. מה תרצה לדעת?" }]);
      }
      setTimeout(() => insightsChatInputRowRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 50);
    }
  }, [insightsChatOpen]);

  type ChatMsg = { role: "user" | "model"; text: string };

  const streamChat = async (
    userText: string,
    history: ChatMsg[],
    setMsgs: (fn: (prev: ChatMsg[]) => ChatMsg[]) => void,
    setLoading: (v: boolean) => void,
    chatContext: object
  ) => {
    if (!result) return;
    const streamingIndex = history.length + 1;
    try {
      let authToken: string | null = null;
      try { authToken = await getToken(); } catch { /* not signed in */ }
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
        },
        body: JSON.stringify({ message: userText, history, context: chatContext }),
      });
      if (!res.ok || !res.body) {
        setMsgs(prev => prev.map((m, i) => i === streamingIndex ? { ...m, text: "מצטערים, אירעה שגיאה. אנא נסה שוב." } : m));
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
          if (payload === "[DONE]") { streamDone = true; break; }
          try {
            const parsed = JSON.parse(payload);
            if (parsed.error) { accumulatedText = "מצטערים, אירעה שגיאה. אנא נסה שוב."; streamDone = true; }
            else if (parsed.text) { accumulatedText += parsed.text; }
            setMsgs(prev => prev.map((m, i) => i === streamingIndex ? { ...m, text: accumulatedText } : m));
          } catch { /* ignore malformed SSE lines */ }
        }
      }
      if (!accumulatedText) {
        setMsgs(prev => prev.map((m, i) => i === streamingIndex ? { ...m, text: "מצטערים, לא התקבלה תגובה." } : m));
      }
    } catch {
      setMsgs(prev => prev.map((m, i) => i === streamingIndex ? { ...m, text: "מצטערים, אירעה שגיאה. אנא נסה שוב." } : m));
    } finally {
      setLoading(false);
    }
  };

  const handleSendChat = async () => {
    if (!chatInput.trim() || chatLoading || !result) return;
    const userText = chatInput.trim();
    const historyBeforeSend = chatMessages;
    setChatMessages(prev => [...prev, { role: "user" as const, text: userText }]);
    setChatInput("");
    setChatLoading(true);
    setChatMessages(prev => [...prev, { role: "model" as const, text: "" }]);
    await streamChat(userText, historyBeforeSend, setChatMessages, setChatLoading, {
      anchorScores: result.anchorScores,
      primaryAnchorId: result.primaryAnchor.id,
      primaryAnchorName: result.primaryAnchor.name,
      secondaryAnchorName: result.secondaryAnchor?.name,
      allAnchorsRanked: result.allAnchorsRanked.map(item => ({ id: item.anchor.id, name: item.anchor.name, score: item.score })),
    });
  };

  const handleSendScoresChat = async () => {
    if (!scoresChatInput.trim() || scoresChatLoading || !result) return;
    const userText = scoresChatInput.trim();
    const historyBeforeSend = scoresChatMessages;
    setScoresChatMessages(prev => [...prev, { role: "user" as const, text: userText }]);
    setScoresChatInput("");
    setScoresChatLoading(true);
    setScoresChatMessages(prev => [...prev, { role: "model" as const, text: "" }]);
    await streamChat(userText, historyBeforeSend, setScoresChatMessages, setScoresChatLoading, {
      anchorScores: result.anchorScores,
      primaryAnchorId: result.primaryAnchor.id,
      primaryAnchorName: result.primaryAnchor.name,
      secondaryAnchorName: result.secondaryAnchor?.name,
      allAnchorsRanked: result.allAnchorsRanked.map(item => ({ id: item.anchor.id, name: item.anchor.name, score: item.score })),
    });
  };

  const handleSendInsightsChat = async () => {
    if (!insightsChatInput.trim() || insightsChatLoading || !result) return;
    const currentInsights = cachedInsights ?? insightsMutation.data?.insights ?? null;
    const userText = insightsChatInput.trim();
    const historyBeforeSend = insightsChatMessages;
    setInsightsChatMessages(prev => [...prev, { role: "user" as const, text: userText }]);
    setInsightsChatInput("");
    setInsightsChatLoading(true);
    setInsightsChatMessages(prev => [...prev, { role: "model" as const, text: "" }]);
    await streamChat(userText, historyBeforeSend, setInsightsChatMessages, setInsightsChatLoading, {
      anchorScores: result.anchorScores,
      primaryAnchorId: result.primaryAnchor.id,
      primaryAnchorName: result.primaryAnchor.name,
      secondaryAnchorName: result.secondaryAnchor?.name,
      allAnchorsRanked: result.allAnchorsRanked.map(item => ({ id: item.anchor.id, name: item.anchor.name, score: item.score })),
    });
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
    maxScore: 25
  }));

  const PrimaryIcon = anchorIconMap[result.primaryAnchor.id] || Wrench;
  const primaryColor = anchorColorMap[result.primaryAnchor.id] ?? "hsl(217, 91%, 60%)";
  const isCombined = hasCombinedAnchors(result);
  const combinedSecond = isCombined ? result.allAnchorsRanked[1] : null;
  const SecondaryIcon = combinedSecond ? (anchorIconMap[combinedSecond.anchor.id] || Wrench) : null;
  const secondaryColor = combinedSecond ? (anchorColorMap[combinedSecond.anchor.id] ?? "hsl(217, 91%, 60%)") : null;

  const handleStartOver = () => {
    localStorage.removeItem('careerAnchorResults');
    localStorage.removeItem(INSIGHTS_CACHE_KEY);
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

      const PIXEL_RATIO = 2;

      // Capture the real element — no DOM changes, no visual jump
      const dataUrl = await toJpeg(pageEl, {
        quality: 0.92,
        backgroundColor: '#ffffff',
        pixelRatio: PIXEL_RATIO,
      });

      // Find the actual content container to know how wide the content really is
      const containerEl = document.getElementById('pdf-content');
      const pageRect = pageEl.getBoundingClientRect();
      const contentRect = (containerEl ?? pageEl).getBoundingClientRect();

      // Calculate horizontal crop in image-pixel coordinates
      const cropLeft  = Math.round((contentRect.left  - pageRect.left)  * PIXEL_RATIO);
      const cropRight = Math.round((pageRect.right     - contentRect.right) * PIXEL_RATIO);

      const img = new Image();
      img.src = dataUrl;
      await new Promise(res => { img.onload = res; });

      const srcW = img.naturalWidth;
      const srcH = img.naturalHeight;
      const dstW = Math.max(1, srcW - cropLeft - cropRight);

      // Draw cropped version onto an off-screen canvas
      const canvas = document.createElement('canvas');
      canvas.width  = dstW;
      canvas.height = srcH;
      const ctx = canvas.getContext('2d')!;
      ctx.drawImage(img, -cropLeft, 0);
      const croppedUrl = canvas.toDataURL('image/jpeg', 0.92);

      // One long page sized to the cropped image
      const pageW  = 210; // mm
      const scaledH = srcH * (pageW / dstW);
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: [pageW, scaledH] });
      pdf.addImage(croppedUrl, 'JPEG', 0, 0, pageW, scaledH);
      pdf.save('מצפן-הקריירה-תוצאות.pdf');
    } catch (err) {
      console.error('PDF export failed:', err);
    } finally {
      noPrintEls.forEach(el => { el.style.opacity = ''; el.style.pointerEvents = ''; });
      setIsExportingPDF(false);
    }
  };

  const activeInsights = cachedInsights ?? insightsMutation.data?.insights ?? null;

  return (
    <>
    <ResultsWelcomeModal
      open={welcomeModalOpen}
      onClose={() => setWelcomeModalOpen(false)}
      showConfetti={showConfetti}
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
        <div id="pdf-content" className="relative max-w-4xl mx-auto">
          <div className="grid grid-cols-3 items-center mb-4">
            <div className="justify-self-start">
              <img src={logoSrc} alt="CareerUp" className="h-9 md:h-11 w-auto" data-testid="img-logo" />
            </div>
            <div className="justify-self-center no-print">
              <TutorialVideoButton />
            </div>
            <div />
          </div>

          <div className="flex items-center justify-between mb-4">
            <Button variant="ghost" size="sm" className="gap-2 no-print" data-testid="button-back-home"
              onClick={() => { sessionStorage.setItem('stayOnHome', '1'); setLocation('/'); }}>
              <Home className="w-4 h-4" />
              <span>דף הבית</span>
            </Button>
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
              {isCombined && combinedSecond && SecondaryIcon && secondaryColor ? (
                <>
                  <div className="text-center md:text-right mb-3">
                    <Badge variant="secondary" className="text-sm px-3 py-1">מצפנים משולבים</Badge>
                    <h2 className="text-xl md:text-2xl font-bold text-foreground mt-1" data-testid="combined-anchor-title">
                      {result.primaryAnchor.name} + {combinedSecond?.anchor.name}
                    </h2>
                  </div>
                  <div className="flex flex-col md:flex-row items-center gap-6">
                    <div className="flex items-center gap-3 shrink-0">
                      <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: `${primaryColor}20` }}>
                        <PrimaryIcon className="w-8 h-8" style={{ color: primaryColor }} />
                      </div>
                      <span className="text-xl font-bold text-muted-foreground">+</span>
                      <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: `${secondaryColor}20` }}>
                        <SecondaryIcon className="w-8 h-8" style={{ color: secondaryColor }} />
                      </div>
                    </div>
                    <div className="flex-1 text-center md:text-right space-y-3">
                      <div>
                        <h2 className="text-xl font-bold text-foreground mb-0.5 flex items-center gap-2 justify-center md:justify-start" data-testid="primary-anchor-name">
                          {result.primaryAnchor.name}
                          <Badge variant="outline" className="text-xs font-normal">{getAnchorPct(result.anchorScores[result.primaryAnchor.id])}%</Badge>
                        </h2>
                        <p className="text-sm text-muted-foreground leading-relaxed" data-testid="primary-anchor-description">
                          {result.primaryAnchor.description}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-border">
                        <h2 className="text-xl font-bold text-foreground mb-0.5 flex items-center gap-2 justify-center md:justify-start">
                          {combinedSecond.anchor.name}
                          <Badge variant="outline" className="text-xs font-normal">{getAnchorPct(result.anchorScores[combinedSecond.anchor.id])}%</Badge>
                        </h2>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {combinedSecond.anchor.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex flex-col md:flex-row items-center gap-4">
                    <div
                      className="w-20 h-20 rounded-full flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `${primaryColor}20` }}
                    >
                      <PrimaryIcon className="w-10 h-10" style={{ color: primaryColor }} />
                    </div>
                    <div className="flex-1 text-center md:text-right">
                      <h2
                        className="text-2xl md:text-3xl font-bold text-foreground mb-1 flex items-center gap-2 justify-center md:justify-start"
                        data-testid="primary-anchor-name"
                      >
                        {result.primaryAnchor.name}
                        <Badge variant="outline" className="text-sm font-normal">{getAnchorPct(result.anchorScores[result.primaryAnchor.id])}%</Badge>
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
                        <Badge variant="outline" className="mr-2 text-xs font-normal">{getAnchorPct(result.anchorScores[result.secondaryAnchor.id])}%</Badge>
                      </p>
                    </div>
                  )}
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* ── Main Content ── */}
      <div className="container mx-auto px-4 pb-8">
        <div className="max-w-4xl mx-auto space-y-4">

          {/* ── Radar + Score Bars (side by side on desktop) ── */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">

          {/* ── Radar Chart Card ── */}
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl">פרופיל המצפנים שלך</CardTitle>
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
                      domain={[0, 25]}
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
                    />
                    <Tooltip
                      content={({ payload }) => {
                        if (payload && payload[0]) {
                          const data = payload[0].payload;
                          return (
                            <div className="bg-popover border border-border rounded-md p-3 shadow-lg">
                              <p className="font-semibold text-foreground">{data.fullName}</p>
                              <p className="text-muted-foreground">ציון: {data.score} / 25</p>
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

          {/* ── Score Bars Card ── */}
          <Card data-testid="score-bars-card">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="text-xl">ציוני כל המצפנים</CardTitle>
                {scoresChatOpen ? (
                  <Button variant="secondary" size="sm" onClick={() => setScoresChatOpen(false)} className="flex items-center gap-1.5 shrink-0 text-xs" data-testid="button-close-scores-chat">
                    <MessageCircle className="w-3.5 h-3.5" />
                    סגור שיחה
                  </Button>
                ) : (
                  <button
                    onClick={() => setScoresChatOpen(true)}
                    data-testid="button-open-scores-chat"
                    style={{
                      display: "inline-flex", alignItems: "center",
                      background: "linear-gradient(135deg, #2563eb 0%, #4f83f5 100%)",
                      color: "white", borderRadius: "999px",
                      padding: "9px 58px 9px 16px",
                      fontSize: "15px", fontWeight: 800,
                      fontFamily: "'Assistant', sans-serif",
                      border: "none", cursor: "pointer",
                      boxShadow: "0 4px 16px rgba(37,99,235,0.40)",
                      gap: "10px", whiteSpace: "nowrap",
                      direction: "ltr", lineHeight: 1.2, position: "relative", flexShrink: 0,
                    }}
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                      <circle cx="9" cy="11" r="1" fill="white" stroke="none"/><circle cx="12" cy="11" r="1" fill="white" stroke="none"/><circle cx="15" cy="11" r="1" fill="white" stroke="none"/>
                    </svg>
                    <span style={{ direction: "rtl", unicodeBidi: "embed" }}>שוחח עם יועץ AI</span>
                    <div style={{
                      position: "absolute", right: -8, top: "50%", transform: "translateY(-50%)",
                      width: 58, height: 58, borderRadius: "50%",
                      border: "2.5px solid white", overflow: "hidden",
                      background: "white", boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
                      pointerEvents: "none",
                    }}>
                      <img src="/dolphin-advisor.png" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 10%", display: "block" }} />
                    </div>
                  </button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {result.allAnchorsRanked.map((item, index) => {
                  const Icon = anchorIconMap[item.anchor.id] || Wrench;
                  const color = anchorColorMap[item.anchor.id] ?? primaryColor;
                  const pct = getAnchorPct(item.score);
                  return (
                    <div key={item.anchor.id} className="flex items-center gap-3" data-testid={`score-bar-row-${item.anchor.id}`}>
                      <span className="text-xs text-muted-foreground w-4 text-center shrink-0">{index + 1}</span>
                      <div className="w-6 h-6 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: `${color}20` }}>
                        <Icon className="w-3 h-3" style={{ color }} />
                      </div>
                      <span className="text-sm text-foreground w-36 text-right leading-snug" data-testid={`score-bar-name-${item.anchor.id}`}>
                        {item.anchor.name.replace(/^מצפן /, '')}
                      </span>
                      <div className="flex-1 bg-muted rounded-full h-2.5 overflow-hidden">
                        <div
                          className="h-2.5 rounded-full transition-all duration-500"
                          style={{ width: `${pct}%`, backgroundColor: color }}
                          data-testid={`score-bar-fill-${item.anchor.id}`}
                        />
                      </div>
                      <span className="text-sm font-semibold text-foreground shrink-0 w-10 text-left" data-testid={`score-bar-pct-${item.anchor.id}`}>
                        {pct}%
                      </span>
                    </div>
                  );
                })}
              </div>

              {scoresChatOpen && (
                <div className="mt-4 border-t border-border pt-4" data-testid="scores-inline-chat">
                  <div className="flex flex-col gap-2 max-h-64 overflow-y-auto mb-3">
                    {scoresChatMessages.map((msg, i) => {
                      const isStreaming = scoresChatLoading && msg.role === "model" && i === scoresChatMessages.length - 1;
                      return (
                        <div key={i} className={cn("flex", msg.role === "user" ? "justify-start" : "justify-end")}>
                          <div className={cn(
                            "max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed whitespace-pre-wrap",
                            msg.role === "user" ? "bg-primary/10 text-primary rounded-tr-sm" : "bg-muted text-foreground rounded-tl-sm"
                          )}>
                            {isStreaming && !msg.text ? (
                              <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
                            ) : (
                              <>{msg.text}{isStreaming && <span className="inline-block w-0.5 h-4 bg-foreground/60 animate-pulse ml-0.5 align-middle" />}</>
                            )}
                          </div>
                        </div>
                      );
                    })}
                    <div ref={scoresChatEndRef} />
                  </div>
                  <div ref={scoresChatInputRowRef} className="flex gap-2">
                    <Button size="icon" onClick={handleSendScoresChat} disabled={scoresChatLoading || !scoresChatInput.trim()} data-testid="button-send-scores-chat">
                      <Send className="w-4 h-4" />
                    </Button>
                    <Input
                      value={scoresChatInput}
                      onChange={e => setScoresChatInput(e.target.value)}
                      onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSendScoresChat(); } }}
                      placeholder="שאל על הציונים שלך..."
                      className="flex-1 text-right"
                      disabled={scoresChatLoading}
                      dir="rtl"
                      data-testid="input-scores-chat"
                    />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          </div>{/* end 2-col grid */}

          {/* ── AI Insights Card ── */}
          <Card data-testid="insights-card">
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between gap-2 mb-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <CardTitle className="text-xl">תובנות מעמיקות לפי הפרופיל שלך</CardTitle>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground bg-muted/60 px-2 py-0.5 rounded-full" data-testid="badge-ai-insights">
                    <Sparkles className="w-3 h-3" />
                    <span>AI</span>
                  </div>
                </div>
                {insightsChatOpen ? (
                  <Button variant="secondary" size="sm" onClick={() => setInsightsChatOpen(false)} className="flex items-center gap-1.5 shrink-0 text-xs" data-testid="button-close-insights-chat">
                    <MessageCircle className="w-3.5 h-3.5" />
                    סגור שיחה
                  </Button>
                ) : (
                  <button
                    onClick={() => setInsightsChatOpen(true)}
                    data-testid="button-open-insights-chat"
                    style={{
                      display: "inline-flex", alignItems: "center",
                      background: "linear-gradient(135deg, #2563eb 0%, #4f83f5 100%)",
                      color: "white", borderRadius: "999px",
                      padding: "9px 58px 9px 16px",
                      fontSize: "15px", fontWeight: 800,
                      fontFamily: "'Assistant', sans-serif",
                      border: "none", cursor: "pointer",
                      boxShadow: "0 4px 16px rgba(37,99,235,0.40)",
                      gap: "10px", whiteSpace: "nowrap",
                      direction: "ltr", lineHeight: 1.2, position: "relative", flexShrink: 0,
                    }}
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                      <circle cx="9" cy="11" r="1" fill="white" stroke="none"/><circle cx="12" cy="11" r="1" fill="white" stroke="none"/><circle cx="15" cy="11" r="1" fill="white" stroke="none"/>
                    </svg>
                    <span style={{ direction: "rtl", unicodeBidi: "embed" }}>שוחח עם יועץ AI</span>
                    <div style={{
                      position: "absolute", right: -8, top: "50%", transform: "translateY(-50%)",
                      width: 58, height: 58, borderRadius: "50%",
                      border: "2.5px solid white", overflow: "hidden",
                      background: "white", boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
                      pointerEvents: "none",
                    }}>
                      <img src="/dolphin-advisor.png" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 10%", display: "block" }} />
                    </div>
                  </button>
                )}
              </div>
              <p className="text-sm text-muted-foreground">
                בהתבסס על המצפן הראשי שלך — {result.primaryAnchor.name}
              </p>
            </CardHeader>

            <CardContent>
              {insightsMutation.isPending && !activeInsights && (
                <div className="space-y-3" data-testid="insights-loading">
                  {Array.from({ length: 7 }).map((_, i) => (
                    <div key={i} className="h-14 rounded-lg bg-muted/40 animate-pulse" />
                  ))}
                </div>
              )}

              {activeInsights && (
                <div className="space-y-5" data-testid="insights-grid">
                  {INSIGHT_GROUPS.map(group => {
                    const GroupIcon = group.icon;
                    const fields = group.keys
                      .map(k => INSIGHT_FIELDS.find(f => f.key === k))
                      .filter(Boolean) as typeof INSIGHT_FIELDS[number][];
                    return (
                      <div key={group.label}>
                        <div className="flex items-center gap-2 mb-2 pb-1 border-b border-border">
                          <GroupIcon className="w-4 h-4 text-muted-foreground" />
                          <h3 className="text-sm font-semibold text-foreground">{group.label}</h3>
                        </div>
                        <div className="space-y-2">
                          {fields.map(field => {
                            const value = activeInsights[field.key as keyof AnchorInsights];
                            const FieldIcon = field.icon;
                            return (
                              <div
                                key={field.key}
                                className="flex items-start gap-3 p-3 rounded-lg border border-border bg-card"
                                data-testid={`insight-${field.key}`}
                              >
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${field.bgClass}`}>
                                  <FieldIcon className={`w-4 h-4 ${field.iconClass}`} />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-xs text-muted-foreground font-medium mb-0.5">{field.label}</p>
                                  <p className="text-sm text-foreground leading-snug">{value}</p>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {insightsMutation.isError && !activeInsights && (
                <div className="text-center py-8" data-testid="insights-error">
                  <p className="text-sm text-muted-foreground mb-3">לא ניתן לטעון תובנות כרגע</p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => insightsMutation.mutate({ anchorScores: result.anchorScores, userProfile: getUserProfile() })}
                    data-testid="button-retry-insights"
                  >
                    נסה שוב
                  </Button>
                </div>
              )}

              {insightsChatOpen && (
                <div className="mt-4 border-t border-border pt-4" data-testid="insights-inline-chat">
                  <div className="flex flex-col gap-2 max-h-64 overflow-y-auto mb-3">
                    {insightsChatMessages.map((msg, i) => {
                      const isStreaming = insightsChatLoading && msg.role === "model" && i === insightsChatMessages.length - 1;
                      return (
                        <div key={i} className={cn("flex", msg.role === "user" ? "justify-start" : "justify-end")}>
                          <div className={cn(
                            "max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed whitespace-pre-wrap",
                            msg.role === "user" ? "bg-primary/10 text-primary rounded-tr-sm" : "bg-muted text-foreground rounded-tl-sm"
                          )}>
                            {isStreaming && !msg.text ? (
                              <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
                            ) : (
                              <>{msg.text}{isStreaming && <span className="inline-block w-0.5 h-4 bg-foreground/60 animate-pulse ml-0.5 align-middle" />}</>
                            )}
                          </div>
                        </div>
                      );
                    })}
                    <div ref={insightsChatEndRef} />
                  </div>
                  <div ref={insightsChatInputRowRef} className="flex gap-2">
                    <Button size="icon" onClick={handleSendInsightsChat} disabled={insightsChatLoading || !insightsChatInput.trim()} data-testid="button-send-insights-chat">
                      <Send className="w-4 h-4" />
                    </Button>
                    <Input
                      value={insightsChatInput}
                      onChange={e => setInsightsChatInput(e.target.value)}
                      onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSendInsightsChat(); } }}
                      placeholder="שאל על התובנות שלך..."
                      className="flex-1 text-right"
                      disabled={insightsChatLoading}
                      dir="rtl"
                      data-testid="input-insights-chat"
                    />
                  </div>
                </div>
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
                {/* Interpretation */}
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-2">פרשנות</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    המצפן הראשי שלך הוא <strong className="text-foreground">{result.primaryAnchor.name}</strong>{result.secondaryAnchor ? `, ומצפן משני הוא ${result.secondaryAnchor.name}` : ''}. {result.primaryAnchor.description}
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
