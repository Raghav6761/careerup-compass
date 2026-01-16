import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Compass, Target, Lightbulb, ArrowLeft, Users, Shield, Bird, Heart, Trophy, Scale, Wrench } from "lucide-react";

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
  return (
    <div className="min-h-screen bg-background">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/10" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        
        <div className="relative container mx-auto px-4 py-8 md:py-12">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Compass className="w-4 h-4" />
              <span>מודל עוגני הקריירה של אדגר שיין</span>
            </div>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 leading-tight">
              גלה את
              <span className="text-primary"> העוגן הקריירה </span>
              שלך
            </h1>
            
            <p className="text-base md:text-lg text-muted-foreground mb-6 max-w-2xl mx-auto leading-relaxed">
              כלי הכוונה תעסוקתית מבוסס מחקר שיעזור לך להבין מה באמת מניע אותך בקריירה ולמצוא את המקצועות המתאימים לך ביותר.
            </p>
            
            <Link href="/questionnaire">
              <Button size="lg" className="gap-2 text-lg px-8 py-6" data-testid="button-start-questionnaire">
                <span>התחל את השאלון</span>
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            
            <p className="text-sm text-muted-foreground mt-4">
              24 שאלות קצרות - כ-5 דקות למילוי
            </p>
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 pt-4 pb-8">
        <div className="text-center mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-foreground mb-2">
            8 עוגני קריירה
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            עוגני הקריירה הם הערכים, הכישורים והמטרות שמנחים את הבחירות התעסוקתיות שלך
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {anchorIcons.map((item, index) => {
            const Icon = item.icon;
            const names = [
              "מומחיות טכנית",
              "ניהול כללי",
              "עצמאות",
              "ביטחון/יציבות",
              "יזמות",
              "שירות/מסירות",
              "אתגר טהור",
              "אורח חיים"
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
                  דרג 24 היגדים בסולם של 1-5 לפי מידת ההסכמה שלך
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">גלה את העוגן שלך</h3>
                <p className="text-sm text-muted-foreground">
                  קבל ניתוח מפורט של עוגן הקריירה הדומיננטי שלך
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
                  צפה בקריירות מומלצות המתאימות לעוגן שלך מבסיס הנתונים O*NET
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      
      <footer className="border-t border-border bg-muted/30">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto text-center text-sm text-muted-foreground space-y-2">
            <p>
              כלי זה מבוסס על מודל עוגני הקריירה שפותח על ידי אדגר שיין (Edgar Schein).
            </p>
            <p>
              נתוני הקריירה מסופקים על ידי O*NET OnLine (משרד העבודה האמריקאי, מינהל ההכשרה והתעסוקה). 
              <br />
              השימוש הוא תחת רישיון CC BY 4.0.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
