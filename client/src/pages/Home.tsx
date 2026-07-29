import TutorialVideoButton from "@/components/TutorialVideoButton";
import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useAuth, useClerk } from "@clerk/clerk-react";
import { redirectToHubSignIn, isProductionDomain, CENTRAL_API_URL } from "@/lib/auth";
import { calculateResults } from "@/lib/careerAnchors";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Lightbulb, ArrowLeft, Users, Shield, Bird, Heart, Trophy, Scale, Wrench } from "lucide-react";
import logoSrc from "@assets/image_1773997112488.png";

const anchorIcons = [
  { icon: Wrench, color: "text-blue-500", bg: "bg-blue-500/10" },
  { icon: Users, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  { icon: Bird, color: "text-amber-500", bg: "bg-amber-500/10" },
  { icon: Shield, color: "text-purple-500", bg: "bg-purple-500/10" },
  { icon: Lightbulb, color: "text-red-500", bg: "bg-red-500/10" },
  { icon: Heart, color: "text-pink-500", bg: "bg-pink-500/10" },
  { icon: Trophy, color: "text-orange-500", bg: "bg-orange-500/10" },
  { icon: Scale, color: "text-cyan-500", bg: "bg-cyan-500/10" },
];

export default function Home() {
  const [, setLocation] = useLocation();
  const { isLoaded, isSignedIn, getToken } = useAuth();
  const { openSignIn } = useClerk();
  const [hydrating, setHydrating] = useState(false);

  const handleStart = () => {
    if (!isSignedIn) {
      // Prod subdomains bounce to the hub's shared sign-in; localhost uses the modal.
      if (isProductionDomain) redirectToHubSignIn();
      else openSignIn();
      return;
    }
    setLocation('/questionnaire');
  };

  useEffect(() => {
    // Already have a local result → straight to the report,
    // unless the user explicitly navigated here from the results page.
    if (localStorage.getItem('careerAnchorResults')) {
      if (sessionStorage.getItem('stayOnHome')) {
        sessionStorage.removeItem('stayOnHome');
        return;
      }
      setLocation('/results');
      return;
    }
    // Cross-device: a signed-in user with no local result → pull their most recent
    // saved assessment from the central hub, rebuild the local state the report reads
    // (result, profile, answers, cached insights), then jump to the report — so a
    // returning user sees their result even on a new browser/device.
    if (!isLoaded || !isSignedIn) return;
    let cancelled = false;
    (async () => {
      setHydrating(true);
      try {
        const token = await getToken();
        if (!token || cancelled) return;
        const res = await fetch(`${CENTRAL_API_URL}/api/compass/results/latest`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok || cancelled) return;
        const { result: row } = await res.json();
        if (cancelled || !row) return;

        const computed = calculateResults((row.answers ?? {}) as Record<string, number>);
        const scores = computed.anchorScores;
        const hash = Object.keys(scores).sort().map((k) => `${k}:${scores[k]}`).join(',');

        localStorage.setItem('careerAnchorResults', JSON.stringify({
          ...computed,
          tieBreaker: { used: row.tieBreakerUsed ?? false, anchorId: row.tieBreakerAnchorId ?? null },
        }));
        localStorage.setItem('userProfile', JSON.stringify({
          status: row.status, goal: row.goal, education: row.education,
          educationDetails: row.educationDetails ?? '', ageRange: row.ageRange,
          passions: row.passions ?? '', currentRole: row.currentRole ?? '',
          cvText: row.cvText ?? '', cvFileName: row.cvFileName ?? '',
        }));
        localStorage.setItem('questionnaireProgress', JSON.stringify({ answers: row.answers ?? {} }));

        // Seed the AI-insights cache so the report shows the saved insights instantly
        // (no re-run). Only when the hub actually has them (null in local-dev / no-AI).
        const insights = {
          mostImportant: row.insightMostImportant,
          negotiation: row.insightNegotiation,
          promotionType: row.insightPromotionType,
          orgType: row.insightOrgType,
          centralization: row.insightCentralization,
          workCulture: row.insightWorkCulture,
          redFlag: row.insightRedFlag,
        };
        if (Object.values(insights).every((v) => v != null)) {
          localStorage.setItem('careerInsightsCache', JSON.stringify({ hash, insights }));
        }
        // Mark as already-saved so the report doesn't re-POST it to the hub.
        localStorage.setItem('compassCentralSaved', hash);

        if (!cancelled) setLocation('/results');
      } catch (err) {
        console.warn('[compass] hub hydrate error:', err);
      } finally {
        if (!cancelled) setHydrating(false);
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoaded, isSignedIn, setLocation]);

  if (hydrating) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background" dir="rtl">
        <p className="text-lg text-muted-foreground">טוען את התוצאות שלך...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="relative overflow-hidden">
        
        <div className="relative container mx-auto px-4 py-6 md:py-8">
          <div className="max-w-4xl mx-auto text-center">
            
            <div className="flex justify-center mb-4">
              <img src={logoSrc} alt="CareerUp" className="h-10 md:h-12 w-auto" data-testid="img-logo" />
            </div>

            <div className="flex justify-center mb-6">
              <TutorialVideoButton autoOpen />
            </div>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 leading-tight">
              גלה את
              <span className="text-primary"> מצפן הקריירה </span>
              שלך
            </h1>
            
            <p className="text-base md:text-lg text-muted-foreground mb-6 max-w-2xl mx-auto leading-relaxed">
              כלי הכוונה תעסוקתית מבוסס מחקר שיעזור לך להבין מה באמת מניע אותך בקריירה ולמצוא את המקצועות המתאימים לך ביותר.
            </p>
            
            <Button size="lg" onClick={handleStart} className="gap-2 text-lg px-8 py-6" data-testid="button-start-questionnaire">
              <span>התחל את השאלון</span>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            
            <p className="text-sm text-muted-foreground mt-4">
              40 שאלות קצרות - כ-7 דקות למילוי
            </p>
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 pb-6">
        <div className="text-center mb-4">
          <h2 className="text-xl md:text-2xl font-bold text-foreground mb-2">
            8 מצפני קריירה
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            מצפני הקריירה הם הערכים, הכישורים והמטרות שמנחים את הבחירות התעסוקתיות שלך
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {anchorIcons.map((item, index) => {
            const Icon = item.icon;
            const names = [
              "התמחות מקצועית",
              "ניהול",
              "אוטונומיה",
              "ביטחון ויציבות",
              "יזמות ויצירתיות",
              "שירות",
              "אתגר",
              "סגנון חיים"
            ];
            return (
              <Card key={index} className="hover-elevate transition-all duration-300">
                <CardContent className="p-4 flex flex-col items-center text-center gap-3">
                  <div className={`w-12 h-12 rounded-full ${item.bg} flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${item.color}`} />
                  </div>
                  <span className="text-sm font-medium text-foreground">{names[index]}</span>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
      
      <div className="container mx-auto px-4 pt-4 pb-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-6">
            <h2 className="text-xl md:text-2xl font-bold text-foreground mb-2">
              איך זה עובד?
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl font-bold text-primary">1</span>
                </div>
                <h3 className="font-semibold text-foreground mb-2">מלא את השאלון</h3>
                <p className="text-sm text-muted-foreground">
                  דרג 40 היגדים בסולם של 1-5 לפי מידת ההסכמה שלך
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">גלה את המצפן שלך</h3>
                <p className="text-sm text-muted-foreground">
                  קבל ניתוח מפורט של מצפן הקריירה הדומיננטי שלך
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Lightbulb className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">קבל המלצות</h3>
                <p className="text-sm text-muted-foreground">
                  צפה בקריירות מומלצות המתאימות למצפן שלך
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      
    </div>
  );
}
