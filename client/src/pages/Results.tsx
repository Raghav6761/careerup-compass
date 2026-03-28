import { useEffect, useState } from "react";
import { useLocation, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Home, RotateCcw, Wrench, Users, Bird, Shield, Lightbulb, Heart, Trophy, Scale, Download, ChevronDown, ChevronUp } from "lucide-react";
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
import { type QuestionnaireResult, careerAnchors } from "@/lib/careerAnchors";
import { getCareersForAnchor } from "@/lib/anchorSOCMapping";
import type { OnetOccupation } from "@/lib/onetOccupations";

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

interface GroupSectionProps {
  anchorId: string;
  groupCode: string;
  hebrewName: string;
  occupations: OnetOccupation[];
  anchorColor: string;
  defaultOpen?: boolean;
}

function GroupSection({ anchorId, groupCode, hebrewName, occupations, anchorColor, defaultOpen = false }: GroupSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border border-border rounded-md overflow-hidden">
      <button
        onClick={() => setIsOpen(prev => !prev)}
        className="w-full flex items-center justify-between px-3 py-2 bg-muted/30 hover:bg-muted/60 transition-colors text-right"
        data-testid={`group-toggle-${anchorId}-${groupCode}`}
      >
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground tabular-nums">{occupations.length}</span>
          <Badge variant="outline" className="text-xs font-normal py-0 h-5">
            {occupations.length} מקצועות
          </Badge>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-medium text-sm text-foreground">{hebrewName}</span>
          {isOpen
            ? <ChevronUp className="w-4 h-4 text-muted-foreground shrink-0" />
            : <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0" />
          }
        </div>
      </button>

      {isOpen && (
        <div className="px-3 py-2 grid grid-cols-1 md:grid-cols-2 gap-1.5">
          {occupations.map((occ) => (
            <a
              key={occ.code}
              href={`https://www.onetonline.org/link/summary/${occ.code}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2 p-2 rounded border border-border/60 hover:border-border hover:bg-muted/30 transition-colors group"
              data-testid={`occupation-${occ.code}`}
            >
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground leading-snug group-hover:underline">{occ.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{occ.code}</p>
              </div>
            </a>
          ))}
        </div>
      )}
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
  
  const topAnchors = result.allAnchorsRanked.slice(0, 3);
  
  const handleStartOver = () => {
    localStorage.removeItem('careerAnchorResults');
    setLocation('/questionnaire');
  };

  const handleExportPDF = () => {
    window.print();
  };
  
  return (
    <div className="min-h-screen bg-background">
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
          
          <div className="text-center mb-4">
            <Badge variant="secondary" className="mb-2">התוצאות שלך</Badge>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              העוגן הקריירה שלך
            </h1>
          </div>
          
          <Card className="mb-4">
            <CardContent className="p-4 md:p-6">
              <div className="flex flex-col md:flex-row items-center gap-4">
                <div 
                  className="w-20 h-20 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: `${result.primaryAnchor.color}20` }}
                >
                  <PrimaryIcon 
                    className="w-10 h-10" 
                    style={{ color: result.primaryAnchor.color }}
                  />
                </div>
                <div className="flex-1 text-center md:text-right">
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2" data-testid="primary-anchor-name">
                    {result.primaryAnchor.name}
                  </h2>
                  <p className="text-sm text-muted-foreground mb-3">
                    {result.primaryAnchor.nameEn}
                  </p>
                  <p className="text-muted-foreground leading-relaxed" data-testid="primary-anchor-description">
                    {result.primaryAnchor.description}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          {result.secondaryAnchor && (
            <div className="text-center">
              <p className="text-muted-foreground text-sm">
                העוגן המשני שלך: <span className="font-semibold text-foreground">{result.secondaryAnchor.name}</span>
              </p>
            </div>
          )}
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-4">
        <div className="max-w-4xl mx-auto">
          <Card className="mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-xl">פרופיל העוגנים שלך</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80 md:h-96 w-full" data-testid="radar-chart">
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
              
              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
                {result.allAnchorsRanked.slice(0, 4).map((item, index) => {
                  const Icon = anchorIconMap[item.anchor.id] || Wrench;
                  return (
                    <div 
                      key={item.anchor.id}
                      className="flex items-center gap-2 p-3 rounded-md bg-muted/50"
                    >
                      <div 
                        className="w-8 h-8 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `${item.anchor.color}20` }}
                      >
                        <Icon className="w-4 h-4" style={{ color: item.anchor.color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-muted-foreground">#{index + 1}</p>
                        <p className="text-sm font-medium text-foreground truncate">
                          {item.anchor.name.split('/')[0]}
                        </p>
                      </div>
                      <Badge variant="secondary" className="shrink-0">
                        {item.score}
                      </Badge>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xl flex items-center gap-2">
                <span>קריירות מומלצות</span>
              </CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                קריירות המתאימות לעוגנים המובילים שלך — לחץ על קטגוריה כדי לראות את כל המקצועות
              </p>
            </CardHeader>
            <CardContent>
              <div className="space-y-6" data-testid="careers-list">
                {topAnchors.map((anchorItem, anchorIndex) => {
                  const Icon = anchorIconMap[anchorItem.anchor.id] || Wrench;
                  const careerGroups = getCareersForAnchor(anchorItem.anchor.id);
                  const totalOccupations = careerGroups.reduce((sum, g) => sum + g.occupations.length, 0);

                  return (
                    <div key={anchorItem.anchor.id} data-testid={`anchor-section-${anchorItem.anchor.id}`}>
                      <div className="flex items-center gap-2 mb-3">
                        <div 
                          className="w-6 h-6 rounded-full flex items-center justify-center"
                          style={{ backgroundColor: `${anchorItem.anchor.color}20` }}
                        >
                          <Icon className="w-3.5 h-3.5" style={{ color: anchorItem.anchor.color }} />
                        </div>
                        <h3 className="font-semibold text-foreground">
                          {anchorItem.anchor.name}
                        </h3>
                        <Badge variant="secondary" className="text-xs">
                          #{anchorIndex + 1}
                        </Badge>
                        <span className="text-xs text-muted-foreground mr-auto">
                          {totalOccupations} מקצועות ב-{careerGroups.length} תחומים
                        </span>
                      </div>

                      <div className="space-y-2 pr-8">
                        {careerGroups.map((groupData, groupIdx) => (
                          <GroupSection
                            key={groupData.group.code}
                            anchorId={anchorItem.anchor.id}
                            groupCode={groupData.group.code}
                            hebrewName={groupData.group.hebrewName}
                            occupations={groupData.occupations}
                            anchorColor={anchorItem.anchor.color}
                            defaultOpen={groupIdx === 0 && anchorIndex === 0}
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      
    </div>
  );
}
