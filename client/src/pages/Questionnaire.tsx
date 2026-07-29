import TutorialVideoButton from "@/components/TutorialVideoButton";
import { useState, useEffect, useMemo } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { ArrowLeft, ArrowRight, Home } from "lucide-react";
import { Link } from "wouter";
import logoSrc from "@assets/image_1773997112488.png";
import {
  getAllStatements,
  shuffleArray,
  calculateResults,
  hasTie,
  getTiedAnchors,
  type Statement,
  type CareerAnchor
} from "@/lib/careerAnchors";

const PROGRESS_KEY = 'questionnaireProgress';

const ratingLabels = [
  { value: 5, label: "מסכים מאוד" },
  { value: 4, label: "מסכים" },
  { value: 3, label: "ניטרלי" },
  { value: 2, label: "לא מסכים" },
  { value: 1, label: "לא מסכים בכלל" }
];

function loadSavedProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function Questionnaire() {
  const [, setLocation] = useLocation();

  const savedProgress = useMemo(loadSavedProgress, []);

  const statements = useMemo<Statement[]>(() => {
    const all = getAllStatements();
    const savedIds: string[] | undefined = savedProgress?.statementIds;
    if (Array.isArray(savedIds) && savedIds.length === all.length) {
      const idMap = Object.fromEntries(all.map(s => [s.id, s]));
      const ordered = savedIds.map(id => idMap[id]).filter(Boolean) as Statement[];
      if (ordered.length === all.length) return ordered;
    }
    return shuffleArray(all);
  }, []);

  const [currentIndex, setCurrentIndex] = useState<number>(() => savedProgress?.currentIndex ?? 0);
  const [answers, setAnswers] = useState<Record<string, number>>(() => savedProgress?.answers ?? {});
  const [showTieBreaker, setShowTieBreaker] = useState(false);
  const [tiedAnchors, setTiedAnchors] = useState<CareerAnchor[]>([]);
  const [selectedTieBreaker, setSelectedTieBreaker] = useState<string | null>(null);

  const currentStatement = statements[currentIndex];
  const totalQuestions = statements.length;
  const progress = (currentIndex / totalQuestions) * 100;
  const answeredCount = Object.keys(answers).length;
  const currentAnswer = currentStatement ? answers[currentStatement.id] : undefined;

  // Auto-save progress whenever answers or currentIndex changes
  useEffect(() => {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify({
      answers,
      currentIndex,
      statementIds: statements.map(s => s.id),
    }));
  }, [answers, currentIndex, statements]);

  const handleRatingChange = (value: string) => {
    if (!currentStatement) return;
    setAnswers(prev => ({
      ...prev,
      [currentStatement.id]: parseInt(value)
    }));
  };

  const goNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      checkResultsAndProceed();
    }
  };

  const goPrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const saveProgressAndNavigate = (
    result: ReturnType<typeof calculateResults>,
    tieBreaker: { used: boolean; anchorId: string | null } = { used: false, anchorId: null },
  ) => {
    // `tieBreaker` is persisted alongside the result so the central save (Results)
    // can report tie_breaker_used / tie_breaker_anchor_id without re-deriving them.
    localStorage.setItem('careerAnchorResults', JSON.stringify({ ...result, tieBreaker }));
    // Reset currentIndex to 0 so user can review from the start when returning
    localStorage.setItem(PROGRESS_KEY, JSON.stringify({
      answers,
      currentIndex: 0,
      statementIds: statements.map(s => s.id),
    }));
    setLocation('/profile');
  };

  const checkResultsAndProceed = () => {
    const result = calculateResults(answers);
    if (hasTie(result)) {
      const tied = getTiedAnchors(result);
      setTiedAnchors(tied);
      setShowTieBreaker(true);
    } else {
      saveProgressAndNavigate(result);
    }
  };

  const handleTieBreakerSubmit = () => {
    if (!selectedTieBreaker) return;

    const modifiedAnswers = { ...answers };
    const winningAnchor = tiedAnchors.find(a => a.id === selectedTieBreaker);
    if (winningAnchor) {
      const statementId = `${winningAnchor.id}-0`;
      if (modifiedAnswers[statementId] !== undefined) {
        modifiedAnswers[statementId] += 0.5;
      }
    }

    const result = calculateResults(modifiedAnswers);
    saveProgressAndNavigate(result, { used: true, anchorId: selectedTieBreaker });
  };

  if (showTieBreaker) {
    return (
      <div className="min-h-screen bg-background py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="flex justify-center mb-6">
            <img src={logoSrc} alt="CareerUp" className="h-9 md:h-11 w-auto" data-testid="img-logo" />
          </div>

          <Card>
            <CardContent className="p-6 md:p-8">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  שאלת הכרעה
                </h2>
                <p className="text-muted-foreground">
                  יש לנו תיקו! נמצאו מספר מצפנים עם ציון זהה.
                  <br />
                  בחר את המצפן שמתאר אותך בצורה הטובה ביותר:
                </p>
              </div>

              <RadioGroup
                value={selectedTieBreaker || ""}
                onValueChange={setSelectedTieBreaker}
                className="space-y-4"
              >
                {tiedAnchors.map(anchor => (
                  <div key={anchor.id} className="relative">
                    <RadioGroupItem
                      value={anchor.id}
                      id={anchor.id}
                      className="peer sr-only"
                    />
                    <Label
                      htmlFor={anchor.id}
                      className="flex flex-col gap-2 p-4 rounded-md border border-border cursor-pointer transition-all peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 hover-elevate"
                      data-testid={`tiebreaker-option-${anchor.id}`}
                    >
                      <span className="font-semibold text-foreground">{anchor.name}</span>
                      <span className="text-sm text-muted-foreground">{anchor.description}</span>
                    </Label>
                  </div>
                ))}
              </RadioGroup>

              <div className="mt-8 flex justify-center">
                <Button
                  onClick={handleTieBreakerSubmit}
                  disabled={!selectedTieBreaker}
                  className="gap-2"
                  data-testid="button-submit-tiebreaker"
                >
                  <span>המשך לתוצאות</span>
                  <ArrowLeft className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4" dir="rtl">
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-center mb-6">
          <img src={logoSrc} alt="CareerUp" className="h-9 md:h-11 w-auto" data-testid="img-logo" />
        </div>

        <div className="grid grid-cols-3 items-center mb-6">
          <div className="justify-self-start">
            <Link href="/">
              <Button variant="ghost" size="sm" className="gap-2" data-testid="button-back-home">
                <Home className="w-4 h-4" />
                <span className="hidden sm:inline">חזרה לדף הבית</span>
                <span className="sm:hidden">דף הבית</span>
              </Button>
            </Link>
          </div>
          <div className="justify-self-center">
            <TutorialVideoButton />
          </div>
          <span className="text-sm text-muted-foreground justify-self-end">
            {answeredCount} / {totalQuestions} שאלות
          </span>
        </div>

        <div className="mb-8">
          <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
            <span>התקדמות</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" data-testid="progress-bar" />
        </div>

        <Card>
          <CardContent className="p-6 md:p-8">
            <div className="mb-2 text-sm text-muted-foreground">
              שאלה {currentIndex + 1} מתוך {totalQuestions}
            </div>

            <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-8 leading-relaxed" data-testid="statement-text">
              {currentStatement?.text}
            </h2>

            <RadioGroup
              value={currentAnswer?.toString() || ""}
              onValueChange={handleRatingChange}
              className="space-y-3"
            >
              {ratingLabels.map(rating => (
                <div key={rating.value} className="relative">
                  <RadioGroupItem
                    value={rating.value.toString()}
                    id={`rating-${rating.value}`}
                    className="peer sr-only"
                  />
                  <Label
                    htmlFor={`rating-${rating.value}`}
                    className="flex items-center w-full flex-row-reverse justify-start gap-4 p-4 rounded-md border border-border cursor-pointer transition-all peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 hover-elevate"
                    data-testid={`rating-option-${rating.value}`}
                  >
                    <div className="w-8 h-8 rounded-full border-2 border-current flex items-center justify-center text-sm font-bold">
                      {rating.value}
                    </div>
                    <span className="text-foreground">{rating.label}</span>
                  </Label>
                </div>
              ))}
            </RadioGroup>

            <div className="flex items-center justify-between mt-8 gap-4">
              <Button
                variant="outline"
                onClick={goPrevious}
                disabled={currentIndex === 0}
                className="gap-2"
                data-testid="button-previous"
              >
                <ArrowRight className="w-4 h-4" />
                <span>הקודם</span>
              </Button>

              <Button
                onClick={goNext}
                disabled={currentAnswer === undefined}
                className="gap-2"
                data-testid="button-next"
              >
                <span>{currentIndex === totalQuestions - 1 ? "סיים" : "הבא"}</span>
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
