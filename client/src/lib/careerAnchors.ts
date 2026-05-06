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
      "אני שואף להגיע לרמת מצוינות מקצועית כזו שאנשים יפנו אליי באופן קבוע לקבלת ייעוץ והכוונה.",
      "אני ארגיש שהצלחתי רק אם אצליח לפתח את הכישורים והיכולות המקצועיות שלי לרמה גבוהה יותר",
      "אני נמשך יותר לתפקידים של מומחה בכיר בתחום שלי מאשר לתפקידי ניהול כללי",
      "הייתי מעדיף לעזוב מקום עבודה מאשר לקבל תפקיד שמרחיק אותי מתחום ההתמחות המקצועי שלי",
      "אני מרגיש סיפוק כאשר אני יכול להשתמש בכישורים המיוחדים שלי בעבודה"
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
      "אני חווה סיפוק משמעותי בעבודה כאשר אני מתאם ומארגן את הפעילות של אנשים אחרים",
      "אני שואף להגיע לתפקיד שבו אני אחראי על ניהול מערכת מורכבת וקבלת החלטות המשפיעות על אנשים רבים",
      "אני ארגיש שהצלחתי רק אם אגיע לתפקיד של ניהול כללי בארגון",
      "אני נמשך יותר לתפקיד של מנכ״ל מאשר לתפקיד של מומחה בתחום מקצועי",
      "הייתי מעדיף לעזוב מקום עבודה מאשר להישאר בתפקיד שלא מוביל למסלול ניהולי."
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
      "אני שואף לקריירה שתאפשר לי לעבוד באופן עצמאי, לקבוע את דרכי הפעולה שלי ואת לוח הזמנים שלי",
      "אני מרגיש סיפוק רב כאשר יש לי חופש מלא להגדיר את המשימות שלי ואת דרך העבודה שלי",
      "אני ארגיש שהצלחתי רק אם תהיה לי תחושת חופש ועצמאות מלאה בעבודה שלי",
      "היכולת לעבוד בדרך שלי ובחופש מלא חשובה לי יותר מאשר ביטחון תעסוקתי",
      "הייתי מעדיף לעזוב תפקיד מאשר לקבל תפקיד שמגביל את החופש והעצמאות שלי בעבודה"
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
      "יציבות וביטחון תעסוקתי חשובים לי יותר מאשר עצמאות וחופש בעבודה",
      "הייתי מעדיף לעזוב את עבודתי מאשר לקבל תפקיד שעלול לפגוע בביטחון שלי במקום העבודה.",
      "אני מחפש עבודה בארגון שמספק תחושת ביטחון ויציבות לאורך זמן",
      "אני מרגיש סיפוק כאשר יש לי ביטחון תעסוקתי וכלכלי יציב",
      "אני שואף לקריירה שתספק לי ביטחון ויציבות לאורך זמן"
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
      "אני נמצא בחיפוש מתמיד אחר רעיונות שיכולים להוביל להקמת יוזמה או עסק עצמאי משלי",
      "חשוב לי יותר להקים עסק עצמאי משלי מאשר להגיע לתפקיד ניהולי בכיר בארגון אחר",
      "אני מרגיש סיפוק רב כאשר אני בונה משהו שהוא תוצאה ישירה של הרעיונות והמאמצים שלי",
      "אני ארגיש שהצלחתי רק אם אצליח ליצור משהו שהוא תוצאה של הרעיונות והמאמצים שלי",
      "אני שואף להקים עסק עצמאי משלי"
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
      "אני ארגיש שהצלחתי בקריירה שלי רק אם אדע שתרמתי תרומה משמעותית לרווחת אחרים או החברה",
      "אני חווה סיפוק רב כאשר אני יכול להשתמש בכישורים שלי כדי לעזור לאחרים",
      "חשוב לי יותר להשתמש בכישורים שלי כדי לשפר את העולם מאשר להגיע לתפקיד ניהולי בכיר",
      "אני שואף לקריירה שתהיה לה תרומה משמעותית לחברה",
      "הייתי מעדיף לעזוב מקום עבודה מאשר לקבל תפקיד שפוגע ביכולת שלי לעזור לאחרים"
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
      "אני שואף לקריירה שבה אוכל להתמודד עם בעיות מורכבות במיוחד ולהצליח לפתור אותן",
      "אני ארגיש שהצלחתי רק אם אעמוד מול אתגרים קשים במיוחד ואצליח להתגבר עליהם",
      "אני מרגיש סיפוק רב כאשר אני מצליח לפתור בעיה שנראתה בתחילה בלתי פתירה",
      "אני מחפש הזדמנויות עבודה שבהן אוכל לבחון את היכולות שלי דרך אתגרים ותחרות",
      "חשוב לי להתמודד עם בעיות מורכבות מאוד, יותר מאשר להגיע לתפקיד ניהולי בכיר"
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
      "הייתי מעדיף לעזוב מקום עבודה מאשר לקבל תפקיד שפוגע ביכולת שלי להשקיע בחיים האישיים והמשפחתיים שלי",
      "אני שואף לקריירה שתאפשר לי לשלב בצורה טובה בין הצרכים האישיים, המשפחתיים והמקצועיים שלי",
      "אני מרגיש שהצלחתי רק אם אני מצליח לשמור על איזון בין החיים האישיים, המשפחה והעבודה",
      "חשוב לי יותר לשמור על איזון בין החיים האישיים לבין הקריירה מאשר להתקדם לתפקיד ניהולי בכיר",
      "אני מחפש עבודה שתאפשר לי לשמור ככל האפשר על החיים האישיים והמשפחתיים שלי ללא הפרעה"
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
