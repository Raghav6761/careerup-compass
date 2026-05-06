import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Lightbulb, ArrowLeft, Users, Shield, Bird, Heart, Trophy, Scale, Wrench, FileText } from "lucide-react";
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
  const [hasResults] = useState(() => !!localStorage.getItem('careerAnchorResults'));

  return (
    <div className="min-h-screen bg-background">
      <div className="relative overflow-hidden">
        
        <div className="relative container mx-auto px-4 py-6 md:py-8">
          <div className="max-w-4xl mx-auto text-center">
            
            <div className="flex justify-center mb-6">
              <img src={logoSrc} alt="CareerUp" className="h-10 md:h-12 w-auto" data-testid="img-logo" />
            </div>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 leading-tight">
              גלה את
              <span className="text-primary"> מצפן הקריירה </span>
              שלך
            </h1>
            
            <p className="text-base md:text-lg text-muted-foreground mb-6 max-w-2xl mx-auto leading-relaxed">
              כלי הכוונה תעסוקתית מבוסס מחקר שיעזור לך להבין מה באמת מניע אותך בקריירה ולמצוא את המקצועות המתאימים לך ביותר.
            </p>
            
            {hasResults && (
              <div className="mb-4">
                <Link href="/results">
                  <Button size="lg" variant="default" className="gap-2 text-lg px-8 py-6" data-testid="button-view-results">
                    <FileText className="w-5 h-5" />
                    <span>צפה בתוצאות שלי</span>
                  </Button>
                </Link>
                <p className="text-sm text-muted-foreground mt-2">יש לך דוח שמור מהשאלון האחרון</p>
              </div>
            )}

            <Link href="/questionnaire">
              <Button size="lg" variant={hasResults ? "outline" : "default"} className="gap-2 text-lg px-8 py-6" data-testid="button-start-questionnaire">
                <span>{hasResults ? "התחל שאלון חדש" : "התחל את השאלון"}</span>
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            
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
