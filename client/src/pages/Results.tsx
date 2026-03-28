import { useEffect, useState, useMemo } from "react";
import { useLocation, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Home, RotateCcw, Wrench, Users, Bird, Shield, Lightbulb, Heart, Trophy, Scale, Download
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
import { getTopCareersForProfile, type RankedOccupation } from "@/lib/anchorSOCMapping";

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

function OccupationCard({
  occ,
  rank,
}: {
  occ: RankedOccupation;
  rank: number;
}) {
  const color = anchorColorMap[occ.anchorId] ?? "hsl(217, 91%, 60%)";
  const Icon = anchorIconMap[occ.anchorId] ?? Wrench;
  const anchor = careerAnchors.find(a => a.id === occ.anchorId);

  return (
    <div
      className="flex items-center gap-3 p-3 rounded-lg border border-border bg-card hover:bg-muted/30 transition-colors"
      data-testid={`occupation-card-${occ.code}`}
    >
      <span
        className="text-sm font-bold tabular-nums shrink-0 w-6 text-center"
        style={{ color }}
        data-testid={`occupation-rank-${occ.code}`}
      >
        {rank}
      </span>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground leading-snug" data-testid={`occupation-title-${occ.code}`}>
          {occ.hebrewTitle}
        </p>
      </div>
      <div
        className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center"
        style={{ backgroundColor: `${color}20` }}
        title={anchor?.name}
      >
        <Icon className="w-3.5 h-3.5" style={{ color }} />
      </div>
    </div>
  );
}

export default function Results() {
  const [, setLocation] = useLocation();
  const [result, setResult] = useState<QuestionnaireResult | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('careerAnchorResults');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setResult(parsed);
      } catch {
        setLocation('/');
      }
    } else {
      setLocation('/');
    }
  }, [setLocation]);

  const topCareers = useMemo<RankedOccupation[]>(() => {
    if (!result) return [];
    return getTopCareersForProfile(result.anchorScores, 30);
  }, [result]);

  // Anchors used in the top 30 list (for the legend) — must be before early return
  const anchorsInResults = useMemo(() => {
    const ids = Array.from(new Set(topCareers.map(c => c.anchorId)));
    return ids.map(id => careerAnchors.find(a => a.id === id)).filter(Boolean) as typeof careerAnchors;
  }, [topCareers]);

  if (!result) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">טוען...</div>
      </div>
    );
  }

  const getShortLabel = (name: string) => {
    const parts = name.split(' ');
    if (parts[0] === 'עוגן' && parts.length > 1) {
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
    setLocation('/questionnaire');
  };

  const handleExportPDF = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* ── Header ── */}
      <div className="py-4 px-4">
        <div className="relative max-w-4xl mx-auto">
          <div className="flex justify-center mb-4">
            <img src={logoSrc} alt="CareerUp" className="h-9 md:h-11 w-auto" data-testid="img-logo" />
          </div>

          <div className="flex items-center justify-between mb-4 no-print">
            <Link href="/">
              <Button variant="ghost" size="sm" className="gap-2" data-testid="button-back-home">
                <Home className="w-4 h-4" />
                <span>דף הבית</span>
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleExportPDF} className="gap-2" data-testid="button-export-pdf">
                <Download className="w-4 h-4" />
                <span>ייצוא PDF</span>
              </Button>
              <Button variant="outline" size="sm" onClick={handleStartOver} className="gap-2" data-testid="button-start-over">
                <RotateCcw className="w-4 h-4" />
                <span>התחל מחדש</span>
              </Button>
            </div>
          </div>

          {/* ── Primary Anchor Card ── */}
          <div className="text-center mb-3">
            <Badge variant="secondary" className="mb-2">התוצאות שלך</Badge>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              עוגן הקריירה שלך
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
                    העוגן המשני שלך:{" "}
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
              <CardTitle className="text-xl">פרופיל העוגנים שלך</CardTitle>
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
                          {item.anchor.name.replace('עוגן ', '')}
                        </p>
                      </div>
                      <Badge variant="secondary" className="shrink-0 text-xs px-1.5">
                        {item.score}
                      </Badge>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* ── Top 30 Careers Card ── */}
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <CardTitle className="text-xl mb-1">30 הקריירות המומלצות לך</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    מדורגות לפי ההתאמה לפרופיל העוגנים שלך — שילוב של כל עוגניך המובילים
                  </p>
                </div>
                <Badge variant="outline" className="shrink-0 text-sm px-3 py-1">
                  {topCareers.length} מקצועות
                </Badge>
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
                        <span>{anchor.name.replace('עוגן ', '')}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardHeader>

            <CardContent>
              {topCareers.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">אין נתונים זמינים</p>
              ) : (
                <div
                  className="grid grid-cols-1 md:grid-cols-2 gap-2"
                  data-testid="careers-list"
                >
                  {topCareers.map((occ, idx) => (
                    <OccupationCard key={occ.code} occ={occ} rank={idx + 1} />
                  ))}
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
                    העוגן הראשי שלך הוא <strong className="text-foreground">{result.primaryAnchor.name}</strong>{result.secondaryAnchor ? `, ועוגן משני הוא ${result.secondaryAnchor.name}` : ''}. רשימת 30 הקריירות שלמעלה נבחרה ודורגה על בסיס פרופיל העוגנים המלא שלך, תוך שקלול כל העוגנים לפי עוצמתם. {result.primaryAnchor.description}
                  </p>
                </div>

                {/* Attribution */}
                <div className="pt-3 border-t border-border text-xs text-muted-foreground space-y-1">
                  <p>
                    מבוסס על תיאוריית עוגני הקריירה של <strong>Edgar H. Schein</strong> (1978).
                  </p>
                  <p>
                    נתוני מקצועות מתוך{" "}
                    <strong>O*NET OnLine</strong> — U.S. Department of Labor, Employment and Training Administration.
                    מורשה תחת{" "}
                    <a
                      href="https://creativecommons.org/licenses/by/4.0/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-foreground"
                    >
                      CC BY 4.0
                    </a>
                    .
                  </p>
                  <p className="text-muted-foreground/70">
                    הדוח נוצר ב-{new Date().toLocaleDateString("he-IL", { year: "numeric", month: "long", day: "numeric" })}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

        </div>
      </div>
    </div>
  );
}
