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
  careers: Career[];
}

export interface Career {
  title: string;
  titleEn: string;
  onetCode: string;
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
    ],
    careers: [
      { title: "מדען נתונים", titleEn: "Data Scientists", onetCode: "15-2051.00" },
      { title: "מהנדס תוכנה", titleEn: "Software Developers", onetCode: "15-1252.00" },
      { title: "מהנדס מכונות", titleEn: "Mechanical Engineers", onetCode: "17-2141.00" },
      { title: "רופא מומחה", titleEn: "Physicians", onetCode: "29-1228.00" },
      { title: "אנליסט מערכות", titleEn: "Systems Analysts", onetCode: "15-1211.00" },
      { title: "ארכיטקט תוכנה", titleEn: "Software Architects", onetCode: "15-1299.08" }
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
    ],
    careers: [
      { title: "מנכ\"ל", titleEn: "Chief Executives", onetCode: "11-1011.00" },
      { title: "מנהל כללי ותפעול", titleEn: "General and Operations Managers", onetCode: "11-1021.00" },
      { title: "מנהל משאבי אנוש", titleEn: "Human Resources Managers", onetCode: "11-3121.00" },
      { title: "מנהל שיווק", titleEn: "Marketing Managers", onetCode: "11-2021.00" },
      { title: "מנהל פרויקטים", titleEn: "Project Managers", onetCode: "11-9199.02" },
      { title: "מנהל כספים", titleEn: "Financial Managers", onetCode: "11-3031.00" }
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
    ],
    careers: [
      { title: "יועץ עצמאי", titleEn: "Management Consultants", onetCode: "13-1111.00" },
      { title: "פרילנסר/עצמאי", titleEn: "Self-Enrichment Teachers", onetCode: "25-3021.00" },
      { title: "סוכן נדל\"ן", titleEn: "Real Estate Agents", onetCode: "41-9022.00" },
      { title: "עורך דין עצמאי", titleEn: "Lawyers", onetCode: "23-1011.00" },
      { title: "צלם", titleEn: "Photographers", onetCode: "27-4021.00" },
      { title: "כותב תוכן", titleEn: "Writers and Authors", onetCode: "27-3043.00" }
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
    ],
    careers: [
      { title: "עובד מדינה", titleEn: "Government Service Executives", onetCode: "11-1031.00" },
      { title: "רואה חשבון", titleEn: "Accountants and Auditors", onetCode: "13-2011.00" },
      { title: "מורה", titleEn: "Secondary School Teachers", onetCode: "25-2031.00" },
      { title: "אחות מוסמכת", titleEn: "Registered Nurses", onetCode: "29-1141.00" },
      { title: "פקיד בנק", titleEn: "Financial Clerks", onetCode: "43-3099.00" },
      { title: "מנהל מערכות מידע", titleEn: "Computer and Information Systems Managers", onetCode: "11-3021.00" }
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
    ],
    careers: [
      { title: "יזם/בעל עסק", titleEn: "General and Operations Managers", onetCode: "11-1021.00" },
      { title: "מייסד סטארטאפ", titleEn: "Chief Executives", onetCode: "11-1011.00" },
      { title: "מפתח מוצר", titleEn: "Product Managers", onetCode: "11-2021.00" },
      { title: "משקיע", titleEn: "Financial Analysts", onetCode: "13-2051.00" },
      { title: "מעצב חווית משתמש", titleEn: "Web and Digital Interface Designers", onetCode: "15-1255.00" },
      { title: "יועץ אסטרטגי", titleEn: "Management Analysts", onetCode: "13-1111.00" }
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
    ],
    careers: [
      { title: "עובד סוציאלי", titleEn: "Social Workers", onetCode: "21-1021.00" },
      { title: "מורה לחינוך מיוחד", titleEn: "Special Education Teachers", onetCode: "25-2054.00" },
      { title: "יועץ חינוכי", titleEn: "Educational Counselors", onetCode: "21-1012.00" },
      { title: "מנהל עמותה", titleEn: "Social and Community Service Managers", onetCode: "11-9151.00" },
      { title: "רופא משפחה", titleEn: "Family Medicine Physicians", onetCode: "29-1215.00" },
      { title: "פסיכולוג קליני", titleEn: "Clinical Psychologists", onetCode: "19-3033.00" }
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
    ],
    careers: [
      { title: "יועץ אסטרטגי", titleEn: "Management Analysts", onetCode: "13-1111.00" },
      { title: "סוחר בבורסה", titleEn: "Securities Traders", onetCode: "41-3031.00" },
      { title: "עורך דין לליטיגציה", titleEn: "Lawyers", onetCode: "23-1011.00" },
      { title: "מנתח סייבר", titleEn: "Information Security Analysts", onetCode: "15-1212.00" },
      { title: "מציל", titleEn: "Lifeguards and Ski Patrol", onetCode: "33-9092.00" },
      { title: "ספורטאי מקצועי", titleEn: "Athletes and Sports Competitors", onetCode: "27-2021.00" }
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
    ],
    careers: [
      { title: "מורה", titleEn: "Elementary School Teachers", onetCode: "25-2021.00" },
      { title: "עובד עירייה", titleEn: "Administrative Services Managers", onetCode: "11-3012.00" },
      { title: "ספרן", titleEn: "Librarians", onetCode: "25-4022.00" },
      { title: "מעצב גרפי", titleEn: "Graphic Designers", onetCode: "27-1024.00" },
      { title: "עוזר מחקר", titleEn: "Social Science Research Assistants", onetCode: "19-4061.00" },
      { title: "מתכנת חלקי", titleEn: "Web Developers", onetCode: "15-1254.00" }
    ]
  }
];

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
