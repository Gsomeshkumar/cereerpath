/* CareerPath AI - Daily Newspaper & Current Affairs Module (Sample Demo + API Adapter) */
(function (global) {
 'use strict';

 var CP = (global.CP = global.CP || {});
 var CACHE = null;

 var apiAdapter = {
 configured: false,
 endpoint: null,
 fetchLiveNews: function () {
 return Promise.reject(new Error('Live news API not configured in frontend demo mode.'));
 }
 };

 function fallbackNewspapers() {
 return [
 { id: 'NP-AP-EENADU', region: 'andhra-pradesh', name: { en: 'Eenadu', te: 'ఈనాడు' }, language: 'Telugu', editions: 'Amaravati, Vijayawada, Visakhapatnam, Tirupati, Kurnool', focus: ['APPSC', 'AP DSC / TET', 'AP Current Affairs'], description: { en: 'Leading Telugu daily covering Andhra Pradesh governance, districts, agriculture, and APPSC Pratibha exam supplements.', te: 'ఆంధ్రప్రదేశ్ పాలన, జిల్లాలు, వ్యవసాయం మరియు APPSC ప్రతిభ పోటీ పరీక్షల సమాచారాన్ని అందించే ప్రముఖ తెలుగు దినపత్రిక.' }, portalUrl: 'https://www.eenadu.net', epaperUrl: 'https://epaper.eenadu.net' },
 { id: 'NP-AP-SAKSHI', region: 'andhra-pradesh', name: { en: 'Sakshi', te: 'సాక్షి' }, language: 'Telugu', editions: 'All 26 Districts of Andhra Pradesh', focus: ['APPSC', 'Sakshi Education', 'State Policies'], description: { en: 'Telugu daily with district editions and dedicated competitive exam study pages for APPSC & Police exams.', te: 'ఆంధ్రప్రదేశ్ 26 జిల్లాల ఎడిషన్లు మరియు APPSC/పోలీస్ పరీక్షల ప్రత్యేక విద్యా పేజీలను అందించే తెలుగు దినపత్రిక.' }, portalUrl: 'https://www.sakshi.com', epaperUrl: 'https://epaper.sakshi.com' },
 { id: 'NP-AP-ANDHRAJYOTHY', region: 'andhra-pradesh', name: { en: 'Andhra Jyothy', te: 'ఆంధ్రజ్యోతి' }, language: 'Telugu', editions: 'Vijayawada, Visakhapatnam, Guntur, Tirupati', focus: ['AP Polity', 'Regional News', 'APPSC'], description: { en: 'Widely read Telugu newspaper covering AP legislative affairs, local administration, and editorial analysis.', te: 'ఆంధ్రప్రదేశ్ శాసనసభ, స్థానిక పాలన మరియు సంపాదకీయ విశ్లేషణలను అందించే తెలుగు దినపత్రిక.' }, portalUrl: 'https://www.andhrajyothy.com', epaperUrl: 'https://epaper.andhrajyothy.com' },
 { id: 'NP-AP-HANS', region: 'andhra-pradesh', name: { en: 'The Hans India (AP Edition)', te: 'ది హన్స్ ఇండియా (AP ఎడిషన్)' }, language: 'English', editions: 'Amaravati, Visakhapatnam, Vijayawada, Tirupati', focus: ['APPSC English', 'AP Economy', 'Infrastructure'], description: { en: 'English daily dedicated to coastal corridors, industrial policy, and Andhra Pradesh administration news.', te: 'ఆంధ్రప్రదేశ్ తీరప్రాంత కారిడార్లు, పారిశ్రామిక విధానం మరియు పాలనా వార్తలను అందించే ఆంగ్ల దినపత్రిక.' }, portalUrl: 'https://www.thehansindia.com/andhra-pradesh' },
 { id: 'NP-AP-PRAJASAKTI', region: 'andhra-pradesh', name: { en: 'Prajasakti', te: 'ప్రజాశక్తి' }, language: 'Telugu', editions: 'Andhra Pradesh Statewide', focus: ['Welfare Schemes', 'Agriculture', 'State Economy'], description: { en: 'Telugu daily focusing on public policy debates, rural development, labour welfare, and civic issues in AP.', te: 'ఆంధ్రప్రదేశ్ ప్రజా విధానాలు, గ్రామీణాభివృద్ధి మరియు సామాజిక అంశాలను అందించే తెలుగు దినపత్రిక.' }, portalUrl: 'https://www.prajasakti.com' },
 { id: 'NP-AP-THEHINDU-AP', region: 'andhra-pradesh', name: { en: 'The Hindu — Andhra Pradesh Desk', te: 'ది హిందూ — ఆంధ్రప్రదేశ్ విభాగం' }, language: 'English', editions: 'Vijayawada & Visakhapatnam Bureaus', focus: ['APPSC Group 1/2', 'High Court', 'Policy'], description: { en: 'Reliable English reporting on AP budgets, irrigation projects, ports, and AP High Court rulings.', te: 'AP బడ్జెట్, సాగునీటి ప్రాజెక్టులు, ఓడరేవులు మరియు హైకోర్టు తీర్పులపై ప్రామాణిక ఆంగ్ల వార్తలు.' }, portalUrl: 'https://www.thehindu.com/news/national/andhra-pradesh/' },
 { id: 'NP-IN-THEHINDU', region: 'all-india', name: { en: 'The Hindu', te: 'ది హిందూ (ఆల్ ఇండియా)' }, language: 'English', editions: 'All India National Editions', focus: ['UPSC CSE', 'Editorials', 'Science & Tech'], description: { en: 'Premier national daily recommended for UPSC GS Papers I-IV, editorial viewpoints, and Science & Tech weekly updates.', te: 'UPSC GS మరియు సంపాదకీయ విశ్లేషణలకు ప్రధానమైన జాతీయ ఆంగ్ల దినపత్రిక.' }, portalUrl: 'https://www.thehindu.com', epaperUrl: 'https://epaper.thehindu.com' },
 { id: 'NP-IN-INDIANEXPRESS', region: 'all-india', name: { en: 'The Indian Express', te: 'ది ఇండియన్ ఎక్స్‌ప్రెస్' }, language: 'English', editions: 'All India National Editions', focus: ['UPSC Explained', 'Constitutional Law', 'Economy'], description: { en: 'Renowned for its Explained column simplifying Supreme Court verdicts, bills, international relations, and RBI policy.', te: 'సుప్రీంకోర్టు తీర్పులు, బిల్లులు మరియు ఆర్థిక అంశాలను సులభంగా వివరించే జాతీయ ఆంగ్ల పత్రిక.' }, portalUrl: 'https://indianexpress.com' },
 { id: 'NP-IN-PIB', region: 'all-india', name: { en: 'Press Information Bureau (PIB India)', te: 'ప్రెస్ ఇన్ఫర్మేషన్ బ్యూరో (PIB ఇండియా)' }, language: 'Multilingual (EN / TE / HI)', editions: 'Official Government of India Portal', focus: ['UPSC', 'SSC', 'Banking', 'Govt Schemes'], description: { en: 'Primary official source for Cabinet decisions, Ministry notifications, Union Budget highlights, and Government schemes.', te: 'కేంద్ర మంత్రివర్గ నిర్ణయాలు, బడ్జెట్ మరియు ప్రభుత్వ పథకాలకు అధికారిక మూలం.' }, portalUrl: 'https://pib.gov.in' },
 { id: 'NP-IN-TOI', region: 'all-india', name: { en: 'The Times of India', te: 'ది టైమ్స్ ఆఫ్ ఇండియా' }, language: 'English', editions: 'All India & Regional Editions', focus: ['SSC', 'National Affairs', 'Education'], description: { en: 'National broadsheet covering breaking current affairs, national education policy, sports, and international diplomacy.', te: 'జాతీయ వార్తలు, విద్య, క్రీడలు మరియు అంతర్జాతీయ వ్యవహారాలను అందించే జాతీయ దినపత్రిక.' }, portalUrl: 'https://timesofindia.indiatimes.com' },
 { id: 'NP-IN-ET', region: 'all-india', name: { en: 'The Economic Times', te: 'ది ఎకనామిక్ టైమ్స్' }, language: 'English', editions: 'All India Financial & Policy Desk', focus: ['Banking IBPS/SBI', 'RBI Grade B', 'Economy'], description: { en: 'Essential financial daily for RBI repo updates, fiscal deficit data, SEBI regulations, and macroeconomic indicators.', te: 'RBI రెపో రేటు, బ్యాంకింగ్, ద్రవ్య లోటు మరియు ఆర్థిక గణాంకాలకు కీలకమైన పత్రిక.' }, portalUrl: 'https://economictimes.indiatimes.com' },
 { id: 'NP-IN-MINT', region: 'all-india', name: { en: 'Mint', te: 'మింట్ (Mint)' }, language: 'English', editions: 'All India Business & Policy', focus: ['Banking', 'GS Paper III', 'Tech Economy'], description: { en: 'Concise national business daily offering data-driven charts on inflation, DPI, energy transition, and markets.', te: 'ద్రవ్యోల్బణం, డిజిటల్ ఆర్థిక వ్యవస్థ మరియు మార్కెట్ డేటా విశ్లేషణలకు ప్రసిద్ధి చెందిన పత్రిక.' }, portalUrl: 'https://www.livemint.com' },
 { id: 'NP-IN-HT', region: 'all-india', name: { en: 'Hindustan Times', te: 'హిందుస్తాన్ టైమ్స్' }, language: 'English', editions: 'Delhi, Mumbai & All India', focus: ['National Governance', 'CUET / NTA', 'Current Events'], description: { en: 'National news daily tracking parliamentary sessions, national exams, and major Supreme Court developments.', te: 'పార్లమెంట్ సమావేశాలు, జాతీయ పరీక్షలు మరియు ముఖ్య కోర్టు తీర్పులను కవర్ చేసే జాతీయ పత్రిక.' }, portalUrl: 'https://www.hindustantimes.com' },
 { id: 'NP-IN-BS', region: 'all-india', name: { en: 'Business Standard', te: 'బిజినెస్ స్టాండర్డ్' }, language: 'English', editions: 'All India Economy & Markets', focus: ['UPSC Economy', 'IBPS / RBI', 'Commerce'], description: { en: 'Focused coverage of monetary policy committees, trade balances, GST collections, and public sector reforms.', te: 'ద్రవ్య విధాన కమిటీ, GST వసూళ్లు మరియు ప్రభుత్వ రంగ సంస్కరణలపై సమగ్ర వార్తలు.' }, portalUrl: 'https://www.business-standard.com' }
 ];
 }

 function fallbackBundle() {
 return {"isSampleDemo": true, "demoNotice": {"en": "Sample Demo Newspaper & Current Affairs Digest — For live daily news, connect an external editorial/RSS API via CP.newspaper.apiAdapter.", "te": "నమూనా డెమో వార్తాపత్రిక & కరెంట్ అఫైర్స్ — లైవ్ వార్తల కోసం CP.newspaper.apiAdapter ద్వారా API ని అనుసంధానించవచ్చు."}, "articles": [{"id": "NEWS-01", "date": "2026-12-05", "category": "National News", "icon": "🇮🇳", "exams": ["UPSC", "SSC", "APPSC", "TSPSC"], "isTopHeadline": true, "title": {"en": "Sample Brief: Digital Public Infrastructure & Bilingual School Education Expansion", "te": "నమూనా వార్త: డిజిటల్ ప్రజా మౌలిక సదుపాయాలు & ద్విభాషా పాఠశాల విద్య విస్తరణ"}, "summary": {"en": "Conceptual overview of how digital portals like DIKSHA and Syllabus repositories support foundational literacy and multilingual access across India.", "te": "దీక్ష (DIKSHA) మరియు Syllabus డిజిటల్ వేదికలు ద్విభాషా విద్యా ప్రాప్యతను ఎలా మెరుగుపరుస్తాయో తెలియజేసే నమూనా అవలోకనం."}, "fullArticle": {"en": "Sample Demo Article: Digital Public Infrastructure (DPI) in education connects open-access curriculum textbooks, QR-enabled chapter videos, and regional-language learning modules. For competitive exam aspirants (UPSC GS Paper II & III, APPSC/TSPSC), focus on governance delivery, digital inclusion, and constitutional goals under Article 21A (Right to Education).", "te": "నమూనా డెమో వ్యాసం: విద్యలో డిజిటల్ మౌలిక సదుపాయాలు Syllabus పాఠ్యపుస్తకాలు మరియు ప్రాంతీయ భాషా అభ్యాసాన్ని అనుసంధానిస్తాయి. UPSC, APPSC/TSPSC పరీక్షలకు ఆర్టికల్ 21A మరియు డిజిటల్ సమ్మిళితత్వం కీలక అంశాలు."}, "isSampleDemo": true}, {"id": "NEWS-02", "date": "2026-12-05", "category": "International News", "icon": "🌍", "exams": ["UPSC", "Banking", "SSC"], "isTopHeadline": true, "title": {"en": "Sample Brief: Global Renewable Energy & Multilateral Climate Finance Frameworks", "te": "నమూనా వార్త: ప్రపంచ పునరుత్పాదక ఇంధనం & వాతావరణ ఆర్థిక సహకార చట్రాలు"}, "summary": {"en": "Exam-focused summary of international clean energy transitions, solar alliances, and sustainable development commitments.", "te": "అంతర్జాతీయ సౌర కూటమి మరియు స్థిరమైన అభివృద్ధి లక్ష్యాలపై పోటీ పరీక్షల సారాంశం."}, "fullArticle": {"en": "Sample Demo Article: International climate cooperation focuses on grid-scale solar, green hydrogen, and climate resilience financing for developing economies. Key exam concepts include NDCs (Nationally Determined Contributions), International Solar Alliance (ISA), and SDG 7 & SDG 13.", "te": "నమూనా డెమో వ్యాసం: అంతర్జాతీయ సౌర కూటమి (ISA), గ్రీన్ హైడ్రోజన్ మరియు SDG 7 & 13 లక్ష్యాలు పోటీ పరీక్షలకు ముఖ్యమైనవి."}, "isSampleDemo": true}, {"id": "NEWS-03", "date": "2026-12-05", "category": "Andhra Pradesh State News", "icon": "🌾", "exams": ["APPSC", "AP TET", "AP Police"], "isTopHeadline": true, "title": {"en": "Sample Brief: Coastal Logistics, Irrigation Corridors & Agri-Value Chains in Andhra Pradesh", "te": "నమూనా వార్త: ఆంధ్రప్రదేశ్‌లో తీరప్రాంత లాజిస్టిక్స్, సాగునీటి ప్రాజెక్టులు & వ్యవసాయ విలువ గొలుసులు"}, "summary": {"en": "APPSC-relevant conceptual note on port-led development, horticulture productivity, and micro-irrigation planning.", "te": "ఓడరేవుల ఆధారిత అభివృద్ధి, ఉద్యానవన పంటలు మరియు సూక్ష్మ నీటిపారుదలపై APPSC సంబంధిత నమూనా నోట్."}, "fullArticle": {"en": "Sample Demo Article: Andhra Pradesh's long coastline supports maritime trade, aquaculture, and food processing clusters. For APPSC Group 1 & 2, revise the Godavari and Krishna river basin geography, soil types, and state industrial corridors.", "te": "నమూనా డెమో వ్యాసం: ఆంధ్రప్రదేశ్ తీరప్రాంతం సముద్ర వాణిజ్యం మరియు ఆహార శుద్ధి పరిశ్రమలకు అనుకూలం. APPSC కోసం గోదావరి-కృష్ణా నదీ పరీవాహక ప్రాంతాలను పునశ్చరణ చేయండి."}, "isSampleDemo": true}, {"id": "NEWS-04", "date": "2026-12-05", "category": "Telangana State News", "icon": "🏛️", "exams": ["TSPSC", "TS Police", "TG TET"], "isTopHeadline": true, "title": {"en": "Sample Brief: IT & Life Sciences Innovation Clusters and Tank Irrigation Heritage in Telangana", "te": "నమూనా వార్త: తెలంగాణలో IT, లైఫ్ సైన్సెస్ క్లస్టర్లు & చెరువుల సాగునీటి వారసత్వం"}, "summary": {"en": "TSPSC-oriented conceptual refresher covering Hyderabad's tech/pharma ecosystem and regional watershed restoration.", "te": "హైదరాబాద్ టెక్-ఫార్మా రంగం మరియు చెరువుల పునరుద్ధరణపై TSPSC నమూనా అంశం."}, "fullArticle": {"en": "Sample Demo Article: Telangana combines urban IT/biotech services growth with decentralized watershed and tank restoration in semi-arid Deccan districts. Revise Telangana's plateau physiography and state economy structure for TSPSC Groups.", "te": "నమూనా డెమో వ్యాసం: దక్కన్ పీఠభూమి భౌగోళిక పరిస్థితులు, చెరువుల పునరుద్ధరణ మరియు ఐటీ/ఫార్మా రంగాల ప్రాధాన్యతను TSPSC కోసం చదవండి."}, "isSampleDemo": true}, {"id": "NEWS-05", "date": "2026-12-05", "category": "Government Schemes & Policies", "icon": "📜", "exams": ["UPSC", "APPSC", "TSPSC", "Banking", "SSC"], "isTopHeadline": true, "title": {"en": "Sample Brief: Financial Inclusion, DBT Architecture & Skill India Convergence", "te": "నమూనా వార్త: ఆర్థిక సమ్మిళితత్వం, DBT విధానం & స్కిల్ ఇండియా సమన్వయం"}, "summary": {"en": "Core concepts behind Direct Benefit Transfer (JAM Trinity) and vocational apprenticeship programmes.", "te": "డైరెక్ట్ బెనిఫిట్ ట్రాన్స్‌ఫర్ (JAM త్రయం) మరియు వృత్తి నైపుణ్య పథకాల ప్రాథమిక అవగాహన."}, "fullArticle": {"en": "Sample Demo Article: Combining Jan Dhan accounts, Aadhaar authentication, and Mobile connectivity enables transparent Direct Benefit Transfers. Always verify exact scheme launch dates and ministry guidelines on official govt portals like myscheme.gov.in.", "te": "నమూనా డెమో వ్యాసం: జన్ ధన్, ఆధార్, మొబైల్ (JAM) ద్వారా పారదర్శక DBT అమలు జరుగుతుంది. పథకాల తాజా వివరాలకు myscheme.gov.in ను పరిశీలించండి."}, "isSampleDemo": true}, {"id": "NEWS-06", "date": "2026-12-05", "category": "Science & Technology", "icon": "🔬", "exams": ["UPSC", "SSC", "RRB", "NEET"], "isTopHeadline": true, "title": {"en": "Sample Brief: Space Launch Vehicles, Satellite Navigation & Semiconductor Foundations", "te": "నమూనా వార్త: అంతరిక్ష వాహక నౌకలు, నావిగేషన్ ఉపగ్రహాలు & సెమీకండక్టర్లు"}, "summary": {"en": "Comparison of LEO vs GEO orbits, PSLV/GSLV/LVM3 launch concepts, and India's regional navigation system (NavIC).", "te": "LEO vs GEO కక్ష్యలు, PSLV/GSLV రాకెట్లు మరియు NavIC వ్యవస్థపై విజ్ఞాన శాస్త్ర సారాంశం."}, "fullArticle": {"en": "Sample Demo Article: Geostationary orbits (~35,786 km) match Earth's rotation for communications and weather satellites, whereas Low Earth Orbits (LEO) support high-resolution Earth observation. Link these concepts to Class 11 Physics Gravitation.", "te": "నమూనా డెమో వ్యాసం: భూస్థిర కక్ష్య (35,786 కి.మీ) కమ్యూనికేషన్ ఉపగ్రహాలకు, LEO భూ పరిశీలన ఉపగ్రహాలకు ఉపయోగపడతాయి."}, "isSampleDemo": true}, {"id": "NEWS-07", "date": "2026-12-05", "category": "Economy & Banking", "icon": "🏦", "exams": ["Banking", "UPSC", "APPSC", "TSPSC"], "isTopHeadline": true, "title": {"en": "Sample Brief: Monetary Policy Tools — Repo Rate, Reverse Repo, CRR & Inflation Targeting", "te": "నమూనా వార్త: ద్రవ్య విధాన సాధనాలు — రెపో రేటు, CRR & ద్రవ్యోల్బణ నియంత్రణ"}, "summary": {"en": "How central bank liquidity tools balance price stability and credit growth (mapped to Class 12 Macroeconomics).", "te": "ద్రవ్యోల్బణం మరియు రుణ వృద్ధిని సమతుల్యం చేయడానికి కేంద్ర బ్యాంకు ఉపయోగించే సాధనాలు."}, "fullArticle": {"en": "Sample Demo Article: Cash Reserve Ratio (CRR) requires commercial banks to keep a fraction of deposits with the central bank, whereas Repo Rate is the short-term borrowing rate against eligible securities. Review Class 12 Syllabus Money & Banking.", "te": "నమూనా డెమో వ్యాసం: CRR మరియు రెపో రేటు ద్వారా మార్కెట్‌లో ద్రవ్య లభ్యతను నియంత్రిస్తారు. 12వ తరగతి Syllabus ఆర్థికశాస్త్రం చదవండి."}, "isSampleDemo": true}, {"id": "NEWS-08", "date": "2026-12-05", "category": "Sports", "icon": "🏅", "exams": ["SSC", "RRB", "Banking", "State Police"], "isTopHeadline": true, "title": {"en": "Sample Brief: Major National Sports Honours & Multi-Sport Championships Overview", "te": "నమూనా వార్త: జాతీయ క్రీడా పురస్కారాలు & ప్రధాన క్రీడా పోటీల అవలోకనం"}, "summary": {"en": "Static GK refresher on Major Dhyan Chand Khel Ratna, Arjuna Award, and Olympic/Asian Games categories.", "te": "మేజర్ ధ్యాన్ చంద్ ఖేల్ రత్న, అర్జున అవార్డు మరియు ఒలింపిక్ క్రీడా విభాగాల ప్రాథమిక సమాచారం."}, "fullArticle": {"en": "Sample Demo Article: For SSC and Railway static GK, note the distinction between Major Dhyan Chand Khel Ratna (highest sporting honour), Arjuna Award (consistent performance), and Dronacharya Award (coaching excellence). Verify current year winners from PIB.", "te": "నమూనా డెమో వ్యాసం: ఖేల్ రత్న, అర్జున మరియు ద్రోణాచార్య అవార్డుల మధ్య వ్యత్యాసాన్ని గుర్తుంచుకోండి. తాజా విజేతలను PIB లో తనిఖీ చేయండి."}, "isSampleDemo": true}, {"id": "NEWS-09", "date": "2026-12-05", "category": "Awards & Appointments", "icon": "🎖️", "exams": ["UPSC", "SSC", "Banking"], "isTopHeadline": true, "title": {"en": "Sample Brief: Constitutional & Statutory Bodies — Key Appointment Procedures", "te": "నమూనా వార్త: రాజ్యాంగ & చట్టబద్ధ సంస్థలు — ముఖ్య నియామక ప్రక్రియలు"}, "summary": {"en": "How constitutional heads (CAG, CEC, UPSC Chair, Finance Commission) are appointed under the Constitution of India.", "te": "CAG, ప్రధాన ఎన్నికల కమిషనర్, UPSC చైర్మన్ నియామక నిబంధనల అవలోకనం."}, "fullArticle": {"en": "Sample Demo Article: Distinguish Constitutional bodies (Article 148 CAG, Article 280 Finance Commission, Article 324 Election Commission) from Statutory bodies created by Acts of Parliament. Verify current office-holders via official govt directories.", "te": "నమూనా డెమో వ్యాసం: ఆర్టికల్ 148 (CAG), ఆర్టికల్ 280 (ఆర్థిక సంఘం), ఆర్టికల్ 324 (ఎన్నికల సంఘం) రాజ్యాంగ సంస్థలు."}, "isSampleDemo": true}, {"id": "NEWS-10", "date": "2026-12-05", "category": "Environment & Geography", "icon": "🌿", "exams": ["UPSC", "APPSC", "TSPSC", "CTET"], "isTopHeadline": true, "title": {"en": "Sample Brief: Wetlands Conservation (Ramsar Concept) & Biosphere Reserves in India", "te": "నమూనా వార్త: చిత్తడి నేలల సంరక్షణ (రామ్‌సర్) & భారతదేశ జీవావరణ రిజర్వ్‌లు"}, "summary": {"en": "Ecological functions of wetlands, mangrove buffers, and UNESCO Man & Biosphere framework.", "te": "చిత్తడి నేలలు, మడ అడవులు మరియు జీవావరణ రిజర్వ్‌ల ప్రాముఖ్యత."}, "fullArticle": {"en": "Sample Demo Article: Wetlands act as natural flood buffers, groundwater recharge zones, and biodiversity habitats. Link to Class 7 & Class 11 Geography Environment units. Verify updated Ramsar site counts on moef.gov.in.", "te": "నమూనా డెమో వ్యాసం: చిత్తడి నేలలు వరద నియంత్రణకు మరియు జీవవైవిధ్యానికి కీలకం. తాజా రామ్‌సర్ సైట్ల సంఖ్యను moef.gov.in లో చూడండి."}, "isSampleDemo": true}, {"id": "NEWS-11", "date": "2026-12-04", "category": "Important Days & Events", "icon": "📅", "exams": ["SSC", "RRB", "APPSC", "TSPSC"], "isTopHeadline": false, "title": {"en": "Sample Archive: Constitution Day, National Science Day & World Environment Day Themes", "te": "నమూనా ఆర్కైవ్: రాజ్యాంగ దినోత్సవం, జాతీయ విజ్ఞాన దినోత్సవం & పర్యావరణ దినోత్సవం"}, "summary": {"en": "Static reference of recurring national & international observances frequently asked in objective exams.", "te": "పోటీ పరీక్షలలో తరచుగా అడిగే ముఖ్యమైన జాతీయ, అంతర్జాతీయ దినోత్సవాలు."}, "fullArticle": {"en": "Sample Demo Archive: Nov 26 (Constitution Day — adoption of Constitution in 1949), Feb 28 (National Science Day — Raman Effect), June 5 (World Environment Day). Always verify the current year official UN/Govt theme.", "te": "నమూనా డెమో ఆర్కైవ్: నవంబర్ 26 (రాజ్యాంగ దినోత్సవం), ఫిబ్రవరి 28 (జాతీయ విజ్ఞాన దినోత్సవం), జూన్ 5 (ప్రపంచ పర్యావరణ దినోత్సవం)."}, "isSampleDemo": true}], "mcqs": [{"id": "CAQ-1", "date": "2026-12-05", "prompt": {"en": "Which Article of the Constitution of India provides for the Comptroller and Auditor General (CAG) of India?", "te": "భారత రాజ్యాంగంలోని ఏ ఆర్టికల్ కంప్ట్రోలర్ అండ్ ఆడిటర్ జనరల్ (CAG) గురించి తెలుపుతుంది?"}, "options": [{"en": "Article 148", "te": "ఆర్టికల్ 148"}, {"en": "Article 280", "te": "ఆర్టికల్ 280"}, {"en": "Article 324", "te": "ఆర్టికల్ 324"}, {"en": "Article 356", "te": "ఆర్టికల్ 356"}], "correctIndex": 0, "explanation": {"en": "Article 148 establishes the independent office of the CAG; Article 280 is Finance Commission and Article 324 is Election Commission.", "te": "ఆర్టికల్ 148 CAG ను, ఆర్టికల్ 280 ఆర్థిక సంఘాన్ని, ఆర్టికల్ 324 ఎన్నికల సంఘాన్ని సూచిస్తాయి."}}, {"id": "CAQ-2", "date": "2026-12-05", "prompt": {"en": "Which ratio represents the share of bank deposits that commercial banks must hold with the central bank in liquid cash?", "te": "వాణిజ్య బ్యాంకులు తమ డిపాజిట్లలో కేంద్ర బ్యాంకు వద్ద నగదు రూపంలో ఉంచాల్సిన నిష్పత్తిని ఏమంటారు?"}, "options": [{"en": "Repo Rate", "te": "రెపో రేటు"}, {"en": "Cash Reserve Ratio (CRR)", "te": "నగదు నిల్వ నిష్పత్తి (CRR)"}, {"en": "Fiscal Deficit", "te": "ద్రవ్య లోటు"}, {"en": "Current Account Balance", "te": "కరెంట్ ఖాతా నిల్వ"}], "correctIndex": 1, "explanation": {"en": "CRR (Cash Reserve Ratio) is the mandatory reserve fraction kept with the central bank.", "te": "CRR అనేది వాణిజ్య బ్యాంకులు కేంద్ర బ్యాంకు వద్ద తప్పనిసరిగా ఉంచే నగదు నిష్పత్తి."}}, {"id": "CAQ-3", "date": "2026-12-05", "prompt": {"en": "At approximately what altitude above the Earth's equator do Geostationary satellites orbit?", "te": "భూమధ్యరేఖకు సుమారు ఎంత ఎత్తులో భూస్థిర ఉపగ్రహాలు పరిభ్రమిస్తాయి?"}, "options": [{"en": "400 km", "te": "400 కి.మీ"}, {"en": "2,000 km", "te": "2,000 కి.మీ"}, {"en": "35,786 km", "te": "35,786 కి.మీ"}, {"en": "384,000 km", "te": "384,000 కి.మీ"}], "correctIndex": 2, "explanation": {"en": "Geostationary orbit lies at roughly 35,786 km, matching Earth's 24-hour rotational period.", "te": "భూస్థిర కక్ష్య సుమారు 35,786 కి.మీ ఎత్తులో ఉంటుంది."}}]};
 }

 function loadData() {
 if (CACHE) return Promise.resolve(CACHE);
 if (global.location.protocol === 'file:') {
 CACHE = fallbackBundle();
 return Promise.resolve(CACHE);
 }
 return fetch(CP.router.getBasePath() + 'data/daily-newspaper.json')
 .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
 .then(function (d) { CACHE = d; return d; })
 .catch(function () { CACHE = fallbackBundle(); return CACHE; });
 }

 function getCachedData() {
 return CACHE || fallbackBundle();
 }

 function initPage() {
 var root = global.document.getElementById('newspaper-root');
 if (!root) return;

 var fRegion = 'all';
 var fDate = '';
 var fCat = '';
 var fExam = '';
 var fSearch = '';

 function isApArticle(a) {
 return a.region === 'andhra-pradesh' || String(a.category || '').indexOf('Andhra Pradesh') !== -1;
 }

 function isAllIndiaArticle(a) {
 return a.region === 'all-india' || (!isApArticle(a) && String(a.category || '').indexOf('Telangana') === -1);
 }

 function render() {
 var data = getCachedData();
 var articles = data.articles || [];
 var newspapers = (data.newspapers && data.newspapers.length) ? data.newspapers : fallbackNewspapers();
 var act = CP.storage.getActivity();
 var saved = act.savedNews || [];
 var revised = act.revisedNews || [];
 var readPapers = CP.storage.getItem('cp_read_newspapers_v1', []);
 var esc = CP.storage.escapeHtml;
 var pick = CP.lang.pick;

 var dates = [];
 var cats = [];
 articles.forEach(function (a) {
 if (dates.indexOf(a.date) === -1) dates.push(a.date);
 if (cats.indexOf(a.category) === -1) cats.push(a.category);
 });

 var top10 = articles.filter(function (a) { return a.isTopHeadline; }).slice(0, 10);

 var filtered = articles.filter(function (a) {
 if (fRegion === 'andhra-pradesh' && !isApArticle(a)) return false;
 if (fRegion === 'all-india' && !isAllIndiaArticle(a)) return false;
 if (fDate && a.date !== fDate) return false;
 if (fCat && a.category !== fCat) return false;
 if (fExam && (a.exams || []).indexOf(fExam) === -1) return false;
 if (fSearch) {
 var hay = (pick(a.title) + ' ' + pick(a.summary) + ' ' + a.category).toLowerCase();
 if (hay.indexOf(fSearch.toLowerCase()) === -1) return false;
 }
 return true;
 });

 var apPapers = newspapers.filter(function (n) { return n.region === 'andhra-pradesh'; });
 var indiaPapers = newspapers.filter(function (n) { return n.region === 'all-india'; });

 function renderPaperCards(list) {
 return list.map(function (np) {
 var isRead = readPapers.indexOf(np.id) !== -1;
 return (
 '<article class="news-card" id="np-dir-' + esc(np.id) + '">' +
 ' <div>' +
 ' <div class="card-header">' +
 ' <span class="badge ' + (np.region === 'andhra-pradesh' ? 'badge-gold' : 'badge-purple') + '">' + (np.region === 'andhra-pradesh' ? '🌾 Andhra Pradesh' : '🇮🇳 All India') + '</span>' +
 ' <span class="badge badge-navy">' + esc(np.language) + '</span>' +
 ' </div>' +
 ' <h3 class="card-title">' + esc(pick(np.name)) + '</h3>' +
 ' <p class="card-muted" style="margin:6px 0 8px;">' + esc(pick(np.description)) + '</p>' +
 ' <div style="font-size:0.78rem;color:var(--cp-text-500);margin-bottom:8px;"><strong>Editions:</strong> ' + esc(np.editions) + '</div>' +
 ' <div style="display:flex;gap:4px;flex-wrap:wrap;">' +
 (np.focus || []).map(function (f) { return '<span class="badge badge-info">' + esc(f) + '</span>'; }).join('') +
 ' </div>' +
 ' </div>' +
 ' <div class="no-print" style="display:flex;gap:6px;flex-wrap:wrap;padding-top:10px;border-top:1px solid var(--cp-border);">' +
 ' <a class="btn btn-sm btn-primary" href="' + esc(np.portalUrl) + '" target="_blank" rel="noopener noreferrer">Read Online ↗</a>' +
 (np.epaperUrl ? ' <a class="btn btn-sm btn-secondary" href="' + esc(np.epaperUrl) + '" target="_blank" rel="noopener noreferrer">Official E-Paper ↗</a>' : '') +
 ' <button type="button" class="btn btn-sm ' + (isRead ? 'btn-success' : 'btn-outline') + '" data-np-paper-read="' + esc(np.id) + '">' + (isRead ? '✓ Read Today' : 'Mark Read') + '</button>' +
 ' </div>' +
 '</article>'
 );
 }).join('');
 }

 var directoryHtml = '';
 if (fRegion === 'all' || fRegion === 'andhra-pradesh') {
 directoryHtml +=
 '<section class="card" id="np-ap-directory">' +
 ' <div class="card-header">' +
 ' <div><span class="badge badge-gold">State Editions</span><h2 class="card-title" style="margin-top:6px;">🌾 Andhra Pradesh Daily Newspapers (' + apPapers.length + ')</h2></div>' +
 ' </div>' +
 ' <div class="news-grid">' + renderPaperCards(apPapers) + '</div>' +
 '</section>';
 }
 if (fRegion === 'all' || fRegion === 'all-india') {
 directoryHtml +=
 '<section class="card" id="np-india-directory">' +
 ' <div class="card-header">' +
 ' <div><span class="badge badge-purple">National Editions</span><h2 class="card-title" style="margin-top:6px;">🇮🇳 All India Daily Newspapers (' + indiaPapers.length + ')</h2></div>' +
 ' </div>' +
 ' <div class="news-grid">' + renderPaperCards(indiaPapers) + '</div>' +
 '</section>';
 }

 var regionBar =
 '<div class="tabs no-print" style="margin-bottom:4px;">' +
 ' <button type="button" class="tab-btn ' + (fRegion === 'all' ? 'active' : '') + '" data-np-region="all">All Editions (' + newspapers.length + ' Papers)</button>' +
 ' <button type="button" class="tab-btn ' + (fRegion === 'andhra-pradesh' ? 'active' : '') + '" data-np-region="andhra-pradesh">🌾 Andhra Pradesh Newspapers (' + apPapers.length + ')</button>' +
 ' <button type="button" class="tab-btn ' + (fRegion === 'all-india' ? 'active' : '') + '" data-np-region="all-india">🇮🇳 All India Newspapers (' + indiaPapers.length + ')</button>' +
 '</div>';

 var body =
 regionBar +
 directoryHtml +
 '<div class="headline-ticker">' +
 ' <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
 ' <h3 class="card-title">🗞️ Today\'s Top 10 Headlines (Sample Demo Edition)</h3>' +
 ' <span class="badge badge-gold">Sample Data • Not Live News</span>' +
 ' </div>' +
 ' <ol class="headline-list">' +
 top10.map(function (h) {
 return '<li><a href="#art-' + esc(h.id) + '" data-np-read="' + esc(h.id) + '">' + esc(h.icon) + ' ' + esc(pick(h.title)) + '</a></li>';
 }).join('') +
 ' </ol>' +
 '</div>' +

 '<div class="filter-bar no-print">' +
 ' <div class="form-group"><label class="form-label" for="np-date">Date Archive</label><select id="np-date" class="form-control"><option value="">All Dates</option>' +
 dates.map(function (d) { return '<option value="' + esc(d) + '" ' + (fDate === d ? 'selected' : '') + '>' + esc(d) + '</option>'; }).join('') +
 ' </select></div>' +
 ' <div class="form-group"><label class="form-label" for="np-cat">Category (12)</label><select id="np-cat" class="form-control"><option value="">All Categories</option>' +
 cats.map(function (c) { return '<option value="' + esc(c) + '" ' + (fCat === c ? 'selected' : '') + '>' + esc(c) + '</option>'; }).join('') +
 ' </select></div>' +
 ' <div class="form-group"><label class="form-label" for="np-exam">Target Exam</label><select id="np-exam" class="form-control"><option value="">All Exams</option>' +
 ['UPSC', 'SSC', 'Banking', 'APPSC', 'TSPSC', 'RRB'].map(function (e) { return '<option value="' + e + '" ' + (fExam === e ? 'selected' : '') + '>' + e + '</option>'; }).join('') +
 ' </select></div>' +
 ' <div class="form-group"><label class="form-label" for="np-search">Search Keyword</label><input id="np-search" class="form-control" value="' + esc(fSearch) + '" placeholder="Search news..."></div>' +
 '</div>' +

 '<div class="news-grid">' +
 (filtered.length
 ? filtered.map(function (a) {
 var isSaved = saved.indexOf(a.id) !== -1;
 var isRev = revised.indexOf(a.id) !== -1;
 return (
 '<article class="news-card" id="art-' + esc(a.id) + '">' +
 ' <div>' +
 ' <div class="card-header">' +
 ' <span class="badge badge-purple">' + esc(a.icon) + ' ' + esc(a.category) + '</span>' +
 ' <span class="badge badge-navy">' + esc(a.date) + '</span>' +
 ' </div>' +
 ' <h3 class="card-title">' + esc(pick(a.title)) + '</h3>' +
 ' <p class="card-muted" style="margin:8px 0;">' + esc(pick(a.summary)) + '</p>' +
 ' <div style="display:flex;gap:4px;flex-wrap:wrap;">' +
 (a.exams || []).map(function (ex) { return '<span class="badge badge-gold">' + esc(ex) + '</span>'; }).join('') +
 ' </div>' +
 ' </div>' +
 ' <div class="no-print" style="display:flex;gap:6px;flex-wrap:wrap;padding-top:10px;border-top:1px solid var(--cp-border);">' +
 ' <button type="button" class="btn btn-sm btn-primary" data-np-read="' + esc(a.id) + '">Read Full Article</button>' +
 ' <button type="button" class="btn btn-sm ' + (isSaved ? 'btn-gold' : 'btn-outline') + '" data-np-save="' + esc(a.id) + '">' + (isSaved ? '🔖 Saved' : 'Bookmark') + '</button>' +
 ' <button type="button" class="btn btn-sm ' + (isRev ? 'btn-success' : 'btn-outline') + '" data-np-rev="' + esc(a.id) + '">' + (isRev ? '✓ Revised' : 'Revise') + '</button>' +
 ' <button type="button" class="btn btn-sm btn-ghost" data-np-share="' + esc(a.id) + '">Share</button>' +
 ' </div>' +
 '</article>'
 );
 }).join('')
 : '<div class="empty-state" style="grid-column:1/-1"><h3>No News Articles Match</h3><p>Try adjusting your date, category, or keyword filters.</p></div>') +
 '</div>';

 root.innerHTML =
 '<div class="news-masthead">' +
 ' <div>' +
 ' <span class="badge badge-gold">Sample Demo Edition • English &amp; తెలుగు</span>' +
 ' <h1 style="margin-top:6px;">Daily Newspaper &amp; Current Affairs</h1>' +
 ' <p style="margin:0;opacity:0.9;">Exam-oriented national, international, AP &amp; Telangana briefs, schemes, science, economy, and daily editions.</p>' +
 ' </div>' +
 ' <div class="no-print" style="display:flex;gap:8px;flex-wrap:wrap;">' +
 ' <button type="button" class="btn btn-gold" id="np-pdf-btn">📄 Download / Print PDF Digest</button>' +
 ' </div>' +
 '</div>' +
 '<div class="notice-banner info">' + esc(pick(data.demoNotice || { en: 'Sample demo data.', te: 'నమూనా డెమో డేటా.' })) + '</div>' +
 body;

 root.querySelectorAll('[data-np-region]').forEach(function (b) {
 b.addEventListener('click', function () { fRegion = b.getAttribute('data-np-region'); render(); });
 });

 root.querySelectorAll('[data-np-paper-read]').forEach(function (b) {
 b.addEventListener('click', function () {
 var npId = b.getAttribute('data-np-paper-read');
 var list = CP.storage.getItem('cp_read_newspapers_v1', []);
 var idx = list.indexOf(npId);
 if (idx === -1) list.push(npId);
 else list.splice(idx, 1);
 CP.storage.setItem('cp_read_newspapers_v1', list);
 CP.storage.logActivity('news', 'Marked daily newspaper read: ' + npId);
 render();
 });
 });

 global.document.getElementById('np-pdf-btn').addEventListener('click', function () {
 CP.ui.toast('Opening print/PDF view for your Daily Current Affairs digest...', 'info');
 global.print();
 });

 var dEl = global.document.getElementById('np-date');
 if (dEl) dEl.addEventListener('change', function () { fDate = dEl.value; render(); });
 var cEl = global.document.getElementById('np-cat');
 if (cEl) cEl.addEventListener('change', function () { fCat = cEl.value; render(); });
 var eEl = global.document.getElementById('np-exam');
 if (eEl) eEl.addEventListener('change', function () { fExam = eEl.value; render(); });
 var sEl = global.document.getElementById('np-search');
 if (sEl) sEl.addEventListener('input', function () { fSearch = sEl.value; render(); });

 root.querySelectorAll('[data-np-read]').forEach(function (b) {
 b.addEventListener('click', function (ev) {
 ev.preventDefault();
 var art = articles.find(function (x) { return x.id === b.getAttribute('data-np-read'); });
 if (!art) return;
 CP.ui.openModal({
 title: pick(art.title),
 bodyHtml:
 '<p><span class="badge badge-purple">' + esc(art.category) + '</span> <span class="badge badge-navy">' + esc(art.date) + '</span> <span class="badge badge-gold">Sample Demo</span></p>' +
 '<p style="line-height:1.65;">' + esc(pick(art.fullArticle)) + '</p>' +
 '<p class="card-muted"><strong>Relevant Exams:</strong> ' + esc((art.exams || []).join(', ')) + '</p>',
 actions: [{ label: 'Close', cls: 'btn-primary', onClick: CP.ui.closeModal }]
 });
 });
 });

 root.querySelectorAll('[data-np-save]').forEach(function (b) {
 b.addEventListener('click', function () {
 var id = b.getAttribute('data-np-save');
 var a = CP.storage.getActivity();
 var idx = a.savedNews.indexOf(id);
 if (idx === -1) a.savedNews.push(id);
 else a.savedNews.splice(idx, 1);
 CP.storage.saveActivity(a);
 CP.storage.logActivity('news', 'Updated saved news bookmark');
 render();
 });
 });

 root.querySelectorAll('[data-np-rev]').forEach(function (b) {
 b.addEventListener('click', function () {
 var id = b.getAttribute('data-np-rev');
 var a = CP.storage.getActivity();
 var idx = a.revisedNews.indexOf(id);
 if (idx === -1) a.revisedNews.push(id);
 else a.revisedNews.splice(idx, 1);
 CP.storage.saveActivity(a);
 CP.storage.logActivity('news', 'Revised current affairs brief');
 render();
 });
 });

 root.querySelectorAll('[data-np-share]').forEach(function (b) {
 b.addEventListener('click', function () {
 var art = articles.find(function (x) { return x.id === b.getAttribute('data-np-share'); });
 if (!art) return;
 var text = pick(art.title) + ' — ' + pick(art.summary);
 if (global.navigator && global.navigator.share) {
 global.navigator.share({ title: pick(art.title), text: text }).catch(function () {});
 } else if (global.navigator && global.navigator.clipboard) {
 global.navigator.clipboard.writeText(text).then(function () {
 CP.ui.toast('News summary copied to clipboard!', 'success');
 });
 } else {
 CP.ui.toast('Share text ready: ' + text.slice(0, 60) + '...', 'info');
 }
 });
 });
 }

 loadData().then(function () {
 render();
 global.addEventListener('cp:language-changed', render);
 });
 }

 CP.newspaper = {
 apiAdapter: apiAdapter,
 loadData: loadData,
 getCachedData: getCachedData,
 initPage: initPage
 };
})(window);
