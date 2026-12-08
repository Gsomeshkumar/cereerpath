/* CareerPath AI - Government & Private Job Notifications Portal (Sample Demo + API Adapter) */
(function (global) {
 'use strict';

 var CP = (global.CP = global.CP || {});
 var CACHE = null;

 var apiAdapter = {
 configured: false,
 endpoint: null,
 fetchLiveJobs: function () {
 return Promise.reject(new Error('Live job notifications API not configured in frontend demo mode.'));
 }
 };

 function fallbackBundle() {
 return {"isSampleDemo": true, "demoNotice": {"en": "Sample Demo Job Notifications Only — Never treat sample dates, vacancies, or fees as live official notices. Always verify on the official recruitment portal.", "te": "నమూనా డెమో ఉద్యోగ ప్రకటనలు మాత్రమే — తేదీలు, ఖాళీలు మరియు రుసుముల కోసం ఎల్లప్పుడూ అధికారిక వెబ్‌సైట్‌ను తనిఖీ చేయండి."}, "jobs": [{"id": "SAMPLE-UPSC-01", "sector": "Government", "category": "UPSC Recruitment", "title": {"en": "Civil Services & Allied Central Services (Sample Template)", "te": "సివిల్ సర్వీసెస్ & కేంద్ర సేవలు (నమూనా)"}, "organization": "Union Public Service Commission (UPSC)", "notificationNumber": "SAMPLE-DEMO-UPSC-01", "vacancies": "Verify Official Notice", "qualification": "Bachelor's Degree in any discipline", "qualificationLevel": "Degree", "ageLimit": "Check Official UPSC Rules", "startDate": "Sample Cycle", "closingDate": "2026-12-20", "fee": "Verify Official Notice", "selectionProcess": "Prelims (Objective) → Mains (Written) → Personality Test (Interview)", "salary": "As per Central 7th Pay Commission Norms", "skills": ["Indian Polity/Economy", "Analytical Writing", "Current Affairs"], "officialPdfNote": "Sample Demo — Download official PDF only from upsc.gov.in", "officialWebsite": "https://upsc.gov.in", "location": "All India", "state": "Central", "department": "Central Civil Services", "status": "Open", "isSampleDemo": true}, {"id": "SAMPLE-SSC-01", "sector": "Government", "category": "SSC Recruitment", "title": {"en": "Combined Graduate / Higher Secondary / MTS (Sample Template)", "te": "SSC CGL / CHSL / MTS (నమూనా)"}, "organization": "Staff Selection Commission (SSC)", "notificationNumber": "SAMPLE-DEMO-SSC-02", "vacancies": "Verify Official Notice", "qualification": "10th (MTS/GD), 12th (CHSL), Degree (CGL/CPO)", "qualificationLevel": "10th", "ageLimit": "Check Official SSC Notice", "startDate": "Sample Cycle", "closingDate": "2026-12-12", "fee": "Verify Official Notice", "selectionProcess": "Computer Based Examination (Tier I & Tier II) + Skill/PET where applicable", "salary": "Central Pay Levels 1 to 8 (per post)", "skills": ["Quantitative Aptitude", "Reasoning", "English", "General Awareness"], "officialPdfNote": "Sample Demo — Verify official PDF on ssc.gov.in", "officialWebsite": "https://ssc.gov.in", "location": "All India", "state": "Central", "department": "Ministries & Departments", "status": "Open", "isSampleDemo": true}, {"id": "SAMPLE-RRB-01", "sector": "Government", "category": "Railway Recruitment (RRB)", "title": {"en": "RRB NTPC / ALP / Technician / Group D (Sample Template)", "te": "రైల్వే RRB NTPC / టెక్నీషియన్ (నమూనా)"}, "organization": "Railway Recruitment Boards (RRB)", "notificationNumber": "SAMPLE-DEMO-RRB-03", "vacancies": "Verify Regional RRB CEN", "qualification": "10th / ITI / Diploma / 12th / Degree (post-dependent)", "qualificationLevel": "Diploma", "ageLimit": "Check Official CEN Notice", "startDate": "Sample Cycle", "closingDate": "2026-12-28", "fee": "Verify Official CEN", "selectionProcess": "CBT-1 → CBT-2 → CBAT/Skill/Document Verification", "salary": "Central Railway Pay Matrix", "skills": ["General Science", "Arithmetic", "Reasoning", "Trade Basics"], "officialPdfNote": "Sample Demo — Check official regional RRB portal", "officialWebsite": "https://www.rrbcdg.gov.in", "location": "All India Zones", "state": "Central", "department": "Ministry of Railways", "status": "Upcoming", "isSampleDemo": true}, {"id": "SAMPLE-BANK-01", "sector": "Government", "category": "Banking Jobs (IBPS, SBI, RBI)", "title": {"en": "Probationary Officer / Clerk / RBI Grade B (Sample Template)", "te": "బ్యాంకింగ్ PO / క్లర్క్ / RBI (నమూనా)"}, "organization": "IBPS / SBI / RBI", "notificationNumber": "SAMPLE-DEMO-BANK-04", "vacancies": "Verify Official Calendar", "qualification": "Bachelor's Degree (PG/specific % for specialist/RBI roles)", "qualificationLevel": "Degree", "ageLimit": "Check Official IBPS/SBI/RBI Notice", "startDate": "Sample Cycle", "closingDate": "2026-12-15", "fee": "Verify Official Notice", "selectionProcess": "Prelims → Mains → Interview / Language Proficiency", "salary": "Public Sector Bank Scale Norms", "skills": ["Data Interpretation", "Reasoning", "Banking Awareness", "English"], "officialPdfNote": "Sample Demo — Check ibps.in / sbi.co.in / rbi.org.in", "officialWebsite": "https://www.ibps.in", "location": "All India", "state": "Central", "department": "Public Sector Banking", "status": "Open", "isSampleDemo": true}, {"id": "SAMPLE-APPSC-01", "sector": "Government", "category": "APPSC Notifications", "title": {"en": "APPSC Group 1 / Group 2 / DSC / AP Police (Sample Template)", "te": "APPSC గ్రూప్ 1 / 2 / AP పోలీస్ (నమూనా)"}, "organization": "Andhra Pradesh Public Service Commission (APPSC)", "notificationNumber": "SAMPLE-DEMO-APPSC-05", "vacancies": "Verify Official APPSC Portal", "qualification": "Intermediate / Degree / BEd (for Teaching DSC)", "qualificationLevel": "Degree", "ageLimit": "Check Official APPSC Notification", "startDate": "Sample Cycle", "closingDate": "2026-12-18", "fee": "Verify Official Notice", "selectionProcess": "Screening Test → Mains Examination → Interview / Verification", "salary": "AP State Pay Scale Norms", "skills": ["AP History & Economy", "Indian Polity", "Geography", "Telugu/English"], "officialPdfNote": "Sample Demo — Verify official notice on psc.ap.gov.in", "officialWebsite": "https://psc.ap.gov.in", "location": "Andhra Pradesh", "state": "Andhra Pradesh", "department": "AP State Services", "status": "Open", "isSampleDemo": true}, {"id": "SAMPLE-TSPSC-01", "sector": "Government", "category": "TSPSC Notifications", "title": {"en": "TSPSC (TGPSC) Group 1 / 2 / 3 / 4 & Police (Sample Template)", "te": "TSPSC గ్రూప్ 1 / 2 / 3 / 4 & పోలీస్ (నమూనా)"}, "organization": "Telangana Public Service Commission (TGPSC)", "notificationNumber": "SAMPLE-DEMO-TSPSC-06", "vacancies": "Verify Official TGPSC Portal", "qualification": "Degree / Intermediate (varies by Group / Police post)", "qualificationLevel": "Intermediate", "ageLimit": "Check Official TGPSC Notice", "startDate": "Sample Cycle", "closingDate": "2026-12-30", "fee": "Verify Official Notice", "selectionProcess": "Prelims → Mains / OMR Written Exam → PET (Police)", "salary": "Telangana State Pay Scale", "skills": ["Telangana Movement & History", "Indian Constitution", "Economy", "General Science"], "officialPdfNote": "Sample Demo — Check official notice on tspsc.gov.in", "officialWebsite": "https://www.tspsc.gov.in", "location": "Telangana", "state": "Telangana", "department": "Telangana State Services", "status": "Upcoming", "isSampleDemo": true}, {"id": "SAMPLE-DEF-01", "sector": "Government", "category": "Defence Jobs", "title": {"en": "NDA / CDS / AFCAT / Agniveer / Army-Navy-Air Force (Sample)", "te": "రక్షణ రంగం — NDA / CDS / AFCAT / అగ్నివీర్ (నమూనా)"}, "organization": "UPSC / Indian Armed Forces", "notificationNumber": "SAMPLE-DEMO-DEF-07", "vacancies": "Verify Official Defence Portal", "qualification": "10th/12th (Agniveer/NDA), Degree (CDS/AFCAT)", "qualificationLevel": "Intermediate", "ageLimit": "Strict Official Age Windows Apply", "startDate": "Sample Cycle", "closingDate": "2026-11-25", "fee": "Verify Official Notice", "selectionProcess": "Written Test → SSB / Physical & Medical Fitness", "salary": "Defence Pay Matrix / Agniveer Package", "skills": ["Mathematics", "General Ability", "Physical Fitness", "SSB Communication"], "officialPdfNote": "Sample Demo — Verify on joinindianarmy.nic.in / upsc.gov.in", "officialWebsite": "https://upsc.gov.in", "location": "All India", "state": "Central", "department": "Ministry of Defence", "status": "Closed", "isSampleDemo": true}, {"id": "SAMPLE-TEACH-01", "sector": "Government", "category": "Teaching Jobs (TET, CTET, DSC)", "title": {"en": "CTET / State TET / DSC / Assistant Professor (Sample Template)", "te": "ఉపాధ్యాయ ఉద్యోగాలు — CTET / TET / DSC (నమూనా)"}, "organization": "CBSE / State School Education / UGC-NET", "notificationNumber": "SAMPLE-DEMO-TEACH-08", "vacancies": "Verify Official Portal", "qualification": "DElEd / BEd + TET (School) | PG / PhD + NET (College)", "qualificationLevel": "PG", "ageLimit": "Check Official Recruitment Rules", "startDate": "Sample Cycle", "closingDate": "2026-12-22", "fee": "Verify Official Notice", "selectionProcess": "Eligibility Test (TET/CTET/NET) → Recruitment Exam (DSC/Interview)", "salary": "State / UGC Pay Norms", "skills": ["Pedagogy", "Syllabus Subject Mastery", "Bilingual Teaching"], "officialPdfNote": "Sample Demo — Verify on ctet.nic.in / ugcnet.nta.ac.in", "officialWebsite": "https://ctet.nic.in", "location": "India / AP / TS", "state": "Andhra Pradesh", "department": "Education Department", "status": "Open", "isSampleDemo": true}, {"id": "SAMPLE-PSU-POST-01", "sector": "Government", "category": "PSU Recruitment & Postal Department", "title": {"en": "PSU Graduate Trainee (via GATE) & Postal GDS/MTS (Sample)", "te": "PSU ఇంజనీర్ & తపాలా శాఖ (నమూనా)"}, "organization": "Central PSUs / India Post", "notificationNumber": "SAMPLE-DEMO-PSU-09", "vacancies": "Verify Official Portals", "qualification": "10th (GDS) / BTech + GATE (PSU Engineering)", "qualificationLevel": "PhD", "ageLimit": "Check Official Notification", "startDate": "Sample Cycle", "closingDate": "2026-12-27", "fee": "Verify Official Notice", "selectionProcess": "Merit / GATE Score / Written Exam + Interview", "salary": "PSU IDA / Central Govt Pay Scale", "skills": ["Core Engineering", "Research/R&D", "Local Language (Postal)"], "officialPdfNote": "Sample Demo — Verify on indiapostgdsonline.gov.in", "officialWebsite": "https://www.indiapost.gov.in", "location": "All India", "state": "Central", "department": "PSUs & Communications", "status": "Upcoming", "isSampleDemo": true}, {"id": "SAMPLE-IT-FE-01", "sector": "Private", "category": "Frontend / Software Developer", "title": {"en": "Junior Frontend / Full Stack Web Developer (Sample Role)", "te": "జూనియర్ ఫ్రంటెండ్ / ఫుల్ స్టాక్ డెవలపర్ (నమూనా)"}, "organization": "Sample Tech Studio (Demo Listing)", "notificationNumber": "SAMPLE-PVT-IT-10", "vacancies": "Sample Demo Role", "qualification": "BCA / BTech / BSc CS / Strong Portfolio", "qualificationLevel": "Degree", "ageLimit": "Not Applicable", "startDate": "Ongoing Demo", "closingDate": "2026-12-14", "fee": "No Fee (Legitimate employers never charge application fees)", "selectionProcess": "Portfolio Review → Coding Assessment → Technical & HR Interview", "salary": "Entry-Level Industry Range (Verify on Company Career Page)", "skills": ["HTML", "CSS", "JavaScript", "React", "Git", "SQL"], "officialPdfNote": "Sample Demo — Always apply via verified company career pages", "officialWebsite": "https://www.ncs.gov.in", "location": "Hyderabad / Bengaluru / Remote (WFH)", "state": "Telangana", "department": "IT & Software", "status": "Open", "isSampleDemo": true}, {"id": "SAMPLE-IT-DA-01", "sector": "Private", "category": "Data Analyst / Internship / Freshers", "title": {"en": "Data Analyst Trainee & Backend Python/Django Intern (Sample Role)", "te": "డేటా అనలిస్ట్ ట్రైనీ & పైథాన్ ఇంటర్న్ (నమూనా)"}, "organization": "Sample Analytics Labs (Demo Listing)", "notificationNumber": "SAMPLE-PVT-DA-11", "vacancies": "Sample Demo Role", "qualification": "Any Quantitative Graduate / Final-Year Student", "qualificationLevel": "Degree", "ageLimit": "Not Applicable", "startDate": "Ongoing Demo", "closingDate": "2026-12-19", "fee": "Zero Application Fee", "selectionProcess": "SQL & Python Task → Case Discussion → Interview", "salary": "Internship Stipend / Fresher Package", "skills": ["SQL", "Python", "Django", "Data Analytics", "Communication"], "officialPdfNote": "Sample Demo — Verify on National Career Service (ncs.gov.in)", "officialWebsite": "https://www.ncs.gov.in", "location": "Visakhapatnam / Hyderabad / Work From Home", "state": "Andhra Pradesh", "department": "Data & Analytics", "status": "Open", "isSampleDemo": true}, {"id": "SAMPLE-ISRO-DRDO-12", "sector": "Government", "category": "ISRO / DRDO Technical", "title": {"en": "ISRO Scientist/Engineer & DRDO Technical Officer (Sample Template)", "te": "ISRO సైంటిస్ట్/ఇంజనీర్ & DRDO టెక్నికల్ ఆఫీసర్ (నమూనా)"}, "organization": "ISRO / DRDO CEPTAM", "notificationNumber": "SAMPLE-DEMO-ISRO-12", "vacancies": "Verify Official Portal", "qualification": "BE / BTech / BSc / Diploma in CS, ECE, ME, EE", "qualificationLevel": "Degree", "ageLimit": "Check Official ISRO / DRDO Notice", "startDate": "Sample Cycle", "closingDate": "2026-12-26", "fee": "Verify Official Notice", "selectionProcess": "Written Technical Exam + Skill Test / Interview", "salary": "Central Pay Level 7 / Level 10", "skills": ["Physics & Maths", "Core Engineering", "Digital Electronics", "Problem Solving"], "officialPdfNote": "Sample Demo — Verify only on isro.gov.in/Careers.html or drdo.gov.in", "officialWebsite": "https://www.isro.gov.in/Careers.html", "location": "Bengaluru / Sriharikota / Hyderabad", "state": "Central", "department": "Space & Defence R&D", "status": "Open", "isSampleDemo": true}, {"id": "SAMPLE-AP-GRAMA-13", "sector": "Government", "category": "AP Sachivalayam Recruitment", "title": {"en": "AP Grama / Ward Sachivalayam & Panchayat Secretary (Sample Template)", "te": "AP గ్రామ / వార్డు సచివాలయం & పంచాయతీ కార్యదర్శి (నమూనా)"}, "organization": "AP Grama / Ward Sachivalayam Dept", "notificationNumber": "SAMPLE-DEMO-APGS-13", "vacancies": "Verify State Portal", "qualification": "Degree / Intermediate / Diploma (Post-wise)", "qualificationLevel": "Degree", "ageLimit": "Check Official AP Notification", "startDate": "Sample Cycle", "closingDate": "2026-12-24", "fee": "Verify Official Notice", "selectionProcess": "OMR / CBT Objective Exam (Part A GS + Part B Post Specific)", "salary": "AP State Govt Pay Scale", "skills": ["73rd/74th Amendments", "AP History & Economy", "Mental Ability", "Telugu"], "officialPdfNote": "Sample Demo — Verify on gramasachivalayam.ap.gov.in", "officialWebsite": "https://gramasachivalayam.ap.gov.in", "location": "Across Andhra Pradesh Districts", "state": "Andhra Pradesh", "department": "Panchayat Raj & Municipal Admin", "status": "Open", "isSampleDemo": true}, {"id": "SAMPLE-TS-GURUKUL-14", "sector": "Government", "category": "Teaching Jobs (TET, CTET, DSC)", "title": {"en": "Telangana Gurukulam (TREIRB TGT / PGT / JL) & TG DSC (Sample)", "te": "తెలంగాణ గురుకులం (TREIRB TGT / PGT) & TG DSC (నమూనా)"}, "organization": "TREIRB / TG School Education", "notificationNumber": "SAMPLE-DEMO-TREIRB-14", "vacancies": "Verify Official TREIRB Portal", "qualification": "Degree / PG + BEd + TET Qualified", "qualificationLevel": "PG", "ageLimit": "Check Official TG Notice", "startDate": "Sample Cycle", "closingDate": "2026-12-29", "fee": "Verify Official Notice", "selectionProcess": "Paper I GS + Paper II Pedagogy + Paper III Subject Content", "salary": "Telangana State Teacher Pay Scale", "skills": ["Classroom Pedagogy", "Subject Mastery", "Telangana Studies", "Communication"], "officialPdfNote": "Sample Demo — Check official treirb.telangana.gov.in", "officialWebsite": "https://treirb.telangana.gov.in", "location": "Telangana State", "state": "Telangana", "department": "Residential Educational Institutions", "status": "Open", "isSampleDemo": true}, {"id": "SAMPLE-POLICE-SI-15", "sector": "Government", "category": "Police & CAPF Recruitment", "title": {"en": "State Police SI / Constable & UPSC CAPF (AC) (Sample Template)", "te": "పోలీస్ SI / కానిస్టేబుల్ & UPSC CAPF (నమూనా)"}, "organization": "AP SLPRB / TSLPRB / UPSC CAPF", "notificationNumber": "SAMPLE-DEMO-POL-15", "vacancies": "Verify Official Board", "qualification": "Intermediate (Constable) / Any Degree (SI & CAPF)", "qualificationLevel": "Intermediate", "ageLimit": "Strict Official Age & Height Rules", "startDate": "Sample Cycle", "closingDate": "2026-12-31", "fee": "Verify Official Notice", "selectionProcess": "Prelims → Physical Efficiency Test (PET/PMT) → Mains", "salary": "State Police / Central Pay Matrix", "skills": ["Reasoning & Arithmetic", "Indian Polity & Constitution", "Physical Stamina", "General Science"], "officialPdfNote": "Sample Demo — Verify on slprb.ap.gov.in / tslprb.in", "officialWebsite": "https://slprb.ap.gov.in", "location": "Andhra Pradesh / Telangana / All India", "state": "Andhra Pradesh", "department": "Home & Internal Security", "status": "Upcoming", "isSampleDemo": true}, {"id": "SAMPLE-SSC-JE-16", "sector": "Government", "category": "SSC Recruitment", "title": {"en": "SSC Junior Engineer (Civil / Electrical / Mechanical) & State AE (Sample)", "te": "SSC జూనియర్ ఇంజనీర్ (సివిల్ / ఎలక్ట్రికల్ / మెకానికల్) (నమూనా)"}, "organization": "Staff Selection Commission / State PSCs", "notificationNumber": "SAMPLE-DEMO-JE-16", "vacancies": "Verify Official Notice", "qualification": "3-Year Engineering Diploma or BE / BTech", "qualificationLevel": "Diploma", "ageLimit": "Check Official SSC JE Notice", "startDate": "Sample Cycle", "closingDate": "2026-12-23", "fee": "Verify Official Notice", "selectionProcess": "Paper I Objective (Reasoning/GA/Engg) → Paper II Technical CBT", "salary": "Central Level-6 Pay Matrix", "skills": ["Engineering Drawing & Design", "General Awareness", "Reasoning", "Thermodynamics / Circuits"], "officialPdfNote": "Sample Demo — Verify on ssc.gov.in", "officialWebsite": "https://ssc.gov.in", "location": "All India", "state": "Central", "department": "CPWD, MES, BRO & State Engineering", "status": "Open", "isSampleDemo": true}, {"id": "SAMPLE-PVT-AIML-17", "sector": "Private", "category": "AI / Machine Learning & Data Science", "title": {"en": "Junior AI / Machine Learning Engineer (Sample Private Role)", "te": "జూనియర్ AI / మెషిన్ లెర్నింగ్ ఇంజనీర్ (నమూనా)"}, "organization": "Sample AI Innovations Lab (Demo Listing)", "notificationNumber": "SAMPLE-PVT-AI-17", "vacancies": "Sample Demo Role", "qualification": "BTech / MSc / MCA / Strong Python & ML Portfolio", "qualificationLevel": "Degree", "ageLimit": "Not Applicable", "startDate": "Ongoing Demo", "closingDate": "2026-12-25", "fee": "No Fee (Genuine employers never charge candidates)", "selectionProcess": "Python & Math Coding Task → ML Case Study → Technical Interview", "salary": "Competitive Fresher / Entry AI Range", "skills": ["Python", "Linear Algebra", "Statistics", "Scikit-learn", "SQL", "Prompt Engineering"], "officialPdfNote": "Sample Demo — Apply only through official company career portals", "officialWebsite": "https://www.ncs.gov.in", "location": "Hyderabad / Bengaluru / Hybrid", "state": "Telangana", "department": "Artificial Intelligence", "status": "Open", "isSampleDemo": true}, {"id": "SAMPLE-PVT-CLOUD-18", "sector": "Private", "category": "Cloud / DevOps & Infrastructure", "title": {"en": "Cloud & DevOps Associate Engineer (AWS / Linux / Docker) (Sample)", "te": "క్లౌడ్ & డెవ్‌ఆప్స్ అసోసియేట్ ఇంజనీర్ (నమూనా)"}, "organization": "Sample CloudScale Systems (Demo Listing)", "notificationNumber": "SAMPLE-PVT-CLD-18", "vacancies": "Sample Demo Role", "qualification": "BE / BTech / BCA / BSc + Linux & Networking Basics", "qualificationLevel": "Degree", "ageLimit": "Not Applicable", "startDate": "Ongoing Demo", "closingDate": "2026-12-21", "fee": "Zero Fee", "selectionProcess": "Linux CLI Lab → CI/CD Architecture Round → HR Discussion", "salary": "Entry Cloud Engineer Range", "skills": ["Linux", "Git", "Docker", "AWS / Cloud Basics", "CI/CD Pipelines", "Networking"], "officialPdfNote": "Sample Demo — Verify on official company portals or ncs.gov.in", "officialWebsite": "https://www.ncs.gov.in", "location": "Hyderabad / Chennai / Remote", "state": "Central", "department": "Cloud Engineering", "status": "Open", "isSampleDemo": true}, {"id": "SAMPLE-PVT-MOBILE-19", "sector": "Private", "category": "Frontend / Software Developer", "title": {"en": "Mobile App Developer — Android / Flutter (Sample Role)", "te": "మొబైల్ యాప్ డెవలపర్ — ఆండ్రాయిడ్ / ఫ్లట్టర్ (నమూనా)"}, "organization": "Sample EdTech Mobile Studio (Demo Listing)", "notificationNumber": "SAMPLE-PVT-MOB-19", "vacancies": "Sample Demo Role", "qualification": "Any CS/IT Graduate or Published Play Store App Portfolio", "qualificationLevel": "Degree", "ageLimit": "Not Applicable", "startDate": "Ongoing Demo", "closingDate": "2026-12-28", "fee": "Zero Fee", "selectionProcess": "UI Build Assignment → API Integration Review → Final Interview", "salary": "Fresher / Trainee Package", "skills": ["Flutter / Dart", "Kotlin / Java", "REST APIs", "State Management", "Git"], "officialPdfNote": "Sample Demo — Verify via NCS or direct company career site", "officialWebsite": "https://www.ncs.gov.in", "location": "Visakhapatnam / Vijayawada / Remote", "state": "Andhra Pradesh", "department": "Mobile Engineering", "status": "Open", "isSampleDemo": true}, {"id": "SAMPLE-PVT-CYBER-20", "sector": "Private", "category": "Cybersecurity & Network Security", "title": {"en": "Cybersecurity SOC Analyst Trainee (Sample Role)", "te": "సైబర్ సెక్యూరిటీ SOC అనలిస్ట్ ట్రైనీ (నమూనా)"}, "organization": "Sample CyberShield Operations (Demo Listing)", "notificationNumber": "SAMPLE-PVT-SEC-20", "vacancies": "Sample Demo Role", "qualification": "BTech / BSc CS / MCA with Computer Networks Knowledge", "qualificationLevel": "Degree", "ageLimit": "Not Applicable", "startDate": "Ongoing Demo", "closingDate": "2026-12-27", "fee": "Zero Fee", "selectionProcess": "Networking & Security Quiz → Log Analysis Scenario → Interview", "salary": "Entry Security Analyst Package", "skills": ["TCP/IP & DNS", "Linux Logs", "OWASP Top 10", "SIEM Basics", "Incident Response"], "officialPdfNote": "Sample Demo — Verify verified cyber openings on ncs.gov.in", "officialWebsite": "https://www.ncs.gov.in", "location": "Hyderabad / Bengaluru / Pune", "state": "Telangana", "department": "Information Security", "status": "Open", "isSampleDemo": true}, {"id": "SAMPLE-PVT-VLSI-21", "sector": "Private", "category": "Core Engineering & VLSI", "title": {"en": "Embedded Systems & VLSI Design Engineer Trainee (Sample)", "te": "ఎంబెడెడ్ సిస్టమ్స్ & VLSI డిజైన్ ఇంజనీర్ (నమూనా)"}, "organization": "Sample Silicon & Embedded Hub (Demo Listing)", "notificationNumber": "SAMPLE-PVT-VLSI-21", "vacancies": "Sample Demo Role", "qualification": "BE / BTech / MTech in ECE / EEE / Instrumentation", "qualificationLevel": "Degree", "ageLimit": "Not Applicable", "startDate": "Ongoing Demo", "closingDate": "2026-12-30", "fee": "Zero Fee", "selectionProcess": "Digital Electronics & C Test → Hardware Design Interview", "salary": "Core Electronics Entry Scale", "skills": ["Digital Logic", "Embedded C", "Verilog / VHDL", "Microcontrollers", "Semiconductors"], "officialPdfNote": "Sample Demo — Verify genuine core hiring at semiconductor hubs", "officialWebsite": "https://www.ncs.gov.in", "location": "Hyderabad / Bengaluru / Visakhapatnam", "state": "Telangana", "department": "Semiconductors & Core ECE", "status": "Open", "isSampleDemo": true}, {"id": "SAMPLE-PVT-UIUX-22", "sector": "Private", "category": "UI/UX Design & Digital Content", "title": {"en": "Junior UI/UX Designer & Bilingual EdTech Specialist (Sample)", "te": "జూనియర్ UI/UX డిజైనర్ & ద్విభాషా కంటెంట్ స్పెషలిస్ట్ (నమూనా)"}, "organization": "Sample Creative Digital Works (Demo Listing)", "notificationNumber": "SAMPLE-PVT-UX-22", "vacancies": "Sample Demo Role", "qualification": "Any Graduate / Design Diploma with Figma Portfolio", "qualificationLevel": "Degree", "ageLimit": "Not Applicable", "startDate": "Ongoing Demo", "closingDate": "2026-12-22", "fee": "Zero Fee", "selectionProcess": "Design Case Portfolio Review → Wireframe Challenge → Interview", "salary": "Junior Product Design Range", "skills": ["Figma", "User Research", "Wireframing", "HTML/CSS Basics", "Telugu/English Copy"], "officialPdfNote": "Sample Demo — Build real UX case studies and verify portals", "officialWebsite": "https://www.ncs.gov.in", "location": "Remote (Work From Home) / Hyderabad", "state": "Central", "department": "Design & Product", "status": "Open", "isSampleDemo": true}]};
 }

 function loadData() {
 if (CACHE) return Promise.resolve(CACHE);
 if (global.location.protocol === 'file:') {
 CACHE = fallbackBundle();
 return Promise.resolve(CACHE);
 }
 return fetch(CP.router.getBasePath() + 'data/job-notifications.json')
 .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
 .then(function (d) { CACHE = d; return d; })
 .catch(function () { CACHE = fallbackBundle(); return CACHE; });
 }

 function getCachedData() {
 return CACHE || fallbackBundle();
 }

 function initPage() {
 var root = global.document.getElementById('jobs-root');
 if (!root) return;

 var tab = 'all';
 var fSector = '';
 var fQual = '';
 var fState = '';
 var fStatus = '';
 var fSearch = '';

 function render() {
 var data = getCachedData();
 var jobs = data.jobs || [];
 var act = CP.storage.getActivity();
 var saved = act.savedJobs || [];
 var apps = act.careerApplications || [];
 var esc = CP.storage.escapeHtml;
 var pick = CP.lang.pick;

 var states = [];
 jobs.forEach(function (j) { if (states.indexOf(j.state) === -1) states.push(j.state); });

 var approaching = jobs.filter(function (j) { return j.status === 'Open'; }).slice(0, 3);

 var filtered = jobs.filter(function (j) {
 if (fSector && j.sector !== fSector) return false;
 if (fQual && j.qualificationLevel !== fQual) return false;
 if (fState && j.state !== fState) return false;
 if (fStatus && j.status !== fStatus) return false;
 if (fSearch) {
 var hay = (pick(j.title) + ' ' + j.organization + ' ' + j.qualification + ' ' + j.category + ' ' + j.department).toLowerCase();
 if (hay.indexOf(fSearch.toLowerCase()) === -1) return false;
 }
 return true;
 });

 var tabs =
 '<div class="tabs">' +
 ' <button type="button" class="tab-btn ' + (tab === 'all' ? 'active' : '') + '" data-jb-tab="all">Latest Notifications (' + jobs.length + ')</button>' +
 ' <button type="button" class="tab-btn ' + (tab === 'saved' ? 'active' : '') + '" data-jb-tab="saved">Saved Jobs (' + saved.length + ')</button>' +
 ' <button type="button" class="tab-btn ' + (tab === 'tracker' ? 'active' : '') + '" data-jb-tab="tracker">Application Tracker (' + apps.length + ')</button>' +
 '</div>';

 var body = '';

 if (tab === 'all') {
 body =
 '<div class="notice-banner" style="justify-content:space-between;flex-wrap:wrap;">' +
 ' <div><strong>⏰ Sample Last-Date Alerts:</strong> ' +
 approaching.map(function (a) { return esc(a.organization) + ' (' + esc(a.closingDate) + ')'; }).join(' • ') +
 '</div>' +
 ' <span class="badge badge-gold">Sample Dates — Check Official Portals</span>' +
 '</div>' +

 '<div class="filter-bar">' +
 ' <div class="form-group"><label class="form-label" for="jb-sector">Sector</label><select id="jb-sector" class="form-control"><option value="">All (Govt &amp; Private)</option><option value="Government" ' + (fSector === 'Government' ? 'selected' : '') + '>Government</option><option value="Private" ' + (fSector === 'Private' ? 'selected' : '') + '>Private / IT</option></select></div>' +
 ' <div class="form-group"><label class="form-label" for="jb-qual">Qualification</label><select id="jb-qual" class="form-control"><option value="">All Qualifications</option>' +
 ['10th', 'Intermediate', 'Diploma', 'Degree', 'PG', 'PhD'].map(function (q) { return '<option value="' + q + '" ' + (fQual === q ? 'selected' : '') + '>' + q + '</option>'; }).join('') +
 ' </select></div>' +
 ' <div class="form-group"><label class="form-label" for="jb-state">State / Region</label><select id="jb-state" class="form-control"><option value="">All States</option>' +
 states.map(function (s) { return '<option value="' + esc(s) + '" ' + (fState === s ? 'selected' : '') + '>' + esc(s) + '</option>'; }).join('') +
 ' </select></div>' +
 ' <div class="form-group"><label class="form-label" for="jb-status">Status</label><select id="jb-status" class="form-control"><option value="">All Status</option><option value="Open" ' + (fStatus === 'Open' ? 'selected' : '') + '>Open</option><option value="Upcoming" ' + (fStatus === 'Upcoming' ? 'selected' : '') + '>Upcoming</option><option value="Closed" ' + (fStatus === 'Closed' ? 'selected' : '') + '>Closed</option></select></div>' +
 ' <div class="form-group"><label class="form-label" for="jb-search">Search Role / Qual / Dept</label><input id="jb-search" class="form-control" value="' + esc(fSearch) + '" placeholder="UPSC, SSC, Python, APPSC..."></div>' +
 '</div>' +

 '<div class="job-grid">' +
 (filtered.length
 ? filtered.map(function (j) {
 var isSaved = saved.indexOf(j.id) !== -1;
 var stCls = j.status === 'Open' ? 'status-open' : j.status === 'Upcoming' ? 'status-upcoming' : 'status-closed';
 return (
 '<article class="job-card">' +
 ' <div class="card-header">' +
 ' <span class="badge ' + stCls + '">' + esc(j.status) + '</span>' +
 ' <span class="badge badge-purple">' + esc(j.sector) + ' • ' + esc(j.qualificationLevel) + '</span>' +
 ' </div>' +
 ' <h3 class="card-title">' + esc(pick(j.title)) + '</h3>' +
 ' <div class="card-muted" style="font-weight:600;">' + esc(j.organization) + ' • ' + esc(j.notificationNumber) + '</div>' +
 ' <div class="job-meta-grid">' +
 ' <div><strong>Vacancies:</strong> ' + esc(j.vacancies) + '</div>' +
 ' <div><strong>Closing:</strong> ' + esc(j.closingDate) + '</div>' +
 ' <div><strong>Location:</strong> ' + esc(j.location) + '</div>' +
 ' <div><strong>Dept:</strong> ' + esc(j.department) + '</div>' +
 ' </div>' +
 ' <div style="display:flex;gap:5px;flex-wrap:wrap;">' +
 (j.skills || []).slice(0, 4).map(function (sk) { return '<span class="badge badge-navy">' + esc(sk) + '</span>'; }).join('') +
 ' </div>' +
 ' <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:auto;padding-top:8px;border-top:1px solid var(--cp-border);">' +
 ' <button type="button" class="btn btn-sm btn-primary" data-jb-view="' + esc(j.id) + '">Full Details</button>' +
 ' <button type="button" class="btn btn-sm ' + (isSaved ? 'btn-gold' : 'btn-outline') + '" data-jb-save="' + esc(j.id) + '">' + (isSaved ? '🔖 Saved' : 'Bookmark') + '</button>' +
 ' <button type="button" class="btn btn-sm btn-secondary" data-jb-track="' + esc(j.id) + '">+ Track</button>' +
 ' </div>' +
 '</article>'
 );
 }).join('')
 : '<div class="empty-state" style="grid-column:1/-1"><h3>No Matching Job Notifications</h3><p>Try clearing filters to explore more sample opportunities.</p></div>') +
 '</div>';
 } else if (tab === 'saved') {
 var savedList = jobs.filter(function (j) { return saved.indexOf(j.id) !== -1; });
 body = savedList.length
 ? '<div class="job-grid">' + savedList.map(function (j) {
 return '<div class="job-card"><h4>' + esc(pick(j.title)) + '</h4><p class="card-muted">' + esc(j.organization) + ' • Closing: ' + esc(j.closingDate) + '</p>' +
 '<div style="display:flex;gap:8px;"><button type="button" class="btn btn-sm btn-primary" data-jb-view="' + esc(j.id) + '">Details</button><button type="button" class="btn btn-sm btn-danger" data-jb-save="' + esc(j.id) + '">Remove</button></div></div>';
 }).join('') + '</div>'
 : '<div class="empty-state"><h3>No Saved Jobs</h3><p>Bookmark notifications from the Latest Notifications tab.</p></div>';
 } else {
 body =
 '<div class="card"><div class="card-header"><h3 class="card-title">Tracked Job Applications</h3><a class="btn btn-sm btn-outline" href="' + CP.router.url('pages/career-prep.html') + '">Full Career Hub →</a></div>' +
 '<div class="table-wrap"><table class="data-table"><thead><tr><th>Organization</th><th>Role / Notification</th><th>Status</th><th>Date</th><th>Remove</th></tr></thead><tbody>' +
 (apps.length
 ? apps.map(function (ap) {
 return '<tr><td><strong>' + esc(ap.company) + '</strong></td><td>' + esc(ap.role) + '</td><td><span class="badge badge-purple">' + esc(ap.status) + '</span></td><td>' + esc(ap.date) + '</td><td><button type="button" class="btn btn-sm btn-danger" data-jb-del-app="' + esc(ap.id) + '">Remove</button></td></tr>';
 }).join('')
 : '<tr><td colspan="5" class="card-muted">No tracked jobs yet. Click "+ Track" on any notification card.</td></tr>') +
 '</tbody></table></div></div>';
 }

 root.innerHTML =
 '<div class="notice-banner info">' + esc(pick(data.demoNotice || { en: 'Sample Demo Notifications Only.', te: 'నమూనా డెమో మాత్రమే.' })) + '</div>' +
 tabs +
 body;

 root.querySelectorAll('[data-jb-tab]').forEach(function (b) {
 b.addEventListener('click', function () { tab = b.getAttribute('data-jb-tab'); render(); });
 });

 var secEl = global.document.getElementById('jb-sector');
 if (secEl) secEl.addEventListener('change', function () { fSector = secEl.value; render(); });
 var qEl = global.document.getElementById('jb-qual');
 if (qEl) qEl.addEventListener('change', function () { fQual = qEl.value; render(); });
 var stEl = global.document.getElementById('jb-state');
 if (stEl) stEl.addEventListener('change', function () { fState = stEl.value; render(); });
 var stuEl = global.document.getElementById('jb-status');
 if (stuEl) stuEl.addEventListener('change', function () { fStatus = stuEl.value; render(); });
 var srEl = global.document.getElementById('jb-search');
 if (srEl) srEl.addEventListener('input', function () { fSearch = srEl.value; render(); });

 root.querySelectorAll('[data-jb-view]').forEach(function (b) {
 b.addEventListener('click', function () {
 var j = jobs.find(function (x) { return x.id === b.getAttribute('data-jb-view'); });
 if (!j) return;
 CP.ui.openModal({
 title: pick(j.title),
 bodyHtml:
 '<p><span class="badge badge-gold">Sample Demo Notification</span> <span class="badge badge-navy">' + esc(j.notificationNumber) + '</span></p>' +
 '<div style="font-size:0.88rem;display:grid;gap:6px;">' +
 ' <div><strong>Organization:</strong> ' + esc(j.organization) + '</div>' +
 ' <div><strong>Vacancies:</strong> ' + esc(j.vacancies) + ' | <strong>Status:</strong> ' + esc(j.status) + '</div>' +
 ' <div><strong>Qualification:</strong> ' + esc(j.qualification) + '</div>' +
 ' <div><strong>Age Limit:</strong> ' + esc(j.ageLimit) + '</div>' +
 ' <div><strong>Dates:</strong> Start: ' + esc(j.startDate) + ' • Closing: ' + esc(j.closingDate) + '</div>' +
 ' <div><strong>Application Fee:</strong> ' + esc(j.fee) + '</div>' +
 ' <div><strong>Selection Process:</strong> ' + esc(j.selectionProcess) + '</div>' +
 ' <div><strong>Salary Details:</strong> ' + esc(j.salary) + '</div>' +
 ' <div><strong>Location:</strong> ' + esc(j.location) + ' (' + esc(j.department) + ')</div>' +
 ' <div><strong>Required Skills:</strong> ' + esc((j.skills || []).join(', ')) + '</div>' +
 ' <div><strong>Official Notification PDF:</strong> ' + esc(j.officialPdfNote) + '</div>' +
 ' <div><strong>Official Website:</strong> <a href="' + esc(j.officialWebsite) + '" target="_blank" rel="noopener noreferrer">' + esc(j.officialWebsite) + ' ↗</a></div>' +
 '</div>',
 actions: [{ label: 'Close', cls: 'btn-primary', onClick: CP.ui.closeModal }]
 });
 });
 });

 root.querySelectorAll('[data-jb-save]').forEach(function (b) {
 b.addEventListener('click', function () {
 var id = b.getAttribute('data-jb-save');
 var a = CP.storage.getActivity();
 var idx = a.savedJobs.indexOf(id);
 if (idx === -1) a.savedJobs.push(id);
 else a.savedJobs.splice(idx, 1);
 CP.storage.saveActivity(a);
 CP.storage.logActivity('jobs', 'Updated saved job');
 render();
 });
 });

 root.querySelectorAll('[data-jb-track]').forEach(function (b) {
 b.addEventListener('click', function () {
 var j = jobs.find(function (x) { return x.id === b.getAttribute('data-jb-track'); });
 if (!j) return;
 var a = CP.storage.getActivity();
 if (a.careerApplications.some(function (x) { return x.company === j.organization && x.role === pick(j.title); })) {
 CP.ui.toast('Already in your Application Tracker.', 'info');
 return;
 }
 a.careerApplications.unshift({
 id: 'ap-' + Date.now(),
 company: j.organization,
 role: pick(j.title),
 status: 'Planned',
 date: j.closingDate
 });
 CP.storage.saveActivity(a);
 CP.storage.logActivity('jobs', 'Tracked job: ' + j.organization);
 CP.ui.toast('Added to Application Tracker.', 'success');
 render();
 });
 });

 root.querySelectorAll('[data-jb-del-app]').forEach(function (b) {
 b.addEventListener('click', function () {
 var id = b.getAttribute('data-jb-del-app');
 var a = CP.storage.getActivity();
 a.careerApplications = a.careerApplications.filter(function (x) { return x.id !== id; });
 CP.storage.saveActivity(a);
 render();
 });
 });
 }

 loadData().then(function () {
 render();
 global.addEventListener('cp:language-changed', render);
 });
 }

 CP.jobs = {
 apiAdapter: apiAdapter,
 loadData: loadData,
 getCachedData: getCachedData,
 initPage: initPage
 };
})(window);
