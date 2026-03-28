// AI-curated relevance rankings for O*NET occupations per career anchor.
// Each array contains SOC codes ordered from MOST to LEAST relevant for that anchor,
// based on Edgar Schein's Career Anchors theory.
// Only SOC codes from the anchor's assigned groups are included (see anchorSOCMapping.ts).
// Generated once and stored statically — no runtime AI calls needed.

export const anchorRelevanceRanking: Record<string, string[]> = {
  // Technical/Functional Competence — seeks deep expertise, prefers mastery over management
  technical: [
    "15-1252.00", // Software Developers
    "15-2051.00", // Data Scientists
    "15-2099.01", // Artificial Intelligence Scientists
    "15-2099.02", // Machine Learning Scientists
    "15-1212.00", // Information Security Analysts
    "15-1299.05", // Information Security Engineers
    "17-2031.00", // Bioengineers and Biomedical Engineers
    "17-2141.00", // Mechanical Engineers
    "17-2071.00", // Electrical Engineers
    "17-2041.00", // Chemical Engineers
    "17-2051.00", // Civil Engineers
    "19-1021.00", // Biochemists and Biophysicists
    "19-2012.00", // Physicists
    "15-1221.00", // Computer and Information Research Scientists
    "15-2011.00", // Actuaries
    "15-2021.00", // Mathematicians
    "15-2041.00", // Statisticians
    "15-2031.00", // Operations Research Analysts
    "17-2011.00", // Aerospace Engineers
    "17-2161.00", // Nuclear Engineers
    "19-1022.00", // Microbiologists
    "19-1041.00", // Epidemiologists
    "19-1042.00", // Medical Scientists, Except Epidemiologists
    "17-2081.00", // Environmental Engineers
    "15-1241.00", // Computer Network Architects
    "15-1242.00", // Database Administrators
    "17-2061.00", // Computer Hardware Engineers
    "19-2031.00", // Chemists
    "19-2011.00", // Astronomers
    "15-1251.00", // Computer Programmers
    "15-1254.00", // Web Developers
    "15-1253.00", // Software Quality Assurance Analysts and Testers
    "15-1255.00", // Web and Digital Interface Designers
    "15-2051.01", // Business Intelligence Analysts
    "15-2099.03", // Quantitative Analysts
    "15-2099.04", // Robotics Scientists
    "15-2099.05", // Blockchain Engineers
    "19-2032.00", // Materials Scientists
    "19-2021.00", // Atmospheric and Space Scientists
    "19-2043.00", // Hydrologists
    "17-2131.00", // Materials Engineers
    "17-2112.00", // Industrial Engineers
    "17-2121.00", // Marine Engineers and Naval Architects
    "17-1011.00", // Architects
    "17-2021.00", // Agricultural Engineers
    "17-3027.00", // Mechanical Engineering Technologists
    "17-3023.00", // Electrical and Electronic Engineering Technologists
    "49-2091.00", // Avionics Technicians
    "49-3023.00", // Automotive Service Technicians and Mechanics
    "49-9041.00", // Industrial Machinery Mechanics
    "51-4111.00", // Tool and Die Makers
    "51-4041.00", // Machinists
    "47-2111.00", // Electricians
    "47-2152.00", // Plumbers, Pipefitters, and Steamfitters
    "49-9021.00", // Heating, Air Conditioning, and Refrigeration Mechanics
    "51-8011.00", // Nuclear Power Reactor Operators
    "51-8013.00", // Power Plant Operators
    "51-9141.00", // Semiconductor Processing Technicians
    "47-2231.00", // Solar Photovoltaic Installers
    "49-2098.00", // Security and Fire Alarm Systems Installers
  ],

  // General Managerial Competence — wants overall responsibility and senior decision-making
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
    "11-9032.00", // Education Administrators, Kindergarten through Secondary
    "11-3111.00", // Compensation and Benefits Managers
    "11-9051.00", // Food Service Managers
    "11-2011.00", // Advertising and Promotions Managers
    "11-1011.03", // Chief Sustainability Officers
    "11-1031.00", // Legislators
    "11-9013.00", // Farmers, Ranchers, and Other Agricultural Managers
    "11-9199.00", // Managers, All Other
    "11-9199.02", // Compliance Managers
    "11-9141.00", // Property, Real Estate, and Community Association Managers
    "11-9071.00", // Gaming Managers
    "11-9171.00", // Funeral Home Managers
    "11-9131.00", // Postmasters and Mail Superintendents
    "11-3013.00", // Classification, Compensation, and Benefits Managers
    "11-9011.00", // Farm, Ranch, and Other Agricultural Managers
    "11-9039.00", // Education Administrators, All Other
    "11-9061.00", // Funeral Home Managers (variant)
    "11-9199.08", // Loss Prevention Managers
    "11-9199.11", // Brownfield Redevelopment Specialists and Site Managers
  ],

  // Autonomy/Independence — needs to set own hours/methods, dislikes rigid rules
  autonomy: [
    "23-1011.00", // Lawyers
    "27-3043.00", // Writers and Authors
    "27-1013.00", // Fine Artists, Including Painters, Sculptors, and Illustrators
    "27-1024.00", // Graphic Designers
    "27-1022.00", // Fashion Designers
    "27-1025.00", // Interior Designers
    "27-2041.00", // Music Directors and Composers
    "27-2042.00", // Musicians and Singers
    "27-4021.00", // Photographers
    "27-2011.00", // Actors
    "23-1022.00", // Arbitrators, Mediators, and Conciliators
    "23-1023.00", // Judges, Magistrate Judges, and Magistrates
    "41-9021.00", // Real Estate Brokers
    "41-9022.00", // Real Estate Sales Agents
    "27-2012.00", // Producers and Directors
    "27-3021.00", // News Analysts, Reporters, and Journalists
    "27-3042.00", // Technical Writers
    "41-9031.00", // Sales Engineers
    "27-3041.00", // Interpreters and Translators
    "27-1021.00", // Commercial and Industrial Designers
    "41-3091.00", // Sales Representatives of Services
    "27-3022.00", // Editors
    "27-2031.00", // Dancers
    "27-2032.00", // Choreographers
    "27-1029.00", // Designers, All Other
    "41-4011.00", // Sales Representatives, Technical and Scientific
    "23-2011.00", // Paralegals and Legal Assistants
    "27-1012.00", // Craft Artists
    "27-3031.00", // Public Relations Specialists
    "41-3041.00", // Travel Agents
    "27-3043.01", // Copy Writers
    "27-1014.00", // Special Effects Artists and Animators
    "27-2022.00", // Coaches and Scouts
    "27-2021.00", // Athletes and Sports Competitors
    "27-1027.00", // Set and Exhibit Designers
    "41-4012.00", // Sales Representatives, Wholesale and Manufacturing
    "27-4032.00", // Film and Video Editors
    "27-2042.01", // Singers
    "41-3021.00", // Insurance Sales Agents
    "41-9041.00", // Telemarketers
  ],

  // Security/Stability — prefers predictable work, long-term benefits, clear career paths
  security: [
    "43-6014.00", // Secretaries and Administrative Assistants
    "43-4051.00", // Customer Service Representatives
    "43-3031.00", // Bookkeeping, Accounting, and Auditing Clerks
    "43-9061.00", // Office Clerks, General
    "43-6011.00", // Executive Secretaries and Executive Administrative Assistants
    "43-5052.00", // Postal Service Mail Carriers
    "43-5051.00", // Postal Service Clerks
    "53-3032.00", // Heavy and Tractor-Trailer Truck Drivers
    "53-2011.00", // Airline Pilots, Copilots, and Flight Engineers
    "53-4031.00", // Railroad Conductors and Yardmasters
    "53-4011.00", // Locomotive Engineers
    "43-3071.00", // Tellers
    "43-5031.00", // Public Safety Telecommunicators
    "53-3021.00", // Bus Drivers, Transit and Intercity
    "43-4171.00", // Receptionists and Information Clerks
    "43-6013.00", // Medical Secretaries and Administrative Assistants
    "43-5061.00", // Production, Planning, and Expediting Clerks
    "53-6051.00", // Transportation Inspectors
    "53-5021.00", // Captains, Mates, and Pilots of Water Vessels
    "43-6012.00", // Legal Secretaries and Administrative Assistants
    "43-4081.00", // Hotel, Motel, and Resort Desk Clerks
    "43-3051.00", // Payroll and Timekeeping Clerks
    "53-3022.00", // Bus Drivers, School
    "43-3021.00", // Billing and Posting Clerks
    "43-4161.00", // Human Resources Assistants
    "53-7065.00", // Stockers and Order Fillers
    "53-7062.00", // Laborers and Freight, Stock, and Material Movers, Hand
    "43-5071.00", // Shipping, Receiving, and Inventory Clerks
    "43-4071.00", // File Clerks
    "43-9021.00", // Data Entry Keyers
    "43-3011.00", // Bill and Account Collectors
    "53-2021.00", // Air Traffic Controllers
    "53-4021.00", // Railroad Brake, Signal, and Switch Operators
    "53-3033.00", // Light Truck Drivers
    "43-4031.00", // Court, Municipal, and License Clerks
    "43-5053.00", // Postal Service Mail Sorters
    "43-9041.00", // Insurance Claims and Policy Processing Clerks
    "43-9199.06", // Office Managers
    "53-6021.00", // Parking Attendants
    "43-4181.00", // Reservation and Transportation Ticket Agents
  ],

  // Entrepreneurial Creativity — wants to create business/products, build from scratch
  entrepreneurial: [
    "13-1161.00", // Market Research Analysts and Marketing Specialists
    "13-1111.00", // Management Analysts
    "13-1082.00", // Project Management Specialists
    "13-2051.00", // Financial and Investment Analysts
    "13-2052.00", // Personal Financial Advisors
    "13-2011.00", // Accountants and Auditors
    "13-2098.00", // Securities, Commodities, and Financial Services Traders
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
    "13-1022.00", // Wholesale and Retail Buyers, Except Farm Products
    "13-1151.00", // Training and Development Specialists
    "13-1051.00", // Cost Estimators
    "13-2071.00", // Credit Counselors
    "13-2081.00", // Tax Examiners and Collectors, and Revenue Agents
    "13-2061.00", // Financial Examiners
    "13-2082.00", // Tax Preparers
    "13-1023.00", // Purchasing Agents
    "13-1141.00", // Compensation, Benefits, and Job Analysis Specialists
    "13-2099.00", // Financial Specialists, All Other
    "13-1075.00", // Labor Relations Specialists
    "13-2021.00", // Appraisers of Personal and Business Property
    "13-1031.00", // Claims Adjusters, Examiners, and Investigators
    "13-1032.00", // Insurance Appraisers, Auto Damage
    "13-1021.00", // Buyers and Purchasing Agents, Farm Products
  ],

  // Service/Dedication to a Cause — wants work to contribute to society; helping others is the primary motive
  service: [
    "21-1014.00", // Mental Health Counselors
    "21-1013.00", // Marriage and Family Therapists
    "21-1021.00", // Child, Family, and School Social Workers
    "21-1022.00", // Healthcare Social Workers
    "29-1215.00", // Family Medicine Physicians
    "29-1141.00", // Registered Nurses
    "21-1012.00", // Educational, Guidance, and Career Counselors and Advisors
    "21-1011.00", // Substance Abuse and Behavioral Disorder Counselors
    "29-1123.00", // Physical Therapists
    "29-1122.00", // Occupational Therapists
    "29-1127.00", // Speech-Language Pathologists
    "25-2021.00", // Elementary School Teachers, Except Special Education
    "25-2031.00", // Secondary School Teachers, Except Special and Career/Technical Education
    "25-2012.00", // Kindergarten Teachers, Except Special Education
    "29-1223.00", // Psychiatrists
    "21-2011.00", // Clergy
    "29-1216.00", // General Internal Medicine Physicians
    "29-1221.00", // Pediatricians, General
    "21-1094.00", // Community Health Workers
    "29-1051.00", // Pharmacists
    "31-1121.00", // Home Health Aides
    "31-1131.00", // Nursing Assistants
    "39-9011.00", // Childcare Workers
    "25-1066.00", // Psychology Teachers, Postsecondary
    "21-1091.00", // Health Education Specialists
    "29-1031.00", // Dietitians and Nutritionists
    "21-1092.00", // Probation Officers and Correctional Treatment Specialists
    "29-1126.00", // Respiratory Therapists
    "25-2053.00", // Special Education Teachers, Elementary School
    "29-1181.00", // Audiologists
    "29-1071.00", // Physician Assistants
    "29-1217.00", // Neurologists
    "25-2011.00", // Preschool Teachers, Except Special Education
    "29-1041.00", // Optometrists
    "21-1023.00", // Mental Health and Substance Abuse Social Workers
    "25-3041.00", // Tutors
    "39-9031.00", // Fitness Trainers and Aerobics Instructors
    "21-1015.00", // Rehabilitation Counselors
    "29-1131.00", // Veterinarians
    "25-1072.00", // Nursing Instructors and Teachers, Postsecondary
  ],

  // Pure Challenge — satisfied only when overcoming tough competition or solving "impossible" problems
  challenge: [
    "33-3021.00", // Detectives and Criminal Investigators
    "33-2011.00", // Firefighters
    "33-3051.00", // Police and Sheriff's Patrol Officers
    "33-9021.00", // Private Detectives and Investigators
    "55-3018.00", // Special Forces
    "55-1012.00", // Military Officers, Combat Specialty
    "55-3011.00", // Army and Marine Corps Combat Specialists
    "55-1011.00", // Military Officer Special and Tactical Operations Leaders
    "33-1021.00", // First-Line Supervisors of Firefighting and Prevention Workers
    "33-3012.00", // Correctional Officers and Jailers
    "33-2021.00", // Fire Inspectors and Investigators
    "33-9032.00", // Security Guards
    "55-1014.00", // Military Officers, Intelligence
    "33-9092.00", // Lifeguards, Ski Patrol, and Other Recreational Protective Service Workers
    "33-9093.00", // Transportation Security Screeners
    "55-1013.00", // Military Officers, Executive, Administrative, and Managerial
    "55-1016.00", // Military Officers, Support
    "55-3012.00", // Infantry
    "33-1012.00", // First-Line Supervisors of Police and Detectives
    "33-3031.00", // Fish and Game Wardens
    "55-3013.00", // Tank Crew Members
    "55-3014.00", // Artillery and Missile Officers
    "33-1011.00", // First-Line Supervisors of Correctional Officers
    "33-3052.00", // Transit and Railroad Police
    "55-3019.00", // Military Enlisted Tactical Operations
    "55-3016.00", // Radar Operators
    "33-9099.00", // Protective Service Workers, All Other
    "33-9011.00", // Animal Control Workers
    "33-1099.00", // First-Line Supervisors of Protective Service Workers, All Other
    "55-1015.00", // Military Officers, Special and Tactical Operations Leaders/Managers, All Other
    "55-1017.00", // Military Officers, Transportation
    "55-3015.00", // Command and Control Center Officers
    "55-3017.00", // Transportation Officers
    "55-1019.00", // Military Officers, All Other
    "33-2022.00", // Forest Fire Inspectors and Prevention Specialists
  ],

  // Lifestyle — career must integrate with family/personal life; work-life balance is priority
  lifestyle: [
    "35-1011.00", // Chefs and Head Cooks
    "35-2014.00", // Cooks, Restaurant
    "37-3011.00", // Landscaping and Groundskeeping Workers
    "45-2091.00", // Agricultural Equipment Operators
    "45-2092.00", // Farmworkers and Laborers, Crop, Nursery, and Greenhouse
    "35-3031.00", // Waiters and Waitresses
    "37-2011.00", // Janitors and Cleaners
    "35-2021.00", // Food Preparation Workers
    "45-4011.00", // Forest and Conservation Workers
    "37-3013.00", // Tree Trimmers and Pruners
    "35-9031.00", // Hosts and Hostesses, Restaurant, Lounge, and Coffee Shop
    "45-3011.00", // Fishers and Related Fishing Workers
    "35-1012.00", // First-Line Supervisors of Food Preparation and Serving Workers
    "37-1012.00", // First-Line Supervisors of Landscaping, Lawn Service
    "35-3011.00", // Bartenders
    "45-2011.00", // Agricultural Inspectors
    "37-3012.00", // Pesticide Handlers, Sprayers, and Applicators, Vegetation
    "45-2093.00", // Farmworkers, Farm, Ranch, and Aquacultural Animals
    "35-3023.00", // Fast Food and Counter Workers
    "45-3021.00", // Hunters and Trappers
    "37-2012.00", // Maids and Housekeeping Cleaners
    "45-4021.00", // Fallers
    "45-4022.00", // Logging Equipment Operators
    "35-2013.00", // Cooks, Private Household
    "35-2011.00", // Cooks, Fast Food
    "37-1011.00", // First-Line Supervisors of Housekeeping and Janitorial Workers
    "45-2021.00", // Animal Breeders
    "45-4023.00", // Log Graders and Scalers
    "35-9011.00", // Dining Room and Cafeteria Attendants and Bartender Helpers
    "35-9021.00", // Dishwashers
    "35-2019.00", // Cooks, All Other
    "35-2015.00", // Cooks, Short Order
    "35-2012.00", // Cooks, Institution and Cafeteria
    "37-2019.00", // Building Cleaning Workers, All Other
    "37-3019.00", // Grounds Maintenance Workers, All Other
    "45-2099.00", // Agricultural Workers, All Other
    "45-4029.00", // Logging Workers, All Other
  ],
};
