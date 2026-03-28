// Pre-computed relevance data for building per-anchor rankings of all O*NET occupations.
//
// Two-tier structure per anchor:
//   1. curatedTop   — explicitly ordered top SOC codes (most relevant first).
//                     These span occupations from all SOC domains, not just the
//                     anchor's primary groups, capturing cross-domain relevance.
//   2. groupRelevance — relevance score (0–100) assigned to each SOC major group
//                     for this anchor. Occupations not in curatedTop are ranked
//                     after the curated list, ordered by their group's relevance
//                     score (descending) then by SOC code (ascending).
//
// This data is consumed by buildFullRankings() in anchorSOCMapping.ts, which
// returns a complete ordered array of all ~923 SOC codes for each anchor.
// Every occupation participates in every anchor's ranking.

// ─── Curated top occupations per anchor ──────────────────────────────────────
// Listed most → least relevant. Cross-domain entries are included where
// career-anchor theory suggests strong fit beyond the anchor's primary groups.

export const curatedTop: Record<string, string[]> = {

  technical: [
    "15-1252.00", // Software Developers
    "15-2051.00", // Data Scientists
    "15-2099.01", // Artificial Intelligence Scientists
    "15-2099.02", // Machine Learning Scientists
    "15-1212.00", // Information Security Analysts
    "15-1299.05", // Information Security Engineers
    "15-1221.00", // Computer and Information Research Scientists
    "15-1299.08", // Computer Systems Engineers and Architects
    "15-1241.00", // Computer Network Architects
    "15-1242.00", // Database Administrators
    "15-1243.00", // Database Architects
    "15-2011.00", // Actuaries
    "15-2021.00", // Mathematicians
    "15-2041.00", // Statisticians
    "15-2031.00", // Operations Research Analysts
    "15-2051.01", // Business Intelligence Analysts
    "15-2099.03", // Quantitative Analysts
    "15-2099.04", // Robotics Scientists
    "15-2099.05", // Blockchain Engineers
    "15-1251.00", // Computer Programmers
    "15-1254.00", // Web Developers
    "15-1253.00", // Software Quality Assurance Analysts
    "15-1255.00", // Web and Digital Interface Designers
    "15-1244.00", // Network and Computer Systems Administrators
    "15-1245.00", // Computer Hardware Engineers
    "15-1232.00", // Computer User Support Specialists
    "15-1231.00", // Computer Network Support Specialists
    "17-2031.00", // Bioengineers and Biomedical Engineers
    "17-2141.00", // Mechanical Engineers
    "17-2071.00", // Electrical Engineers
    "17-2072.00", // Electronics Engineers
    "17-2041.00", // Chemical Engineers
    "17-2051.00", // Civil Engineers
    "17-2011.00", // Aerospace Engineers
    "17-2161.00", // Nuclear Engineers
    "17-2151.00", // Mining and Geological Engineers
    "17-2171.00", // Petroleum Engineers
    "17-2081.00", // Environmental Engineers
    "17-2112.00", // Industrial Engineers
    "17-2131.00", // Materials Engineers
    "17-2121.00", // Marine Engineers and Naval Architects
    "17-2021.00", // Agricultural Engineers
    "17-2111.00", // Health and Safety Engineers
    "17-2061.00", // Computer Hardware Engineers
    "19-1021.00", // Biochemists and Biophysicists
    "19-2012.00", // Physicists
    "19-2031.00", // Chemists
    "19-2011.00", // Astronomers
    "19-2032.00", // Materials Scientists
    "19-1022.00", // Microbiologists
    "19-1041.00", // Epidemiologists
    "19-1042.00", // Medical Scientists
    "19-2021.00", // Atmospheric and Space Scientists
    "19-2043.00", // Hydrologists
    "19-2042.00", // Geoscientists
    "19-2041.00", // Environmental Scientists
    "19-1023.00", // Zoologists and Wildlife Biologists
    "49-2091.00", // Avionics Technicians
    "49-9041.00", // Industrial Machinery Mechanics
    "51-4111.00", // Tool and Die Makers
    "51-4041.00", // Machinists
    "47-2111.00", // Electricians
    "47-2152.00", // Plumbers, Pipefitters, and Steamfitters
    "51-8011.00", // Nuclear Power Reactor Operators
    "51-8013.00", // Power Plant Operators
    "11-9041.00", // Architectural and Engineering Managers  (cross-domain)
    "11-9121.00", // Natural Sciences Managers               (cross-domain)
    "11-3021.00", // Computer and Information Systems Managers (cross-domain)
  ],

  managerial: [
    "11-1011.00", // Chief Executives
    "11-1021.00", // General and Operations Managers
    "11-3031.00", // Financial Managers
    "11-3021.00", // Computer and Information Systems Managers
    "11-9111.00", // Medical and Health Services Managers
    "11-3121.00", // Human Resources Managers
    "11-9041.00", // Architectural and Engineering Managers
    "11-9151.00", // Social and Community Service Managers
    "11-2021.00", // Marketing Managers
    "11-2022.00", // Sales Managers
    "11-3011.00", // Administrative Services Managers
    "11-3051.00", // Industrial Production Managers
    "11-9033.00", // Education Administrators, Postsecondary
    "11-9021.00", // Construction Managers
    "11-9121.00", // Natural Sciences Managers
    "11-9161.00", // Emergency Management Directors
    "11-3071.00", // Transportation, Storage, and Distribution Managers
    "11-3131.00", // Training and Development Managers
    "11-2031.00", // Public Relations and Fundraising Managers
    "11-3061.00", // Purchasing Managers
    "11-3012.00", // Facilities Managers
    "11-9081.00", // Lodging Managers
    "11-9032.00", // Education Administrators, K-12
    "11-3111.00", // Compensation and Benefits Managers
    "11-9051.00", // Food Service Managers
    "11-2011.00", // Advertising and Promotions Managers
    "11-1011.03", // Chief Sustainability Officers
    "11-1031.00", // Legislators
    "11-9199.00", // Managers, All Other
    "11-9199.02", // Compliance Managers
    "11-9141.00", // Property, Real Estate, and Community Association Managers
    "11-9071.00", // Gaming Managers
    "11-9131.00", // Postmasters and Mail Superintendents
    "11-9013.00", // Farmers, Ranchers, and Other Agricultural Managers
    "13-1111.00", // Management Analysts                (cross-domain)
    "13-1082.00", // Project Management Specialists     (cross-domain)
    "13-1071.00", // Human Resources Specialists        (cross-domain)
    "13-1161.00", // Market Research Analysts           (cross-domain)
    "25-1011.00", // Business Teachers, Postsecondary   (cross-domain)
    "33-1021.00", // First-Line Supervisors, Firefighting (cross-domain — ops management)
    "33-1012.00", // First-Line Supervisors, Police     (cross-domain — ops management)
  ],

  autonomy: [
    "23-1011.00", // Lawyers
    "23-1022.00", // Arbitrators, Mediators, and Conciliators
    "23-1023.00", // Judges, Magistrate Judges, and Magistrates
    "23-2011.00", // Paralegals and Legal Assistants
    "27-3043.00", // Writers and Authors
    "27-1013.00", // Fine Artists
    "27-1024.00", // Graphic Designers
    "27-1022.00", // Fashion Designers
    "27-1025.00", // Interior Designers
    "27-2041.00", // Music Directors and Composers
    "27-2042.00", // Musicians and Singers
    "27-4021.00", // Photographers
    "27-2011.00", // Actors
    "27-2012.00", // Producers and Directors
    "27-3021.00", // News Analysts, Reporters, and Journalists
    "27-3042.00", // Technical Writers
    "27-3041.00", // Interpreters and Translators
    "27-1021.00", // Commercial and Industrial Designers
    "27-3022.00", // Editors
    "27-2031.00", // Dancers
    "27-2032.00", // Choreographers
    "27-1029.00", // Designers, All Other
    "27-1012.00", // Craft Artists
    "27-3031.00", // Public Relations Specialists
    "27-3043.01", // Copy Writers
    "27-1014.00", // Special Effects Artists and Animators
    "27-2022.00", // Coaches and Scouts
    "27-2021.00", // Athletes and Sports Competitors
    "27-1027.00", // Set and Exhibit Designers
    "27-4032.00", // Film and Video Editors
    "41-9021.00", // Real Estate Brokers
    "41-9022.00", // Real Estate Sales Agents
    "41-9031.00", // Sales Engineers
    "41-3091.00", // Sales Representatives of Services
    "41-4011.00", // Sales Representatives, Technical and Scientific
    "41-4012.00", // Sales Representatives, Wholesale and Manufacturing
    "41-3041.00", // Travel Agents
    "41-3021.00", // Insurance Sales Agents
    "19-3031.00", // Clinical Psychologists (private practice — cross-domain)
    "29-1215.00", // Family Medicine Physicians (own practice — cross-domain)
    "13-2052.00", // Personal Financial Advisors (independent — cross-domain)
    "15-1252.00", // Software Developers (remote/freelance — cross-domain)
  ],

  security: [
    "43-6014.00", // Secretaries and Administrative Assistants
    "43-4051.00", // Customer Service Representatives
    "43-3031.00", // Bookkeeping, Accounting, and Auditing Clerks
    "43-9061.00", // Office Clerks, General
    "43-6011.00", // Executive Secretaries
    "43-5052.00", // Postal Service Mail Carriers
    "43-5051.00", // Postal Service Clerks
    "43-3071.00", // Tellers
    "43-5031.00", // Public Safety Telecommunicators
    "43-4171.00", // Receptionists and Information Clerks
    "43-6013.00", // Medical Secretaries and Administrative Assistants
    "43-5061.00", // Production, Planning, and Expediting Clerks
    "43-6012.00", // Legal Secretaries and Administrative Assistants
    "43-4081.00", // Hotel, Motel, and Resort Desk Clerks
    "43-3051.00", // Payroll and Timekeeping Clerks
    "43-3021.00", // Billing and Posting Clerks
    "43-4161.00", // Human Resources Assistants
    "43-5071.00", // Shipping, Receiving, and Inventory Clerks
    "43-4071.00", // File Clerks
    "43-9021.00", // Data Entry Keyers
    "43-3011.00", // Bill and Account Collectors
    "43-4031.00", // Court, Municipal, and License Clerks
    "43-9041.00", // Insurance Claims and Policy Processing Clerks
    "43-4181.00", // Reservation and Transportation Ticket Agents
    "53-3032.00", // Heavy and Tractor-Trailer Truck Drivers
    "53-2011.00", // Airline Pilots, Copilots, and Flight Engineers
    "53-4031.00", // Railroad Conductors and Yardmasters
    "53-4011.00", // Locomotive Engineers
    "53-3021.00", // Bus Drivers, Transit and Intercity
    "53-6051.00", // Transportation Inspectors
    "53-5021.00", // Captains, Mates, and Pilots of Water Vessels
    "53-3022.00", // Bus Drivers, School
    "53-7065.00", // Stockers and Order Fillers
    "53-7062.00", // Laborers and Freight, Stock, and Material Movers
    "53-2021.00", // Air Traffic Controllers
    "53-4021.00", // Railroad Brake, Signal, and Switch Operators
    "53-3033.00", // Light Truck Drivers
    "53-6021.00", // Parking Attendants
    "25-2021.00", // Elementary School Teachers (public sector — cross-domain)
    "25-2031.00", // Secondary School Teachers           (cross-domain)
    "25-2012.00", // Kindergarten Teachers               (cross-domain)
    "29-1141.00", // Registered Nurses (always in demand — cross-domain)
    "33-3051.00", // Police and Sheriff's Patrol Officers (government — cross-domain)
    "33-2011.00", // Firefighters (government career — cross-domain)
    "13-2011.00", // Accountants and Auditors (stable — cross-domain)
    "21-1021.00", // Child, Family, and School Social Workers (public sector — cross-domain)
  ],

  entrepreneurial: [
    "13-1161.00", // Market Research Analysts and Marketing Specialists
    "13-1111.00", // Management Analysts
    "13-1082.00", // Project Management Specialists
    "13-2051.00", // Financial and Investment Analysts
    "13-2052.00", // Personal Financial Advisors
    "13-2011.00", // Accountants and Auditors
    "13-2098.00", // Securities, Commodities, and Financial Services Agents
    "13-1199.00", // Business Operations Specialists, All Other
    "13-1131.00", // Fundraisers
    "13-1071.00", // Human Resources Specialists
    "13-2022.00", // Appraisers and Assessors of Real Estate
    "13-1081.00", // Logisticians
    "13-2031.00", // Budget Analysts
    "13-1041.00", // Compliance Officers
    "13-2041.00", // Credit Analysts
    "13-2053.00", // Insurance Underwriters
    "13-2054.00", // Financial Risk Specialists
    "13-2072.00", // Loan Officers
    "13-1011.00", // Agents and Business Managers of Artists, Performers, and Athletes
    "13-1121.00", // Meeting, Convention, and Event Planners
    "13-1022.00", // Wholesale and Retail Buyers
    "13-1151.00", // Training and Development Specialists
    "13-1051.00", // Cost Estimators
    "13-2071.00", // Credit Counselors
    "13-2081.00", // Tax Examiners and Collectors
    "13-2061.00", // Financial Examiners
    "13-2082.00", // Tax Preparers
    "13-1023.00", // Purchasing Agents
    "13-1141.00", // Compensation, Benefits, and Job Analysis Specialists
    "13-2099.00", // Financial Specialists, All Other
    "13-1075.00", // Labor Relations Specialists
    "13-1031.00", // Claims Adjusters, Examiners, and Investigators
    "11-1011.00", // Chief Executives (founder/CEO — cross-domain)
    "11-2021.00", // Marketing Managers                 (cross-domain)
    "11-2022.00", // Sales Managers                     (cross-domain)
    "41-9021.00", // Real Estate Brokers (own business — cross-domain)
    "27-3043.00", // Writers and Authors (content ventures — cross-domain)
    "27-2012.00", // Producers and Directors (media entrepreneur — cross-domain)
    "15-1252.00", // Software Developers (tech startup — cross-domain)
    "27-1024.00", // Graphic Designers (design studios — cross-domain)
    "41-3021.00", // Insurance Sales Agents (own agency — cross-domain)
    "23-1011.00", // Lawyers (own firm — cross-domain)
  ],

  service: [
    "21-1014.00", // Mental Health Counselors
    "21-1013.00", // Marriage and Family Therapists
    "21-1021.00", // Child, Family, and School Social Workers
    "21-1022.00", // Healthcare Social Workers
    "21-1012.00", // Educational, Guidance, and Career Counselors
    "21-1011.00", // Substance Abuse and Behavioral Disorder Counselors
    "21-1094.00", // Community Health Workers
    "21-2011.00", // Clergy
    "21-1091.00", // Health Education Specialists
    "21-1092.00", // Probation Officers and Correctional Treatment Specialists
    "21-1023.00", // Mental Health and Substance Abuse Social Workers
    "21-1029.00", // Social Workers, All Other
    "21-1099.01", // Victim Advocates
    "21-1099.02", // Substance Abuse Prevention Specialists
    "21-1099.03", // Peer Support Specialists
    "21-1015.00", // Rehabilitation Counselors
    "29-1215.00", // Family Medicine Physicians
    "29-1141.00", // Registered Nurses
    "29-1123.00", // Physical Therapists
    "29-1122.00", // Occupational Therapists
    "29-1127.00", // Speech-Language Pathologists
    "29-1223.00", // Psychiatrists
    "29-1216.00", // General Internal Medicine Physicians
    "29-1221.00", // Pediatricians, General
    "29-1071.00", // Physician Assistants
    "29-1051.00", // Pharmacists
    "29-1031.00", // Dietitians and Nutritionists
    "29-1126.00", // Respiratory Therapists
    "29-1181.00", // Audiologists
    "29-1131.00", // Veterinarians
    "29-1217.00", // Neurologists
    "29-1041.00", // Optometrists
    "29-2040.00", // Emergency Medical Technicians and Paramedics
    "25-2021.00", // Elementary School Teachers
    "25-2031.00", // Secondary School Teachers
    "25-2012.00", // Kindergarten Teachers
    "25-2053.00", // Special Education Teachers, Elementary School
    "25-1066.00", // Psychology Teachers, Postsecondary
    "25-3041.00", // Tutors
    "25-1072.00", // Nursing Instructors and Teachers, Postsecondary
    "25-2011.00", // Preschool Teachers
    "31-1121.00", // Home Health Aides
    "31-1131.00", // Nursing Assistants
    "39-9011.00", // Childcare Workers
    "39-9031.00", // Fitness Trainers and Aerobics Instructors
    "33-2011.00", // Firefighters (service to community — cross-domain)
    "33-3021.00", // Detectives and Criminal Investigators (justice — cross-domain)
    "33-3051.00", // Police and Sheriff's Patrol Officers  (cross-domain)
    "55-3018.00", // Special Forces (national service — cross-domain)
    "23-1023.00", // Judges (justice as service — cross-domain)
  ],

  challenge: [
    "33-3021.00", // Detectives and Criminal Investigators
    "33-2011.00", // Firefighters
    "33-3051.00", // Police and Sheriff's Patrol Officers
    "33-9021.00", // Private Detectives and Investigators
    "33-1021.00", // First-Line Supervisors, Firefighting and Prevention Workers
    "33-3012.00", // Correctional Officers and Jailers
    "33-2021.00", // Fire Inspectors and Investigators
    "33-9032.00", // Security Guards
    "33-9092.00", // Lifeguards, Ski Patrol
    "33-9093.00", // Transportation Security Screeners
    "33-1012.00", // First-Line Supervisors of Police and Detectives
    "33-3031.00", // Fish and Game Wardens
    "33-1011.00", // First-Line Supervisors of Correctional Officers
    "33-3052.00", // Transit and Railroad Police
    "33-9099.00", // Protective Service Workers, All Other
    "33-9011.00", // Animal Control Workers
    "33-1099.00", // First-Line Supervisors of Protective Service Workers
    "33-2022.00", // Forest Fire Inspectors and Prevention Specialists
    "55-3018.00", // Special Forces
    "55-1012.00", // Military Officers, Combat Specialty
    "55-3011.00", // Army and Marine Corps Combat Specialists
    "55-1011.00", // Military Officer Special and Tactical Operations Leaders
    "55-1014.00", // Military Officers, Intelligence
    "55-1013.00", // Military Officers, Executive, Administrative, and Managerial
    "55-1016.00", // Military Officers, Support
    "55-3012.00", // Infantry
    "55-3013.00", // Tank Crew Members
    "55-3014.00", // Artillery and Missile Officers
    "55-3019.00", // Military Enlisted Tactical Operations
    "55-3016.00", // Radar Operators
    "55-1015.00", // Military Officers, All Other
    "55-1017.00", // Military Officers, Transportation
    "55-3015.00", // Command and Control Center Officers
    "55-3017.00", // Transportation Officers
    "55-1019.00", // Military Officers, All Other
    "15-1212.00", // Information Security Analysts (cyber challenge — cross-domain)
    "15-2099.01", // Artificial Intelligence Scientists (frontier — cross-domain)
    "17-2011.00", // Aerospace Engineers (extreme challenge — cross-domain)
    "19-2012.00", // Physicists (frontier discovery — cross-domain)
    "13-2098.00", // Securities Traders (high-stakes — cross-domain)
    "27-2021.00", // Athletes and Sports Competitors (competition — cross-domain)
    "27-2022.00", // Coaches and Scouts (competitive sport — cross-domain)
    "23-1011.00", // Lawyers (adversarial litigation — cross-domain)
    "29-1211.00", // Anesthesiologists (life-and-death precision — cross-domain)
    "29-1225.00", // Surgeons (extreme precision under pressure — cross-domain)
    "41-9031.00", // Sales Engineers (competitive deals — cross-domain)
  ],

  lifestyle: [
    "35-1011.00", // Chefs and Head Cooks
    "35-2014.00", // Cooks, Restaurant
    "35-3031.00", // Waiters and Waitresses
    "35-2021.00", // Food Preparation Workers
    "35-9031.00", // Hosts and Hostesses
    "35-1012.00", // First-Line Supervisors of Food Preparation
    "35-3011.00", // Bartenders
    "35-3023.00", // Fast Food and Counter Workers
    "35-2013.00", // Cooks, Private Household
    "35-2011.00", // Cooks, Fast Food
    "35-2015.00", // Cooks, Short Order
    "35-2012.00", // Cooks, Institution and Cafeteria
    "35-9011.00", // Dining Room and Cafeteria Attendants
    "35-9021.00", // Dishwashers
    "35-2019.00", // Cooks, All Other
    "37-3011.00", // Landscaping and Groundskeeping Workers
    "37-2011.00", // Janitors and Cleaners
    "37-3013.00", // Tree Trimmers and Pruners
    "37-1012.00", // First-Line Supervisors of Landscaping
    "37-3012.00", // Pesticide Handlers, Sprayers, and Applicators
    "37-2012.00", // Maids and Housekeeping Cleaners
    "37-1011.00", // First-Line Supervisors of Housekeeping
    "37-2019.00", // Building Cleaning Workers, All Other
    "37-3019.00", // Grounds Maintenance Workers, All Other
    "45-2091.00", // Agricultural Equipment Operators
    "45-2092.00", // Farmworkers and Laborers, Crop
    "45-4011.00", // Forest and Conservation Workers
    "45-3011.00", // Fishers and Related Fishing Workers
    "45-2011.00", // Agricultural Inspectors
    "45-2093.00", // Farmworkers, Aquacultural Animals
    "45-3021.00", // Hunters and Trappers
    "45-4021.00", // Fallers
    "45-4022.00", // Logging Equipment Operators
    "45-2021.00", // Animal Breeders
    "45-4023.00", // Log Graders and Scalers
    "45-2099.00", // Agricultural Workers, All Other
    "45-4029.00", // Logging Workers, All Other
    "25-3031.00", // Substitute Teachers (flexible hours — cross-domain)
    "25-3021.00", // Self-Enrichment Teachers (own schedule — cross-domain)
    "39-9031.00", // Fitness Trainers (lifestyle brand — cross-domain)
    "27-4021.00", // Photographers (flexible, self-employed — cross-domain)
    "39-5012.00", // Hairdressers and Cosmetologists (own hours — cross-domain)
    "29-1031.00", // Dietitians and Nutritionists (flexible — cross-domain)
    "39-9032.00", // Recreation Workers (outdoor, lifestyle — cross-domain)
    "21-1015.00", // Rehabilitation Counselors (part-time options — cross-domain)
    "25-2053.00", // Special Education Teachers (school calendar — cross-domain)
  ],
};

// ─── Group-level relevance scores per anchor ──────────────────────────────────
// Scores (0–100) indicate how relevant each SOC major group is to the anchor.
// Occupations NOT in curatedTop are ranked after it, ordered by these group scores
// (descending), then by SOC code (ascending) as a tiebreaker.
// This ensures every occupation participates in every anchor's full ranking.

export const groupRelevance: Record<string, Record<string, number>> = {
  technical:      { "15":90,"17":85,"19":75,"47":45,"49":45,"51":40,"11":25,"13":15,"25":12,"29":10,"23":8,"27":6,"33":5,"55":5,"21":4,"31":4,"39":3,"41":3,"43":2,"37":2,"35":1,"45":1,"53":2 },
  managerial:     { "11":95,"13":60,"17":35,"15":30,"25":30,"29":25,"19":20,"33":20,"23":20,"21":15,"27":15,"41":15,"31":10,"39":10,"43":10,"47":10,"51":8,"49":8,"53":8,"55":8,"35":5,"37":5,"45":5 },
  autonomy:       { "23":90,"27":85,"41":60,"13":40,"19":35,"29":30,"15":30,"17":20,"25":20,"21":15,"33":10,"39":10,"11":10,"55":5,"31":5,"43":5,"35":5,"37":5,"47":5,"49":5,"51":5,"53":5,"45":5 },
  security:       { "43":90,"53":80,"25":50,"33":45,"29":40,"21":35,"31":30,"13":25,"11":25,"17":20,"15":20,"39":15,"47":10,"51":10,"49":10,"55":10,"19":8,"23":8,"27":5,"41":5,"35":8,"37":5,"45":5 },
  entrepreneurial:{ "13":95,"11":60,"41":50,"27":40,"15":35,"17":30,"29":25,"23":25,"25":20,"19":15,"43":15,"33":10,"21":10,"39":10,"31":5,"47":8,"51":8,"53":5,"49":5,"55":5,"35":5,"37":3,"45":3 },
  service:        { "21":95,"25":85,"29":80,"31":70,"39":60,"33":40,"55":30,"23":25,"19":20,"17":15,"15":10,"41":10,"13":10,"11":10,"43":8,"27":8,"47":5,"51":5,"53":5,"49":5,"35":5,"37":3,"45":3 },
  challenge:      { "33":95,"55":90,"15":40,"17":35,"19":25,"27":20,"13":20,"23":20,"29":15,"21":10,"11":10,"41":10,"25":8,"43":5,"39":5,"31":5,"47":5,"51":5,"49":5,"53":5,"35":3,"37":3,"45":3 },
  lifestyle:      { "35":90,"37":85,"45":75,"39":60,"25":40,"29":30,"21":25,"27":20,"41":20,"19":15,"23":10,"43":10,"13":10,"33":8,"15":8,"17":8,"11":8,"31":5,"47":5,"51":5,"49":5,"53":5,"55":3 },
};
