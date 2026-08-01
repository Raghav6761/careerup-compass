export interface Statement {
  id: string;
  text: string;
  anchorId: string;
}

export interface CareerAnchor {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  icon: string;
  color: string;
  statements: string[];
}

export const careerAnchors: CareerAnchor[] = [
  {
    id: "technical",
    name: "מצפן התמחות מקצועית",
    nameEn: "Technical/Functional Competence",
    description: "אתה שואף להיות מומחה מוביל בתחום שלך. אתה מעדיף להעמיק בידע מקצועי על פני ניהול אנשים, ופיתוח מיומנויות הוא המטרה העיקרית שלך.",
    icon: "Wrench",
    color: "hsl(217, 91%, 60%)",
    statements: [
      "אני שואף להיות מומחה שאנשים באים להתייעץ איתו.",
      "אני ארגיש שהצלחתי רק אם אצליח לפתח את הכישורים והיכולות המקצועיות שלי לרמה גבוהה יותר.",
      "אני מעדיף תפקיד של מומחה בכיר מאשר תפקיד ניהולי.",
      "אם מעבירים אותי לתפקיד מחוץ לתחום ההתמחות שלי – אעדיף להתפטר.",
      "אני מרגיש סיפוק כאשר אני יכול להשתמש בכישורים המיוחדים שלי בעבודה."
    ]
  },
  {
    id: "managerial",
    name: "מצפן ניהול",
    nameEn: "General Managerial Competence",
    description: "אתה רוצה לקחת אחריות על הצלחה כוללת של ארגון. אתה נהנה לתאם בין מחלקות שונות ושואף לתפקידי קבלת החלטות ברמה הגבוהה.",
    icon: "Users",
    color: "hsl(160, 84%, 39%)",
    statements: [
      "אני מרגיש סיפוק בעבודה כשאני מתאם ומארגן את הפעילות של אנשים אחרים.",
      "אני שואף לנהל מערכת מורכבת ולהשפיע על אנשים רבים.",
      "אני ארגיש שהצלחתי רק אם אגיע לתפקיד ניהול בכיר.",
      "תפקיד מנכ\"ל מושך אותי יותר מתפקיד של מומחה מקצועי.",
      "אם התפקיד שלי לא מוביל למסלול ניהולי – אעדיף להתפטר."
    ]
  },
  {
    id: "autonomy",
    name: "מצפן אוטונומיה",
    nameEn: "Autonomy/Independence",
    description: "אתה צריך לקבוע את השעות ושיטות העבודה שלך בעצמך. כללים ארגוניים נוקשים מרגישים לך מעיקים, ולעשות דברים בדרך שלך חשוב לך יותר משכר גבוה.",
    icon: "Bird",
    color: "hsl(43, 96%, 56%)",
    statements: [
      "אני שואף לקריירה שתאפשר לי לעבוד באופן עצמאי, לקבוע את דרכי הפעולה שלי ואת לוח הזמנים שלי.",
      "אני מרגיש סיפוק רב כאשר יש לי חופש מלא להגדיר את המשימות שלי ואת דרך העבודה שלי.",
      "אני ארגיש שהצלחתי רק אם תהיה לי תחושת חופש ועצמאות מלאה בעבודה שלי.",
      "חופש ועצמאות בעבודה חשובים לי יותר מיציבות תעסוקתית.",
      "אם יעבירו אותי לתפקיד שמגביל את החופש שלי – אעדיף להתפטר."
    ]
  },
  {
    id: "security",
    name: "מצפן ביטחון ויציבות",
    nameEn: "Security/Stability",
    description: "אתה מעדיף עבודה צפויה עם הטבות לטווח ארוך. יציבות ארגונית חשובה לך יותר מהתפקיד הספציפי, ואתה מעריך מסלולי קריירה ברורים וביטחון תעסוקתי.",
    icon: "Shield",
    color: "hsl(280, 87%, 65%)",
    statements: [
      "יציבות תעסוקתית חשובה לי יותר מחופש ועצמאות בעבודה.",
      "אם יציעו לי תפקיד לא יציב, אעדיף להתפטר.",
      "אני מחפש ארגון שמבטיח יציבות וביטחון לאורך זמן.",
      "מספק אותי להרגיש בטוח ויציב מבחינה תעסוקתית וכלכלית.",
      "אני שואף לקריירה שתספק לי ביטחון ויציבות לאורך זמן."
    ]
  },
  {
    id: "entrepreneurial",
    name: "מצפן יזמות ויצירתיות",
    nameEn: "Entrepreneurial Creativity",
    description: "יש לך רצון עז ליצור עסק או מוצר משלך. אתה משועמם אם אתה לא בונה משהו מאפס, ואתה רוצה להשאיר את החותם האישי שלך על מיזם חדש.",
    icon: "Lightbulb",
    color: "hsl(0, 84%, 60%)",
    statements: [
      "אני תמיד מחפש רעיונות להקמת עסק עצמאי משלי.",
      "חשוב לי יותר להקים עסק עצמאי משלי מאשר להגיע לתפקיד ניהולי בכיר בארגון אחר.",
      "מספק אותי לבנות משהו שהוא תוצאה ישירה של הרעיונות והמאמצים שלי.",
      "אני ארגיש שהצלחתי רק אם אצליח ליצור משהו שהוא תוצאה של הרעיונות והמאמצים שלי.",
      "אני שואף להקים עסק עצמאי משלי."
    ]
  },
  {
    id: "service",
    name: "מצפן שירות",
    nameEn: "Service/Dedication to a Cause",
    description: "אתה רוצה שהעבודה שלך תתרום לעולם טוב יותר או למטרה משמעותית. לא היית עובד בחברה שסותרת את הערכים שלך, ועזרה לאחרים היא המניע המקצועי העיקרי שלך.",
    icon: "Heart",
    color: "hsl(340, 82%, 52%)",
    statements: [
      "אני ארגיש שהצלחתי בקריירה שלי רק אם אדע שתרמתי תרומה משמעותית לרווחת אחרים או החברה.",
      "מספק אותי להשתמש בכישורים שלי כדי לעזור לאחרים.",
      "חשוב לי לשפר את העולם יותר מלהגיע לתפקיד ניהולי בכיר.",
      "אני שואף לקריירה שיש בה תרומה אמיתית לקהילה ולחברה שאנו חיים בה.",
      "אם תפקיד חדש ימנע ממני לעזור לאחרים – אעדיף להתפטר."
    ]
  },
  {
    id: "challenge",
    name: "מצפן אתגר",
    nameEn: "Pure Challenge",
    description: "אתה מרוצה רק כשאתה מנצח נגד תחרות קשה או פותר בעיות 'בלתי אפשריות'. אתה מחפש מצבים בסיכון גבוה שמאתגרים את הגבולות שלך, ושגרה היא האויב הגדול ביותר שלך.",
    icon: "Trophy",
    color: "hsl(25, 95%, 53%)",
    statements: [
      "אני שואף לקריירה שבה אוכל להתמודד עם בעיות מורכבות במיוחד ולהצליח לפתור אותן.",
      "אני ארגיש שהצלחתי רק אם אעמוד מול אתגרים קשים במיוחד ואצליח להתגבר עליהם.",
      "אני מרגיש סיפוק רב כאשר אני מצליח לפתור בעיה שנראתה בתחילה בלתי פתירה.",
      "אני מחפש עבודה שתבחן את היכולות שלי דרך אתגר ותחרות.",
      "חשוב לי להתמודד עם אתגרים מורכבים יותר מלהגיע לניהול בכיר."
    ]
  },
  {
    id: "lifestyle",
    name: "מצפן סגנון חיים",
    nameEn: "Lifestyle",
    description: "הקריירה שלך חייבת להשתלב בצורה חלקה עם החיים המשפחתיים והאישיים שלך. תסרב לקידום אם הוא יפריע לאיזון עבודה-חיים שלך, ואתה עובד כדי לחיות - לא חי כדי לעבוד.",
    icon: "Scale",
    color: "hsl(190, 95%, 39%)",
    statements: [
      "אם תפקיד חדש יפגע בחיים האישיים והמשפחתיים שלי – אעדיף להתפטר.",
      "אני שואף לקריירה שתאפשר לי לשלב בצורה טובה בין הצרכים האישיים, המשפחתיים והמקצועיים שלי.",
      "אני מרגיש שהצלחתי רק אם אני מצליח לשמור על איזון בין החיים האישיים, המשפחה והעבודה.",
      "חשוב לי לשמור על איזון בחיים יותר מלהתקדם לניהול בכיר.",
      "אני מחפש עבודה שלא תפגע בחיים האישיים והמשפחתיים שלי."
    ]
  }
];

// Re-exported from anchorSOCMapping for spec compliance
export { getCareersForAnchor } from "@/lib/anchorSOCMapping";

export function getAllStatements(): Statement[] {
  const statements: Statement[] = [];
  careerAnchors.forEach(anchor => {
    anchor.statements.forEach((text, index) => {
      statements.push({
        id: `${anchor.id}-${index}`,
        text,
        anchorId: anchor.id
      });
    });
  });
  return statements;
}

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export interface QuestionnaireResult {
  anchorScores: Record<string, number>;
  primaryAnchor: CareerAnchor;
  secondaryAnchor: CareerAnchor | null;
  allAnchorsRanked: { anchor: CareerAnchor; score: number }[];
}

export function calculateResults(answers: Record<string, number>): QuestionnaireResult {
  const anchorScores: Record<string, number> = {};
  
  careerAnchors.forEach(anchor => {
    anchorScores[anchor.id] = 0;
  });

  Object.entries(answers).forEach(([statementId, score]) => {
    const anchorId = statementId.split('-')[0];
    if (anchorScores[anchorId] !== undefined) {
      anchorScores[anchorId] += score;
    }
  });

  const allAnchorsRanked = careerAnchors
    .map(anchor => ({ anchor, score: anchorScores[anchor.id] }))
    .sort((a, b) => b.score - a.score);

  const primaryAnchor = allAnchorsRanked[0].anchor;
  const secondaryAnchor = allAnchorsRanked.length > 1 ? allAnchorsRanked[1].anchor : null;

  return {
    anchorScores,
    primaryAnchor,
    secondaryAnchor,
    allAnchorsRanked
  };
}

export function hasTie(result: QuestionnaireResult): boolean {
  if (result.allAnchorsRanked.length < 2) return false;
  return result.allAnchorsRanked[0].score === result.allAnchorsRanked[1].score;
}

export function getTiedAnchors(result: QuestionnaireResult): CareerAnchor[] {
  const topScore = result.allAnchorsRanked[0].score;
  return result.allAnchorsRanked
    .filter(item => item.score === topScore)
    .map(item => item.anchor);
}

export function hasCombinedAnchors(result: QuestionnaireResult): boolean {
  if (result.allAnchorsRanked.length < 2) return false;
  const top = result.allAnchorsRanked[0].score;
  const second = result.allAnchorsRanked[1].score;
  return (top - second) / 25 * 100 < 10;
}

export function getCombinedAnchors(result: QuestionnaireResult): { anchor: CareerAnchor; score: number }[] {
  return result.allAnchorsRanked.slice(0, 2);
}

export function getAnchorPct(score: number): number {
  return Math.round(score / 25 * 100);
}
