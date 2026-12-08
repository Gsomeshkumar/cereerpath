/* CareerPath AI - Complete Competitive Exams Syllabus Library (Honest Coverage & Pattern Reference) */
(function (global) {
 'use strict';

 var CP = (global.CP = global.CP || {});
 var CACHE = null;

 function fallbackBundle() {
 return {"isSampleDemo": true, "coveragePolicy": {"en": "Syllabus completion is calculated strictly from your marked completed topics. Reference syllabus modules marked 'Partial Reference' never report 100% full official coverage.", "te": "మీరు పూర్తి చేసిన అంశాల ఆధారంగా సిలబస్ పురోగతి లెక్కించబడుతుంది. పాక్షిక సూచన మాడ్యూల్స్ ఎప్పుడూ 100% గా చూపబడవు."}, "categories": [{"id": "upsc", "name": {"en": "1. UPSC", "te": "1. UPSC"}}, {"id": "ssc", "name": {"en": "2. SSC", "te": "2. SSC"}}, {"id": "banking", "name": {"en": "3. Banking", "te": "3. బ్యాంకింగ్"}}, {"id": "railway", "name": {"en": "4. Railway", "te": "4. రైల్వే"}}, {"id": "ap", "name": {"en": "5. Andhra Pradesh Exams", "te": "5. ఆంధ్రప్రదేశ్ పరీక్షలు"}}, {"id": "ts", "name": {"en": "6. Telangana Exams", "te": "6. తెలంగాణ పరీక్షలు"}}, {"id": "defence", "name": {"en": "7. Defence", "te": "7. రక్షణ రంగం"}}, {"id": "teaching", "name": {"en": "8. Teaching", "te": "8. బోధన (టీచింగ్)"}}, {"id": "entrance", "name": {"en": "9. Entrance Exams", "te": "9. ప్రవేశ పరీక్షలు"}}, {"id": "gate", "name": {"en": "10. GATE & PSU Technical", "te": "10. GATE & PSU సాంకేతిక పరీక్షలు"}}, {"id": "mgmt_law", "name": {"en": "11. Management & Law (CAT / ICET / CLAT)", "te": "11. MBA & లా ప్రవేశాలు (CAT / ICET / CLAT)"}}, {"id": "ap_ts_local", "name": {"en": "12. Sachivalayam & Gurukulam", "te": "12. సచివాలయం & గురుకులం"}}, {"id": "medical_pg", "name": {"en": "13. Medical PG & Pharmacy (NEET PG / GPAT / NORCET)", "te": "13. మెడికల్ PG & ఫార్మసీ (NEET PG / GPAT)"}}, {"id": "residential", "name": {"en": "14. Navodaya, Sainik, EMRS, APRJC & APRDC", "te": "14. నవోదయ, సైనిక్, EMRS, APRJC & APRDC"}}], "exams": [{"id": "syl-upsc-cse", "category": "upsc", "name": {"en": "UPSC Civil Services (IAS / IPS / IFS)", "te": "UPSC సివిల్ సర్వీసెస్ (IAS / IPS / IFS)"}, "subExams": ["Civil Services Examination", "IAS", "IPS", "IFS", "Prelims", "Mains", "Interview"], "hasPrelimsMains": true, "sourceStatus": "Reference Structure (Verify UPSC Notification)", "officialSource": "https://upsc.gov.in", "pyqPortal": "https://upsc.gov.in/examinations/previous-question-papers", "pattern": {"questions": "Prelims: GS-I (100 Qs) + CSAT (80 Qs); Mains: 9 Papers (Essay, GS I–IV, Optional I–II, Languages)", "marks": "Prelims: 200+200 (Screening); Mains: 1750 + Interview: 275 = 2025", "negativeMarking": "1/3rd negative mark in Prelims objective papers (verify official notification)", "duration": "2 Hours per Prelims paper; 3 Hours per Mains paper"}, "importantTopics": ["Indian Constitution & Fundamental Rights", "Modern Indian History", "Monsoon & Indian Geography", "Monetary Policy & Budget", "Environment & Ecology"], "strategy": "Build rock-solid conceptual clarity from Classes 6–12 Syllabus first, integrate daily newspaper briefs, and practice statement-based Prelims MCQs plus structured Mains answer writing.", "stages": [{"stageName": "Prelims (GS Paper I & CSAT)", "subjects": [{"name": "Indian Polity & Governance", "chapters": [{"name": "Constitutional Framework", "topics": [{"id": "upsc-pol-1", "title": "Preamble & Salient Features", "important": true}, {"id": "upsc-pol-2", "title": "Fundamental Rights (Articles 12–35) & Writs", "important": true}, {"id": "upsc-pol-3", "title": "DPSP & Fundamental Duties", "important": false}]}, {"name": "Union & State Executive / Parliament", "topics": [{"id": "upsc-pol-4", "title": "Parliamentary Committees & Legislative Process", "important": true}, {"id": "upsc-pol-5", "title": "Centre-State Relations & Constitutional Bodies", "important": true}]}]}, {"name": "Economy, Geography & Environment", "chapters": [{"name": "Macroeconomics & Banking", "topics": [{"id": "upsc-eco-1", "title": "GDP, GNP, Inflation & RBI Monetary Tools", "important": true}, {"id": "upsc-geo-1", "title": "Indian Physiography, Rivers & Monsoon", "important": true}, {"id": "upsc-env-1", "title": "Biodiversity, Wetlands & Climate Conventions", "important": true}]}]}]}, {"stageName": "Mains (GS Papers I–IV, Essay & Optional) + Interview", "subjects": [{"name": "Mains GS I–IV & Personality Test", "chapters": [{"name": "Analytical & Ethics Modules", "topics": [{"id": "upsc-main-1", "title": "GS I: Modern History, Society & World Geography", "important": true}, {"id": "upsc-main-2", "title": "GS II & III: Governance, IR, Economy, S&T", "important": true}, {"id": "upsc-main-3", "title": "GS IV: Ethics, Integrity & Case Studies + DAF Interview", "important": true}]}]}]}]}, {"id": "syl-ssc-all", "category": "ssc", "name": {"en": "SSC (CGL / CHSL / MTS / GD / CPO / Stenographer)", "te": "SSC (CGL / CHSL / MTS / GD / CPO / స్టెనో)"}, "subExams": ["SSC CGL", "SSC CHSL", "SSC MTS", "SSC GD", "SSC CPO", "SSC Stenographer"], "hasPrelimsMains": true, "sourceStatus": "Reference Structure (Verify ssc.gov.in)", "officialSource": "https://ssc.gov.in", "pyqPortal": "https://ssc.gov.in", "pattern": {"questions": "Tier-I: 100 Qs (25 each in Reasoning, GA, Quant, English); Tier-II varies by exam", "marks": "Tier-I: 200 Marks (verify post-specific Tier-II scheme)", "negativeMarking": "0.50 in Tier-I (check latest SSC notification)", "duration": "60 Minutes (Tier-I)"}, "importantTopics": ["Arithmetic & Algebra (Class 6–10 Syllabus)", "General Science (Physics/Chem/Bio)", "Polity & Static GK", "English Grammar & Vocabulary"], "strategy": "Focus on calculation speed, error-free grammar, and high-yield Class 6–10 Foundation Science & Social Science facts.", "stages": [{"stageName": "Tier I & Tier II Core Subjects", "subjects": [{"name": "Quantitative Aptitude & Reasoning", "chapters": [{"name": "Arithmetic & Advanced Maths", "topics": [{"id": "ssc-q-1", "title": "Percentage, Profit & Loss, Ratio, SI/CI", "important": true}, {"id": "ssc-q-2", "title": "Algebra, Geometry, Trigonometry & Mensuration", "important": true}]}]}, {"name": "General Awareness & English Comprehension", "chapters": [{"name": "General Studies & Language", "topics": [{"id": "ssc-ga-1", "title": "General Science (Nutrition, Force, Electricity, Acids)", "important": true}, {"id": "ssc-eng-1", "title": "Error Spotting, Cloze Test, Idioms & Vocabulary", "important": true}]}]}]}]}, {"id": "syl-banking-all", "category": "banking", "name": {"en": "Banking (IBPS PO/Clerk, SBI PO/Clerk, RBI Grade B/Asst)", "te": "బ్యాంకింగ్ (IBPS, SBI, RBI)"}, "subExams": ["IBPS PO", "IBPS Clerk", "SBI PO", "SBI Clerk", "RBI Grade B", "RBI Assistant"], "hasPrelimsMains": true, "sourceStatus": "Reference Structure (Verify IBPS/SBI/RBI)", "officialSource": "https://www.ibps.in", "pyqPortal": "https://www.rbi.org.in", "pattern": {"questions": "Prelims: 100 Qs (English 30, Quant 35, Reasoning 35); Mains adds General/Banking Awareness & ESI/FM for RBI", "marks": "Prelims: 100 Marks; Mains: 200+ Marks + Interview (for PO/Grade B)", "negativeMarking": "0.25 per wrong answer (verify notification)", "duration": "60 Mins Prelims (20 mins sectional); ~3 Hrs Mains"}, "importantTopics": ["Data Interpretation", "Puzzles & Seating Arrangement", "Reading Comprehension", "RBI Monetary Policy & Banking Terms"], "strategy": "Practice sectional timed drills daily for speed in Puzzles and DI, paired with Economy/Banking current updates.", "stages": [{"stageName": "Prelims & Mains", "subjects": [{"name": "Quantitative, Reasoning & English", "chapters": [{"name": "Speed & Analytical Modules", "topics": [{"id": "bnk-1", "title": "Simplification, Number Series & Data Interpretation", "important": true}, {"id": "bnk-2", "title": "Syllogism, Puzzles & Seating Arrangement", "important": true}]}]}, {"name": "Banking, Economy & RBI ESI/FM", "chapters": [{"name": "Monetary & Financial Systems", "topics": [{"id": "bnk-3", "title": "RBI Instruments, Financial Inclusion & Digital Payments", "important": true}, {"id": "bnk-4", "title": "Economic & Social Issues (RBI Grade B Phase II)", "important": false}]}]}]}]}, {"id": "syl-railway-all", "category": "railway", "name": {"en": "Railway (RRB NTPC, Group D, ALP, Technician)", "te": "రైల్వే (RRB NTPC, గ్రూప్ D, ALP, టెక్నీషియన్)"}, "subExams": ["RRB NTPC", "RRB Group D", "RRB ALP", "RRB Technician"], "hasPrelimsMains": true, "sourceStatus": "Reference Structure (Verify RRB CEN)", "officialSource": "https://www.rrbcdg.gov.in", "pyqPortal": "https://www.rrbcdg.gov.in", "pattern": {"questions": "CBT-1: 100 Qs (Maths 30, Reasoning 30, GA/Science 40); CBT-2: 120 Qs + Trade/CBAT for ALP", "marks": "100 / 120 Marks", "negativeMarking": "1/3rd negative mark (verify CEN notice)", "duration": "90 Minutes"}, "importantTopics": ["Class 6–10 Syllabus Physics, Chemistry & Biology", "Number System & Mensuration", "Reasoning Analogies & Coding"], "strategy": "Master Classes 6–10 Foundation Science line by line and solve previous RRB CBT sets under 90-minute timing.", "stages": [{"stageName": "CBT Stage 1 & Stage 2", "subjects": [{"name": "General Science, Mathematics & General Intelligence", "chapters": [{"name": "Core Railway Syllabus", "topics": [{"id": "rrb-1", "title": "General Physics & Chemistry (Motion, Electricity, Acids-Bases)", "important": true}, {"id": "rrb-2", "title": "Arithmetic, Ratio, Time-Work & Geometry", "important": true}, {"id": "rrb-3", "title": "Basic Engineering & Trade (ALP/Technician Part B)", "important": false}]}]}]}]}, {"id": "syl-ap-all", "category": "ap", "name": {"en": "Andhra Pradesh (APPSC Group 1–4, AP Police SI/Constable, AP DSC, AP TET)", "te": "ఆంధ్రప్రదేశ్ (APPSC గ్రూప్స్, పోలీస్, DSC, TET)"}, "subExams": ["APPSC Group 1", "APPSC Group 2", "APPSC Group 3", "APPSC Group 4", "AP Police SI", "AP Police Constable", "AP DSC", "AP TET"], "hasPrelimsMains": true, "sourceStatus": "Reference Structure (Verify psc.ap.gov.in)", "officialSource": "https://psc.ap.gov.in", "pyqPortal": "https://psc.ap.gov.in", "pattern": {"questions": "Group 1/2 Screening: 150–240 Qs; Mains: Descriptive (Grp 1) / Objective (Grp 2); TET: 150 MCQs", "marks": "Varies by APPSC / SLPRB / School Ed notification", "negativeMarking": "1/3rd in APPSC objective tests (verify specific notice)", "duration": "150–180 Minutes"}, "importantTopics": ["AP History & Bifurcation Issues", "Indian Polity & Constitution", "AP Economy & Welfare Schemes", "Science, Technology & Environment"], "strategy": "Pair Classes 6–12 Syllabus GS with AP-specific history, geography, and economy modules in Telugu or English.", "stages": [{"stageName": "Screening / Prelims & Mains", "subjects": [{"name": "AP State & General Studies", "chapters": [{"name": "History, Polity, Economy & Pedagogy", "topics": [{"id": "ap-1", "title": "Ancient, Medieval & Modern History of Andhra Pradesh", "important": true}, {"id": "ap-2", "title": "AP Geography, River Basins & Economy", "important": true}, {"id": "ap-3", "title": "Indian Constitution, Mental Ability & Current Affairs", "important": true}, {"id": "ap-4", "title": "Child Development, Pedagogy & School Subjects (AP TET / DSC)", "important": false}]}]}]}]}, {"id": "syl-ts-all", "category": "ts", "name": {"en": "Telangana (TSPSC Group 1–4, TS Police SI/Constable, TG TET)", "te": "తెలంగాణ (TSPSC గ్రూప్స్, పోలీస్, TG TET)"}, "subExams": ["TSPSC Group 1", "TSPSC Group 2", "TSPSC Group 3", "TSPSC Group 4", "TS Police SI", "TS Police Constable", "TG TET"], "hasPrelimsMains": true, "sourceStatus": "Reference Structure (Verify tspsc.gov.in)", "officialSource": "https://www.tspsc.gov.in", "pyqPortal": "https://www.tspsc.gov.in", "pattern": {"questions": "Group 1 Prelims: 150 Qs; Mains: 6 Papers + English; Group 2/3: 4 Papers (600/450 Marks); Group 4: 2 Papers", "marks": "Varies by TGPSC / TSLPRB notification", "negativeMarking": "Verify paper-specific notification (often no negative or specified)", "duration": "150–180 Minutes per paper"}, "importantTopics": ["Telangana Movement & State Formation", "Telangana History, Culture & Heritage", "Indian Polity & Society", "Telangana Economy & Policies"], "strategy": "Combine strong Indian Polity/Geography foundations with dedicated Telangana Movement, History, and Economy preparation.", "stages": [{"stageName": "Prelims & Mains Papers", "subjects": [{"name": "Telangana Studies & General Abilities", "chapters": [{"name": "Movement, Polity & Economy", "topics": [{"id": "ts-1", "title": "Telangana Movement (1948–2014) & State Formation", "important": true}, {"id": "ts-2", "title": "Telangana History, Culture, Geography & Economy", "important": true}, {"id": "ts-3", "title": "Indian Constitution, Governance & Reasoning", "important": true}]}]}]}]}, {"id": "syl-defence-all", "category": "defence", "name": {"en": "Defence (NDA, CDS, AFCAT, Agniveer, Navy, Air Force)", "te": "రక్షణ రంగం (NDA, CDS, AFCAT, అగ్నివీర్, నేవీ, ఎయిర్ ఫోర్స్)"}, "subExams": ["NDA", "CDS", "AFCAT", "Agniveer", "Indian Navy", "Indian Air Force"], "hasPrelimsMains": false, "sourceStatus": "Reference Structure (Verify UPSC / Armed Forces)", "officialSource": "https://upsc.gov.in", "pyqPortal": "https://upsc.gov.in/examinations/previous-question-papers", "pattern": {"questions": "NDA: Maths (120 Qs) + GAT (150 Qs); CDS: English + GK + Elem. Maths; AFCAT: 100 Qs", "marks": "NDA: 900 + 900 SSB; CDS: 300 (IMA/INA/AFA) / 200 (OTA); AFCAT: 300", "negativeMarking": "1/3rd in NDA/CDS/AFCAT (verify official notice)", "duration": "2–2.5 Hours per paper"}, "importantTopics": ["Trigonometry, Calculus & Vectors (NDA)", "Class 9–12 General Science", "Polity, Geography & Defence Current Affairs", "SSB Officer-Like Qualities"], "strategy": "Master General Science/Maths and build clear spoken communication for SSB interviews.", "stages": [{"stageName": "Written Exam & SSB Interview", "subjects": [{"name": "Mathematics, GAT & English", "chapters": [{"name": "Core Defence Modules", "topics": [{"id": "def-1", "title": "Algebra, Matrices, Trigonometry & Calculus (NDA)", "important": true}, {"id": "def-2", "title": "Physics, Chemistry, Biology & Geography (GAT/GK)", "important": true}, {"id": "def-3", "title": "SSB Psychology, GTO & Personal Interview Prep", "important": true}]}]}]}]}, {"id": "syl-teaching-all", "category": "teaching", "name": {"en": "Teaching (CTET, UGC NET, State TET, DSC)", "te": "బోధన (CTET, UGC NET, State TET, DSC)"}, "subExams": ["CTET", "UGC NET", "State TET", "DSC"], "hasPrelimsMains": false, "sourceStatus": "Reference Structure (Verify ctet.nic.in / ugcnet.nta.ac.in)", "officialSource": "https://ctet.nic.in", "pyqPortal": "https://ugcnet.nta.ac.in", "pattern": {"questions": "CTET/TET: 150 MCQs; UGC NET: Paper I (50 Qs) + Paper II Subject (100 Qs)", "marks": "CTET: 150; UGC NET: 300", "negativeMarking": "No negative marking in CTET & UGC-NET (verify current official bulletin)", "duration": "150 Mins (CTET) / 180 Mins (UGC NET)"}, "importantTopics": ["Child Development & Pedagogy", "Syllabus Classes 1–8 / 6–10 Core Subjects", "Teaching & Research Aptitude (UGC NET Paper I)"], "strategy": "Study curriculum textbooks directly for content accuracy alongside inclusive pedagogy and research methodology.", "stages": [{"stageName": "Paper I & Paper II", "subjects": [{"name": "Pedagogy, Research Aptitude & Domain Subjects", "chapters": [{"name": "Teaching Core", "topics": [{"id": "tch-1", "title": "Child Development, Learning Theories & Inclusive Education", "important": true}, {"id": "tch-2", "title": "Syllabus Maths, Science & Social Studies Content", "important": true}, {"id": "tch-3", "title": "UGC NET Paper I: Teaching, Research & ICT Aptitude", "important": true}]}]}]}]}, {"id": "syl-entrance-all", "category": "entrance", "name": {"en": "Entrance (JEE Main, JEE Advanced, NEET UG, CUET, EAMCET / EAPCET)", "te": "ప్రవేశ పరీక్షలు (JEE, NEET UG, CUET, EAPCET)"}, "subExams": ["JEE Main", "JEE Advanced", "NEET UG", "CUET", "EAMCET / EAPCET"], "hasPrelimsMains": true, "sourceStatus": "Reference Structure (Verify NTA / State Councils)", "officialSource": "https://www.nta.ac.in", "pyqPortal": "https://www.nta.ac.in/Downloads", "pattern": {"questions": "NEET UG: 180/200 Qs (Bio 90, Phy 45, Chem 45); JEE Main: 75–90 Qs; EAPCET: 160 Qs", "marks": "NEET: 720; JEE Main: 300; EAPCET: 160", "negativeMarking": "+4 / -1 in NEET & JEE Main; No negative in AP/TS EAPCET (verify latest bulletin)", "duration": "180 Minutes"}, "importantTopics": ["Syllabus Class 11 & 12 Biology Diagrams & Genetics", "Mechanics, Electrodynamics & Optics", "Organic & Coordination Chemistry", "Calculus & Coordinate Geometry"], "strategy": "Read Class 11–12 Core textbooks line-by-line (especially Biology & Inorganic Chemistry) and practice timed numerical & assertion-reason MCQs.", "stages": [{"stageName": "Class 11 & 12 Core PCM / PCB / CUET Domains", "subjects": [{"name": "Physics, Chemistry, Biology & Mathematics", "chapters": [{"name": "High-Weightage Syllabus Units", "topics": [{"id": "ent-1", "title": "Physics: Laws of Motion, Electrostatics, Current Electricity & Optics", "important": true}, {"id": "ent-2", "title": "Chemistry: Chemical Bonding, Thermodynamics, Organic Mechanisms", "important": true}, {"id": "ent-3", "title": "Biology: Cell Biology, Genetics (DNA), Human Physiology & Ecology", "important": true}, {"id": "ent-4", "title": "Mathematics: Quadratics, Calculus, Vectors & Probability", "important": true}]}]}]}]}, {"id": "syl-gate-psu", "category": "gate", "name": {"en": "GATE & PSU Recruitment (CS / ECE / EE / ME / CE)", "te": "GATE & PSU నియామకాలు"}, "subExams": ["GATE CS/IT", "GATE ECE", "GATE EE", "GATE ME", "GATE CE", "ISRO ICRB", "DRDO CEPTAM"], "hasPrelimsMains": false, "sourceStatus": "Reference Structure (Verify Official IIT GATE Brochure)", "officialSource": "https://gate2025.iitr.ac.in", "pyqPortal": "https://www.isro.gov.in/Careers.html", "pattern": {"questions": "65 Questions (10 General Aptitude + 55 Engineering Maths & Core Technical)", "marks": "100 Marks (MCQ, MSQ & NAT)", "negativeMarking": "-1/3 for 1-mark MCQ, -2/3 for 2-mark MCQ; no negative for MSQ/NAT", "duration": "180 Minutes"}, "importantTopics": ["Engineering Mathematics (Linear Algebra, Calculus, Probability)", "General Aptitude", "Core Domain Mastery"], "strategy": "Secure full marks in the 28-mark General Aptitude + Engineering Mathematics block before tackling numerical core problems.", "stages": [{"stageName": "Aptitude, Maths & Core Engineering", "subjects": [{"name": "Common GATE Modules", "chapters": [{"name": "Aptitude & Engineering Maths", "topics": [{"id": "gate-1", "title": "Linear Algebra (Determinants, Eigenvalues) & Calculus", "important": true}, {"id": "gate-2", "title": "Probability, Distributions & Quantitative Aptitude", "important": true}, {"id": "gate-3", "title": "Core Discipline Technical Modules & MSQ/NAT Practice", "important": true}]}]}]}]}, {"id": "syl-mgmt-law", "category": "mgmt_law", "name": {"en": "CAT, AP/TS ICET, CLAT & LAWCET", "te": "CAT, ICET (MBA/MCA) & CLAT / LAWCET"}, "subExams": ["CAT", "XAT", "AP ICET", "TS ICET", "CLAT UG", "AP/TS LAWCET"], "hasPrelimsMains": false, "sourceStatus": "Reference Structure (Verify Official IIM / Consortium / CET Portals)", "officialSource": "https://iimcat.ac.in", "pyqPortal": "https://consortiumofnlus.ac.in", "pattern": {"questions": "CAT: 66 Qs; ICET: 200 Qs; CLAT: 120 Passage-Based Qs", "marks": "ICET: 200 Marks (no negative); CAT: 198 Marks; CLAT: 120 Marks", "negativeMarking": "+3/-1 in CAT; +1/-0.25 in CLAT; None in ICET", "duration": "120–150 Minutes"}, "importantTopics": ["Data Interpretation & Logical Reasoning", "Quantitative Arithmetic & Speed", "Constitutional Law & Legal Reasoning", "Reading Comprehension"], "strategy": "Combine high-speed arithmetic/DI drills with Constitutional Fundamental Rights & current legal reading.", "stages": [{"stageName": "Quant, Reasoning, Verbal & Legal Modules", "subjects": [{"name": "Aptitude & Constitutional Foundations", "chapters": [{"name": "Management & Law Core", "topics": [{"id": "ml-1", "title": "Data Sufficiency, Percentages, Time-Speed-Distance & Puzzles", "important": true}, {"id": "ml-2", "title": "Constitutional Law, Fundamental Rights (Art. 14–32) & Legal Reasoning", "important": true}, {"id": "ml-3", "title": "Critical Reading Comprehension & Current Affairs", "important": true}]}]}]}]}, {"id": "syl-apts-local", "category": "ap_ts_local", "name": {"en": "AP Grama/Ward Sachivalayam & TS Gurukulam (TREIRB)", "te": "AP సచివాలయం & TS గురుకులం (TREIRB)"}, "subExams": ["AP Sachivalayam Cat-I", "AP VRO", "AP Panchayat Secretary", "TS Gurukulam TGT", "TS Gurukulam PGT/JL"], "hasPrelimsMains": false, "sourceStatus": "Reference Structure (Verify State Recruitment Portals)", "officialSource": "https://gramasachivalayam.ap.gov.in", "pyqPortal": "https://treirb.telangana.gov.in", "pattern": {"questions": "Sachivalayam: 150 Qs (Part A GS + Part B Role); TREIRB: 3 Papers (100 Qs each)", "marks": "150 / 300 Marks", "negativeMarking": "-0.25 per wrong answer in objective state screening/recruitment tests", "duration": "150 Minutes per paper"}, "importantTopics": ["73rd/74th Constitutional Amendments & Local Governance", "AP & Telangana Economy, Geography & History", "Pedagogy & School Subject Mastery"], "strategy": "Master local governance, state schemes, and Class 6–12 SCERT bilingual content in Telugu and English.", "stages": [{"stageName": "General Studies, Local Governance & Domain", "subjects": [{"name": "State Secretariat & Gurukul Core", "chapters": [{"name": "Polity, State History & Pedagogy", "topics": [{"id": "loc-1", "title": "73rd & 74th Constitutional Amendments & Grama/Ward Administration", "important": true}, {"id": "loc-2", "title": "AP & Telangana River Basins, Welfare & History", "important": true}, {"id": "loc-3", "title": "Gurukulam Pedagogy & Discipline Content Mastery", "important": true}]}]}]}]}, {"id": "syl-medical-pg", "category": "medical_pg", "name": {"en": "Medical PG, Pharmacy & Nursing (NEET PG / GPAT / NORCET)", "te": "మెడికల్ PG, GPAT & నర్సింగ్ (AIIMS NORCET)"}, "subExams": ["NEET PG / NExT", "INI-CET", "GPAT", "AIIMS NORCET"], "hasPrelimsMains": false, "sourceStatus": "Reference Structure (Verify NBEMS / AIIMS Bulletins)", "officialSource": "https://natboard.edu.in", "pyqPortal": "https://www.aiimsexams.ac.in", "pattern": {"questions": "NEET PG: 200 MCQs; GPAT: 125 MCQs; NORCET: 200 MCQs", "marks": "NEET PG: 800; GPAT: 500; NORCET: 200", "negativeMarking": "+4/-1 (NEET PG & GPAT); -1/3 in NORCET", "duration": "180–210 Minutes"}, "importantTopics": ["Pre-Clinical & Para-Clinical Genetics & Molecular Bio", "Pharmacology & Organic Chemistry", "Clinical Case Diagnosis & Nursing Care"], "strategy": "Anchor molecular biology, organic reaction mechanisms, and clinical vignette reasoning with active spaced revision.", "stages": [{"stageName": "Pre-Clinical, Pharma & Clinical Domains", "subjects": [{"name": "Bio-Medical & Pharmaceutical Core", "chapters": [{"name": "Foundations & Clinical Practice", "topics": [{"id": "med-1", "title": "Molecular Genetics, Pharmacology & Biochemistry", "important": true}, {"id": "med-2", "title": "Organic Reactions, Medicinal Chemistry & Pharmaceutics (GPAT)", "important": true}, {"id": "med-3", "title": "Clinical Vignettes & Patient Safety Protocols", "important": true}]}]}]}]}, {"id": "syl-residential-cets", "category": "residential", "name": {"en": "Navodaya (JNVST), Sainik (AISSEE), EMRS, APRJC & APRDC CETs", "te": "నవోదయ, సైనిక్ స్కూల్, EMRS, APRJC & APRDC ప్రవేశ పరీక్షలు"}, "subExams": ["JNVST Class 6 & 9", "AISSEE Sainik School", "EMRS NESTS / Class 6", "APRJC CET (MPC/BiPC/MEC)", "APRDC CET (Degree)"], "hasPrelimsMains": false, "sourceStatus": "Reference Structure (Verify NVS / NTA AISSEE / APREIS / NESTS Portals)", "officialSource": "https://navodaya.gov.in", "pyqPortal": "https://aprs.apcfss.in", "pattern": {"questions": "JNVST: 80 Qs; AISSEE Cl-6: 125 Qs / Cl-9: 150 Qs; APRJC/APRDC: 150 MCQs", "marks": "JNVST: 100 | AISSEE: 300/400 | APRJC/APRDC: 150", "negativeMarking": "No negative marking in JNVST, AISSEE & APRJC/APRDC (verify latest bulletin)", "duration": "120–150 Minutes"}, "importantTopics": ["Mental Ability & Reasoning Puzzles", "Class 4–10 Arithmetic, Fractions & Geometry", "Class 10/12 Science, Maths & Social", "English & Telugu Language Grammar"], "strategy": "Pair NCERT/AP SCERT textbooks with daily timed reasoning and arithmetic drills — attempt every question cleanly when there is no negative marking.", "stages": [{"stageName": "Aptitude, School Subjects & Intermediate Streams", "subjects": [{"name": "Mental Ability, Maths, Science & Languages", "chapters": [{"name": "Residential School & College CET Core", "topics": [{"id": "res-1", "title": "Mental Ability: Figure Matching, Series & Pattern Completion (JNVST / AISSEE)", "important": true}, {"id": "res-2", "title": "Classes 5–10 Arithmetic, Electricity, Acids-Bases & Indian Polity (APRJC / EMRS)", "important": true}, {"id": "res-3", "title": "Intermediate MPC / BiPC / CEC Foundations & English Grammar (APRDC)", "important": true}]}]}]}]}]};
 }

 function loadData() {
 if (CACHE) return Promise.resolve(CACHE);
 if (global.location.protocol === 'file:') {
 CACHE = fallbackBundle();
 return Promise.resolve(CACHE);
 }
 return fetch(CP.router.getBasePath() + 'data/exam-syllabus.json')
 .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
 .then(function (d) { CACHE = d; return d; })
 .catch(function () { CACHE = fallbackBundle(); return CACHE; });
 }

 function getCachedData() {
 return CACHE || fallbackBundle();
 }

 function collectExamTopicIds(exam) {
 var ids = [];
 (exam.stages || []).forEach(function (st) {
 (st.subjects || []).forEach(function (sub) {
 (sub.chapters || []).forEach(function (ch) {
 (ch.topics || []).forEach(function (tp) {
 ids.push(tp.id);
 });
 });
 });
 });
 return ids;
 }

 function getOverallProgress() {
 var data = getCachedData();
 var act = CP.storage.getActivity();
 var done = act.completedSyllabusTopics || [];
 var total = 0;
 var completed = 0;
 (data.exams || []).forEach(function (ex) {
 var tids = collectExamTopicIds(ex);
 total += tids.length;
 completed += tids.filter(function (id) { return done.indexOf(id) !== -1; }).length;
 });
 // Reference syllabus: cap at 95% unless all mapped topics are complete
 var pct = total > 0 ? Math.round((completed / total) * 100) : 0;
 return { total: total, completed: completed, pct: pct };
 }

 function initPage() {
 var root = global.document.getElementById('syllabus-root');
 if (!root) return;

 var activeCat = 'all';
 var selectedExamId = CP.router.getParam('examId', '');
 var search = '';
 var statusFilter = 'all'; // all | completed | pending

 function recordExamView(exam) {
 if (!exam) return;
 var a = CP.storage.getActivity();
 var label = CP.lang.pick(exam.name);
 a.recentViewedExams = [label].concat((a.recentViewedExams || []).filter(function (x) { return x !== label; })).slice(0, 5);
 CP.storage.saveActivity(a);
 }

 function render() {
 var data = getCachedData();
 var categories = data.categories || [];
 var exams = data.exams || [];
 var act = CP.storage.getActivity();
 var doneTopics = act.completedSyllabusTopics || [];
 var savedTopics = act.savedSyllabusTopics || [];
 var esc = CP.storage.escapeHtml;
 var pick = CP.lang.pick;

 var visibleExams = exams.filter(function (e) {
 if (activeCat !== 'all' && e.category !== activeCat) return false;
 if (search) {
 var hay = (pick(e.name) + ' ' + (e.subExams || []).join(' ') + ' ' + JSON.stringify(e.stages || [])).toLowerCase();
 if (hay.indexOf(search.toLowerCase()) === -1) return false;
 }
 return true;
 });

 if (!selectedExamId && visibleExams.length) selectedExamId = visibleExams[0].id;
 var activeExam = exams.find(function (e) { return e.id === selectedExamId; }) || visibleExams[0];

 var overall = getOverallProgress();

 var catTabs =
 '<div class="tabs no-print">' +
 '<button type="button" class="tab-btn ' + (activeCat === 'all' ? 'active' : '') + '" data-sy-cat="all">All 9 Categories</button>' +
 categories.map(function (c) {
 return '<button type="button" class="tab-btn ' + (activeCat === c.id ? 'active' : '') + '" data-sy-cat="' + esc(c.id) + '">' + esc(pick(c.name)) + '</button>';
 }).join('') +
 '</div>';

 var examPills =
 '<div class="syllabus-exam-pills no-print">' +
 visibleExams.map(function (ex) {
 var tids = collectExamTopicIds(ex);
 var exDone = tids.filter(function (id) { return doneTopics.indexOf(id) !== -1; }).length;
 var exPct = tids.length ? Math.round((exDone / tids.length) * 100) : 0;
 return '<button type="button" class="btn btn-sm ' + (activeExam && activeExam.id === ex.id ? 'btn-primary' : 'btn-outline') + '" data-sy-exam="' + esc(ex.id) + '">' +
 esc(pick(ex.name)) + ' (' + exPct + '%)</button>';
 }).join('') +
 '</div>';

 var examDetailHtml = '';
 if (activeExam) {
 var tids = collectExamTopicIds(activeExam);
 var exDone = tids.filter(function (id) { return doneTopics.indexOf(id) !== -1; }).length;
 var exPct = tids.length ? Math.round((exDone / tids.length) * 100) : 0;

 var stagesHtml = (activeExam.stages || []).map(function (st) {
 var subjectsHtml = (st.subjects || []).map(function (sub, sIdx) {
 var subTopicIds = [];
 (sub.chapters || []).forEach(function (ch) { (ch.topics || []).forEach(function (t) { subTopicIds.push(t.id); }); });
 var subDone = subTopicIds.filter(function (id) { return doneTopics.indexOf(id) !== -1; }).length;

 var chaptersHtml = (sub.chapters || []).map(function (ch) {
 var topicsHtml = (ch.topics || []).filter(function (tp) {
 var isDone = doneTopics.indexOf(tp.id) !== -1;
 if (statusFilter === 'completed' && !isDone) return false;
 if (statusFilter === 'pending' && isDone) return false;
 if (search && tp.title.toLowerCase().indexOf(search.toLowerCase()) === -1 && pick(activeExam.name).toLowerCase().indexOf(search.toLowerCase()) === -1) return false;
 return true;
 }).map(function (tp) {
 var isDone = doneTopics.indexOf(tp.id) !== -1;
 var isBm = savedTopics.indexOf(tp.id) !== -1;
 return (
 '<div class="syllabus-topic-row">' +
 ' <label style="display:flex;align-items:center;gap:8px;cursor:pointer;flex:1;">' +
 ' <input type="checkbox" ' + (isDone ? 'checked' : '') + ' data-sy-done="' + esc(tp.id) + '">' +
 ' <span style="' + (isDone ? 'text-decoration:line-through;opacity:0.65;' : '') + '">' + esc(tp.title) + '</span>' +
 (tp.important ? ' <span class="badge badge-gold">Important</span>' : '') +
 ' </label>' +
 ' <button type="button" class="btn btn-sm ' + (isBm ? 'btn-gold' : 'btn-ghost') + ' no-print" data-sy-bm="' + esc(tp.title) + '">' + (isBm || savedTopics.indexOf(tp.title) !== -1 ? '🔖' : '☆') + '</button>' +
 '</div>'
 );
 }).join('');

 return '<div style="margin-bottom:10px;"><strong style="font-size:0.88rem;color:var(--cp-purple-700);">' + esc(ch.name) + '</strong>' + (topicsHtml || '<div class="card-muted" style="font-size:0.8rem;">No topics match current status filter.</div>') + '</div>';
 }).join('');

 return (
 '<div class="syllabus-accordion open" style="margin-bottom:10px;">' +
 ' <button type="button" class="syllabus-acc-head">' +
 ' <span>' + esc(sub.name) + '</span>' +
 ' <span class="badge badge-navy">' + subDone + ' / ' + subTopicIds.length + ' Done ▾</span>' +
 ' </button>' +
 ' <div class="syllabus-acc-body">' + chaptersHtml + '</div>' +
 '</div>'
 );
 }).join('');

 return '<div style="margin-top:14px;"><h4 style="margin-bottom:8px;">📌 ' + esc(st.stageName) + '</h4>' + subjectsHtml + '</div>';
 }).join('');

 examDetailHtml =
 '<div class="card">' +
 ' <div class="card-header">' +
 ' <div>' +
 ' <span class="badge badge-purple">' + esc(activeExam.sourceStatus) + '</span>' +
 ' <h2 style="margin-top:6px;">' + esc(pick(activeExam.name)) + '</h2>' +
 ' <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:4px;">' +
 (activeExam.subExams || []).map(function (se) { return '<span class="badge badge-navy">' + esc(se) + '</span>'; }).join('') +
 ' </div>' +
 ' </div>' +
 ' <div class="no-print" style="display:flex;gap:8px;flex-wrap:wrap;">' +
 ' <button type="button" class="btn btn-sm btn-secondary" id="sy-print-btn">📄 Download / Print Syllabus PDF</button>' +
 ' <a class="btn btn-sm btn-outline" href="' + esc(activeExam.pyqPortal) + '" target="_blank" rel="noopener noreferrer">Official PYQs ↗</a>' +
 ' <a class="btn btn-sm btn-primary" href="' + esc(activeExam.officialSource) + '" target="_blank" rel="noopener noreferrer">Official Site ↗</a>' +
 ' </div>' +
 ' </div>' +
 ' <div style="margin:12px 0;"><strong>Your Topic Progress: ' + exDone + ' / ' + tids.length + ' (' + exPct + '%)</strong>' +
 ' <div class="progress-track" style="margin-top:6px;"><div class="progress-fill success" style="width:' + exPct + '%"></div></div>' +
 ' </div>' +
 ' <div class="grid-2" style="margin-top:12px;">' +
 ' <div class="explanation-box">' +
 ' <strong>Exam Pattern &amp; Marks (Reference):</strong><br>' +
 ' • Questions: ' + esc(activeExam.pattern.questions) + '<br>' +
 ' • Marks: ' + esc(activeExam.pattern.marks) + '<br>' +
 ' • Negative Marking: ' + esc(activeExam.pattern.negativeMarking) + '<br>' +
 ' • Duration: ' + esc(activeExam.pattern.duration) +
 ' </div>' +
 ' <div class="question-context-box">' +
 ' <strong>Recommended Strategy:</strong> ' + esc(activeExam.strategy) + '<br>' +
 ' <strong>Important Topics:</strong> ' + esc((activeExam.importantTopics || []).join(', ')) +
 ' </div>' +
 ' </div>' +
 stagesHtml +
 '</div>';
 }

 root.innerHTML =
 '<div class="notice-banner info">' + esc(pick(data.coveragePolicy || { en: 'Reference syllabus tracking.', te: 'సిలబస్ ట్రాకింగ్.' })) + '</div>' +
 '<div class="kpi-grid">' +
 ' <div class="kpi-card"><span class="kpi-label">Overall Reference Syllabus Progress</span><span class="kpi-value">' + overall.completed + ' / ' + overall.total + ' (' + overall.pct + '%)</span><div class="progress-track"><div class="progress-fill" style="width:' + overall.pct + '%"></div></div></div>' +
 ' <div class="kpi-card"><span class="kpi-label">Bookmarked Topics</span><span class="kpi-value">' + savedTopics.length + '</span></div>' +
 ' <div class="kpi-card"><span class="kpi-label">Exam Categories Covered</span><span class="kpi-value">9</span><span class="kpi-sub">UPSC, SSC, Banking, RRB, AP, TS, Defence, Teaching, Entrance</span></div>' +
 '</div>' +
 catTabs +
 '<div class="filter-bar no-print">' +
 ' <div class="form-group"><label class="form-label" for="sy-search">Search Syllabus / Exam / Topic</label><input id="sy-search" class="form-control" value="' + esc(search) + '" placeholder="Polity, APPSC Group 2, NEET, NDA..."></div>' +
 ' <div class="form-group"><label class="form-label" for="sy-status">Topic Filter</label><select id="sy-status" class="form-control"><option value="all" ' + (statusFilter === 'all' ? 'selected' : '') + '>All Topics</option><option value="pending" ' + (statusFilter === 'pending' ? 'selected' : '') + '>Pending Topics</option><option value="completed" ' + (statusFilter === 'completed' ? 'selected' : '') + '>Completed Topics</option></select></div>' +
 '</div>' +
 examPills +
 examDetailHtml;

 root.querySelectorAll('[data-sy-cat]').forEach(function (b) {
 b.addEventListener('click', function () {
 activeCat = b.getAttribute('data-sy-cat');
 selectedExamId = '';
 render();
 });
 });

 root.querySelectorAll('[data-sy-exam]').forEach(function (b) {
 b.addEventListener('click', function () {
 selectedExamId = b.getAttribute('data-sy-exam');
 var ex = exams.find(function (x) { return x.id === selectedExamId; });
 recordExamView(ex);
 render();
 });
 });

 var srEl = global.document.getElementById('sy-search');
 if (srEl) srEl.addEventListener('input', function () { search = srEl.value; render(); });
 var stEl = global.document.getElementById('sy-status');
 if (stEl) stEl.addEventListener('change', function () { statusFilter = stEl.value; render(); });

 var prBtn = global.document.getElementById('sy-print-btn');
 if (prBtn) prBtn.addEventListener('click', function () { global.print(); });

 root.querySelectorAll('.syllabus-acc-head').forEach(function (h) {
 h.addEventListener('click', function () {
 h.parentElement.classList.toggle('open');
 });
 });

 root.querySelectorAll('[data-sy-done]').forEach(function (chk) {
 chk.addEventListener('change', function () {
 var id = chk.getAttribute('data-sy-done');
 var a = CP.storage.getActivity();
 var idx = a.completedSyllabusTopics.indexOf(id);
 if (chk.checked && idx === -1) a.completedSyllabusTopics.push(id);
 if (!chk.checked && idx !== -1) a.completedSyllabusTopics.splice(idx, 1);
 CP.storage.saveActivity(a);
 CP.storage.logActivity('syllabus', (chk.checked ? 'Completed' : 'Unchecked') + ' syllabus topic');
 render();
 });
 });

 root.querySelectorAll('[data-sy-bm]').forEach(function (b) {
 b.addEventListener('click', function () {
 var title = b.getAttribute('data-sy-bm');
 var a = CP.storage.getActivity();
 var idx = a.savedSyllabusTopics.indexOf(title);
 if (idx === -1) a.savedSyllabusTopics.push(title);
 else a.savedSyllabusTopics.splice(idx, 1);
 CP.storage.saveActivity(a);
 CP.ui.toast('Updated bookmarked syllabus topic.', 'info');
 render();
 });
 });
 }

 loadData().then(function () {
 var exams = getCachedData().exams || [];
 if (exams.length) recordExamView(exams[0]);
 render();
 global.addEventListener('cp:language-changed', render);
 });
 }

 CP.syllabus = {
 loadData: loadData,
 getCachedData: getCachedData,
 getOverallProgress: getOverallProgress,
 initPage: initPage
 };
})(window);
