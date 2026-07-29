import TutorialVideoButton from "@/components/TutorialVideoButton";
import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@clerk/clerk-react";
import { CENTRAL_API_URL } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Upload, FileText, X } from "lucide-react";
import logoSrc from "@assets/image_1773997112488.png";

const PROFILE_KEY = "userProfile";
const RECOMMENDATIONS_CACHE_KEY = "careerRecommendationsCache";

interface UserProfile {
  status: string;
  goal: string;
  education: string;
  educationDetails: string;
  ageRange: string;
  passions: string;
  currentRole: string;
  cvText: string;
  cvFileName: string;
}

const EDUCATION_WITH_DETAILS = ["תעודה / הנדסאי", "בלימודים", "תואר ראשון", "תואר שני ומעלה"];

// Career Lab stores English enum codes; Compass's Select values are the Hebrew display
// strings. These map Lab codes → the EXACT Compass Select values so a preloaded value
// matches a <SelectItem> (an unmapped/mismatched value would render the dropdown blank).
// Note `to_freelance`: Compass wording ("לעבוד…/פרילנס") differs from Lab's label, so it
// is mapped explicitly rather than copied from Lab.
const LAB_ROLE_TO_COMPASS: Record<string, string> = {
  entry: "מתחיל/ת בשוק העבודה",
  student: "סטודנט/ית",
  experienced: "בעל/ת ניסיון",
  management: "בתפקיד ניהולי",
};
const LAB_GOAL_TO_COMPASS: Record<string, string> = {
  leverage: "להתקדם בתחום הנוכחי",
  pivot: "כניסה לתחום חדש או שינוי קריירה",
  to_freelance: "לעבוד משכיר לעצמאי/פרילנס",
  to_employed: "לעבור מעצמאי לשכר",
  hybrid: "להיות גם שכיר וגם עצמאי בו זמנית",
};
const LAB_EDU_TO_COMPASS: Record<string, string> = {
  none: "ללא תואר",
  certificate: "תעודה / הנדסאי",
  student: "בלימודים",
  bachelor: "תואר ראשון",
  master: "תואר שני ומעלה",
};
const LAB_AGE_TO_COMPASS: Record<string, string> = {
  under25: "עד 25",
  "26-35": "26–35",
  "36-45": "36–45",
  "46-55": "46–55",
  "56-65": "56–65",
  over65: "מעל 65",
};

async function extractTextFromFile(file: File): Promise<string> {
  const ext = file.name.split(".").pop()?.toLowerCase();

  if (ext === "txt") {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = e => resolve(e.target?.result as string ?? "");
      reader.onerror = reject;
      reader.readAsText(file, "UTF-8");
    });
  }

  if (ext === "pdf") {
    const pdfjsLib = await import("pdfjs-dist");
    pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
      "pdfjs-dist/build/pdf.worker.min.mjs",
      import.meta.url
    ).toString();
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    let text = "";
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      text += content.items.map((item) => ("str" in item ? (item as { str: string }).str : "")).join(" ") + "\n";
    }
    return text.trim();
  }

  if (ext === "docx") {
    const mammoth = await import("mammoth");
    const arrayBuffer = await file.arrayBuffer();
    const result = await mammoth.extractRawText({ arrayBuffer });
    return result.value.trim();
  }

  throw new Error("Unsupported file type");
}

export default function Profile() {
  const [, setLocation] = useLocation();
  const { getToken } = useAuth();

  const [status, setStatus] = useState("");
  const [goal, setGoal] = useState("");
  const [education, setEducation] = useState("");
  const [educationDetails, setEducationDetails] = useState("");
  const [ageRange, setAgeRange] = useState("");
  const [passions, setPassions] = useState("");
  const [currentRole, setCurrentRole] = useState("");
  const [cvText, setCvText] = useState("");
  const [cvFileName, setCvFileName] = useState("");
  const [cvLoading, setCvLoading] = useState(false);
  const [cvError, setCvError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(PROFILE_KEY);
      if (saved) {
        const p: UserProfile = JSON.parse(saved);
        setStatus(p.status ?? "");
        setGoal(p.goal ?? "");
        setEducation(p.education ?? "");
        setEducationDetails(p.educationDetails ?? "");
        setAgeRange(p.ageRange ?? "");
        setPassions(p.passions ?? "");
        setCurrentRole(p.currentRole ?? "");
        setCvText(p.cvText ?? "");
        setCvFileName(p.cvFileName ?? "");
      }
    } catch {
      // ignore
    }
    if (!localStorage.getItem("careerAnchorResults")) {
      setLocation("/questionnaire");
    }
  }, [setLocation]);

  // Preload the user's Career Lab "about you" answers into any fields they haven't already
  // filled (localStorage / manual input always win). Lab stores English enum codes →
  // mapped to the exact Hebrew Select values above. Fails silently: Compass still works if
  // the user never did the Lab, isn't reachable, or the request fails.
  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const token = await getToken();
        if (!token || cancelled) return;
        const res = await fetch(`${CENTRAL_API_URL}/api/lab/sessions/latest`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok || cancelled) return;
        const { session: s } = (await res.json()) as {
          session: Record<string, string | null> | null;
        };
        if (!s || cancelled) return;

        // Only fill an empty field; never clobber a localStorage/user-entered value.
        const keep = (v: string) => (prev: string) => prev || v;
        if (s.roleStatus && LAB_ROLE_TO_COMPASS[s.roleStatus]) setStatus(keep(LAB_ROLE_TO_COMPASS[s.roleStatus]));
        if (s.careerGoal && LAB_GOAL_TO_COMPASS[s.careerGoal]) setGoal(keep(LAB_GOAL_TO_COMPASS[s.careerGoal]));
        if (s.education && LAB_EDU_TO_COMPASS[s.education]) setEducation(keep(LAB_EDU_TO_COMPASS[s.education]));
        if (s.educationDetail) setEducationDetails(keep(s.educationDetail));
        if (s.ageRange && LAB_AGE_TO_COMPASS[s.ageRange]) setAgeRange(keep(LAB_AGE_TO_COMPASS[s.ageRange]));
        if (s.passions) setPassions(keep(s.passions));
        if (s.freeText) setCurrentRole(keep(s.freeText));
        if (s.cvText) {
          setCvText(keep(s.cvText));
          setCvFileName(keep("קורות חיים (מהמעבדה)"));
        }
      } catch {
        // ignore — Compass works without Lab data
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [getToken]);

  const showEducationDetails = EDUCATION_WITH_DETAILS.includes(education);

  const isValid = status !== "" && goal !== "" && education !== "" && (!showEducationDetails || educationDetails.trim() !== "") && ageRange !== "" && ageRange !== "none";

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCvError("");
    setCvLoading(true);
    setCvFileName(file.name);
    try {
      const text = await extractTextFromFile(file);
      setCvText(text);
    } catch {
      setCvError("לא ניתן לקרוא את תוכן הקובץ, אך הקובץ התקבל");
      setCvText("");
    } finally {
      setCvLoading(false);
    }
    e.target.value = "";
  };

  const handleRemoveCv = () => {
    setCvFileName("");
    setCvText("");
    setCvError("");
  };

  const handleSubmit = () => {
    if (!isValid) return;
    const profile: UserProfile = {
      status, goal, education,
      educationDetails: showEducationDetails ? educationDetails : "",
      ageRange: ageRange === "none" ? "" : ageRange,
      passions, currentRole, cvText, cvFileName,
    };
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    localStorage.removeItem(RECOMMENDATIONS_CACHE_KEY);
    setLocation("/results");
  };

  return (
    <div className="min-h-screen bg-background py-8 px-4" dir="rtl" data-testid="page-profile">
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-center mb-3">
          <img src={logoSrc} alt="מצפן הקריירה" className="h-9 md:h-11 w-auto" />
        </div>

        <div className="flex justify-center mb-6">
          <TutorialVideoButton />
        </div>

        <div className="text-center mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            ספר לנו על עצמך
          </h1>
          <p className="text-muted-foreground">
            מידע זה יסייע לנו להתאים את ההמלצות עבורך
          </p>
        </div>

        <Card>
          <CardContent className="p-6 md:p-8 space-y-6">

            {/* 1. Status */}
            <div className="space-y-2">
              <Label className="text-base font-semibold">
                מה הסטטוס שלך? <span className="text-destructive">*</span>
              </Label>
              <Select value={status} onValueChange={setStatus}>
                <SelectTrigger data-testid="select-status" className="text-right">
                  <SelectValue placeholder="בחר סטטוס" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="מתחיל/ת בשוק העבודה">מתחיל/ת בשוק העבודה</SelectItem>
                  <SelectItem value="סטודנט/ית">סטודנט/ית</SelectItem>
                  <SelectItem value="בעל/ת ניסיון">בעל/ת ניסיון</SelectItem>
                  <SelectItem value="בתפקיד ניהולי">בתפקיד ניהולי</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* 2. Goal */}
            <div className="space-y-2">
              <Label className="text-base font-semibold">
                מה המטרה שלך? <span className="text-destructive">*</span>
              </Label>
              <Select value={goal} onValueChange={setGoal}>
                <SelectTrigger data-testid="select-goal" className="text-right">
                  <SelectValue placeholder="בחר מטרה" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="להתקדם בתחום הנוכחי">להתקדם בתחום הנוכחי</SelectItem>
                  <SelectItem value="כניסה לתחום חדש או שינוי קריירה">כניסה לתחום חדש או שינוי קריירה</SelectItem>
                  <SelectItem value="לעבוד משכיר לעצמאי/פרילנס">לעבוד משכיר לעצמאי/פרילנס</SelectItem>
                  <SelectItem value="לעבור מעצמאי לשכר">לעבור מעצמאי לשכר</SelectItem>
                  <SelectItem value="להיות גם שכיר וגם עצמאי בו זמנית">להיות גם שכיר וגם עצמאי בו זמנית</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* 3. Education */}
            <div className="space-y-2">
              <Label className="text-base font-semibold">
                רמת השכלה <span className="text-destructive">*</span>
              </Label>
              <Select value={education} onValueChange={val => { setEducation(val); if (!EDUCATION_WITH_DETAILS.includes(val)) setEducationDetails(""); }}>
                <SelectTrigger data-testid="select-education" className="text-right">
                  <SelectValue placeholder="בחר רמת השכלה" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ללא תואר">ללא תואר</SelectItem>
                  <SelectItem value="תעודה / הנדסאי">תעודה / הנדסאי</SelectItem>
                  <SelectItem value="בלימודים">בלימודים</SelectItem>
                  <SelectItem value="תואר ראשון">תואר ראשון</SelectItem>
                  <SelectItem value="תואר שני ומעלה">תואר שני ומעלה</SelectItem>
                </SelectContent>
              </Select>

              {showEducationDetails && (
                <div className="space-y-1 pt-1">
                  <Label className="text-sm font-medium text-foreground">פרטי השכלה <span className="text-destructive">*</span></Label>
                  <p className="text-xs text-muted-foreground">ציין את התארים שיש לך ותחומי ההתמחות</p>
                  <Textarea
                    value={educationDetails}
                    onChange={e => setEducationDetails(e.target.value)}
                    placeholder="לדוגמה: תואר ראשון בכלכלה, MBA התמחות אסטרטגיה, הנדסת תעשייה וניהול"
                    className="resize-none min-h-[80px] text-right"
                    data-testid="textarea-education-details"
                  />
                </div>
              )}
            </div>

            {/* 4. Age range (optional) */}
            <div className="space-y-2">
              <Label className="text-base font-semibold">
                טווח גיל <span className="text-destructive">*</span>
              </Label>
              <Select value={ageRange} onValueChange={setAgeRange}>
                <SelectTrigger data-testid="select-age-range" className="text-right">
                  <SelectValue placeholder="בחר טווח גיל" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">בחר טווח גיל</SelectItem>
                  <SelectItem value="עד 25">עד 25</SelectItem>
                  <SelectItem value="26–35">26–35</SelectItem>
                  <SelectItem value="36–45">36–45</SelectItem>
                  <SelectItem value="46–55">46–55</SelectItem>
                  <SelectItem value="56–65">56–65</SelectItem>
                  <SelectItem value="מעל 65">מעל 65</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* 5. Passions (optional) */}
            <div className="space-y-2">
              <Label className="text-base font-semibold">
                האם יש דברים שאתה אוהב לעשות וחשוב לך שיבואו לידי ביטוי?{" "}
                <span className="text-xs text-muted-foreground font-normal">(אופציונלי)</span>
              </Label>
              <Textarea
                value={passions}
                onChange={e => setPassions(e.target.value)}
                placeholder="לדוגמה: אני אוהב לבנות דברים, להנחות אנשים, לכתוב..."
                className="resize-none min-h-[90px] text-right"
                data-testid="textarea-passions"
              />
            </div>

            {/* 6. Current role (optional) */}
            <div className="space-y-2">
              <Label className="text-base font-semibold">
                ספר לנו בקצרה מה אתה/את עושה{" "}
                <span className="text-xs text-muted-foreground font-normal">(אופציונלי)</span>
              </Label>
              <Textarea
                value={currentRole}
                onChange={e => setCurrentRole(e.target.value)}
                placeholder="לדוגמה: אני עורך דין עם 5 שנות ניסיון בתחום בנקאות ומשפט מסחרי..."
                className="resize-none min-h-[90px] text-right"
                data-testid="textarea-current-role"
              />
            </div>

            {/* 7. CV upload (optional) */}
            <div className="space-y-2">
              <Label className="text-base font-semibold">
                קורות חיים{" "}
                <span className="text-xs text-muted-foreground font-normal">(אופציונלי)</span>
              </Label>
              <p className="text-xs text-muted-foreground">
                הטענת קורות חיים תסייע לנו לתת לך המלצות מדויקות יותר
              </p>

              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.docx,.txt"
                onChange={handleFileChange}
                className="hidden"
                data-testid="input-cv-file"
              />

              {cvFileName ? (
                <div className="flex items-center gap-2 p-3 rounded-md border border-border bg-muted/30">
                  <FileText className="w-4 h-4 text-muted-foreground shrink-0" />
                  <span className="flex-1 text-sm text-foreground truncate" data-testid="text-cv-filename">
                    {cvFileName}
                  </span>
                  {cvLoading && <span className="text-xs text-muted-foreground">קורא...</span>}
                  {cvError && <span className="text-xs text-amber-600">{cvError}</span>}
                  <button
                    type="button"
                    onClick={handleRemoveCv}
                    className="text-muted-foreground hover:text-foreground transition-colors shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => fileInputRef.current?.click()}
                  className="gap-2 w-full"
                  disabled={cvLoading}
                >
                  <Upload className="w-4 h-4" />
                  העלה קובץ (PDF, DOCX, TXT)
                </Button>
              )}
            </div>

            {/* Submit */}
            <div className="pt-2">
              <Button
                onClick={handleSubmit}
                disabled={!isValid}
                className="w-full gap-2 text-base py-6"
                data-testid="button-submit-profile"
              >
                קבל המלצות
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </div>

          </CardContent>
        </Card>
      </div>
    </div>
  );
}
