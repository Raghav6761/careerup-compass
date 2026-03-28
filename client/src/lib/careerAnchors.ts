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
    name: "עוגן התמחות מקצועית",
    nameEn: "Technical/Functional Competence",
    description: "אתה שואף להיות מומחה מוביל בתחום שלך. אתה מעדיף להעמיק בידע מקצועי על פני ניהול אנשים, ופיתוח מיומנויות הוא המטרה העיקרית שלך.",
    icon: "Wrench",
    color: "hsl(217, 91%, 60%)",
    statements: [
      "אני שואף להיות המומחה המוביל בתחום ההתמחות הספציפי שלי.",
      "אני מעדיף לפתור בעיות טכניות מורכבות על פני ניהול אנשים.",
      "פיתוח מיומנויות מקצועיות מתמשך הוא המטרה העיקרית שלי."
    ]
  },
  {
    id: "managerial",
    name: "עוגן ניהול",
    nameEn: "General Managerial Competence",
    description: "אתה רוצה לקחת אחריות על הצלחה כוללת של ארגון. אתה נהנה לתאם בין מחלקות שונות ושואף לתפקידי קבלת החלטות ברמה הגבוהה.",
    icon: "Users",
    color: "hsl(160, 84%, 39%)",
    statements: [
      "אני רוצה להיות אחראי על ההצלחה הכוללת של ארגון שלם.",
      "אני נהנה לתאם בין מחלקות שונות להשגת מטרה משותפת.",
      "אני שואף לתפקידי קבלת החלטות ברמה הגבוהה."
    ]
  },
  {
    id: "autonomy",
    name: "עוגן אוטונומיה",
    nameEn: "Autonomy/Independence",
    description: "אתה צריך לקבוע את השעות ושיטות העבודה שלך בעצמך. כללים ארגוניים נוקשים מרגישים לך מעיקים, ולעשות דברים בדרך שלך חשוב לך יותר משכר גבוה.",
    icon: "Bird",
    color: "hsl(43, 96%, 56%)",
    statements: [
      "אני צריך לקבוע את השעות ושיטות העבודה שלי בעצמי.",
      "אני מרגיש מוגבל בכללים ארגוניים נוקשים.",
      "לעשות דברים בדרך שלי חשוב לי יותר משכר גבוה."
    ]
  },
  {
    id: "security",
    name: "עוגן ביטחון ויציבות",
    nameEn: "Security/Stability",
    description: "אתה מעדיף עבודה צפויה עם הטבות לטווח ארוך. יציבות ארגונית חשובה לך יותר מהתפקיד הספציפי, ואתה מעריך מסלולי קריירה ברורים וביטחון תעסוקתי.",
    icon: "Shield",
    color: "hsl(280, 87%, 65%)",
    statements: [
      "אני מעדיף עבודה צפויה עם הטבות לטווח ארוך.",
      "יציבות ארגונית חשובה לי יותר מהתפקיד הספציפי.",
      "אני מעריך מסלולי קריירה ברורים וביטחון תעסוקתי."
    ]
  },
  {
    id: "entrepreneurial",
    name: "עוגן יזמות ויצירתיות",
    nameEn: "Entrepreneurial Creativity",
    description: "יש לך רצון עז ליצור עסק או מוצר משלך. אתה משועמם אם אתה לא בונה משהו מאפס, ואתה רוצה להשאיר את החותם האישי שלך על מיזם חדש.",
    icon: "Lightbulb",
    color: "hsl(0, 84%, 60%)",
    statements: [
      "יש לי רצון עז ליצור עסק או מוצר משלי.",
      "אני משועמם אם אני לא בונה משהו מאפס.",
      "אני רוצה להשאיר את החותם האישי שלי על מיזם חדש."
    ]
  },
  {
    id: "service",
    name: "עוגן שירות",
    nameEn: "Service/Dedication to a Cause",
    description: "אתה רוצה שהעבודה שלך תתרום לעולם טוב יותר או למטרה משמעותית. לא היית עובד בחברה שסותרת את הערכים שלך, ועזרה לאחרים היא המניע המקצועי העיקרי שלך.",
    icon: "Heart",
    color: "hsl(340, 82%, 52%)",
    statements: [
      "אני רוצה שהעבודה שלי תתרום לעולם טוב יותר או למטרה משמעותית.",
      "לא הייתי עובד בחברה שסותרת את הערכים שלי.",
      "עזרה לאחרים היא המניע המקצועי העיקרי שלי."
    ]
  },
  {
    id: "challenge",
    name: "עוגן אתגר",
    nameEn: "Pure Challenge",
    description: "אתה מרוצה רק כשאתה מנצח נגד תחרות קשה או פותר בעיות 'בלתי אפשריות'. אתה מחפש מצבים בסיכון גבוה שמאתגרים את הגבולות שלך, ושגרה היא האויב הגדול ביותר שלך.",
    icon: "Trophy",
    color: "hsl(25, 95%, 53%)",
    statements: [
      "אני מרוצה רק כשאני מנצח נגד תחרות קשה או פותר בעיות 'בלתי אפשריות'.",
      "אני מחפש מצבים בסיכון גבוה שמאתגרים את הגבולות שלי.",
      "שגרה היא האויב הגדול ביותר שלי."
    ]
  },
  {
    id: "lifestyle",
    name: "עוגן סגנון חיים",
    nameEn: "Lifestyle",
    description: "הקריירה שלך חייבת להשתלב בצורה חלקה עם החיים המשפחתיים והאישיים שלך. תסרב לקידום אם הוא יפריע לאיזון עבודה-חיים שלך, ואתה עובד כדי לחיות - לא חי כדי לעבוד.",
    icon: "Scale",
    color: "hsl(190, 95%, 39%)",
    statements: [
      "הקריירה שלי חייבת להשתלב בצורה חלקה עם החיים המשפחתיים והאישיים שלי.",
      "אסרב לקידום אם הוא יפריע לאיזון עבודה-חיים שלי.",
      "אני עובד כדי לחיות, לא חי כדי לעבוד."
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
