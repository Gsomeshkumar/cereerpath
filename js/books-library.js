/* Career Path - Complete All India Books Library Controller (Frontend Only, English & Telugu) */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});
  var FAV_KEY = 'cp_books_favs_v1';
  var RECENT_KEY = 'cp_books_recent_v1';
  var BOOKS_CACHE = null;

  var ALL_BOARDS = [
    'NCERT',
    'CBSE',
    'ICSE',
    'Andhra Pradesh State Board',
    'Telangana State Board',
    'Other Indian State Boards'
  ];

  var ALL_SUBJECTS = [
    'Mathematics',
    'Science',
    'Physics',
    'Chemistry',
    'Biology',
    'English',
    'Telugu',
    'Hindi',
    'Social Studies',
    'History',
    'Geography',
    'Political Science',
    'Economics',
    'Computer Science',
    'Environmental Studies',
    'Sanskrit'
  ];

  var SCHOOL_STAGES = [
    'Primary Education (Classes 1–5)',
    'Upper Primary (Classes 6–8)',
    'Secondary Education (Classes 9–10)',
    'Intermediate / Senior Secondary (Classes 11–12)'
  ];

  var HIGHER_STAGES = [
    'Intermediate 1st and 2nd Year',
    'Degree',
    'B.Tech',
    'B.Sc',
    'B.Com',
    'BA',
    'BBA',
    'BCA',
    'MCA',
    'MBA',
    'M.Sc',
    'MA',
    'M.Com',
    'Engineering',
    'Medical',
    'Diploma'
  ];

  var COMP_CATEGORIES = [
    'UPSC',
    'APPSC',
    'TSPSC',
    'SSC',
    'RRB',
    'Banking',
    'IBPS',
    'SBI',
    'NDA',
    'CDS',
    'NEET',
    'JEE',
    'GATE',
    'CTET',
    'AP TET',
    'DSC',
    'Police Exams',
    'Group 1',
    'Group 2',
    'Group 3',
    'Group 4'
  ];

  function getFallbackBooks() {
    return [
  {
    "id": "ab-sch-1-math",
    "section": "school",
    "stage": "Primary Education (Classes 1–5)",
    "classLevel": "Class 1",
    "classNum": 1,
    "board": "NCERT",
    "subject": "Mathematics",
    "examCategories": [],
    "title": {
      "en": "Joyful Mathematics — Class 1",
      "te": "ఆనంద గణితం — 1వ తరగతి"
    },
    "author": {
      "en": "NCERT Textbook Editorial Board",
      "te": "NCERT పాఠ్యపుస్తక మండలి"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 136,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Foundational pre-number concepts, counting 1–100, shapes, and playful single-digit addition.",
      "te": "1–100 సంఖ్యలు, ఆకారాలు మరియు సరళమైన కూడిక-తీసివేతల ప్రాథమిక గణిత పుస్తకం."
    },
    "chapters": [
      "Shapes & Spatial Sense",
      "Numbers 1 to 20",
      "Addition & Subtraction Up to 99",
      "Patterns & Measurement"
    ],
    "colors": [
      "#0F172A",
      "#1E3A8A"
    ],
    "icon": "🔢"
  },
  {
    "id": "ab-sch-2-eng",
    "section": "school",
    "stage": "Primary Education (Classes 1–5)",
    "classLevel": "Class 2",
    "classNum": 2,
    "board": "CBSE",
    "subject": "English",
    "examCategories": [],
    "title": {
      "en": "Mridang English Reader — Class 2",
      "te": "మృదంగ్ ఇంగ్లీష్ రీడర్ — 2వ తరగతి"
    },
    "author": {
      "en": "CBSE / NCERT Curriculum Committee",
      "te": "CBSE / NCERT కమిటీ"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 128,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://epathshala.nic.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Picture stories, phonics blends, sight words, plurals, and everyday conversational English.",
      "te": "చిత్ర కథలు, ఫోనిక్స్, ఏకవచనం-బహువచనం మరియు ప్రాథమిక ఆంగ్ల సంభాషణ."
    },
    "chapters": [
      "My Bicycle & Family",
      "Phonics & Action Words",
      "Opposite Words & Plurals",
      "Short Moral Poems"
    ],
    "colors": [
      "#1E3A8A",
      "#2563EB"
    ],
    "icon": "🔤"
  },
  {
    "id": "ab-sch-3-tel",
    "section": "school",
    "stage": "Primary Education (Classes 1–5)",
    "classLevel": "Class 3",
    "classNum": 3,
    "board": "Andhra Pradesh State Board",
    "subject": "Telugu",
    "examCategories": [
      "AP TET",
      "DSC"
    ],
    "title": {
      "en": "తెలుగు తోట (Telugu Vachakam) — Class 3",
      "te": "తెలుగు తోట — 3వ తరగతి వాచకం"
    },
    "author": {
      "en": "AP SCERT Textbook Panel",
      "te": "AP SCERT పాఠ్యపుస్తక బృందం"
    },
    "language": "Telugu",
    "medium": "Telugu",
    "academicYear": "2025-26",
    "pages": 144,
    "popular": false,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://scert.ap.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "తెలుగు గేయాలు, ఒత్తులు, ద్విత్వాక్షరాలు, నీతి కథలు మరియు పఠనాభ్యాసాలు.",
      "te": "తెలుగు గేయాలు, ఒత్తులు, ద్విత్వాక్షరాలు, నీతి కథలు మరియు పఠనాభ్యాసాలు."
    },
    "chapters": [
      "తెలుగు తల్లి గేయం",
      "ఒత్తులు & ద్విత్వాక్షరాలు",
      "మర్యాద రామన్న కథలు",
      "వ్యాకరణ పరిచయం"
    ],
    "colors": [
      "#065F46",
      "#059669"
    ],
    "icon": "📜"
  },
  {
    "id": "ab-sch-4-evs",
    "section": "school",
    "stage": "Primary Education (Classes 1–5)",
    "classLevel": "Class 4",
    "classNum": 4,
    "board": "Telangana State Board",
    "subject": "Environmental Studies",
    "examCategories": [
      "AP TET",
      "DSC"
    ],
    "title": {
      "en": "We & Our Environment (EVS) — Class 4",
      "te": "మనం - మన పరిసరాలు — 4వ తరగతి"
    },
    "author": {
      "en": "TS SCERT Editorial Board",
      "te": "TS SCERT బృందం"
    },
    "language": "Telugu",
    "medium": "Bilingual (EN / TE)",
    "academicYear": "2025-26",
    "pages": 152,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://scert.telangana.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Plants, animal habitats, clean drinking water, food journey from farm to plate, and local maps.",
      "te": "మొక్కలు, జంతువుల ఆవాసాలు, శుభ్రమైన నీరు, ఆహార ఉత్పత్తి మరియు దిక్కుల అవగాహన."
    },
    "chapters": [
      "Family & Occupations",
      "Plants Around Us",
      "Water Cycle & Hygiene",
      "Our Village & Maps"
    ],
    "colors": [
      "#0F766E",
      "#134E4A"
    ],
    "icon": "🌿"
  },
  {
    "id": "ab-sch-5-hi",
    "section": "school",
    "stage": "Primary Education (Classes 1–5)",
    "classLevel": "Class 5",
    "classNum": 5,
    "board": "NCERT",
    "subject": "Hindi",
    "examCategories": [],
    "title": {
      "en": "Rimjhim / Veena Hindi — Class 5",
      "te": "రిమ్‌ఝిమ్ హిందీ — 5వ తరగతి"
    },
    "author": {
      "en": "NCERT Hindi Language Wing",
      "te": "NCERT హిందీ విభాగం"
    },
    "language": "Hindi",
    "medium": "Hindi",
    "academicYear": "2025-26",
    "pages": 160,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Stories, poems, grammar fundamentals, idioms, and comprehension passages for Class 5.",
      "te": "కథలు, కవితలు, హిందీ వ్యాకరణం మరియు పఠన నైపుణ్యాల ప్రాథమిక పుస్తకం."
    },
    "chapters": [
      "Fasal ke Tyohar",
      "Idgah & Humorous Tales",
      "Sangya, Sarvanam & Visheshan",
      "Patra Lekhan"
    ],
    "colors": [
      "#9A3412",
      "#EA580C"
    ],
    "icon": "📕"
  },
  {
    "id": "ab-sch-5-math",
    "section": "school",
    "stage": "Primary Education (Classes 1–5)",
    "classLevel": "Class 5",
    "classNum": 5,
    "board": "ICSE",
    "subject": "Mathematics",
    "examCategories": [
      "NDA"
    ],
    "title": {
      "en": "Primary Foundation Maths (Fractions & Angles) — Class 5",
      "te": "ప్రాథమిక గణితం — 5వ తరగతి (ICSE)"
    },
    "author": {
      "en": "CISCE Primary Maths Authors",
      "te": "CISCE గణిత బృందం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 188,
    "popular": true,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://cisce.org",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Decimals, factors & multiples, acute/right/obtuse angles, perimeter, and area puzzles.",
      "te": "దశాంశాలు, కారణాంకాలు, కోణాల రకాలు మరియు చుట్టుకొలత సమస్యలు."
    },
    "chapters": [
      "Shapes & Angles",
      "Factors & Multiples",
      "Decimals & Percentages",
      "Area & Volume"
    ],
    "colors": [
      "#172033",
      "#334155"
    ],
    "icon": "📐"
  },
  {
    "id": "ab-sch-6-sci",
    "section": "school",
    "stage": "Upper Primary (Classes 6–8)",
    "classLevel": "Class 6",
    "classNum": 6,
    "board": "NCERT",
    "subject": "Science",
    "examCategories": [
      "CTET",
      "SSC"
    ],
    "title": {
      "en": "Curiosity Science — Class 6",
      "te": "క్యూరియాసిటీ విజ్ఞాన శాస్త్రం — 6వ తరగతి"
    },
    "author": {
      "en": "NCERT Science Department",
      "te": "NCERT సైన్స్ విభాగం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 192,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Components of food, starch/protein tests, separation of mixtures, magnets, and habitats.",
      "te": "ఆహార పోషకాలు, అయస్కాంతాలు, పదార్థాల వేర్పాటు మరియు ఆవాసాల విజ్ఞానం."
    },
    "chapters": [
      "Components of Food",
      "Sorting Materials",
      "Magnets & Fun Experiments",
      "Living Organisms & Habitats"
    ],
    "colors": [
      "#0369A1",
      "#0C4A6E"
    ],
    "icon": "🔬"
  },
  {
    "id": "ab-sch-6-san",
    "section": "school",
    "stage": "Upper Primary (Classes 6–8)",
    "classLevel": "Class 6",
    "classNum": 6,
    "board": "CBSE",
    "subject": "Sanskrit",
    "examCategories": [
      "CTET"
    ],
    "title": {
      "en": "Ruchira Prathamo Bhagah (Sanskrit) — Class 6",
      "te": "రుచిరా ప్రథమ భాగః (సంస్కృతం) — 6వ తరగతి"
    },
    "author": {
      "en": "NCERT Sanskrit Cell",
      "te": "NCERT సంస్కృత విభాగం"
    },
    "language": "Sanskrit",
    "medium": "Sanskrit",
    "academicYear": "2025-26",
    "pages": 112,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Introductory Sanskrit grammar, Shabdaparichayah, Dhatu Roop, Subhashitani, and simple sentences.",
      "te": "సంస్కృత శబ్ద పరిచయం, ధాతు రూపాలు, సుభాషితాలు మరియు సరళ వాక్య నిర్మాణం."
    },
    "chapters": [
      "Shabdaparichayah I–III",
      "Kridapradhanam & Vrikshah",
      "Subhashitani Slokas",
      "Samkhyagyanam (Numbers)"
    ],
    "colors": [
      "#B45309",
      "#78350F"
    ],
    "icon": "🕉️"
  },
  {
    "id": "ab-sch-7-soc",
    "section": "school",
    "stage": "Upper Primary (Classes 6–8)",
    "classLevel": "Class 7",
    "classNum": 7,
    "board": "Andhra Pradesh State Board",
    "subject": "Social Studies",
    "examCategories": [
      "APPSC",
      "AP TET",
      "DSC"
    ],
    "title": {
      "en": "Our Pasts & Environment (Social Studies) — Class 7",
      "te": "సాంఘిక శాస్త్రం — 7వ తరగతి (AP)"
    },
    "author": {
      "en": "AP SCERT Social Wing",
      "te": "AP SCERT సాంఘిక విభాగం"
    },
    "language": "Telugu",
    "medium": "Bilingual (EN / TE)",
    "academicYear": "2025-26",
    "pages": 210,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://scert.ap.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Domains of environment, Kakatiya & Vijayanagara heritage, atmosphere layers, and equality in democracy.",
      "te": "పర్యావరణ ఆవరణలు, కాకతీయ-విజయనగర చరిత్ర, వాతావరణ పొరలు మరియు ప్రజాస్వామ్యం."
    },
    "chapters": [
      "Environment & Biosphere",
      "Kakatiya & Vijayanagara Kingdoms",
      "Air & Weather Phenomena",
      "State Legislature & Health"
    ],
    "colors": [
      "#15803D",
      "#14532D"
    ],
    "icon": "🗺️"
  },
  {
    "id": "ab-sch-8-math",
    "section": "school",
    "stage": "Upper Primary (Classes 6–8)",
    "classLevel": "Class 8",
    "classNum": 8,
    "board": "Telangana State Board",
    "subject": "Mathematics",
    "examCategories": [
      "SSC",
      "RRB"
    ],
    "title": {
      "en": "Mathematics Class 8 (Exponents & Mensuration)",
      "te": "గణితం — 8వ తరగతి (TS SCERT)"
    },
    "author": {
      "en": "TS SCERT Maths Panel",
      "te": "TS SCERT గణిత మండలి"
    },
    "language": "Telugu",
    "medium": "Bilingual (EN / TE)",
    "academicYear": "2025-26",
    "pages": 264,
    "popular": false,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://scert.telangana.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Linear equations, rational numbers, laws of exponents, percentages, discounts, and mensuration.",
      "te": "రేఖీయ సమీకరణాలు, ఘాతాలు, శాతాలు, లాభనష్టాలు మరియు క్షేత్రమితి."
    },
    "chapters": [
      "Rational Numbers",
      "Linear Equations",
      "Exponents & Powers",
      "Comparing Quantities (CI & Tax)"
    ],
    "colors": [
      "#1E40AF",
      "#1E3A8A"
    ],
    "icon": "🧮"
  },
  {
    "id": "ab-sch-8-cs",
    "section": "school",
    "stage": "Upper Primary (Classes 6–8)",
    "classLevel": "Class 8",
    "classNum": 8,
    "board": "ICSE",
    "subject": "Computer Science",
    "examCategories": [],
    "title": {
      "en": "Foundations of Coding, Spreadsheets & Cyber Safety — Class 8",
      "te": "కంప్యూటర్ సైన్స్ — 8వ తరగతి"
    },
    "author": {
      "en": "CISCE Computer Studies Team",
      "te": "CISCE కంప్యూటర్ బృందం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 176,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://cisce.org",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Algorithms, flowcharts, HTML5 basics, spreadsheets, and ethical digital citizenship.",
      "te": "అల్గారిథమ్‌లు, ఫ్లోచార్ట్‌లు, HTML5 ప్రాథమికాలు మరియు సైబర్ భద్రత."
    },
    "chapters": [
      "Operating Systems & GUI",
      "Algorithms & Logic",
      "HTML5 & CSS Foundations",
      "Cyber Ethics & Safety"
    ],
    "colors": [
      "#4C1D95",
      "#6D28D9"
    ],
    "icon": "💻"
  },
  {
    "id": "ab-sch-9-san",
    "section": "school",
    "stage": "Secondary Education (Classes 9–10)",
    "classLevel": "Class 9",
    "classNum": 9,
    "board": "NCERT",
    "subject": "Sanskrit",
    "examCategories": [],
    "title": {
      "en": "Shemushi Prathamo Bhagah (Sanskrit) — Class 9",
      "te": "శేముషి ప్రథమ భాగః (సంస్కృతం) — 9వ తరగతి"
    },
    "author": {
      "en": "NCERT Sanskrit Dept",
      "te": "NCERT సంస్కృత విభాగం"
    },
    "language": "Sanskrit",
    "medium": "Sanskrit",
    "academicYear": "2025-26",
    "pages": 124,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Classical Sanskrit prose, Panchatantra fables, Sandhi rules, Pratyaya, and Sukti verses.",
      "te": "పంచతంత్ర కథలు, సంస్కృత సంధులు, ప్రత్యయాలు మరియు సుభాషితాలు."
    },
    "chapters": [
      "Bharativasantigitih",
      "Swarnakakah & Kalpataru",
      "Suktimauktikam",
      "Sandhi & Samasa Grammar"
    ],
    "colors": [
      "#92400E",
      "#D97706"
    ],
    "icon": "📜"
  },
  {
    "id": "ab-sch-9-geo",
    "section": "school",
    "stage": "Secondary Education (Classes 9–10)",
    "classLevel": "Class 9",
    "classNum": 9,
    "board": "CBSE",
    "subject": "Geography",
    "examCategories": [
      "UPSC",
      "APPSC",
      "TSPSC"
    ],
    "title": {
      "en": "Contemporary India I (Geography) — Class 9",
      "te": "సమకాలీన భారతం I (భూగోళ శాస్త్రం) — 9వ తరగతి"
    },
    "author": {
      "en": "NCERT Geography Board",
      "te": "NCERT భూగోళ విభాగం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 140,
    "popular": true,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "India's size & 82°30'E meridian, Tropic of Cancer, Himalayas, peninsular rivers, and monsoon.",
      "te": "భారతదేశ విస్తీర్ణం, 82°30' తూర్పు రేఖాంశం, కర్కట రేఖ, నదులు మరియు రుతుపవనాలు."
    },
    "chapters": [
      "India: Size and Location",
      "Physical Features of India",
      "Drainage Basins (Godavari/Ganga)",
      "Climate & Monsoon Mechanism"
    ],
    "colors": [
      "#0E7490",
      "#164E63"
    ],
    "icon": "🌏"
  },
  {
    "id": "ab-sch-10-sci",
    "section": "school",
    "stage": "Secondary Education (Classes 9–10)",
    "classLevel": "Class 10",
    "classNum": 10,
    "board": "NCERT",
    "subject": "Science",
    "examCategories": [
      "SSC",
      "RRB",
      "NEET",
      "JEE",
      "DSC"
    ],
    "title": {
      "en": "Science (Physics, Chemistry & Biology) — Class 10",
      "te": "విజ్ఞాన శాస్త్రం — 10వ తరగతి"
    },
    "author": {
      "en": "NCERT Class 10 Science Panel",
      "te": "NCERT 10వ తరగతి సైన్స్ బృందం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 296,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Chemical reactions, acids/bases/pH, life processes, electricity (Ohm's Law), light optics, and heredity.",
      "te": "రసాయన చర్యలు, ఆమ్లాలు-క్షారాలు, జీవక్రియలు, విద్యుత్ (ఓమ్ నియమం) మరియు దృశాశాస్త్రం."
    },
    "chapters": [
      "Acids, Bases & Salts (pH)",
      "Life Processes & Control",
      "Light: Reflection & Refraction",
      "Electricity & Magnetic Effects"
    ],
    "colors": [
      "#0F172A",
      "#1E40AF"
    ],
    "icon": "⚗️"
  },
  {
    "id": "ab-sch-10-math",
    "section": "school",
    "stage": "Secondary Education (Classes 9–10)",
    "classLevel": "Class 10",
    "classNum": 10,
    "board": "Andhra Pradesh State Board",
    "subject": "Mathematics",
    "examCategories": [
      "SSC",
      "Banking",
      "DSC"
    ],
    "title": {
      "en": "Mathematics Class 10 (Quadratics, AP & Trigonometry)",
      "te": "గణితం — 10వ తరగతి (AP SCERT)"
    },
    "author": {
      "en": "AP SCERT Secondary Board",
      "te": "AP SCERT గణిత బృందం"
    },
    "language": "Telugu",
    "medium": "Bilingual (EN / TE)",
    "academicYear": "2025-26",
    "pages": 340,
    "popular": true,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://scert.ap.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Real numbers, quadratic discriminant, arithmetic progressions, coordinate geometry, and trigonometry.",
      "te": "వాస్తవ సంఖ్యలు, వర్గ సమీకరణాలు, అంకశ్రేఢులు, నిరూపక రేఖాగణితం మరియు త్రికోణమితి."
    },
    "chapters": [
      "Polynomials & Quadratics",
      "Arithmetic Progressions",
      "Coordinate Geometry",
      "Trigonometry & Mensuration"
    ],
    "colors": [
      "#1E3A8A",
      "#0F172A"
    ],
    "icon": "📈"
  },
  {
    "id": "ab-sch-10-soc",
    "section": "school",
    "stage": "Secondary Education (Classes 9–10)",
    "classLevel": "Class 10",
    "classNum": 10,
    "board": "Other Indian State Boards",
    "subject": "Social Studies",
    "examCategories": [
      "UPSC",
      "SSC",
      "Police Exams"
    ],
    "title": {
      "en": "History, Geography, Democratic Politics & Economics — Class 10",
      "te": "చరిత్ర, భూగోళం, పౌర & అర్థశాస్త్రం — 10వ తరగతి"
    },
    "author": {
      "en": "National & State SCERT Synthesis",
      "te": "జాతీయ & రాష్ట్ర SCERT బృందం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 280,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://diksha.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Nationalism in India, federalism (73rd Amendment), economic sectors, and resource planning.",
      "te": "భారత జాతీయవాదం, ఫెడరలిజం (73వ సవరణ) మరియు ఆర్థిక రంగాలు."
    },
    "chapters": [
      "Nationalism in India (1919–1947)",
      "Federalism & Power Sharing",
      "Sectors of Indian Economy",
      "Globalisation & Consumer Rights"
    ],
    "colors": [
      "#7C2D12",
      "#B45309"
    ],
    "icon": "🏛️"
  },
  {
    "id": "ab-sch-11-phy",
    "section": "school",
    "stage": "Intermediate / Senior Secondary (Classes 11–12)",
    "classLevel": "Class 11",
    "classNum": 11,
    "board": "NCERT",
    "subject": "Physics",
    "examCategories": [
      "JEE",
      "NEET",
      "NDA"
    ],
    "title": {
      "en": "Physics Part I & II — Class 11",
      "te": "భౌతిక శాస్త్రం — 11వ తరగతి"
    },
    "author": {
      "en": "NCERT Senior Physics Group",
      "te": "NCERT భౌతిక శాస్త్ర బృందం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 368,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Kinematics, projectile motion, Laws of Motion, gravitation, thermodynamics, and waves.",
      "te": "గతిశాస్త్రం, ప్రక్షేపక చలనం, న్యూటన్ నియమాలు, గురుత్వాకర్షణ మరియు ఉష్ణగతిక శాస్త్రం."
    },
    "chapters": [
      "Motion in a Plane",
      "Laws of Motion & Friction",
      "Work, Energy & Rotational Motion",
      "Thermodynamics & Oscillations"
    ],
    "colors": [
      "#1D4ED8",
      "#0F172A"
    ],
    "icon": "⚡"
  },
  {
    "id": "ab-sch-11-pol",
    "section": "school",
    "stage": "Intermediate / Senior Secondary (Classes 11–12)",
    "classLevel": "Class 11",
    "classNum": 11,
    "board": "NCERT",
    "subject": "Political Science",
    "examCategories": [
      "UPSC",
      "APPSC",
      "TSPSC",
      "Group 1",
      "Group 2"
    ],
    "title": {
      "en": "Indian Constitution at Work — Class 11",
      "te": "భారత రాజ్యాంగం పనితీరు — 11వ తరగతి"
    },
    "author": {
      "en": "NCERT Political Science Dept",
      "te": "NCERT రాజనీతి శాస్త్ర బృందం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 246,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Fundamental Rights (Articles 12–35), Article 32 Writs, Parliament, Executive, Judiciary, and Federalism.",
      "te": "ప్రాథమిక హక్కులు, ఆర్టికల్ 32 రిట్లు, పార్లమెంట్, న్యాయవ్యవస్థ మరియు సమాఖ్య విధానం."
    },
    "chapters": [
      "Rights in Indian Constitution",
      "Election & Representation",
      "Legislature, Executive & Judiciary",
      "Local Governments & Philosophy"
    ],
    "colors": [
      "#881337",
      "#BE123C"
    ],
    "icon": "⚖️"
  },
  {
    "id": "ab-sch-12-chem",
    "section": "school",
    "stage": "Intermediate / Senior Secondary (Classes 11–12)",
    "classLevel": "Class 12",
    "classNum": 12,
    "board": "CBSE",
    "subject": "Chemistry",
    "examCategories": [
      "JEE",
      "NEET"
    ],
    "title": {
      "en": "Chemistry Part I & II — Class 12",
      "te": "రసాయన శాస్త్రం — 12వ తరగతి"
    },
    "author": {
      "en": "NCERT / CBSE Chemistry Panel",
      "te": "NCERT / CBSE రసాయన శాస్త్రం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 412,
    "popular": true,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Solutions, Nernst electrochemistry, first-order kinetics, coordination compounds, and organic carbonyls.",
      "te": "ద్రావణాలు, విద్యుత్ రసాయన శాస్త్రం, రసాయన గతికశాస్త్రం మరియు కర్బన రసాయన చర్యలు."
    },
    "chapters": [
      "Solutions & Molarity",
      "Electrochemistry & Nernst Eq.",
      "Chemical Kinetics (Half-Life)",
      "Aldehydes, Amines & Biomolecules"
    ],
    "colors": [
      "#5B21B6",
      "#7C3AED"
    ],
    "icon": "🧪"
  },
  {
    "id": "ab-sch-12-bio",
    "section": "school",
    "stage": "Intermediate / Senior Secondary (Classes 11–12)",
    "classLevel": "Class 12",
    "classNum": 12,
    "board": "NCERT",
    "subject": "Biology",
    "examCategories": [
      "NEET"
    ],
    "title": {
      "en": "Biology (Genetics, Biotech & Ecology) — Class 12",
      "te": "జీవ శాస్త్రం (జన్యుశాస్త్రం & బయోటెక్) — 12వ తరగతి"
    },
    "author": {
      "en": "NCERT Biology Committee",
      "te": "NCERT జీవశాస్త్ర కమిటీ"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 320,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Molecular basis of inheritance (DNA, RNA, AUG codon), Mendelian genetics, PCR biotech, and biodiversity.",
      "te": "అనువంశికత యొక్క అణు ఆధారం, DNA-RNA, PCR బయోటెక్నాలజీ మరియు పర్యావరణం."
    },
    "chapters": [
      "Principles of Inheritance",
      "Molecular Basis of Inheritance",
      "Biotechnology: PCR & Applications",
      "Organisms, Populations & Biodiversity"
    ],
    "colors": [
      "#047857",
      "#064E3B"
    ],
    "icon": "🧬"
  },
  {
    "id": "ab-sch-12-his",
    "section": "school",
    "stage": "Intermediate / Senior Secondary (Classes 11–12)",
    "classLevel": "Class 12",
    "classNum": 12,
    "board": "NCERT",
    "subject": "History",
    "examCategories": [
      "UPSC",
      "APPSC",
      "TSPSC",
      "Group 1"
    ],
    "title": {
      "en": "Themes in Indian History (I, II & III) — Class 12",
      "te": "భారత చరిత్ర అంశాలు — 12వ తరగతి"
    },
    "author": {
      "en": "NCERT History Department",
      "te": "NCERT చరిత్ర విభాగం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 390,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Harappan civilization (Lothal), Ashokan edicts, Vijayanagara Empire (Amuktamalyada), 1857 revolt & Freedom Movement.",
      "te": "హరప్పా నాగరికత, అశోకుని శాసనాలు, విజయనగర సామ్రాజ్యం, 1857 తిరుగుబాటు & స్వాతంత్ర్య ఉద్యమం."
    },
    "chapters": [
      "Bricks, Beads & Bones (Harappa)",
      "Vijayanagara & Bhakti Traditions",
      "Rebels & Raj (1857 Revolt)",
      "Mahatma Gandhi & Framing the Constitution"
    ],
    "colors": [
      "#78350F",
      "#B45309"
    ],
    "icon": "🏺"
  },
  {
    "id": "ab-sch-12-eco",
    "section": "school",
    "stage": "Intermediate / Senior Secondary (Classes 11–12)",
    "classLevel": "Class 12",
    "classNum": 12,
    "board": "CBSE",
    "subject": "Economics",
    "examCategories": [
      "UPSC",
      "Banking",
      "IBPS",
      "SBI"
    ],
    "title": {
      "en": "Introductory Macroeconomics & National Income — Class 12",
      "te": "స్థూల అర్థశాస్త్రం — 12వ తరగతి"
    },
    "author": {
      "en": "NCERT Economics Editorial Board",
      "te": "NCERT అర్థశాస్త్ర బృందం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 198,
    "popular": false,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "GDP vs GNP, RBI monetary policy (Repo Rate, CRR, OMO), Government Budget, and Primary Deficit.",
      "te": "GDP vs GNP, RBI ద్రవ్య విధానం (రెపో రేట్, CRR, OMO), బడ్జెట్ మరియు ప్రాథమిక లోటు."
    },
    "chapters": [
      "National Income Accounting",
      "Money, RBI & Banking Tools",
      "Government Budget & Deficits",
      "Open Economy & Balance of Payments"
    ],
    "colors": [
      "#0F766E",
      "#0D9488"
    ],
    "icon": "📊"
  },
  {
    "id": "ab-he-inter",
    "section": "higher",
    "stage": "Intermediate 1st and 2nd Year",
    "classLevel": "Intermediate 1st & 2nd Year",
    "classNum": 13,
    "board": "Andhra Pradesh State Board",
    "subject": "Mathematics",
    "examCategories": [],
    "title": {
      "en": "Intermediate MPC / BiPC / CEC Core Compendium (Year 1 & 2)",
      "te": "ఇంటర్మీడియట్ 1వ & 2వ సంవత్సరం కోర్ పుస్తకం"
    },
    "author": {
      "en": "BIEAP & TGBIE Academic Wing",
      "te": "BIEAP & TGBIE Academic Wing"
    },
    "language": "English",
    "medium": "English / Open Resource",
    "academicYear": "2025-26",
    "pages": 320,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://scert.ap.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Complete Intermediate Mathematics, Physics, Chemistry, Botany, Zoology & CEC study blueprint.",
      "te": "ఇంటర్మీడియట్ MPC, BiPC, CEC 1వ & 2వ సంవత్సరం పూర్తి పాఠ్య సారాంశం."
    },
    "chapters": [
      "Matrices, Trigonometry & Calculus",
      "Laws of Motion & Electrodynamics",
      "Organic Chemistry & Genetics",
      "Commerce, Accountancy & Economics"
    ],
    "colors": [
      "#1E3A8A",
      "#0F172A"
    ],
    "icon": "📘"
  },
  {
    "id": "ab-he-degree",
    "section": "higher",
    "stage": "Degree",
    "classLevel": "Degree (UG CBCS)",
    "classNum": 13,
    "board": "NCERT",
    "subject": "Economics",
    "examCategories": [],
    "title": {
      "en": "NEP Undergraduate Foundation (Core Discipline & Ability Enhancement)",
      "te": "డిగ్రీ (CBCS) అండర్ గ్రాడ్యుయేట్ పుస్తకం"
    },
    "author": {
      "en": "UGC / SWAYAM / eGyanKosh Faculty",
      "te": "UGC / SWAYAM / eGyanKosh Faculty"
    },
    "language": "English",
    "medium": "English / Open Resource",
    "academicYear": "2025-26",
    "pages": 320,
    "popular": false,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://egyankosh.ac.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Multidisciplinary Degree handbook covering Research Foundations, Environmental Studies, Communication, and Analytical Reasoning.",
      "te": "డిగ్రీ విద్యార్థుల కోసం పర్యావరణ శాస్త్రం, కమ్యూనికేషన్ మరియు విశ్లేషణాత్మక నైపుణ్యాల పుస్తకం."
    },
    "chapters": [
      "Environmental Studies & Sustainability",
      "Academic English & Digital Skills",
      "Quantitative & Logical Reasoning",
      "Community Project Methodology"
    ],
    "colors": [
      "#0F172A",
      "#334155"
    ],
    "icon": "🎓"
  },
  {
    "id": "ab-he-btech",
    "section": "higher",
    "stage": "B.Tech",
    "classLevel": "B.Tech",
    "classNum": 13,
    "board": "CBSE",
    "subject": "Computer Science",
    "examCategories": [],
    "title": {
      "en": "Data Structures, Algorithms & Operating Systems (B.Tech CSE)",
      "te": "డేటా స్ట్రక్చర్స్, అల్గారిథమ్స్ & OS (B.Tech)"
    },
    "author": {
      "en": "AICTE Model Curriculum / NPTEL",
      "te": "AICTE Model Curriculum / NPTEL"
    },
    "language": "English",
    "medium": "English / Open Resource",
    "academicYear": "2025-26",
    "pages": 320,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ndl.iitkgp.ac.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Trees, graphs, dynamic programming, CPU scheduling, deadlocks, TCP/IP networking, and SQL transactions.",
      "te": "ట్రీస్, గ్రాఫ్స్, డైనమిక్ ప్రోగ్రామింగ్, ఆపరేటింగ్ సిస్టమ్స్ మరియు కంప్యూటర్ నెట్‌వర్క్స్."
    },
    "chapters": [
      "Time Complexity & Trees/Graphs",
      "Sorting, Searching & Dynamic Prog.",
      "OS Processes, Memory & Deadlocks",
      "DBMS Normalization & Networking"
    ],
    "colors": [
      "#4C1D95",
      "#1E3A8A"
    ],
    "icon": "💻"
  },
  {
    "id": "ab-he-bsc",
    "section": "higher",
    "stage": "B.Sc",
    "classLevel": "B.Sc",
    "classNum": 13,
    "board": "Other Indian State Boards",
    "subject": "Physics",
    "examCategories": [],
    "title": {
      "en": "B.Sc Physical & Life Sciences Core (Optics, Quantum & Cell Bio)",
      "te": "B.Sc భౌతిక & జీవ శాస్త్రాలు"
    },
    "author": {
      "en": "National Digital Library / SWAYAM",
      "te": "National Digital Library / SWAYAM"
    },
    "language": "English",
    "medium": "English / Open Resource",
    "academicYear": "2025-26",
    "pages": 320,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://swayam.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Covers wave optics, quantum mechanics foundations, inorganic coordination chemistry, and genetics for B.Sc students.",
      "te": "B.Sc విద్యార్థుల కోసం తరంగ దృశాశాస్త్రం, క్వాంటం ఫిజిక్స్ మరియు జన్యుశాస్త్రం."
    },
    "chapters": [
      "Interference & Polarisation",
      "Basic Quantum Operators",
      "Biomolecules & Enzyme Kinetics",
      "Real Analysis & Matrices"
    ],
    "colors": [
      "#0369A1",
      "#0F172A"
    ],
    "icon": "🔬"
  },
  {
    "id": "ab-he-bcom",
    "section": "higher",
    "stage": "B.Com",
    "classLevel": "B.Com",
    "classNum": 13,
    "board": "Other Indian State Boards",
    "subject": "Economics",
    "examCategories": [],
    "title": {
      "en": "Corporate Accounting, GST & Business Law (B.Com)",
      "te": "కార్పొరేట్ అకౌంటింగ్, GST & బిజినెస్ లా (B.Com)"
    },
    "author": {
      "en": "IGNOU eGyanKosh Commerce School",
      "te": "IGNOU eGyanKosh Commerce School"
    },
    "language": "English",
    "medium": "English / Open Resource",
    "academicYear": "2025-26",
    "pages": 320,
    "popular": false,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://egyankosh.ac.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Financial statements, cost accounting, indirect taxation (GST), and Indian Contract Act basics.",
      "te": "ఆర్థిక నివేదికలు, కాస్ట్ అకౌంటింగ్, GST పన్ను వ్యవస్థ మరియు వాణిజ్య చట్టాలు."
    },
    "chapters": [
      "Corporate Final Accounts",
      "Cost Sheet & Marginal Costing",
      "GST Input Tax Credit Basics",
      "Company Law & Auditing"
    ],
    "colors": [
      "#B45309",
      "#78350F"
    ],
    "icon": "📑"
  },
  {
    "id": "ab-he-ba",
    "section": "higher",
    "stage": "BA",
    "classLevel": "BA",
    "classNum": 13,
    "board": "Other Indian State Boards",
    "subject": "History",
    "examCategories": [],
    "title": {
      "en": "Modern Indian History, Public Administration & Sociology (BA)",
      "te": "ఆధునిక భారత చరిత్ర & ప్రజా పరిపాలన (BA)"
    },
    "author": {
      "en": "eGyanKosh Humanities Consortium",
      "te": "eGyanKosh Humanities Consortium"
    },
    "language": "English",
    "medium": "English / Open Resource",
    "academicYear": "2025-26",
    "pages": 320,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://egyankosh.ac.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Colonial administration, constitutional evolution, socio-religious reform movements, and Indian society.",
      "te": "భారత ఆధునిక చరిత్ర, సంస్కరణ ఉద్యమాలు, సమాజ శాస్త్రం మరియు ప్రజా పరిపాలన."
    },
    "chapters": [
      "18th–19th Century Reformers",
      "Freedom Movement Milestones",
      "Constitutional Governance",
      "Public Policy & Welfare"
    ],
    "colors": [
      "#9A3412",
      "#431407"
    ],
    "icon": "🏛️"
  },
  {
    "id": "ab-he-bba",
    "section": "higher",
    "stage": "BBA",
    "classLevel": "BBA",
    "classNum": 13,
    "board": "Other Indian State Boards",
    "subject": "Economics",
    "examCategories": [],
    "title": {
      "en": "Principles of Management, Marketing & Organisational Behaviour (BBA)",
      "te": "మేనేజ్‌మెంట్ & మార్కెటింగ్ సూత్రాలు (BBA)"
    },
    "author": {
      "en": "AICTE Management Education Authors",
      "te": "AICTE Management Education Authors"
    },
    "language": "English",
    "medium": "English / Open Resource",
    "academicYear": "2025-26",
    "pages": 320,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://swayam.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Core business administration principles covering organizational structure, consumer behaviour, and HR basics.",
      "te": "సంస్థాగత నిర్వహణ, మార్కెటింగ్ వ్యూహాలు, మానవ వనరులు మరియు వినియోగదారు ప్రవర్తన."
    },
    "chapters": [
      "Planning, Organising & Leadership",
      "Marketing Mix (4Ps / 7Ps)",
      "Human Resource Management",
      "Financial Ratios for Managers"
    ],
    "colors": [
      "#15803D",
      "#064E3B"
    ],
    "icon": "💼"
  },
  {
    "id": "ab-he-bca",
    "section": "higher",
    "stage": "BCA",
    "classLevel": "BCA",
    "classNum": 13,
    "board": "Other Indian State Boards",
    "subject": "Computer Science",
    "examCategories": [],
    "title": {
      "en": "Web Development, Python, Java & Relational Databases (BCA)",
      "te": "వెబ్ డెవలప్‌మెంట్, పైథాన్ & RDBMS (BCA)"
    },
    "author": {
      "en": "NPTEL & Open University CS Dept",
      "te": "NPTEL & Open University CS Dept"
    },
    "language": "English",
    "medium": "English / Open Resource",
    "academicYear": "2025-26",
    "pages": 320,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ndl.iitkgp.ac.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Hands-on foundation in C/Python OOP, SQL normalization, responsive HTML/CSS/JS, and software engineering.",
      "te": "C/Python OOP, SQL డేటాబేస్‌లు, వెబ్ టెక్నాలజీలు మరియు సాఫ్ట్‌వేర్ ఇంజనీరింగ్."
    },
    "chapters": [
      "Object-Oriented Programming",
      "SQL Queries & ACID Properties",
      "HTML5, CSS3 & Vanilla JS DOM",
      "SDLC & Software Testing"
    ],
    "colors": [
      "#1D4ED8",
      "#1E293B"
    ],
    "icon": "🖥️"
  },
  {
    "id": "ab-he-mca",
    "section": "higher",
    "stage": "MCA",
    "classLevel": "MCA",
    "classNum": 13,
    "board": "Other Indian State Boards",
    "subject": "Computer Science",
    "examCategories": [],
    "title": {
      "en": "Advanced Algorithms, Machine Learning & Cloud Computing (MCA)",
      "te": "అల్గారిథమ్స్, మెషిన్ లెర్నింగ్ & క్లౌడ్ (MCA)"
    },
    "author": {
      "en": "AICTE PG Computing Consortium",
      "te": "AICTE PG Computing Consortium"
    },
    "language": "English",
    "medium": "English / Open Resource",
    "academicYear": "2025-26",
    "pages": 320,
    "popular": false,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ndl.iitkgp.ac.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Postgraduate computer applications covering graph algorithms, supervised ML, REST APIs, and distributed cloud systems.",
      "te": "గ్రాఫ్ అల్గారిథమ్స్, మెషిన్ లెర్నింగ్, APIలు మరియు క్లౌడ్ కంప్యూటింగ్."
    },
    "chapters": [
      "Graph Traversal & Greedy DP",
      "Supervised ML & Evaluation",
      "Microservices & Security",
      "Cloud Architecture & DevOps"
    ],
    "colors": [
      "#312E81",
      "#4C1D95"
    ],
    "icon": "🤖"
  },
  {
    "id": "ab-he-mba",
    "section": "higher",
    "stage": "MBA",
    "classLevel": "MBA",
    "classNum": 13,
    "board": "Other Indian State Boards",
    "subject": "Economics",
    "examCategories": [],
    "title": {
      "en": "Corporate Finance, Managerial Economics & Strategy (MBA)",
      "te": "కార్పొరేట్ ఫైనాన్స్ & స్ట్రాటజిక్ మేనేజ్‌మెంట్ (MBA)"
    },
    "author": {
      "en": "IIM / SWAYAM Management Faculty",
      "te": "IIM / SWAYAM Management Faculty"
    },
    "language": "English",
    "medium": "English / Open Resource",
    "academicYear": "2025-26",
    "pages": 320,
    "popular": true,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://swayam.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "NPV/IRR capital budgeting, working capital, game theory pricing, competitive strategy, and business analytics.",
      "te": "మూలధన బడ్జెటింగ్ (NPV/IRR), వ్యూహాత్మక నిర్వహణ మరియు వ్యాపార విశ్లేషణ."
    },
    "chapters": [
      "Time Value of Money & NPV",
      "Demand Elasticity & Market Structure",
      "Porter Five Forces Strategy",
      "Supply Chain & Analytics"
    ],
    "colors": [
      "#0F172A",
      "#B48A34"
    ],
    "icon": "📊"
  },
  {
    "id": "ab-he-msc",
    "section": "higher",
    "stage": "M.Sc",
    "classLevel": "M.Sc",
    "classNum": 13,
    "board": "Other Indian State Boards",
    "subject": "Physics",
    "examCategories": [],
    "title": {
      "en": "Quantum Mechanics, Spectroscopy & Research Methods (M.Sc)",
      "te": "క్వాంటం మెకానిక్స్ & పరిశోధనా పద్ధతులు (M.Sc)"
    },
    "author": {
      "en": "UGC e-PG Pathshala Authors",
      "te": "UGC e-PG Pathshala Authors"
    },
    "language": "English",
    "medium": "English / Open Resource",
    "academicYear": "2025-26",
    "pages": 320,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ndl.iitkgp.ac.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Wave functions, statistical thermodynamics, analytical spectroscopy, and postgraduate scientific writing.",
      "te": "క్వాంటం మెకానిక్స్, గణాంక ఉష్ణగతిక శాస్త్రం, స్పెక్ట్రోస్కోపీ మరియు పరిశోధనా విధానాలు."
    },
    "chapters": [
      "Schrodinger Equation & Operators",
      "Partition Functions & Ensembles",
      "UV-IR-NMR Spectroscopy",
      "Publication Ethics (RPE)"
    ],
    "colors": [
      "#0C4A6E",
      "#0369A1"
    ],
    "icon": "⚛️"
  },
  {
    "id": "ab-he-ma",
    "section": "higher",
    "stage": "MA",
    "classLevel": "MA",
    "classNum": 13,
    "board": "Other Indian State Boards",
    "subject": "Political Science",
    "examCategories": [],
    "title": {
      "en": "Political Thought, International Relations & Research (MA)",
      "te": "రాజకీయ ఆలోచనా ధోరణి & అంతర్జాతీయ సంబంధాలు (MA)"
    },
    "author": {
      "en": "UGC e-PG Pathshala Humanities",
      "te": "UGC e-PG Pathshala Humanities"
    },
    "language": "English",
    "medium": "English / Open Resource",
    "academicYear": "2025-26",
    "pages": 320,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://egyankosh.ac.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Classical & modern political philosophy, diplomacy, comparative constitutions, and qualitative historiography.",
      "te": "రాజకీయ తత్వశాస్త్రం, దౌత్యం, తులనాత్మక రాజ్యాంగాలు మరియు పరిశోధనా పద్ధతులు."
    },
    "chapters": [
      "Western & Indian Political Thinkers",
      "Global Diplomacy & Multilateralism",
      "Federal & Judicial Review",
      "Qualitative Research Methods"
    ],
    "colors": [
      "#7C2D12",
      "#9A3412"
    ],
    "icon": "🌍"
  },
  {
    "id": "ab-he-mcom",
    "section": "higher",
    "stage": "M.Com",
    "classLevel": "M.Com",
    "classNum": 13,
    "board": "Other Indian State Boards",
    "subject": "Economics",
    "examCategories": [],
    "title": {
      "en": "Financial Markets, Portfolio Management & Direct Tax Planning (M.Com)",
      "te": "ఫైనాన్షియల్ మార్కెట్స్ & పోర్ట్‌ఫోలియో మేనేజ్‌మెంట్ (M.Com)"
    },
    "author": {
      "en": "IGNOU & UGC PG Commerce Wing",
      "te": "IGNOU & UGC PG Commerce Wing"
    },
    "language": "English",
    "medium": "English / Open Resource",
    "academicYear": "2025-26",
    "pages": 320,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://egyankosh.ac.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "SEBI capital market regulations, risk-return CAPM modeling, international trade finance, and tax planning.",
      "te": "SEBI మార్కెట్ నియమాలు, రిస్క్-రిటర్న్ విశ్లేషణ మరియు అంతర్జాతీయ వాణిజ్య ఆర్థిక శాస్త్రం."
    },
    "chapters": [
      "Security Analysis & CAPM",
      "SEBI & Derivatives Basics",
      "Direct Tax & Corporate Restructuring",
      "Business Econometrics"
    ],
    "colors": [
      "#065F46",
      "#047857"
    ],
    "icon": "💹"
  },
  {
    "id": "ab-he-eng",
    "section": "higher",
    "stage": "Engineering",
    "classLevel": "Engineering",
    "classNum": 13,
    "board": "CBSE",
    "subject": "Mathematics",
    "examCategories": [],
    "title": {
      "en": "Higher Engineering Mathematics & Circuit Theory (All Branches)",
      "te": "హయ్యర్ ఇంజనీరింగ్ మ్యాథ్స్ & సర్క్యూట్ థియరీ"
    },
    "author": {
      "en": "NPTEL / IIT Open Courseware",
      "te": "NPTEL / IIT Open Courseware"
    },
    "language": "English",
    "medium": "English / Open Resource",
    "academicYear": "2025-26",
    "pages": 320,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://nptel.ac.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Linear algebra eigenvalues, differential equations, Laplace transforms, thermodynamics, and semiconductor physics.",
      "te": "లీనియర్ ఆల్జీబ్రా, అవకలన సమీకరణాలు, లాప్లాస్ రూపాంతరాలు మరియు సెమీకండక్టర్లు."
    },
    "chapters": [
      "Matrices & Eigenvalues",
      "Ordinary Differential Equations",
      "Laplace & Fourier Series",
      "Electromagnetic & Logic Circuits"
    ],
    "colors": [
      "#1E293B",
      "#0F172A"
    ],
    "icon": "⚙️"
  },
  {
    "id": "ab-he-med",
    "section": "higher",
    "stage": "Medical",
    "classLevel": "Medical",
    "classNum": 13,
    "board": "NCERT",
    "subject": "Biology",
    "examCategories": [],
    "title": {
      "en": "Human Anatomy, Physiology & Biochemistry Foundations (Medical / MBBS)",
      "te": "మానవ శరీర నిర్మాణం, శరీరధర్మ & జీవరసాయన శాస్త్రం"
    },
    "author": {
      "en": "NMC / Open Medical Education Consortium",
      "te": "NMC / Open Medical Education Consortium"
    },
    "language": "English",
    "medium": "English / Open Resource",
    "academicYear": "2025-26",
    "pages": 320,
    "popular": true,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://www.nmc.org.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Pre-clinical medical volume covering gross anatomy, cardiovascular double circulation, renal nephron, and enzyme pathways.",
      "te": "మానవ గుండె, మూత్రపిండ నెఫ్రాన్, నాడీ వ్యవస్థ మరియు జీవరసాయన క్రియా మార్గాలు."
    },
    "chapters": [
      "Cardiovascular & Respiratory Physiology",
      "Renal Filtration & Acid-Base Balance",
      "Metabolic Pathways & Enzymes",
      "Molecular Pharmacology Basics"
    ],
    "colors": [
      "#991B1B",
      "#DC2626"
    ],
    "icon": "🩺"
  },
  {
    "id": "ab-he-dip",
    "section": "higher",
    "stage": "Diploma",
    "classLevel": "Diploma",
    "classNum": 13,
    "board": "Andhra Pradesh State Board",
    "subject": "Computer Science",
    "examCategories": [],
    "title": {
      "en": "Polytechnic Engineering: C Programming, Digital Logic & Strength of Materials",
      "te": "పాలిటెక్నిక్ డిప్లొమా కోర్ ఇంజనీరింగ్ పుస్తకం"
    },
    "author": {
      "en": "SBTET / NCVT Curriculum Board",
      "te": "SBTET / NCVT Curriculum Board"
    },
    "language": "English",
    "medium": "English / Open Resource",
    "academicYear": "2025-26",
    "pages": 320,
    "popular": false,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://sbtet.ap.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Core technical diploma handbook spanning C programming, Boolean logic gates, AC/DC machines, and surveying.",
      "te": "డిప్లొమా విద్యార్థుల కోసం C ప్రోగ్రామింగ్, డిజిటల్ లాజిక్ మరియు ఇంజనీరింగ్ ప్రాథమికాలు."
    },
    "chapters": [
      "C Programming & Pointers",
      "Boolean Algebra & Flip-Flops",
      "DC/AC Electrical Machines",
      "Surveying & Concrete Tech"
    ],
    "colors": [
      "#0F766E",
      "#1E3A8A"
    ],
    "icon": "🔧"
  },
  {
    "id": "ab-cmp-upsc",
    "section": "competitive",
    "stage": "UPSC",
    "classLevel": "UPSC",
    "classNum": 14,
    "board": "NCERT",
    "subject": "Political Science",
    "examCategories": [
      "UPSC",
      "Group 1"
    ],
    "title": {
      "en": "UPSC Civil Services GS Foundation (Polity, History, Geo & Economy)",
      "te": "UPSC సివిల్ సర్వీసెస్ GS ఫౌండేషన్ పుస్తకం"
    },
    "author": {
      "en": "Career Path Civil Services Study Panel",
      "te": "కెరీర్ పాత్ UPSC అధ్యయన బృందం"
    },
    "language": "Bilingual",
    "medium": "English & Telugu Guide",
    "academicYear": "2025-26",
    "pages": 360,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": false,
    "officialPortalUrl": "https://upsc.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Comprehensive GS Paper I–IV foundation synthesizing Classes 6–12 NCERT concepts, Constitutional writs, and Prelims strategy.",
      "te": "6–12 తరగతుల NCERT రాజనీతి, చరిత్ర, భూగోళం & అర్థశాస్త్రం సారాంశం మరియు ప్రిలిమ్స్ వ్యూహం."
    },
    "chapters": [
      "Preamble, Writs & Amendments",
      "Modern Freedom Struggle",
      "Monsoon, Rivers & Biodiversity",
      "Budget, RBI Monetary Policy & Ethics"
    ],
    "colors": [
      "#0F172A",
      "#B48A34"
    ],
    "icon": "🏛️"
  },
  {
    "id": "ab-cmp-appsc",
    "section": "competitive",
    "stage": "APPSC",
    "classLevel": "APPSC",
    "classNum": 14,
    "board": "Andhra Pradesh State Board",
    "subject": "History",
    "examCategories": [
      "APPSC",
      "Group 1",
      "Group 2",
      "Group 3",
      "Group 4"
    ],
    "title": {
      "en": "APPSC Group 1, 2, 3 & 4 Handbook (AP History, Economy & Polity)",
      "te": "APPSC గ్రూప్ 1, 2, 3 & 4 కంప్లీట్ హ్యాండ్‌బుక్"
    },
    "author": {
      "en": "AP State PSC Study Consortium",
      "te": "APPSC పరీక్షా అధ్యయన బృందం"
    },
    "language": "Bilingual",
    "medium": "English & Telugu Guide",
    "academicYear": "2025-26",
    "pages": 360,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": false,
    "officialPortalUrl": "https://psc.ap.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Covers Satavahanas, Vijayanagara heritage, Godavari/Krishna basins, 73rd/74th Amendments, and AP Economy.",
      "te": "శాతవాహనులు, విజయనగరం, గోదావరి-కృష్ణా నదులు, 73వ సవరణ మరియు ఆంధ్రప్రదేశ్ ఆర్థిక వ్యవస్థ."
    },
    "chapters": [
      "Ancient & Modern Andhra History",
      "AP Physiography & River Basins",
      "Local Governance & Sachivalayam",
      "AP Welfare Schemes & Mental Ability"
    ],
    "colors": [
      "#065F46",
      "#047857"
    ],
    "icon": "📜"
  },
  {
    "id": "ab-cmp-tspsc",
    "section": "competitive",
    "stage": "TSPSC",
    "classLevel": "TSPSC",
    "classNum": 14,
    "board": "Telangana State Board",
    "subject": "History",
    "examCategories": [
      "TSPSC",
      "Group 1",
      "Group 2",
      "Group 3",
      "Group 4"
    ],
    "title": {
      "en": "TSPSC / TGPSC Groups 1–4 (Telangana Movement, Culture & Economy)",
      "te": "TSPSC / TGPSC గ్రూప్స్ 1–4 సమగ్ర పుస్తకం"
    },
    "author": {
      "en": "Telangana Competitive Exam Cell",
      "te": "తెలంగాణ పోటీ పరీక్షల విభాగం"
    },
    "language": "Bilingual",
    "medium": "English & Telugu Guide",
    "academicYear": "2025-26",
    "pages": 360,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": false,
    "officialPortalUrl": "https://www.tspsc.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Covers Kakatiya & Qutb Shahi history, Telangana Movement (1948–2014), state economy, and Indian Constitution.",
      "te": "కాకతీయ చరిత్ర, తెలంగాణ ఉద్యమం (1948–2014), రాష్ట్ర ఆర్థికం మరియు భారత రాజ్యాంగం."
    },
    "chapters": [
      "Telangana Heritage & Art Forms",
      "1969 Jai Telangana to 2014 Formation",
      "Telangana Geography & Irrigation",
      "General Abilities & Polity"
    ],
    "colors": [
      "#1E3A8A",
      "#0D9488"
    ],
    "icon": "🗺️"
  },
  {
    "id": "ab-cmp-ssc",
    "section": "competitive",
    "stage": "SSC",
    "classLevel": "SSC",
    "classNum": 14,
    "board": "CBSE",
    "subject": "Mathematics",
    "examCategories": [
      "SSC"
    ],
    "title": {
      "en": "SSC CGL / CHSL / MTS / GD Quantitative, English & GS Guide",
      "te": "SSC CGL / CHSL గణితం, ఇంగ్లీష్ & GS గైడ్"
    },
    "author": {
      "en": "Career Path SSC Quantitative Team",
      "te": "కెరీర్ పాత్ SSC గణిత బృందం"
    },
    "language": "Bilingual",
    "medium": "English & Telugu Guide",
    "academicYear": "2025-26",
    "pages": 360,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": false,
    "officialPortalUrl": "https://ssc.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Speed arithmetic, algebra/trigonometry, NCERT Classes 6–10 General Science, and English grammar error spotting.",
      "te": "వేగవంతమైన అంకగణితం, బీజగణితం, జనరల్ సైన్స్ మరియు ఇంగ్లీష్ గ్రామర్."
    },
    "chapters": [
      "Percentage, Ratio, Profit & Loss",
      "Algebra & Geometry Identities",
      "General Science (Physics/Chem/Bio)",
      "English Grammar, Idioms & Cloze"
    ],
    "colors": [
      "#1D4ED8",
      "#1E293B"
    ],
    "icon": "🧮"
  },
  {
    "id": "ab-cmp-rrb",
    "section": "competitive",
    "stage": "RRB",
    "classLevel": "RRB",
    "classNum": 14,
    "board": "NCERT",
    "subject": "Science",
    "examCategories": [
      "RRB"
    ],
    "title": {
      "en": "Railway RRB NTPC, ALP & Group D Science & Reasoning Companion",
      "te": "రైల్వే RRB NTPC & గ్రూప్ D జనరల్ సైన్స్ గైడ్"
    },
    "author": {
      "en": "Railway Exam Preparation Collective",
      "te": "రైల్వే పరీక్షల తయారీ బృందం"
    },
    "language": "Bilingual",
    "medium": "English & Telugu Guide",
    "academicYear": "2025-26",
    "pages": 360,
    "popular": false,
    "recommended": true,
    "isOfficialOpenResource": false,
    "officialPortalUrl": "https://www.rrbcdg.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Focused Physics/Chemistry/Biology notes mapped to Classes 6–10 NCERT plus Number Series & Speed Maths.",
      "te": "6–10 తరగతుల భౌతిక, రసాయన, జీవశాస్త్రం మరియు రీజనింగ్ ప్రశ్నల నిధి."
    },
    "chapters": [
      "Force, Ohm's Law & Mirrors",
      "Acids-Bases, Alloys & Formulas",
      "Vitamins, Human Body & Diseases",
      "Coding-Decoding & Series"
    ],
    "colors": [
      "#9A3412",
      "#7C2D12"
    ],
    "icon": "🚆"
  },
  {
    "id": "ab-cmp-banking",
    "section": "competitive",
    "stage": "Banking",
    "classLevel": "Banking / IBPS / SBI",
    "classNum": 14,
    "board": "Other Indian State Boards",
    "subject": "Economics",
    "examCategories": [
      "Banking",
      "IBPS",
      "SBI"
    ],
    "title": {
      "en": "Banking Awareness, RBI Policy & Data Interpretation (IBPS & SBI PO/Clerk)",
      "te": "బ్యాంకింగ్ అవేర్‌నెస్ & DI (IBPS / SBI)"
    },
    "author": {
      "en": "Banking & Financial Exam Faculty",
      "te": "బ్యాంకింగ్ పరీక్షా నిపుణుల బృందం"
    },
    "language": "Bilingual",
    "medium": "English & Telugu Guide",
    "academicYear": "2025-26",
    "pages": 360,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": false,
    "officialPortalUrl": "https://www.ibps.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Covers RBI Monetary Policy (CRR, SLR, Repo, OMO), NPA/Basel norms, speed DI tables, puzzles & reading comprehension.",
      "te": "RBI ద్రవ్య విధానం, బ్యాంకింగ్ పదాలు, డేటా ఇంటర్‌ప్రిటేషన్ మరియు పజిల్స్."
    },
    "chapters": [
      "RBI Functions, CRR & Repo",
      "Digital Banking, UPI & Financial Inclusion",
      "Percentages, DI & Quadratic Comparisons",
      "Puzzles, Syllogisms & English RC"
    ],
    "colors": [
      "#0F172A",
      "#D97706"
    ],
    "icon": "🏦"
  },
  {
    "id": "ab-cmp-defence",
    "section": "competitive",
    "stage": "NDA",
    "classLevel": "NDA & CDS",
    "classNum": 14,
    "board": "NCERT",
    "subject": "Mathematics",
    "examCategories": [
      "NDA",
      "CDS",
      "Police Exams"
    ],
    "title": {
      "en": "NDA, CDS & CAPF Combined Officer Prep (Maths, GAT & SSB)",
      "te": "NDA, CDS & పోలీస్ ఆఫీసర్ ప్రిపరేషన్ పుస్తకం"
    },
    "author": {
      "en": "Defence Services Exam Authors",
      "te": "రక్షణ పరీక్షల రచయితల బృందం"
    },
    "language": "Bilingual",
    "medium": "English & Telugu Guide",
    "academicYear": "2025-26",
    "pages": 360,
    "popular": true,
    "recommended": false,
    "isOfficialOpenResource": false,
    "officialPortalUrl": "https://upsc.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Trigonometry, Matrices, Calculus, NDA/CDS Physics & Geography plus SSB Psychological & Police reasoning.",
      "te": "త్రికోణమితి, మాత్రికలు, భౌతిక శాస్త్రం, భూగోళం మరియు పోలీస్/SSB మెంటల్ ఎబిలిటీ."
    },
    "chapters": [
      "Trigonometry, Matrices & Probability",
      "Projectile Motion & Optics",
      "Indian Defence & World Geography",
      "SSB & Police Reasoning Drills"
    ],
    "colors": [
      "#14532D",
      "#0F172A"
    ],
    "icon": "🎖️"
  },
  {
    "id": "ab-cmp-neet",
    "section": "competitive",
    "stage": "NEET",
    "classLevel": "NEET",
    "classNum": 14,
    "board": "NCERT",
    "subject": "Biology",
    "examCategories": [
      "NEET"
    ],
    "title": {
      "en": "NEET UG Line-by-Line Biology, Chemistry & Physics Master",
      "te": "NEET UG బయాలజీ, కెమిస్ట్రీ & ఫిజిక్స్ మాస్టర్"
    },
    "author": {
      "en": "Medical Entrance Academic Group",
      "te": "వైద్య ప్రవేశ పరీక్షా అధ్యాపక బృందం"
    },
    "language": "Bilingual",
    "medium": "English & Telugu Guide",
    "academicYear": "2025-26",
    "pages": 360,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": false,
    "officialPortalUrl": "https://www.nta.ac.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Deep NCERT Class 11–12 Biology (Genetics, Human Physiology), Organic mechanisms, and Physics numerical formulas.",
      "te": "NCERT 11–12 బయాలజీ (జన్యుశాస్త్రం, మానవ శరీరధర్మ), ఆర్గానిక్ కెమిస్ట్రీ & ఫిజిక్స్."
    },
    "chapters": [
      "Cell Cycle, Genetics & PCR",
      "Electrochemistry & Kinetics",
      "Aldehydes, Biomolecules & Drugs",
      "Optics, Circuits & Modern Physics"
    ],
    "colors": [
      "#047857",
      "#065F46"
    ],
    "icon": "🩺"
  },
  {
    "id": "ab-cmp-jee",
    "section": "competitive",
    "stage": "JEE",
    "classLevel": "JEE & GATE",
    "classNum": 14,
    "board": "CBSE",
    "subject": "Physics",
    "examCategories": [
      "JEE",
      "GATE"
    ],
    "title": {
      "en": "JEE Main/Advanced & GATE Core Engineering Mathematics & Physics",
      "te": "JEE & GATE ఇంజనీరింగ్ గణితం మరియు భౌతిక శాస్త్రం"
    },
    "author": {
      "en": "STEM Entrance Problem Solvers",
      "te": "STEM ప్రవేశ పరీక్షా బృందం"
    },
    "language": "Bilingual",
    "medium": "English & Telugu Guide",
    "academicYear": "2025-26",
    "pages": 360,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": false,
    "officialPortalUrl": "https://www.nta.ac.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Problem-solving compendium in Calculus, Linear Algebra, Mechanics, Electromagnetism, and Chemical Bonding.",
      "te": "కాలిక్యులస్, లీనియర్ ఆల్జీబ్రా, మెకానిక్స్ మరియు విద్యుదయస్కాంతత్వ సమస్యల సాధన."
    },
    "chapters": [
      "Quadratics, Matrices & Integrals",
      "Projectile, Torque & Electrostatics",
      "Thermodynamics & Nernst Equation",
      "Probability & Aptitude Shortcuts"
    ],
    "colors": [
      "#1E3A8A",
      "#4C1D95"
    ],
    "icon": "🚀"
  },
  {
    "id": "ab-cmp-teaching",
    "section": "competitive",
    "stage": "CTET",
    "classLevel": "CTET / AP TET / DSC",
    "classNum": 14,
    "board": "Andhra Pradesh State Board",
    "subject": "Telugu",
    "examCategories": [
      "CTET",
      "AP TET",
      "DSC"
    ],
    "title": {
      "en": "CTET, AP TET & Mega DSC Bilingual Guide (Pedagogy + Classes 1–10)",
      "te": "CTET, AP TET & మెగా DSC పూర్తి గైడ్"
    },
    "author": {
      "en": "Teacher Eligibility Study Forum",
      "te": "ఉపాధ్యాయ అర్హత పరీక్షా వేదిక"
    },
    "language": "Bilingual",
    "medium": "English & Telugu Guide",
    "academicYear": "2025-26",
    "pages": 360,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": false,
    "officialPortalUrl": "https://ctet.nic.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Child development & inclusive pedagogy paired with SCERT/NCERT Class 1–10 Telugu, English, Maths, Science & Social.",
      "te": "శిశు వికాసం, బోధనా పద్ధతులు మరియు 1–10 తరగతుల తెలుగు, ఇంగ్లీష్, గణితం, సైన్స్, సోషల్."
    },
    "chapters": [
      "Child Development & Learning Theories",
      "తెలుగు సంధులు, సమాసాలు & వ్యాకరణం",
      "English Methodology & Grammar",
      "Classes 1–10 Maths, EVS & GS"
    ],
    "colors": [
      "#059669",
      "#1E3A8A"
    ],
    "icon": "🎓"
  },
  {
    "id": "ab-sch-1-eng",
    "section": "school",
    "stage": "Primary Education (Classes 1–5)",
    "classLevel": "Class 1",
    "classNum": 1,
    "board": "CBSE",
    "subject": "English",
    "examCategories": [],
    "title": {
      "en": "Mridang English Reader — Class 1",
      "te": "మృదంగ్ ఇంగ్లీష్ రీడర్ — 1వ తరగతి"
    },
    "author": {
      "en": "NCERT English Language Panel",
      "te": "NCERT ఆంగ్ల విభాగం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 118,
    "popular": true,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Alphabet phonics, greetings, family vocabulary, action rhymes, and simple picture sentences.",
      "te": "అక్షరమాల ఫోనిక్స్, శుభాకాంక్షలు, కుటుంబ పదాలు మరియు సరళ ఆంగ్ల వాక్యాలు."
    },
    "chapters": [
      "My Family and Me",
      "Life Around Us (Rhymes)",
      "Action Words & Sounds",
      "Seasons & Colours"
    ],
    "colors": [
      "#1E3A8A",
      "#3B82F6"
    ],
    "icon": "🔤"
  },
  {
    "id": "ab-sch-1-tel",
    "section": "school",
    "stage": "Primary Education (Classes 1–5)",
    "classLevel": "Class 1",
    "classNum": 1,
    "board": "Andhra Pradesh State Board",
    "subject": "Telugu",
    "examCategories": [
      "AP TET",
      "DSC"
    ],
    "title": {
      "en": "తెలుగు తోట 1 (Telugu Reader) — Class 1",
      "te": "తెలుగు తోట — 1వ తరగతి"
    },
    "author": {
      "en": "AP SCERT Primary Wing",
      "te": "AP SCERT ప్రాథమిక విభాగం"
    },
    "language": "Telugu",
    "medium": "Telugu",
    "academicYear": "2025-26",
    "pages": 112,
    "popular": false,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://scert.ap.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "అచ్చులు, హల్లులు, సరళ పదాలు, పిల్లల పాటలు మరియు చిత్ర కథలు.",
      "te": "అచ్చులు, హల్లులు, సరళ పదాలు, పిల్లల పాటలు మరియు చిత్ర కథలు."
    },
    "chapters": [
      "అచ్చులు & హల్లులు",
      "బాలల గేయాలు",
      "గుణింతపు గుర్తులు",
      "చిత్ర కథలు"
    ],
    "colors": [
      "#065F46",
      "#10B981"
    ],
    "icon": "📜"
  },
  {
    "id": "ab-sch-1-hi",
    "section": "school",
    "stage": "Primary Education (Classes 1–5)",
    "classLevel": "Class 1",
    "classNum": 1,
    "board": "NCERT",
    "subject": "Hindi",
    "examCategories": [],
    "title": {
      "en": "Sarangi Hindi Textbook — Class 1",
      "te": "సారంగి హిందీ — 1వ తరగతి"
    },
    "author": {
      "en": "NCERT Hindi Editorial Group",
      "te": "NCERT హిందీ బృందం"
    },
    "language": "Hindi",
    "medium": "Hindi",
    "academicYear": "2025-26",
    "pages": 120,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Swar-Vyanjan recognition, matras, rhythmic Hindi poems, and picture comprehension.",
      "te": "స్వర్-వ్యంజన్ అక్షరమాల, మాత్రా జ్ఞానం మరియు సరళ హిందీ కవితలు."
    },
    "chapters": [
      "Parivar & Khel",
      "Varna Mala & Matrayen",
      "Jeev-Jantu Poems",
      "Chitra Kathayen"
    ],
    "colors": [
      "#9A3412",
      "#EA580C"
    ],
    "icon": "📕"
  },
  {
    "id": "ab-sch-1-evs",
    "section": "school",
    "stage": "Primary Education (Classes 1–5)",
    "classLevel": "Class 1",
    "classNum": 1,
    "board": "Telangana State Board",
    "subject": "Environmental Studies",
    "examCategories": [],
    "title": {
      "en": "Our World Around Us (EVS) — Class 1",
      "te": "మన చుట్టూ ఉన్న ప్రపంచం — 1వ తరగతి"
    },
    "author": {
      "en": "TS SCERT Primary Board",
      "te": "TS SCERT ప్రాథమిక మండలి"
    },
    "language": "Telugu",
    "medium": "Bilingual (EN / TE)",
    "academicYear": "2025-26",
    "pages": 108,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://scert.telangana.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Body parts, good habits, domestic animals, clean water, and safe neighbourhood.",
      "te": "శరీర భాగాలు, మంచి అలవాట్లు, పెంపుడు జంతువులు మరియు పరిశుభ్రమైన పరిసరాలు."
    },
    "chapters": [
      "My Body & Clean Habits",
      "Animals & Birds Around Us",
      "Food, Water & Shelter",
      "Safety Rules"
    ],
    "colors": [
      "#0F766E",
      "#14B8A6"
    ],
    "icon": "🌿"
  },
  {
    "id": "ab-sch-2-math",
    "section": "school",
    "stage": "Primary Education (Classes 1–5)",
    "classLevel": "Class 2",
    "classNum": 2,
    "board": "NCERT",
    "subject": "Mathematics",
    "examCategories": [],
    "title": {
      "en": "Joyful Mathematics — Class 2",
      "te": "ఆనంద గణితం — 2వ తరగతి"
    },
    "author": {
      "en": "NCERT Primary Maths Wing",
      "te": "NCERT ప్రాథమిక గణిత విభాగం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 144,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Place value up to 999, two-digit addition/subtraction with carry, shapes, and clock reading.",
      "te": "999 వరకు స్థాన విలువ, రెండు అంకెల కూడికలు-తీసివేతలు, ఆకారాలు మరియు గడియారం."
    },
    "chapters": [
      "Counting in Tens & Hundreds",
      "2-Digit Addition & Borrowing",
      "2D/3D Shapes & Shadows",
      "Time, Calendar & Money"
    ],
    "colors": [
      "#0F172A",
      "#1D4ED8"
    ],
    "icon": "🔢"
  },
  {
    "id": "ab-sch-2-tel",
    "section": "school",
    "stage": "Primary Education (Classes 1–5)",
    "classLevel": "Class 2",
    "classNum": 2,
    "board": "Telangana State Board",
    "subject": "Telugu",
    "examCategories": [
      "AP TET",
      "DSC"
    ],
    "title": {
      "en": "జాబిలి తెలుగు వాచకం — Class 2",
      "te": "జాబిలి తెలుగు వాచకం — 2వ తరగతి"
    },
    "author": {
      "en": "TS SCERT Language Wing",
      "te": "TS SCERT భాషా విభాగం"
    },
    "language": "Telugu",
    "medium": "Telugu",
    "academicYear": "2025-26",
    "pages": 128,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://scert.telangana.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "గుణింతాలు, ద్విత్వాక్షర పదాలు, పండుగ గేయాలు మరియు నీతి కథలు.",
      "te": "గుణింతాలు, ద్విత్వాక్షర పదాలు, పండుగ గేయాలు మరియు నీతి కథలు."
    },
    "chapters": [
      "గుణింతపు పదాలు",
      "ఒత్తుల పరిచయం",
      "మంచి అలవాట్లు కథలు",
      "తెలుగు పండుగలు"
    ],
    "colors": [
      "#047857",
      "#064E3B"
    ],
    "icon": "📖"
  },
  {
    "id": "ab-sch-2-evs",
    "section": "school",
    "stage": "Primary Education (Classes 1–5)",
    "classLevel": "Class 2",
    "classNum": 2,
    "board": "ICSE",
    "subject": "Environmental Studies",
    "examCategories": [],
    "title": {
      "en": "Living Safely in Nature (EVS) — Class 2",
      "te": "ప్రకృతి మరియు ఆరోగ్యం (EVS) — 2వ తరగతి"
    },
    "author": {
      "en": "CISCE Primary Science Panel",
      "te": "CISCE ప్రాథమిక బృందం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 130,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://cisce.org",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Types of plants, healthy diet, seasons of India, community helpers, and transport modes.",
      "te": "మొక్కల రకాలు, సమతుల్య ఆహారం, భారత రుతువులు మరియు రవాణా సాధనాలు."
    },
    "chapters": [
      "Parts of Plants & Uses",
      "Seasons & Clothes",
      "Our Helpers & Festivals",
      "Road Safety & Transport"
    ],
    "colors": [
      "#15803D",
      "#166534"
    ],
    "icon": "🌱"
  },
  {
    "id": "ab-sch-3-math",
    "section": "school",
    "stage": "Primary Education (Classes 1–5)",
    "classLevel": "Class 3",
    "classNum": 3,
    "board": "CBSE",
    "subject": "Mathematics",
    "examCategories": [],
    "title": {
      "en": "Maths Mela — Class 3",
      "te": "మ్యాథ్స్ మేళా — 3వ తరగతి"
    },
    "author": {
      "en": "NCERT Mathematics Panel",
      "te": "NCERT గణిత బృందం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 156,
    "popular": true,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Four-digit numbers, multiplication tables, division sharing, metric length/weight, and fractions.",
      "te": "నాలుగు అంకెల సంఖ్యలు, గుణకారం, భాగాహారం, కొలతలు మరియు భిన్నాలు."
    },
    "chapters": [
      "Numbers up to 9999",
      "Multiplication Tables & Arrays",
      "Division & Equal Sharing",
      "Fractions, Length & Mass"
    ],
    "colors": [
      "#1E40AF",
      "#1E3A8A"
    ],
    "icon": "➗"
  },
  {
    "id": "ab-sch-3-eng",
    "section": "school",
    "stage": "Primary Education (Classes 1–5)",
    "classLevel": "Class 3",
    "classNum": 3,
    "board": "NCERT",
    "subject": "English",
    "examCategories": [],
    "title": {
      "en": "Santoor English Reader — Class 3",
      "te": "సంతూర్ ఇంగ్లీష్ రీడర్ — 3వ తరగతి"
    },
    "author": {
      "en": "NCERT English Wing",
      "te": "NCERT ఆంగ్ల విభాగం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 134,
    "popular": false,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Short plays, nouns/pronouns/verbs, punctuation basics, and expressive reading aloud.",
      "te": "చిన్న నాటికలు, నామవాచకం-సర్వనామం-క్రియ మరియు ఆంగ్ల పఠనాభ్యాసాలు."
    },
    "chapters": [
      "Colours & Friendship Tales",
      "Parts of Speech Basics",
      "Simple Present & Past",
      "Guided Paragraph Writing"
    ],
    "colors": [
      "#2563EB",
      "#1E3A8A"
    ],
    "icon": "📚"
  },
  {
    "id": "ab-sch-3-evs",
    "section": "school",
    "stage": "Primary Education (Classes 1–5)",
    "classLevel": "Class 3",
    "classNum": 3,
    "board": "Other Indian State Boards",
    "subject": "Environmental Studies",
    "examCategories": [],
    "title": {
      "en": "Our Wondrous World (EVS) — Class 3",
      "te": "మన అద్భుత ప్రపంచం (EVS) — 3వ తరగతి"
    },
    "author": {
      "en": "DIKSHA / NCERT Primary EVS",
      "te": "DIKSHA / NCERT EVS బృందం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 146,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://diksha.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Family trees, water conservation, shelter diversity, local food culture, and map directions.",
      "te": "కుటుంబ వృక్షం, నీటి సంరక్షణ, నివాస రకాలు మరియు దిక్కులు."
    },
    "chapters": [
      "Family & Community Ties",
      "Water & Rainwater Harvesting",
      "Foods Across India",
      "Things We Make & Do"
    ],
    "colors": [
      "#0D9488",
      "#115E59"
    ],
    "icon": "🌍"
  },
  {
    "id": "ab-sch-4-math",
    "section": "school",
    "stage": "Primary Education (Classes 1–5)",
    "classLevel": "Class 4",
    "classNum": 4,
    "board": "Andhra Pradesh State Board",
    "subject": "Mathematics",
    "examCategories": [
      "AP TET",
      "DSC"
    ],
    "title": {
      "en": "Mathematics Magic — Class 4",
      "te": "గణిత మేజిక్ — 4వ తరగతి (AP SCERT)"
    },
    "author": {
      "en": "AP SCERT Primary Maths Board",
      "te": "AP SCERT గణిత మండలి"
    },
    "language": "Telugu",
    "medium": "Bilingual (EN / TE)",
    "academicYear": "2025-26",
    "pages": 168,
    "popular": false,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://scert.ap.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "5-digit arithmetic, unitary method, symmetry, perimeter, prime factors, and bar charts.",
      "te": "5 అంకెల సంఖ్యలు, ఏకవస్తు పద్ధతి, సౌష్ఠవం, చుట్టుకొలత మరియు గ్రాఫ్‌లు."
    },
    "chapters": [
      "Large Numbers & Operations",
      "Factors, Multiples & Symmetry",
      "Perimeter of Polygons",
      "Data Tables & Pictographs"
    ],
    "colors": [
      "#1E3A8A",
      "#0F172A"
    ],
    "icon": "📐"
  },
  {
    "id": "ab-sch-4-eng",
    "section": "school",
    "stage": "Primary Education (Classes 1–5)",
    "classLevel": "Class 4",
    "classNum": 4,
    "board": "ICSE",
    "subject": "English",
    "examCategories": [],
    "title": {
      "en": "Junior English Grammar & Literature — Class 4",
      "te": "జూనియర్ ఇంగ్లీష్ గ్రామర్ — 4వ తరగతి"
    },
    "author": {
      "en": "CISCE Junior English Board",
      "te": "CISCE ఆంగ్ల బోర్డు"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 154,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://cisce.org",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Tenses, adjectives, prepositions, letter writing, and classic fables comprehension.",
      "te": "కాలాలు (Tenses), విశేషణాలు, విభక్తులు మరియు కథా అవగాహన."
    },
    "chapters": [
      "Tenses & Subject-Verb Agreement",
      "Adjectives & Prepositions",
      "Fables & Comprehension",
      "Informal Letter Writing"
    ],
    "colors": [
      "#312E81",
      "#4F46E5"
    ],
    "icon": "✍️"
  },
  {
    "id": "ab-sch-4-hi",
    "section": "school",
    "stage": "Primary Education (Classes 1–5)",
    "classLevel": "Class 4",
    "classNum": 4,
    "board": "CBSE",
    "subject": "Hindi",
    "examCategories": [],
    "title": {
      "en": "Veena / Rimjhim Hindi Reader — Class 4",
      "te": "వీణా హిందీ వాచకం — 4వ తరగతి"
    },
    "author": {
      "en": "CBSE / NCERT Hindi Cell",
      "te": "CBSE / NCERT హిందీ విభాగం"
    },
    "language": "Hindi",
    "medium": "Hindi",
    "academicYear": "2025-26",
    "pages": 148,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Vachan, Ling, Vilom Shabd, patriotic poems, and descriptive paragraphs in Hindi.",
      "te": "వచనం, లింగం, విలోమ శబ్దాలు, దేశభక్తి కవితలు మరియు హిందీ రచన."
    },
    "chapters": [
      "Khel-Kood & Prakriti",
      "Ling, Vachan & Vilom Shabd",
      "Muhavare Basics",
      "Anuchhed Lekhan"
    ],
    "colors": [
      "#B45309",
      "#92400E"
    ],
    "icon": "📕"
  },
  {
    "id": "ab-sch-5-evs",
    "section": "school",
    "stage": "Primary Education (Classes 1–5)",
    "classLevel": "Class 5",
    "classNum": 5,
    "board": "NCERT",
    "subject": "Environmental Studies",
    "examCategories": [
      "CTET",
      "AP TET",
      "DSC"
    ],
    "title": {
      "en": "Looking Around (EVS) — Class 5",
      "te": "చుట్టూ చూడండి (EVS) — 5వ తరగతి"
    },
    "author": {
      "en": "NCERT Primary Science Panel",
      "te": "NCERT EVS విభాగం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 198,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Animal super-senses, seed dispersal, Himalayan mountaineering, sun-earth-space, and historical forts.",
      "te": "జంతువుల ఇంద్రియాలు, విత్తన వ్యాప్తి, పర్వతారోహణ మరియు చారిత్రక కోటలు."
    },
    "chapters": [
      "Super Senses & Snakes",
      "Seed Dispersal & Agriculture",
      "Golconda Fort & Heritage",
      "Sunita in Space & Fuels"
    ],
    "colors": [
      "#065F46",
      "#047857"
    ],
    "icon": "🧭"
  },
  {
    "id": "ab-sch-5-tel",
    "section": "school",
    "stage": "Primary Education (Classes 1–5)",
    "classLevel": "Class 5",
    "classNum": 5,
    "board": "Andhra Pradesh State Board",
    "subject": "Telugu",
    "examCategories": [
      "AP TET",
      "DSC"
    ],
    "title": {
      "en": "తెలుగు తోట 5 (Padyalu & Vyakaranam) — Class 5",
      "te": "తెలుగు తోట — 5వ తరగతి (AP)"
    },
    "author": {
      "en": "AP SCERT Telugu Wing",
      "te": "AP SCERT తెలుగు విభాగం"
    },
    "language": "Telugu",
    "medium": "Telugu",
    "academicYear": "2025-26",
    "pages": 160,
    "popular": false,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://scert.ap.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "శతక పద్యాలు, తెలుగు మహాపురుషుల చరిత్ర, వాక్య రచన మరియు ప్రాథమిక సంధులు.",
      "te": "శతక పద్యాలు, తెలుగు మహాపురుషుల చరిత్ర, వాక్య రచన మరియు ప్రాథమిక సంధులు."
    },
    "chapters": [
      "శతక పద్యాలు & నీతి",
      "మన సంస్కృతి - పండుగలు",
      "క్రియా-విభక్తుల పరిచయం",
      "లేఖ రచన"
    ],
    "colors": [
      "#0F766E",
      "#065F46"
    ],
    "icon": "📜"
  },
  {
    "id": "ab-sch-6-math",
    "section": "school",
    "stage": "Upper Primary (Classes 6–8)",
    "classLevel": "Class 6",
    "classNum": 6,
    "board": "NCERT",
    "subject": "Mathematics",
    "examCategories": [
      "SSC",
      "CTET",
      "DSC"
    ],
    "title": {
      "en": "Ganita Prakash Mathematics — Class 6",
      "te": "గణిత ప్రకాశ్ — 6వ తరగతి"
    },
    "author": {
      "en": "NCERT Maths Dept",
      "te": "NCERT గణిత విభాగం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 212,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Number patterns, lines & angles, prime factorization, integers, fractions, perimeter & area.",
      "te": "సంఖ్యా నమూనాలు, రేఖలు & కోణాలు, ప్రధాన కారణాంకాలు, పూర్ణసంఖ్యలు మరియు భిన్నాలు."
    },
    "chapters": [
      "Patterns in Mathematics",
      "Lines, Angles & Construction",
      "Prime Numbers & HCF/LCM",
      "Integers, Fractions & Area"
    ],
    "colors": [
      "#1E3A8A",
      "#0F172A"
    ],
    "icon": "📐"
  },
  {
    "id": "ab-sch-6-eng",
    "section": "school",
    "stage": "Upper Primary (Classes 6–8)",
    "classLevel": "Class 6",
    "classNum": 6,
    "board": "CBSE",
    "subject": "English",
    "examCategories": [
      "CTET"
    ],
    "title": {
      "en": "Poorvi English Textbook — Class 6",
      "te": "పూర్వి ఇంగ్లీష్ — 6వ తరగతి"
    },
    "author": {
      "en": "NCERT / CBSE English Cell",
      "te": "NCERT / CBSE ఆంగ్ల విభాగం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 168,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Fables, Indian folk art, active-passive voice introduction, and diary/notice writing.",
      "te": "జానపద కథలు, భారతీయ కళలు మరియు ఆంగ్ల వ్యాకరణం - లేఖా రచన."
    },
    "chapters": [
      "Fables & Folk Tales",
      "Friendship & Kindness Poetry",
      "Tenses, Modals & Voice",
      "Notice & Diary Writing"
    ],
    "colors": [
      "#1D4ED8",
      "#3B82F6"
    ],
    "icon": "📖"
  },
  {
    "id": "ab-sch-6-soc",
    "section": "school",
    "stage": "Upper Primary (Classes 6–8)",
    "classLevel": "Class 6",
    "classNum": 6,
    "board": "Telangana State Board",
    "subject": "Social Studies",
    "examCategories": [
      "TSPSC",
      "DSC"
    ],
    "title": {
      "en": "Exploring Society & Early Civilizations (Social Studies) — Class 6",
      "te": "సాంఘిక శాస్త్రం — 6వ తరగతి (TS SCERT)"
    },
    "author": {
      "en": "TS SCERT Social Wing",
      "te": "TS SCERT సాంఘిక విభాగం"
    },
    "language": "Telugu",
    "medium": "Bilingual (EN / TE)",
    "academicYear": "2025-26",
    "pages": 188,
    "popular": false,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://scert.telangana.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Globes & maps, Indus cities, early Vedic kingdoms, village panchayats, and diversity in India.",
      "te": "గ్లోబు-మ్యాప్‌లు, హరప్పా నగరాలు, గ్రామ పంచాయతీ మరియు భారతీయ భిన్నత్వం."
    },
    "chapters": [
      "Reading Maps & Globes",
      "Earliest Cities & Kingdoms",
      "Grassroots Democracy (Panchayat)",
      "Culture & Diversity"
    ],
    "colors": [
      "#15803D",
      "#064E3B"
    ],
    "icon": "🗺️"
  },
  {
    "id": "ab-sch-8-soc",
    "section": "school",
    "stage": "Upper Primary (Classes 6–8)",
    "classLevel": "Class 8",
    "classNum": 8,
    "board": "Andhra Pradesh State Board",
    "subject": "Social Studies",
    "examCategories": [
      "APPSC",
      "DSC"
    ],
    "title": {
      "en": "Social Studies (Colonial History, Parliament & Resources) — Class 8",
      "te": "సాంఘిక శాస్త్రం — 8వ తరగతి (AP SCERT)"
    },
    "author": {
      "en": "AP SCERT Social Board",
      "te": "AP SCERT సాంఘిక బోర్డు"
    },
    "language": "Telugu",
    "medium": "Bilingual (EN / TE)",
    "academicYear": "2025-26",
    "pages": 226,
    "popular": false,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://scert.ap.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "1857 revolt, land revenue systems, Indian Parliament & judiciary, minerals, and industries.",
      "te": "1857 తిరుగుబాటు, పార్లమెంట్-న్యాయవ్యవస్థ, ఖనిజాలు మరియు పరిశ్రమలు."
    },
    "chapters": [
      "Minerals, Energy & Agriculture",
      "British Expansion & 1857 Revolt",
      "Constitutional Rights & Parliament",
      "Social Reformers (Phule, Veeresalingam)"
    ],
    "colors": [
      "#7C2D12",
      "#9A3412"
    ],
    "icon": "🏛️"
  },
  {
    "id": "ab-sch-9-soc",
    "section": "school",
    "stage": "Secondary Education (Classes 9–10)",
    "classLevel": "Class 9",
    "classNum": 9,
    "board": "Telangana State Board",
    "subject": "Social Studies",
    "examCategories": [
      "TSPSC",
      "SSC"
    ],
    "title": {
      "en": "Social Studies (Earth, Democracy, Banking & French Revolution) — Class 9",
      "te": "సాంఘిక శాస్త్రం — 9వ తరగతి (TS SCERT)"
    },
    "author": {
      "en": "TS SCERT Social Studies Dept",
      "te": "TS SCERT సాంఘిక విభాగం"
    },
    "language": "Telugu",
    "medium": "Bilingual (EN / TE)",
    "academicYear": "2025-26",
    "pages": 248,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://scert.telangana.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Hydrosphere & atmosphere, French & Russian revolutions, democratic elections, and credit/money.",
      "te": "జలావరణం-వాతావరణం, ఫ్రెంచ్ విప్లవం, ఎన్నికల వ్యవస్థ మరియు బ్యాంకింగ్."
    },
    "chapters": [
      "Atmosphere, Hydrosphere & Biosphere",
      "Democratic & Nationalist Revolutions",
      "Money, Banking & Credit",
      "Human Rights & Traffic Education"
    ],
    "colors": [
      "#0F766E",
      "#1E3A8A"
    ],
    "icon": "🌍"
  },
  {
    "id": "ab-sch-6-his",
    "section": "school",
    "stage": "Upper Primary (Classes 6–8)",
    "classLevel": "Class 6",
    "classNum": 6,
    "board": "NCERT",
    "subject": "History",
    "examCategories": [
      "UPSC",
      "APPSC",
      "TSPSC"
    ],
    "title": {
      "en": "Tapestry of the Past & Ancient India (History) — Class 6",
      "te": "ప్రాచీన భారత చరిత్ర — 6వ తరగతి"
    },
    "author": {
      "en": "NCERT Social Science Wing",
      "te": "NCERT సాంఘిక విభాగం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 184,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Harappan cities, Vedic texts, Mahajanapadas, Buddhism & Jainism, and Ashoka's Dhamma.",
      "te": "హరప్పా నగరాలు, వేద కాలం, మహాజనపదాలు, బౌద్ధ-జైన మతాలు మరియు అశోకుడు."
    },
    "chapters": [
      "Indus-Sarasvati Harappan Cities",
      "Vedic Age & Upanishads",
      "Mahajanapadas, Buddha & Mahavira",
      "Mauryan Empire & Ashoka"
    ],
    "colors": [
      "#78350F",
      "#B45309"
    ],
    "icon": "🏺"
  },
  {
    "id": "ab-sch-6-geo",
    "section": "school",
    "stage": "Upper Primary (Classes 6–8)",
    "classLevel": "Class 6",
    "classNum": 6,
    "board": "Andhra Pradesh State Board",
    "subject": "Geography",
    "examCategories": [
      "UPSC",
      "APPSC",
      "DSC"
    ],
    "title": {
      "en": "The Earth Our Habitat (Geography) — Class 6",
      "te": "భూమి మన ఆవాసం (భూగోళం) — 6వ తరగతి"
    },
    "author": {
      "en": "AP SCERT Social Wing",
      "te": "AP SCERT సాంఘిక విభాగం"
    },
    "language": "Telugu",
    "medium": "Bilingual (EN / TE)",
    "academicYear": "2025-26",
    "pages": 164,
    "popular": false,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://scert.ap.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Solar system, latitudes & longitudes, Earth rotation/revolution, landforms & continents.",
      "te": "సౌర కుటుంబం, అక్షాంశాలు-రేఖాంశాలు, భూభ్రమణం మరియు భూస్వరూపాలు."
    },
    "chapters": [
      "Solar System & Planets",
      "Latitudes, Longitudes & Time",
      "Motions of Earth & Seasons",
      "Major Landforms & Continents"
    ],
    "colors": [
      "#0E7490",
      "#155E75"
    ],
    "icon": "🌐"
  },
  {
    "id": "ab-sch-6-cs",
    "section": "school",
    "stage": "Upper Primary (Classes 6–8)",
    "classLevel": "Class 6",
    "classNum": 6,
    "board": "Other Indian State Boards",
    "subject": "Computer Science",
    "examCategories": [],
    "title": {
      "en": "Digital Literacy, Scratch Coding & Office Tools — Class 6",
      "te": "కంప్యూటర్ పరిచయం & స్క్రాచ్ కోడింగ్ — 6వ తరగతి"
    },
    "author": {
      "en": "State Computer Curriculum Cell",
      "te": "రాష్ట్ర కంప్యూటర్ విద్యా విభాగం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 140,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://diksha.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Computer hardware/OS basics, visual block coding in Scratch, word processing, and internet safety.",
      "te": "కంప్యూటర్ భాగాలు, స్క్రాచ్ బ్లాక్ కోడింగ్, డాక్యుమెంట్స్ మరియు ఇంటర్నెట్ భద్రత."
    },
    "chapters": [
      "Hardware, RAM & Storage",
      "Document Formatting & Tables",
      "Scratch Loops & Sprites",
      "Safe Browsing & Passwords"
    ],
    "colors": [
      "#4C1D95",
      "#6D28D9"
    ],
    "icon": "💻"
  },
  {
    "id": "ab-sch-7-math",
    "section": "school",
    "stage": "Upper Primary (Classes 6–8)",
    "classLevel": "Class 7",
    "classNum": 7,
    "board": "CBSE",
    "subject": "Mathematics",
    "examCategories": [
      "SSC",
      "RRB"
    ],
    "title": {
      "en": "Mathematics Class 7 (Integers, Congruence & Simple Interest)",
      "te": "గణితం — 7వ తరగతి (CBSE)"
    },
    "author": {
      "en": "NCERT Mathematics Authors",
      "te": "NCERT గణిత రచయితలు"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 240,
    "popular": false,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Operations on integers, fractions & decimals, simple equations, triangle properties, and percentage.",
      "te": "పూర్ణసంఖ్యలు, భిన్నాలు-దశాంశాలు, సరళ సమీకరణాలు మరియు త్రిభుజ ధర్మాలు."
    },
    "chapters": [
      "Integers & Rational Numbers",
      "Simple Linear Equations",
      "Lines, Angles & Triangles",
      "Comparing Quantities & Area"
    ],
    "colors": [
      "#1E3A8A",
      "#1E40AF"
    ],
    "icon": "🧮"
  },
  {
    "id": "ab-sch-7-sci",
    "section": "school",
    "stage": "Upper Primary (Classes 6–8)",
    "classLevel": "Class 7",
    "classNum": 7,
    "board": "NCERT",
    "subject": "Science",
    "examCategories": [
      "SSC",
      "RRB",
      "AP TET"
    ],
    "title": {
      "en": "Science (Nutrition, Heat, Acids & Respiration) — Class 7",
      "te": "విజ్ఞాన శాస్త్రం — 7వ తరగతి"
    },
    "author": {
      "en": "NCERT Class 7 Science Team",
      "te": "NCERT 7వ తరగతి సైన్స్ బృందం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 218,
    "popular": true,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Photosynthesis & nutrition, heat transfer (conduction/convection), acids-bases, and electric circuits.",
      "te": "కిరణజన్య సంయోగక్రియ, ఉష్ణ ప్రసారం, ఆమ్లాలు-క్షారాలు మరియు విద్యుత్ వలయాలు."
    },
    "chapters": [
      "Nutrition in Plants & Animals",
      "Heat, Acids & Physical Changes",
      "Respiration & Circulation",
      "Electric Current & Light Lenses"
    ],
    "colors": [
      "#0369A1",
      "#0284C7"
    ],
    "icon": "🔬"
  },
  {
    "id": "ab-sch-7-san",
    "section": "school",
    "stage": "Upper Primary (Classes 6–8)",
    "classLevel": "Class 7",
    "classNum": 7,
    "board": "NCERT",
    "subject": "Sanskrit",
    "examCategories": [
      "CTET"
    ],
    "title": {
      "en": "Ruchira Dwitiyo Bhagah (Sanskrit) — Class 7",
      "te": "రుచిరా ద్వితీయ భాగః (సంస్కృతం) — 7వ తరగతి"
    },
    "author": {
      "en": "NCERT Sanskrit Dept",
      "te": "NCERT సంస్కృత విభాగం"
    },
    "language": "Sanskrit",
    "medium": "Sanskrit",
    "academicYear": "2025-26",
    "pages": 118,
    "popular": false,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Sanskrit prose dialogues, Durbuddhih Vinashyati, Sadacharah slokas, and Avyaya/Pratyaya grammar.",
      "te": "సంస్కృత సంభాషణలు, దుర్బుద్ధిః వినశ్యతి, సదాచారః శ్లోకాలు మరియు అవ్యయ వ్యాకరణం."
    },
    "chapters": [
      "Subhashitani & Sadacharah",
      "Durbuddhih Vinashyati",
      "Swavalambanam & Pandita Ramabai",
      "Dhatu Roop & Karaka Vibhakti"
    ],
    "colors": [
      "#B45309",
      "#92400E"
    ],
    "icon": "🕉️"
  },
  {
    "id": "ab-sch-7-tel",
    "section": "school",
    "stage": "Upper Primary (Classes 6–8)",
    "classLevel": "Class 7",
    "classNum": 7,
    "board": "Telangana State Board",
    "subject": "Telugu",
    "examCategories": [
      "TSPSC",
      "DSC"
    ],
    "title": {
      "en": "నవవసంతం 2 తెలుగు వాచకం — Class 7",
      "te": "నవవసంతం 2 — 7వ తరగతి (TS SCERT)"
    },
    "author": {
      "en": "TS SCERT Language Committee",
      "te": "TS SCERT తెలుగు విభాగం"
    },
    "language": "Telugu",
    "medium": "Telugu",
    "academicYear": "2025-26",
    "pages": 172,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://scert.telangana.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "తెలంగాణ కవులు-రచనలు, శతక సుధ, సంధులు (సవర్ణదీర్ఘ, గుణ) మరియు వ్యాస రచన.",
      "te": "తెలంగాణ కవులు-రచనలు, శతక సుధ, సవర్ణదీర్ఘ-గుణ సంధులు మరియు వ్యాస రచన."
    },
    "chapters": [
      "చదువు & శతక సుధ",
      "రుద్రమదేవి & చారిత్రక గాథలు",
      "సవర్ణదీర్ఘ & గుణ సంధులు",
      "వ్యాసాలు & లేఖలు"
    ],
    "colors": [
      "#065F46",
      "#059669"
    ],
    "icon": "📜"
  },
  {
    "id": "ab-sch-7-hi",
    "section": "school",
    "stage": "Upper Primary (Classes 6–8)",
    "classLevel": "Class 7",
    "classNum": 7,
    "board": "CBSE",
    "subject": "Hindi",
    "examCategories": [],
    "title": {
      "en": "Vasant / Malhar Hindi Textbook — Class 7",
      "te": "వసంత్ హిందీ వాచకం — 7వ తరగతి"
    },
    "author": {
      "en": "NCERT Hindi Dept",
      "te": "NCERT హిందీ విభాగం"
    },
    "language": "Hindi",
    "medium": "Hindi",
    "academicYear": "2025-26",
    "pages": 152,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Hum Panchhi Unmukt Gagan Ke, Himalaya Ki Betiyan, and Karak/Samas/Upsarg grammar.",
      "te": "హిందీ కవితలు, కథలు, కారక్, సమాస మరియు ఉపసర్గ వ్యాకరణం."
    },
    "chapters": [
      "Hum Panchhi Unmukt Gagan Ke",
      "Himalaya Ki Betiyan & Rivers",
      "Karak, Sandhi & Upsarg",
      "Samvad & Patra Lekhan"
    ],
    "colors": [
      "#9A3412",
      "#C2410C"
    ],
    "icon": "📕"
  },
  {
    "id": "ab-sch-8-sci",
    "section": "school",
    "stage": "Upper Primary (Classes 6–8)",
    "classLevel": "Class 8",
    "classNum": 8,
    "board": "NCERT",
    "subject": "Science",
    "examCategories": [
      "SSC",
      "RRB",
      "NEET",
      "DSC"
    ],
    "title": {
      "en": "Science (Microorganisms, Force, Sound & Light) — Class 8",
      "te": "విజ్ఞాన శాస్త్రం — 8వ తరగతి"
    },
    "author": {
      "en": "NCERT Science Board",
      "te": "NCERT సైన్స్ బోర్డు"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 248,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Crop production, microorganisms, coal/petroleum, force & pressure, sound waves, and chemical effects of current.",
      "te": "సూక్ష్మజీవులు, బలం-పీడనం, ధ్వని తరంగాలు, విద్యుత్ రసాయన ప్రభావం మరియు పంట ఉత్పత్తి."
    },
    "chapters": [
      "Microorganisms: Friend & Foe",
      "Combustion, Coal & Petroleum",
      "Force, Pressure & Friction",
      "Sound, Light & Electroplating"
    ],
    "colors": [
      "#0369A1",
      "#0F172A"
    ],
    "icon": "⚗️"
  },
  {
    "id": "ab-sch-8-san",
    "section": "school",
    "stage": "Upper Primary (Classes 6–8)",
    "classLevel": "Class 8",
    "classNum": 8,
    "board": "CBSE",
    "subject": "Sanskrit",
    "examCategories": [
      "CTET"
    ],
    "title": {
      "en": "Ruchira Tritiyo Bhagah (Sanskrit) — Class 8",
      "te": "రుచిరా తృతీయ భాగః (సంస్కృతం) — 8వ తరగతి"
    },
    "author": {
      "en": "NCERT Sanskrit Dept",
      "te": "NCERT సంస్కృత విభాగం"
    },
    "language": "Sanskrit",
    "medium": "Sanskrit",
    "academicYear": "2025-26",
    "pages": 128,
    "popular": true,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Digrastabharatam, Aryabhatiyam, Savitribai Phule biography, and Sandhi/Pratyaya mastery.",
      "te": "డిజిభారతం, ఆర్యభటః, సావిత్రీబాయి ఫూలే చరిత్ర మరియు సంస్కృత సంధి వ్యాకరణం."
    },
    "chapters": [
      "Subhashitani & Digibharatam",
      "Kantakenaiva Kantakam",
      "Aryabhatiyam & Science",
      "Sandhi, Upapada & Pratyaya"
    ],
    "colors": [
      "#92400E",
      "#B45309"
    ],
    "icon": "🕉️"
  },
  {
    "id": "ab-sch-8-eng",
    "section": "school",
    "stage": "Upper Primary (Classes 6–8)",
    "classLevel": "Class 8",
    "classNum": 8,
    "board": "ICSE",
    "subject": "English",
    "examCategories": [],
    "title": {
      "en": "Honeydew Literature & Grammar Companion — Class 8",
      "te": "ఆంగ్ల సాహిత్యం & వ్యాకరణం — 8వ తరగతి"
    },
    "author": {
      "en": "NCERT / CISCE English Wing",
      "te": "NCERT / CISCE ఆంగ్ల బృందం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 180,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://cisce.org",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "War & peace literature, tsunami narratives, reported speech, active-passive voice, and essay composition.",
      "te": "ఆంగ్ల సాహిత్య పాఠాలు, రిపోర్టెడ్ స్పీచ్, యాక్టివ్-పాసివ్ వాయిస్ మరియు వ్యాస రచన."
    },
    "chapters": [
      "The Best Christmas Present",
      "The Tsunami & Geography Lesson",
      "Voice & Reported Speech",
      "Formal Letters & Precis"
    ],
    "colors": [
      "#1E40AF",
      "#312E81"
    ],
    "icon": "📘"
  },
  {
    "id": "ab-sch-8-pol",
    "section": "school",
    "stage": "Upper Primary (Classes 6–8)",
    "classLevel": "Class 8",
    "classNum": 8,
    "board": "NCERT",
    "subject": "Political Science",
    "examCategories": [
      "UPSC",
      "APPSC",
      "TSPSC"
    ],
    "title": {
      "en": "Social & Political Life III (Indian Constitution & Judiciary) — Class 8",
      "te": "భారత రాజ్యాంగం & న్యాయవ్యవస్థ — 8వ తరగతి"
    },
    "author": {
      "en": "NCERT Civics Panel",
      "te": "NCERT పౌరశాస్త్ర బృందం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 156,
    "popular": false,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Key features of Indian Constitution, secularism, Parliament law-making, Judiciary hierarchy, and FIR/rights.",
      "te": "భారత రాజ్యాంగ లక్షణాలు, లౌకికవాదం, పార్లమెంట్ చట్టాలు మరియు న్యాయవ్యవస్థ."
    },
    "chapters": [
      "The Indian Constitution",
      "Parliament & Making of Laws",
      "Judiciary & Criminal Justice",
      "Public Facilities & Social Justice"
    ],
    "colors": [
      "#881337",
      "#9F1239"
    ],
    "icon": "⚖️"
  },
  {
    "id": "ab-sch-9-math",
    "section": "school",
    "stage": "Secondary Education (Classes 9–10)",
    "classLevel": "Class 9",
    "classNum": 9,
    "board": "NCERT",
    "subject": "Mathematics",
    "examCategories": [
      "SSC",
      "JEE",
      "NDA"
    ],
    "title": {
      "en": "Mathematics Class 9 (Polynomials, Euclid & Heron's Formula)",
      "te": "గణితం — 9వ తరగతి (NCERT)"
    },
    "author": {
      "en": "NCERT Secondary Maths Team",
      "te": "NCERT 9వ తరగతి గణిత బృందం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 310,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Irrational numbers, Remainder/Factor Theorem, Euclid's geometry, circle chords, surface areas & probability.",
      "te": "కరణీయ సంఖ్యలు, బహుపదులు, యూక్లిడ్ రేఖాగణితం, వృత్త ధర్మాలు మరియు సంభావ్యత."
    },
    "chapters": [
      "Number Systems & Surds",
      "Polynomials & Linear Eqs in 2 Var",
      "Triangles & Circle Theorems",
      "Heron Formula, Spheres & Statistics"
    ],
    "colors": [
      "#0F172A",
      "#1E3A8A"
    ],
    "icon": "📐"
  },
  {
    "id": "ab-sch-9-phy",
    "section": "school",
    "stage": "Secondary Education (Classes 9–10)",
    "classLevel": "Class 9",
    "classNum": 9,
    "board": "Andhra Pradesh State Board",
    "subject": "Physics",
    "examCategories": [
      "JEE",
      "NEET",
      "DSC"
    ],
    "title": {
      "en": "Physical Science Class 9 (Motion, Newton's Laws & Gravitation)",
      "te": "భౌతిక శాస్త్రం — 9వ తరగతి (AP SCERT)"
    },
    "author": {
      "en": "AP SCERT Physical Science Wing",
      "te": "AP SCERT భౌతిక శాస్త్ర బృందం"
    },
    "language": "Telugu",
    "medium": "Bilingual (EN / TE)",
    "academicYear": "2025-26",
    "pages": 224,
    "popular": false,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://scert.ap.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Equations of motion, momentum conservation, universal gravitation, Archimedes principle & sound.",
      "te": "చలన సమీకరణాలు, ద్రవ్యవేగ నిత్యత్వం, గురుత్వాకర్షణ, ఆర్కిమెడిస్ సూత్రం మరియు ధ్వని."
    },
    "chapters": [
      "Motion & Graphical Analysis",
      "Newton Laws & Momentum",
      "Gravitation & Floating Bodies",
      "Work, Energy & Sound Waves"
    ],
    "colors": [
      "#1D4ED8",
      "#1E3A8A"
    ],
    "icon": "⚡"
  },
  {
    "id": "ab-sch-9-chem",
    "section": "school",
    "stage": "Secondary Education (Classes 9–10)",
    "classLevel": "Class 9",
    "classNum": 9,
    "board": "ICSE",
    "subject": "Chemistry",
    "examCategories": [
      "JEE",
      "NEET"
    ],
    "title": {
      "en": "Concise Secondary Chemistry (Matter, Mole Concept & Atomic Structure) — Class 9",
      "te": "రసాయన శాస్త్రం — 9వ తరగతి (ICSE)"
    },
    "author": {
      "en": "CISCE / NCERT Chemistry Panel",
      "te": "CISCE / NCERT రసాయన బృందం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 206,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://cisce.org",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "States of matter, Avogadro mole concept, Dalton/Bohr atomic models, isotopes, and valency.",
      "te": "పదార్థ స్థితులు, మోల్ భావన, పరమాణు నిర్మాణం, ఐసోటోపులు మరియు సంయోజకత."
    },
    "chapters": [
      "Matter & Separation Techniques",
      "Atoms, Molecules & Mole Concept",
      "Bohr Model & Valency",
      "Chemical Equations & Gas Laws"
    ],
    "colors": [
      "#5B21B6",
      "#6D28D9"
    ],
    "icon": "🧪"
  },
  {
    "id": "ab-sch-9-bio",
    "section": "school",
    "stage": "Secondary Education (Classes 9–10)",
    "classLevel": "Class 9",
    "classNum": 9,
    "board": "Telangana State Board",
    "subject": "Biology",
    "examCategories": [
      "NEET",
      "DSC"
    ],
    "title": {
      "en": "Biological Science Class 9 (Cell Biology, Tissues & Biodiversity)",
      "te": "జీవ శాస్త్రం — 9వ తరగతి (TS SCERT)"
    },
    "author": {
      "en": "TS SCERT Biology Wing",
      "te": "TS SCERT జీవశాస్త్ర విభాగం"
    },
    "language": "Telugu",
    "medium": "Bilingual (EN / TE)",
    "academicYear": "2025-26",
    "pages": 212,
    "popular": false,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://scert.telangana.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Prokaryotic/eukaryotic organelles, plant & animal tissues, Five Kingdom classification, and biogeochemical cycles.",
      "te": "కణ నిర్మాణం, వృక్ష-జంతు కణజాలాలు, జీవుల వర్గీకరణ మరియు పర్యావరణ చక్రాలు."
    },
    "chapters": [
      "The Fundamental Unit of Life (Cell)",
      "Plant & Animal Tissues",
      "Five Kingdom Classification",
      "Soil Pollution & Biogeochemical Cycles"
    ],
    "colors": [
      "#047857",
      "#065F46"
    ],
    "icon": "🧬"
  },
  {
    "id": "ab-sch-9-eng",
    "section": "school",
    "stage": "Secondary Education (Classes 9–10)",
    "classLevel": "Class 9",
    "classNum": 9,
    "board": "CBSE",
    "subject": "English",
    "examCategories": [],
    "title": {
      "en": "Beehive & Moments English Reader — Class 9",
      "te": "బీహైవ్ & మూమెంట్స్ ఇంగ్లీష్ — 9వ తరగతి"
    },
    "author": {
      "en": "NCERT Secondary English Panel",
      "te": "NCERT ఆంగ్ల బృందం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 186,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Modern prose, Robert Frost & Yeats poetry, determiners, modals, and analytical article writing.",
      "te": "ఆధునిక గద్యం, కవిత్వం, డిటర్మైనర్లు, మోడల్స్ మరియు వ్యాస రచన."
    },
    "chapters": [
      "The Fun They Had & Road Not Taken",
      "A Truly Beautiful Mind",
      "Determiners, Tenses & Modals",
      "Story & Descriptive Paragraphs"
    ],
    "colors": [
      "#2563EB",
      "#1E40AF"
    ],
    "icon": "📖"
  },
  {
    "id": "ab-sch-9-hi",
    "section": "school",
    "stage": "Secondary Education (Classes 9–10)",
    "classLevel": "Class 9",
    "classNum": 9,
    "board": "NCERT",
    "subject": "Hindi",
    "examCategories": [],
    "title": {
      "en": "Kshitij & Kritika Part 1 Hindi — Class 9",
      "te": "క్షితిజ్ భాగ 1 హిందీ — 9వ తరగతి"
    },
    "author": {
      "en": "NCERT Hindi Department",
      "te": "NCERT హిందీ విభాగం"
    },
    "language": "Hindi",
    "medium": "Hindi",
    "academicYear": "2025-26",
    "pages": 174,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Kabir Sakhiyan, Premchand's Do Bailon Ki Katha, Upasarg-Pratyaya, Samas, and Alankar.",
      "te": "కబీర్ సాఖియాన్, ప్రేమ్‌చంద్ కథలు, సమాసం మరియు అలంకారాలు."
    },
    "chapters": [
      "Do Bailon Ki Katha",
      "Kabir Sakhiyan & Raskhan",
      "Upsarg, Pratyaya & Samas",
      "Alankar & Vakya Bhed"
    ],
    "colors": [
      "#9A3412",
      "#7C2D12"
    ],
    "icon": "📕"
  },
  {
    "id": "ab-sch-9-tel",
    "section": "school",
    "stage": "Secondary Education (Classes 9–10)",
    "classLevel": "Class 9",
    "classNum": 9,
    "board": "Andhra Pradesh State Board",
    "subject": "Telugu",
    "examCategories": [
      "APPSC",
      "AP TET",
      "DSC"
    ],
    "title": {
      "en": "తెలుగు వాచకం — Class 9 (శాంతి కాంక్ష & వ్యాకరణం)",
      "te": "తెలుగు వాచకం — 9వ తరగతి (AP SCERT)"
    },
    "author": {
      "en": "AP SCERT Secondary Telugu Wing",
      "te": "AP SCERT తెలుగు విభాగం"
    },
    "language": "Telugu",
    "medium": "Telugu",
    "academicYear": "2025-26",
    "pages": 180,
    "popular": false,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://scert.ap.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "తిక్కన, పోతన పద్యాలు, ధర్మార్జునులు, ద్విగు-ద్వంద్వ సమాసాలు మరియు ఛందస్సు పరిచయం.",
      "te": "తిక్కన-పోతన పద్యాలు, సమాసాలు, సంధులు మరియు ఛందస్సు."
    },
    "chapters": [
      "శాంతికాంక్ష & శివతాండవం",
      "స్వభాష & తీర్పు పాఠాలు",
      "సవర్ణదీర్ఘ, యణాదేశ, త్రిక సంధులు",
      "ఛందస్సు & అలంకారాలు"
    ],
    "colors": [
      "#065F46",
      "#047857"
    ],
    "icon": "📜"
  },
  {
    "id": "ab-sch-9-eco",
    "section": "school",
    "stage": "Secondary Education (Classes 9–10)",
    "classLevel": "Class 9",
    "classNum": 9,
    "board": "NCERT",
    "subject": "Economics",
    "examCategories": [
      "UPSC",
      "SSC"
    ],
    "title": {
      "en": "Economics Class 9 (People as Resource, Poverty & Food Security)",
      "te": "అర్థశాస్త్రం — 9వ తరగతి"
    },
    "author": {
      "en": "NCERT Economics Panel",
      "te": "NCERT అర్థశాస్త్ర బృందం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 122,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Human capital formation, disguised unemployment, poverty line estimation, and PDS/MSP food security.",
      "te": "మానవ మూలధనం, నిరుద్యోగం రకాలు, పేదరిక రేఖ మరియు ఆహార భద్రత (PDS/MSP)."
    },
    "chapters": [
      "Village Palampur Production Factors",
      "People as Resource & Literacy",
      "Poverty as a Challenge",
      "Food Security, Buffer Stock & PDS"
    ],
    "colors": [
      "#0F766E",
      "#134E4A"
    ],
    "icon": "📊"
  },
  {
    "id": "ab-sch-10-phy",
    "section": "school",
    "stage": "Secondary Education (Classes 9–10)",
    "classLevel": "Class 10",
    "classNum": 10,
    "board": "Telangana State Board",
    "subject": "Physics",
    "examCategories": [
      "JEE",
      "NEET",
      "RRB",
      "DSC"
    ],
    "title": {
      "en": "Physical Science Class 10 (Optics, Ohm's Law & Electromagnetism)",
      "te": "భౌతిక శాస్త్రం — 10వ తరగతి (TS SCERT)"
    },
    "author": {
      "en": "TS SCERT Physical Science Board",
      "te": "TS SCERT భౌతిక శాస్త్ర బృందం"
    },
    "language": "Telugu",
    "medium": "Bilingual (EN / TE)",
    "academicYear": "2025-26",
    "pages": 260,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://scert.telangana.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Snell's law refraction, human eye defects & lenses, series/parallel resistors, and Faraday's induction.",
      "te": "స్నెల్ నియమం, మానవ నేత్ర లోపాలు, శ్రేణి-సమాంతర నిరోధాలు మరియు విద్యుదయస్కాంత ప్రేరణ."
    },
    "chapters": [
      "Refraction at Curved Surfaces",
      "Human Eye & Prism Dispersion",
      "Electric Current & Kirchhoff Rules",
      "Electromagnetism & Induction"
    ],
    "colors": [
      "#1E3A8A",
      "#1D4ED8"
    ],
    "icon": "⚡"
  },
  {
    "id": "ab-sch-10-chem",
    "section": "school",
    "stage": "Secondary Education (Classes 9–10)",
    "classLevel": "Class 10",
    "classNum": 10,
    "board": "CBSE",
    "subject": "Chemistry",
    "examCategories": [
      "JEE",
      "NEET",
      "SSC"
    ],
    "title": {
      "en": "Secondary Chemistry Class 10 (Chemical Equations, Periodic Table & Carbon)",
      "te": "రసాయన శాస్త్రం — 10వ తరగతి (CBSE)"
    },
    "author": {
      "en": "NCERT / CBSE Chemistry Wing",
      "te": "NCERT / CBSE రసాయన బృందం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 210,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Redox reactions, pH scale & chlor-alkali, metallurgy, covalent carbon compounds, and functional groups.",
      "te": "ఆక్సీకరణ-క్షయకరణ చర్యలు, pH స్కేలు, లోహ సంగ్రహణ మరియు కార్బన్ సమ్మేళనాలు."
    },
    "chapters": [
      "Chemical Reactions & Redox",
      "Acids, Bases, Salts & pH",
      "Metals, Non-Metals & Metallurgy",
      "Carbon Compounds & IUPAC Naming"
    ],
    "colors": [
      "#6D28D9",
      "#4C1D95"
    ],
    "icon": "⚗️"
  },
  {
    "id": "ab-sch-10-bio",
    "section": "school",
    "stage": "Secondary Education (Classes 9–10)",
    "classLevel": "Class 10",
    "classNum": 10,
    "board": "Andhra Pradesh State Board",
    "subject": "Biology",
    "examCategories": [
      "NEET",
      "DSC"
    ],
    "title": {
      "en": "Biological Science Class 10 (Nutrition, Respiration, Nephron & Heredity)",
      "te": "జీవ శాస్త్రం — 10వ తరగతి (AP SCERT)"
    },
    "author": {
      "en": "AP SCERT Biology Committee",
      "te": "AP SCERT జీవశాస్త్ర కమిటీ"
    },
    "language": "Telugu",
    "medium": "Bilingual (EN / TE)",
    "academicYear": "2025-26",
    "pages": 232,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://scert.ap.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Chloroplast photosynthesis, double circulation heart, human nephron excretion, and Mendelian genetics.",
      "te": "హరితరేణువు కిరణజన్య సంయోగక్రియ, గుండె ప్రసరణ, నెఫ్రాన్ విసర్జన మరియు జన్యుశాస్త్రం."
    },
    "chapters": [
      "Nutrition & Photosynthesis",
      "Respiration & Heart Circulation",
      "Excretion (Nephron) & Control",
      "Reproduction & Mendel Heredity"
    ],
    "colors": [
      "#047857",
      "#14532D"
    ],
    "icon": "🧬"
  },
  {
    "id": "ab-sch-10-eng",
    "section": "school",
    "stage": "Secondary Education (Classes 9–10)",
    "classLevel": "Class 10",
    "classNum": 10,
    "board": "NCERT",
    "subject": "English",
    "examCategories": [
      "SSC"
    ],
    "title": {
      "en": "First Flight & Footprints Without Feet — Class 10",
      "te": "ఫస్ట్ ఫ్లైట్ ఇంగ్లీష్ — 10వ తరగతి"
    },
    "author": {
      "en": "NCERT Class 10 English Board",
      "te": "NCERT 10వ తరగతి ఆంగ్ల బోర్డు"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 194,
    "popular": true,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Nelson Mandela Long Walk to Freedom, Anne Frank diary, reported speech transformations, and formal letters.",
      "te": "నెల్సన్ మండేలా ఆత్మకథ, ఆన్ ఫ్రాంక్ డైరీ, గ్రామర్ మరియు లేఖా రచన."
    },
    "chapters": [
      "A Letter to God & Mandela",
      "From the Diary of Anne Frank",
      "Editing, Gap Filling & Clauses",
      "Formal Complaint & Inquiry Letters"
    ],
    "colors": [
      "#1E40AF",
      "#0F172A"
    ],
    "icon": "📘"
  },
  {
    "id": "ab-sch-10-san",
    "section": "school",
    "stage": "Secondary Education (Classes 9–10)",
    "classLevel": "Class 10",
    "classNum": 10,
    "board": "NCERT",
    "subject": "Sanskrit",
    "examCategories": [
      "AP TET",
      "DSC"
    ],
    "title": {
      "en": "Shemushi Dwitiyo Bhagah (Sanskrit) — Class 10",
      "te": "శేముషి ద్వితీయ భాగః (సంస్కృతం) — 10వ తరగతి"
    },
    "author": {
      "en": "NCERT Sanskrit Dept",
      "te": "NCERT సంస్కృత విభాగం"
    },
    "language": "Sanskrit",
    "medium": "Sanskrit",
    "academicYear": "2025-26",
    "pages": 138,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Shuchiparyavaranam, Budhirbalavati Sada, Vyakarana Sandhi/Samasa/Pratyaya, and Anvaya sloka mastery.",
      "te": "శుచిపర్యావరణం, బుద్ధిర్బలవతీ సదా, సంస్కృత సంధి-సమాస-ప్రత్యయ వ్యాకరణం."
    },
    "chapters": [
      "Shuchiparyavaranam & Budhirbalavati",
      "Janani Tulyavatsala & Subhashitani",
      "Vyanjana & Visarga Sandhi",
      "Samasa, Vachya & Chitra Varnan"
    ],
    "colors": [
      "#B45309",
      "#78350F"
    ],
    "icon": "🕉️"
  },
  {
    "id": "ab-sch-10-san-ap",
    "section": "school",
    "stage": "Secondary Education (Classes 9–10)",
    "classLevel": "Class 10",
    "classNum": 10,
    "board": "Andhra Pradesh State Board",
    "subject": "Sanskrit",
    "examCategories": [
      "APPSC"
    ],
    "title": {
      "en": "Samskrita Bhasha Manjari (Secondary Sanskrit) — Class 10 (AP)",
      "te": "సంస్కృత భాషా మంజరి — 10వ తరగతి (AP)"
    },
    "author": {
      "en": "AP SCERT Oriental Sanskrit Wing",
      "te": "AP SCERT సంస్కృత విభాగం"
    },
    "language": "Sanskrit",
    "medium": "Bilingual (SA / TE)",
    "academicYear": "2025-26",
    "pages": 146,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://scert.ap.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Andhra Pradesh Class 10 First/Composite Sanskrit covering Kavya stories, Shabdaroopas & Telugu translations.",
      "te": "ఆంధ్రప్రదేశ్ 10వ తరగతి సంస్కృత పాఠాలు, శబ్దరూపాలు మరియు తెలుగు వ్యాఖ్య."
    },
    "chapters": [
      "కథా సాహిత్యం & శ్లోకాలు",
      "రామ-రమా-ఫల శబ్దరూపాలు",
      "సంధి-సమాస నియమాలు",
      "సంస్కృత అనువాద అభ్యాసం"
    ],
    "colors": [
      "#92400E",
      "#D97706"
    ],
    "icon": "📜"
  },
  {
    "id": "ab-sch-10-cs",
    "section": "school",
    "stage": "Secondary Education (Classes 9–10)",
    "classLevel": "Class 10",
    "classNum": 10,
    "board": "ICSE",
    "subject": "Computer Science",
    "examCategories": [],
    "title": {
      "en": "ICSE Computer Applications (Java OOP & Arrays) — Class 10",
      "te": "ICSE కంప్యూటర్ అప్లికేషన్స్ (జావా OOP) — 10వ తరగతి"
    },
    "author": {
      "en": "CISCE Computing Authors",
      "te": "CISCE కంప్యూటర్ రచయితలు"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 250,
    "popular": false,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://cisce.org",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Java classes, objects, constructors, method overloading, string manipulation, and 1D/2D array sorting.",
      "te": "జావా క్లాసులు, ఆబ్జెక్ట్స్, స్ట్రింగ్ ఫంక్షన్స్ మరియు అర్రే సార్టింగ్ అల్గారిథమ్స్."
    },
    "chapters": [
      "Classes, Constructors & Encapsulation",
      "Loops & User-Defined Methods",
      "Arrays (Linear/Binary Search, Bubble Sort)",
      "String Handling & Wrapper Classes"
    ],
    "colors": [
      "#4C1D95",
      "#312E81"
    ],
    "icon": "💻"
  },
  {
    "id": "ab-sch-11-math",
    "section": "school",
    "stage": "Intermediate / Senior Secondary (Classes 11–12)",
    "classLevel": "Class 11",
    "classNum": 11,
    "board": "NCERT",
    "subject": "Mathematics",
    "examCategories": [
      "JEE",
      "NDA",
      "CDS"
    ],
    "title": {
      "en": "Mathematics (Sets, Trigonometry, Conics & Limits) — Class 11",
      "te": "గణితం — 11వ తరగతి (NCERT)"
    },
    "author": {
      "en": "NCERT Senior Maths Committee",
      "te": "NCERT గణిత కమిటీ"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 420,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Sets & relations, trigonometric equations, complex numbers, Permutations & Combinations, conics & derivatives.",
      "te": "సమితులు, త్రికోణమితి సమీకరణాలు, సంకీర్ణ సంఖ్యలు, ప్రస్తారాలు-సంయోగాలు మరియు శంకుచ్ఛేదాలు."
    },
    "chapters": [
      "Sets, Relations & Functions",
      "Complex Numbers & Binomial Theorem",
      "Straight Lines & Conic Sections",
      "Limits, Derivatives & Probability"
    ],
    "colors": [
      "#0F172A",
      "#1E40AF"
    ],
    "icon": "📈"
  },
  {
    "id": "ab-sch-11-chem",
    "section": "school",
    "stage": "Intermediate / Senior Secondary (Classes 11–12)",
    "classLevel": "Class 11",
    "classNum": 11,
    "board": "NCERT",
    "subject": "Chemistry",
    "examCategories": [
      "JEE",
      "NEET"
    ],
    "title": {
      "en": "Chemistry Part I & II (Thermodynamics, Equilibrium & GOC) — Class 11",
      "te": "రసాయన శాస్త్రం — 11వ తరగతి"
    },
    "author": {
      "en": "NCERT Chemistry Editorial Wing",
      "te": "NCERT రసాయన బృందం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 390,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Mole stoichiometry, quantum numbers, VSEPR hybridization, enthalpy/entropy, equilibrium & GOC basics.",
      "te": "మోల్ గణన, క్వాంటం సంఖ్యలు, VSEPR సంకరీకరణం, ఎంథాల్పీ, సమతాస్థితి మరియు GOC."
    },
    "chapters": [
      "Atomic Structure & Periodicity",
      "Chemical Bonding & VSEPR",
      "Thermodynamics & Equilibrium",
      "Hydrocarbons & Organic Mechanism"
    ],
    "colors": [
      "#5B21B6",
      "#7C3AED"
    ],
    "icon": "🧪"
  },
  {
    "id": "ab-sch-11-bio",
    "section": "school",
    "stage": "Intermediate / Senior Secondary (Classes 11–12)",
    "classLevel": "Class 11",
    "classNum": 11,
    "board": "NCERT",
    "subject": "Biology",
    "examCategories": [
      "NEET"
    ],
    "title": {
      "en": "Biology Class 11 (Plant Kingdom, Cell Cycle & Human Physiology)",
      "te": "జీవ శాస్త్రం — 11వ తరగతి"
    },
    "author": {
      "en": "NCERT Biology Panel",
      "te": "NCERT జీవశాస్త్ర బృందం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 344,
    "popular": true,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Taxonomy, plant anatomy, mitosis/meiosis cell division, C3/C4 photosynthesis, neural & endocrine systems.",
      "te": "వర్గీకరణ శాస్త్రం, మైటాసిస్-మియాసిస్, C3/C4 కిరణజన్య సంయోగక్రియ మరియు నాడీ-అంతఃస్రావి వ్యవస్థలు."
    },
    "chapters": [
      "Biological Classification & Kingdoms",
      "Cell Cycle & Cell Division",
      "Photosynthesis & Plant Respiration",
      "Neural, Cardiac & Renal Physiology"
    ],
    "colors": [
      "#047857",
      "#065F46"
    ],
    "icon": "🧬"
  },
  {
    "id": "ab-sch-11-san",
    "section": "school",
    "stage": "Intermediate / Senior Secondary (Classes 11–12)",
    "classLevel": "Class 11",
    "classNum": 11,
    "board": "NCERT",
    "subject": "Sanskrit",
    "examCategories": [],
    "title": {
      "en": "Bhaswati Prathamo Bhagah (Senior Sanskrit) — Class 11",
      "te": "భాస్వతీ ప్రథమ భాగః (సంస్కృతం) — 11వ తరగతి"
    },
    "author": {
      "en": "NCERT Sanskrit Academy",
      "te": "NCERT సంస్కృత అకాడమీ"
    },
    "language": "Sanskrit",
    "medium": "Sanskrit",
    "academicYear": "2025-26",
    "pages": 162,
    "popular": false,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Vedic hymns, Kalidasa & Bhasa dramatic excerpts, Chhandas meters, and Alankara literary theory.",
      "te": "వేద సూక్తాలు, కాళిదాస-భాస నాటక భాగాలు, ఛందస్సు మరియు అలంకార శాస్త్రం."
    },
    "chapters": [
      "Kushaloprashnah & Vedamritam",
      "Ritu-Chitranam & Natyanshah",
      "Chhandas (Anushtup, Indravajra)",
      "Upama, Rupaka & Utpreksha Alankara"
    ],
    "colors": [
      "#92400E",
      "#B45309"
    ],
    "icon": "🕉️"
  },
  {
    "id": "ab-sch-11-geo",
    "section": "school",
    "stage": "Intermediate / Senior Secondary (Classes 11–12)",
    "classLevel": "Class 11",
    "classNum": 11,
    "board": "NCERT",
    "subject": "Geography",
    "examCategories": [
      "UPSC",
      "APPSC",
      "TSPSC"
    ],
    "title": {
      "en": "Fundamentals of Physical Geography & India Physical Environment — Class 11",
      "te": "భౌతిక భూగోళ శాస్త్రం — 11వ తరగతి"
    },
    "author": {
      "en": "NCERT Geography Wing",
      "te": "NCERT భూగోళ విభాగం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 290,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Plate tectonics, atmospheric circulation, El Nino & Indian monsoon, drainage basins, soils & biosphere.",
      "te": "ప్లేట్ టెక్టోనిక్స్, వాతావరణ ప్రసరణ, ఎల్ నినో-రుతుపవనాలు, నేలలు మరియు జీవావరణం."
    },
    "chapters": [
      "Interior of Earth & Plate Tectonics",
      "Atmosphere, Cyclones & Climate",
      "Indian Physiography & Drainage",
      "Soils, Natural Vegetation & Hazards"
    ],
    "colors": [
      "#0E7490",
      "#0F172A"
    ],
    "icon": "🌏"
  },
  {
    "id": "ab-sch-11-cs",
    "section": "school",
    "stage": "Intermediate / Senior Secondary (Classes 11–12)",
    "classLevel": "Class 11",
    "classNum": 11,
    "board": "CBSE",
    "subject": "Computer Science",
    "examCategories": [],
    "title": {
      "en": "Computer Science with Python (Flow, Strings & Cyber Law) — Class 11",
      "te": "కంప్యూటర్ సైన్స్ (పైథాన్) — 11వ తరగతి"
    },
    "author": {
      "en": "NCERT / CBSE CS Board",
      "te": "NCERT / CBSE కంప్యూటర్ బోర్డు"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 268,
    "popular": true,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Number systems (Binary/Hex), Boolean gates, Python loops, lists, tuples, dictionaries, and cyber safety.",
      "te": "బైనరీ/హెక్సా సంఖ్యలు, బూలియన్ గేట్లు, పైథాన్ లూప్స్, లిస్ట్స్ మరియు సైబర్ చట్టాలు."
    },
    "chapters": [
      "Computer Systems & Boolean Logic",
      "Python Control Flow & Functions",
      "Strings, Lists, Tuples & Dicts",
      "Society, Cyber Law & IT Act"
    ],
    "colors": [
      "#4C1D95",
      "#1E3A8A"
    ],
    "icon": "🐍"
  },
  {
    "id": "ab-sch-12-math",
    "section": "school",
    "stage": "Intermediate / Senior Secondary (Classes 11–12)",
    "classLevel": "Class 12",
    "classNum": 12,
    "board": "NCERT",
    "subject": "Mathematics",
    "examCategories": [
      "JEE",
      "NDA",
      "GATE"
    ],
    "title": {
      "en": "Mathematics Part I & II (Matrices, Calculus & Vectors) — Class 12",
      "te": "గణితం పార్ట్ I & II — 12వ తరగతి"
    },
    "author": {
      "en": "NCERT Class 12 Maths Board",
      "te": "NCERT 12వ తరగతి గణిత బోర్డు"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 448,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Determinants & matrices, continuity & differentiability, integrals, differential equations, 3D vectors & Bayes.",
      "te": "మాత్రికలు-నిర్ధారకాలు, అవకలనం, సమాకలనం, అవకలన సమీకరణాలు మరియు సదిశ బీజగణితం."
    },
    "chapters": [
      "Relations, Matrices & Determinants",
      "Continuity & Applications of Derivatives",
      "Definite Integrals & Area Under Curves",
      "3D Vectors, LPP & Bayes Probability"
    ],
    "colors": [
      "#0F172A",
      "#1D4ED8"
    ],
    "icon": "∫"
  },
  {
    "id": "ab-sch-12-phy",
    "section": "school",
    "stage": "Intermediate / Senior Secondary (Classes 11–12)",
    "classLevel": "Class 12",
    "classNum": 12,
    "board": "Andhra Pradesh State Board",
    "subject": "Physics",
    "examCategories": [
      "JEE",
      "NEET"
    ],
    "title": {
      "en": "Senior Intermediate Physics (Electrostatics, Wave Optics & Nuclei) — Class 12",
      "te": "సీనియర్ ఇంటర్ భౌతిక శాస్త్రం — 12వ తరగతి"
    },
    "author": {
      "en": "BIEAP / AP SCERT Physics Authors",
      "te": "BIEAP / AP SCERT భౌతిక బృందం"
    },
    "language": "Telugu",
    "medium": "Bilingual (EN / TE)",
    "academicYear": "2025-26",
    "pages": 404,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://scert.ap.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Gauss Law, current electricity, Biot-Savart magnetism, AC circuits, wave optics, photoelectric effect & logic gates.",
      "te": "గాస్ నియమం, విద్యుత్ వలయాలు, అయస్కాంతత్వం, తరంగ దృశాశాస్త్రం మరియు సెమీకండక్టర్ గేట్లు."
    },
    "chapters": [
      "Electrostatics & Capacitance",
      "Moving Charges & AC Circuits",
      "Ray & Wave Optics (YDSE)",
      "Dual Nature, Nuclei & Logic Gates"
    ],
    "colors": [
      "#1E3A8A",
      "#312E81"
    ],
    "icon": "⚡"
  },
  {
    "id": "ab-sch-12-san",
    "section": "school",
    "stage": "Intermediate / Senior Secondary (Classes 11–12)",
    "classLevel": "Class 12",
    "classNum": 12,
    "board": "CBSE",
    "subject": "Sanskrit",
    "examCategories": [],
    "title": {
      "en": "Shaswati Dwitiyo Bhagah (Senior Sanskrit) — Class 12",
      "te": "శాశ్వతీ ద్వితీయ భాగః (సంస్కృతం) — 12వ తరగతి"
    },
    "author": {
      "en": "NCERT / CBSE Sanskrit Wing",
      "te": "NCERT / CBSE సంస్కృత విభాగం"
    },
    "language": "Sanskrit",
    "medium": "Sanskrit",
    "academicYear": "2025-26",
    "pages": 170,
    "popular": false,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Upanishadic wisdom, Raghuvamsham & Kumarsambhavam verses, Sanskrit prose criticism & Samasa grammar.",
      "te": "ఉపనిషత్ జ్ఞానం, రఘువంశం-కుమారసంభవం శ్లోకాలు మరియు సంస్కృత వ్యాకరణం."
    },
    "chapters": [
      "Vidyamritam & Raghukautsasamvadah",
      "Matrajna Gariyasi & Shukanasopadesha",
      "History of Sanskrit Literature",
      "Alankara, Chhandas & Essay"
    ],
    "colors": [
      "#B45309",
      "#78350F"
    ],
    "icon": "🕉️"
  },
  {
    "id": "ab-sch-12-tel",
    "section": "school",
    "stage": "Intermediate / Senior Secondary (Classes 11–12)",
    "classLevel": "Class 12",
    "classNum": 12,
    "board": "Telangana State Board",
    "subject": "Telugu",
    "examCategories": [
      "TSPSC",
      "DSC"
    ],
    "title": {
      "en": "Senior Intermediate Telugu Sahitya — Class 12 (TS)",
      "te": "సీనియర్ ఇంటర్ తెలుగు — 12వ తరగతి (TS)"
    },
    "author": {
      "en": "TGBIE / TS SCERT Telugu Wing",
      "te": "TGBIE తెలుగు విభాగం"
    },
    "language": "Telugu",
    "medium": "Telugu",
    "academicYear": "2025-26",
    "pages": 196,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://scert.telangana.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "నన్నయ-తిక్కన-శ్రీనాథ పద్యాలు, ఆధునిక కవిత్వం, ఛందస్సు (ఉత్పలమాల, చంపకమాల) మరియు అలంకారాలు.",
      "te": "ప్రాచీన-ఆధునిక తెలుగు సాహిత్యం, ఛందస్సు (ఉత్పలమాల, చంపకమాల) మరియు వ్యాకరణం."
    },
    "chapters": [
      "ప్రాచీన పద్య సాహిత్యం",
      "ఆధునిక గేయ-గద్య సాహిత్యం",
      "ఉత్పలమాల, చంపకమాల, శార్దూలం",
      "అర్థాలంకారాలు & శబ్దాలంకారాలు"
    ],
    "colors": [
      "#065F46",
      "#0F766E"
    ],
    "icon": "📜"
  },
  {
    "id": "ab-sch-12-eng",
    "section": "school",
    "stage": "Intermediate / Senior Secondary (Classes 11–12)",
    "classLevel": "Class 12",
    "classNum": 12,
    "board": "ICSE",
    "subject": "English",
    "examCategories": [],
    "title": {
      "en": "Flamingo & ISC Senior Literature and Rhetoric — Class 12",
      "te": "ఆంగ్ల సాహిత్యం & రచనా నైపుణ్యం — 12వ తరగతి"
    },
    "author": {
      "en": "NCERT / CISCE Senior English",
      "te": "NCERT / CISCE ఆంగ్ల బోర్డు"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 210,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://cisce.org",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Critical essays, Keats & Adrienne Rich poetry, precis writing, and official report drafting.",
      "te": "ఆంగ్ల విమర్శనాత్మక వ్యాసాలు, కవిత్వం మరియు అధికారిక నివేదిక రచన."
    },
    "chapters": [
      "The Last Lesson & Indigo",
      "A Thing of Beauty (Keats)",
      "Job Application & Report Writing",
      "Comprehension & Critical Precis"
    ],
    "colors": [
      "#1E40AF",
      "#0F172A"
    ],
    "icon": "📚"
  },
  {
    "id": "ab-sch-12-hi",
    "section": "school",
    "stage": "Intermediate / Senior Secondary (Classes 11–12)",
    "classLevel": "Class 12",
    "classNum": 12,
    "board": "NCERT",
    "subject": "Hindi",
    "examCategories": [],
    "title": {
      "en": "Aroh & Vitan Part 2 Senior Hindi — Class 12",
      "te": "ఆరోహ్ భాగ 2 సీనియర్ హిందీ — 12వ తరగతి"
    },
    "author": {
      "en": "NCERT Hindi Department",
      "te": "NCERT హిందీ విభాగం"
    },
    "language": "Hindi",
    "medium": "Hindi",
    "academicYear": "2025-26",
    "pages": 204,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Harivansh Rai Bachchan, Nirala, Mahadevi Verma prose, and journalistic feature writing in Hindi.",
      "te": "హరివంశ్ రాయ్ బచ్చన్, మహాదేవి వర్మ రచనలు మరియు హిందీ జర్నలిజం రచన."
    },
    "chapters": [
      "Atmaparichay & Patang",
      "Bhaktin & Bazar Darshan",
      "Sindhu Sabhyata (Vitan)",
      "Feature & Editorial Writing"
    ],
    "colors": [
      "#9A3412",
      "#EA580C"
    ],
    "icon": "📕"
  },
  {
    "id": "ab-sch-12-pol",
    "section": "school",
    "stage": "Intermediate / Senior Secondary (Classes 11–12)",
    "classLevel": "Class 12",
    "classNum": 12,
    "board": "NCERT",
    "subject": "Political Science",
    "examCategories": [
      "UPSC",
      "APPSC",
      "TSPSC",
      "Group 1"
    ],
    "title": {
      "en": "Politics in India Since Independence & Contemporary World — Class 12",
      "te": "స్వాతంత్ర్యానంతర భారత రాజకీయాలు — 12వ తరగతి"
    },
    "author": {
      "en": "NCERT Political Science Dept",
      "te": "NCERT రాజనీతి విభాగం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 276,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "States reorganization (1956), planning & Green Revolution, Emergency & 1977, NAM, and UN reforms.",
      "te": "రాష్ట్రాల పునర్వ్యవస్థీకరణ, హరిత విప్లవం, 1975 ఎమర్జెన్సీ, అలీన విధానం మరియు ఐరాస."
    },
    "chapters": [
      "Nation Building & States Reorg",
      "Era of Planned Development & Crisis",
      "Cold War, EU, ASEAN & India",
      "UN Reforms & Environment Politics"
    ],
    "colors": [
      "#881337",
      "#BE123C"
    ],
    "icon": "⚖️"
  },
  {
    "id": "ab-sch-12-cs",
    "section": "school",
    "stage": "Intermediate / Senior Secondary (Classes 11–12)",
    "classLevel": "Class 12",
    "classNum": 12,
    "board": "CBSE",
    "subject": "Computer Science",
    "examCategories": [
      "GATE"
    ],
    "title": {
      "en": "Python File Handling, Stacks, SQL & Computer Networks — Class 12",
      "te": "పైథాన్, SQL & కంప్యూటర్ నెట్‌వర్క్స్ — 12వ తరగతి"
    },
    "author": {
      "en": "NCERT / CBSE CS Wing",
      "te": "NCERT / CBSE కంప్యూటర్ విభాగం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 292,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://ncert.nic.in/textbook.php",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Exception handling, CSV/binary files, stacks, relational SQL joins/GROUP BY, and TCP/IP protocols.",
      "te": "పైథాన్ ఫైల్ హ్యాండ్లింగ్, స్టాక్స్, SQL జాయిన్స్ మరియు కంప్యూటర్ నెట్‌వర్క్స్."
    },
    "chapters": [
      "Functions, CSV & Binary Files",
      "Stack Implementation & Exceptions",
      "Relational Algebra & SQL Queries",
      "LAN/WAN, DNS, HTTP & Security"
    ],
    "colors": [
      "#312E81",
      "#4C1D95"
    ],
    "icon": "💻"
  },
  {
    "id": "ab-he-ba-san",
    "section": "higher",
    "stage": "BA",
    "classLevel": "BA",
    "classNum": 13,
    "board": "NCERT",
    "subject": "Sanskrit",
    "examCategories": [
      "AP TET",
      "DSC"
    ],
    "title": {
      "en": "BA Sanskrit Sahitya, Panini Ashtadhyayi & Kavyashastra",
      "te": "BA సంస్కృత సాహిత్యం & పాణిని వ్యాకరణం"
    },
    "author": {
      "en": "Central Sanskrit University / eGyanKosh",
      "te": "కేంద్రీయ సంస్కృత విశ్వవిద్యాలయం"
    },
    "language": "Sanskrit",
    "medium": "Bilingual (SA / EN)",
    "academicYear": "2025-26",
    "pages": 310,
    "popular": false,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://egyankosh.ac.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Undergraduate Sanskrit classics covering Meghadutam, Abhijnana Shakuntalam, Laghusiddhanta Kaumudi & Tarkasangraha.",
      "te": "మేఘదూతం, అభిజ్ఞాన శాకుంతలం, లఘుసిద్ధాంత కౌముది మరియు తర్కసంగ్రహం."
    },
    "chapters": [
      "Laghusiddhanta Kaumudi (Sandhi/Samasa)",
      "Abhijnana Shakuntalam & Meghadutam",
      "Kavyaprakasha & Dhvani Theory",
      "Tarkasangraha & Nyaya Logic"
    ],
    "colors": [
      "#92400E",
      "#B45309"
    ],
    "icon": "🕉️"
  },
  {
    "id": "ab-he-ma-san",
    "section": "higher",
    "stage": "MA",
    "classLevel": "MA",
    "classNum": 13,
    "board": "Other Indian State Boards",
    "subject": "Sanskrit",
    "examCategories": [
      "UPSC"
    ],
    "title": {
      "en": "MA Sanskrit: Darshana, Vedanta, Mimamsa & Vyakarana Shastra",
      "te": "MA సంస్కృత దర్శనం & వేదాంత శాస్త్రం"
    },
    "author": {
      "en": "UGC e-PG Pathshala Sanskrit Wing",
      "te": "UGC e-PG పాఠశాల సంస్కృతం"
    },
    "language": "Sanskrit",
    "medium": "Bilingual (SA / EN)",
    "academicYear": "2025-26",
    "pages": 340,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://egyankosh.ac.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Postgraduate Sanskrit syllabus covering Mahabhashya, Vedantasara, Samkhyakarika, and Sahityadarpana.",
      "te": "మహాభాష్యం, వేదాంతసారం, సాంఖ్యకారిక మరియు సాహిత్యదర్పణం."
    },
    "chapters": [
      "Patanjali Mahabhashya Selections",
      "Samkhyakarika & Vedantasara",
      "Sahityadarpana & Rasa Siddhanta",
      "Paleography & Epigraphy"
    ],
    "colors": [
      "#78350F",
      "#D97706"
    ],
    "icon": "📜"
  },
  {
    "id": "ab-he-bsc-chem",
    "section": "higher",
    "stage": "B.Sc",
    "classLevel": "B.Sc",
    "classNum": 13,
    "board": "Other Indian State Boards",
    "subject": "Chemistry",
    "examCategories": [
      "GATE",
      "NEET"
    ],
    "title": {
      "en": "B.Sc Inorganic, Organic & Physical Chemistry Handbook",
      "te": "B.Sc రసాయన శాస్త్రం (ఆర్గానిక్ & ఫిజికల్)"
    },
    "author": {
      "en": "SWAYAM / IGNOU Chemistry School",
      "te": "SWAYAM / IGNOU రసాయన బృందం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 356,
    "popular": true,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://swayam.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Crystal field theory, stereochemistry, named organic reactions, thermodynamics & spectroscopy for B.Sc.",
      "te": "క్రిస్టల్ ఫీల్డ్ సిద్ధాంతం, స్టీరియోకెమిస్ట్రీ, నేమ్డ్ రియాక్షన్స్ మరియు స్పెక్ట్రోస్కోపీ."
    },
    "chapters": [
      "Crystal Field & Coordination Chem",
      "Stereochemistry & Reaction Mechanisms",
      "Phase Rule & Electrochemistry",
      "UV, IR & NMR Basics"
    ],
    "colors": [
      "#5B21B6",
      "#6D28D9"
    ],
    "icon": "🧪"
  },
  {
    "id": "ab-he-btech-ece",
    "section": "higher",
    "stage": "B.Tech",
    "classLevel": "B.Tech",
    "classNum": 13,
    "board": "Other Indian State Boards",
    "subject": "Physics",
    "examCategories": [
      "GATE"
    ],
    "title": {
      "en": "Signals & Systems, Analog VLSI & Control Engineering (B.Tech ECE/EEE)",
      "te": "సిగ్నల్స్, VLSI & కంట్రోల్ సిస్టమ్స్ (B.Tech)"
    },
    "author": {
      "en": "NPTEL / IIT Open Courseware",
      "te": "NPTEL / IIT పాఠ్యబృందం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 384,
    "popular": false,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://nptel.ac.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Fourier/Laplace/Z-transforms, MOSFET amplifiers, Bode/Nyquist plots, and digital modulation schemes.",
      "te": "ఫోరియర్/లాప్లాస్/Z-రూపాంతరాలు, MOSFET సర్క్యూట్లు మరియు బోడే ప్లాట్స్."
    },
    "chapters": [
      "Fourier, Laplace & Z-Transforms",
      "Op-Amps & CMOS Circuits",
      "Bode, Nyquist & Root Locus",
      "Digital Modulation & Microcontrollers"
    ],
    "colors": [
      "#1E3A8A",
      "#0F172A"
    ],
    "icon": "📡"
  },
  {
    "id": "ab-he-ba-eng",
    "section": "higher",
    "stage": "BA",
    "classLevel": "BA",
    "classNum": 13,
    "board": "Other Indian State Boards",
    "subject": "English",
    "examCategories": [
      "SSC",
      "UPSC"
    ],
    "title": {
      "en": "BA English Literature, Linguistics & Academic Writing",
      "te": "BA ఆంగ్ల సాహిత్యం & భాషాశాస్త్రం"
    },
    "author": {
      "en": "IGNOU / UGC English Studies",
      "te": "IGNOU / UGC ఆంగ్ల విభాగం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 296,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://egyankosh.ac.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Elizabethan drama, Romantic poetry, Indian English fiction, phonetics, and sociolinguistics.",
      "te": "ఆంగ్ల నాటకాలు, రొమాంటిక్ కవిత్వం, భారతీయ ఆంగ్ల నవల మరియు ధ్వనిశాస్త్రం."
    },
    "chapters": [
      "Shakespearean Drama & Sonnets",
      "Wordsworth, Keats & Modernism",
      "Indian Writing in English",
      "Phonetics & Morphology"
    ],
    "colors": [
      "#1D4ED8",
      "#1E293B"
    ],
    "icon": "📚"
  },
  {
    "id": "ab-he-inter-bipc",
    "section": "higher",
    "stage": "Intermediate 1st and 2nd Year",
    "classLevel": "Intermediate 1st & 2nd Year",
    "classNum": 13,
    "board": "Telangana State Board",
    "subject": "Biology",
    "examCategories": [
      "NEET"
    ],
    "title": {
      "en": "Intermediate 1st & 2nd Year Botany, Zoology & Organic Chemistry (BiPC)",
      "te": "ఇంటర్ 1 & 2 సం. వృక్ష, జంతు & రసాయన శాస్త్రం"
    },
    "author": {
      "en": "TGBIE & BIEAP Academic Cell",
      "te": "TGBIE & BIEAP అకాడమిక్ సెల్"
    },
    "language": "Bilingual",
    "medium": "English & Telugu",
    "academicYear": "2025-26",
    "pages": 380,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://scert.telangana.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Plant physiology, angiosperm taxonomy, human anatomy, genetics, and aromatic/biomolecule chemistry.",
      "te": "వృక్ష శరీరధర్మశాస్త్రం, వర్గీకరణ, మానవ శరీరధర్మం మరియు బయోమాలిక్యూల్స్."
    },
    "chapters": [
      "Plant Taxonomy & Anatomy",
      "Animal Diversity & Cockroach/Frog",
      "Human Digestion, Kidney & Genetics",
      "Biomolecules & Medicinal Chemistry"
    ],
    "colors": [
      "#047857",
      "#065F46"
    ],
    "icon": "🌿"
  },
  {
    "id": "ab-he-msc-geo",
    "section": "higher",
    "stage": "M.Sc",
    "classLevel": "M.Sc",
    "classNum": 13,
    "board": "Other Indian State Boards",
    "subject": "Geography",
    "examCategories": [
      "UPSC"
    ],
    "title": {
      "en": "M.Sc Geomorphology, GIS Remote Sensing & Regional Planning",
      "te": "M.Sc భూస్వరూప శాస్త్రం & GIS రిమోట్ సెన్సింగ్"
    },
    "author": {
      "en": "UGC e-PG Pathshala Geography",
      "te": "UGC e-PG భూగోళ విభాగం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 328,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://egyankosh.ac.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Fluvial/glacial landforms, satellite remote sensing bands, GIS spatial layers, and watershed planning.",
      "te": "భూస్వరూప ప్రక్రియలు, శాటిలైట్ రిమోట్ సెన్సింగ్, GIS మరియు ప్రాంతీయ ప్రణాళిక."
    },
    "chapters": [
      "Davis & Penck Geomorphic Cycles",
      "Climatology & Jet Streams",
      "Satellite Remote Sensing & GIS",
      "Urban & Regional Planning Models"
    ],
    "colors": [
      "#0E7490",
      "#164E63"
    ],
    "icon": "🛰️"
  },
  {
    "id": "ab-he-degree-evs",
    "section": "higher",
    "stage": "Degree",
    "classLevel": "Degree (UG CBCS)",
    "classNum": 13,
    "board": "Andhra Pradesh State Board",
    "subject": "Environmental Studies",
    "examCategories": [
      "APPSC",
      "TSPSC"
    ],
    "title": {
      "en": "AECC Environmental Studies, Biodiversity & Climate Law (Degree Mandatory)",
      "te": "డిగ్రీ పర్యావరణ విద్యా పాఠ్యపుస్తకం"
    },
    "author": {
      "en": "UGC / AP & TS Higher Education Council",
      "te": "UGC / ఉన్నత విద్యా మండలి"
    },
    "language": "Bilingual",
    "medium": "English & Telugu",
    "academicYear": "2025-26",
    "pages": 210,
    "popular": false,
    "recommended": true,
    "isOfficialOpenResource": true,
    "officialPortalUrl": "https://egyankosh.ac.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Ecosystem energy pyramids, Western Ghats & Eastern Ghats biodiversity hotspots, EIA, and Environmental Acts.",
      "te": "ఆవరణ వ్యవస్థలు, జీవవైవిధ్య హాట్‌స్పాట్‌లు మరియు పర్యావరణ పరిరక్షణ చట్టాలు."
    },
    "chapters": [
      "Ecosystems & Energy Flow",
      "Biodiversity & Conservation",
      "Air/Water Pollution & Solid Waste",
      "Wildlife Protection Act 1972 & EPA"
    ],
    "colors": [
      "#15803D",
      "#14532D"
    ],
    "icon": "🌍"
  },
  {
    "id": "ab-cmp-upsc-geo",
    "section": "competitive",
    "stage": "UPSC",
    "classLevel": "UPSC Prelims & Mains",
    "classNum": 14,
    "board": "NCERT",
    "subject": "Geography",
    "examCategories": [
      "UPSC",
      "CDS",
      "APPSC",
      "TSPSC"
    ],
    "title": {
      "en": "Indian & World Geography Atlas Companion (UPSC / State PSC)",
      "te": "భారత & ప్రపంచ భూగోళం (UPSC / PSC)"
    },
    "author": {
      "en": "Career Path Geography Cell",
      "te": "కెరీర్ పాత్ భూగోళ బృందం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 340,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": false,
    "officialPortalUrl": "https://upsc.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Physiographic divisions, Himalayan & Peninsular river maps, mineral belts, monsoon & geopolitics.",
      "te": "భారత భౌతిక విభాగాలు, నదీ వ్యవస్థలు, ఖనిజ వనరులు మరియు రుతుపవన విశ్లేషణ."
    },
    "chapters": [
      "Himalayan vs Peninsular Rivers",
      "Monsoon, IOD & El Nino",
      "Mineral, Coal & Port Maps",
      "Ramsar Wetlands & National Parks"
    ],
    "colors": [
      "#0E7490",
      "#0F172A"
    ],
    "icon": "🗺️"
  },
  {
    "id": "ab-cmp-police",
    "section": "competitive",
    "stage": "Police Exams",
    "classLevel": "Police SI & Constable",
    "classNum": 14,
    "board": "Telangana State Board",
    "subject": "History",
    "examCategories": [
      "Police Exams",
      "Group 3",
      "Group 4"
    ],
    "title": {
      "en": "Police SI & Constable Complete Paper (GS, Arithmetic, Reasoning & Telugu)",
      "te": "పోలీస్ SI & కానిస్టేబుల్ పూర్తి గైడ్"
    },
    "author": {
      "en": "AP & TS Police Exam Faculty",
      "te": "AP & TS పోలీస్ పరీక్షా నిపుణులు"
    },
    "language": "Bilingual",
    "medium": "English & Telugu Guide",
    "academicYear": "2025-26",
    "pages": 390,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": false,
    "officialPortalUrl": "https://www.tspsc.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "State history, Indian Polity, arithmetic shortcuts, non-verbal reasoning, and qualifying Telugu/English.",
      "te": "రాష్ట్ర చరిత్ర, భారత రాజ్యాంగం, అంకగణితం, రీజనింగ్ మరియు తెలుగు/ఇంగ్లీష్."
    },
    "chapters": [
      "Arithmetic & Time-Work-Speed",
      "Coding, Syllogisms & Venn",
      "Polity, History & Police Acts",
      "Qualifying English & Telugu"
    ],
    "colors": [
      "#1E293B",
      "#0F172A"
    ],
    "icon": "🛡️"
  },
  {
    "id": "ab-cmp-gate-cs",
    "section": "competitive",
    "stage": "GATE",
    "classLevel": "GATE CS & Engineering",
    "classNum": 14,
    "board": "CBSE",
    "subject": "Computer Science",
    "examCategories": [
      "GATE"
    ],
    "title": {
      "en": "GATE Computer Science & Engineering Mathematics Formula Vault",
      "te": "GATE కంప్యూటర్ సైన్స్ & ఇంజనీరింగ్ గణితం"
    },
    "author": {
      "en": "NPTEL / GATE Academic Collective",
      "te": "NPTEL / GATE విద్యా బృందం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 410,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": false,
    "officialPortalUrl": "https://nptel.ac.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Discrete math, asymptotic bounds, TOC automata, OS/DBMS concurrency, COA pipelines & compiler parsing.",
      "te": "డిస్క్రీట్ మ్యాథ్స్, అల్గారిథమ్స్, TOC, OS/DBMS మరియు కంప్యూటర్ ఆర్కిటెక్చర్."
    },
    "chapters": [
      "Discrete Math & Probability",
      "DSA, Red-Black Trees & DP",
      "OS Deadlocks, B+ Trees & ACID",
      "TOC, Compilers & TCP Congestion"
    ],
    "colors": [
      "#312E81",
      "#1E3A8A"
    ],
    "icon": "💻"
  },
  {
    "id": "ab-cmp-tet-san",
    "section": "competitive",
    "stage": "DSC",
    "classLevel": "TET / DSC Language",
    "classNum": 14,
    "board": "Andhra Pradesh State Board",
    "subject": "Sanskrit",
    "examCategories": [
      "CTET",
      "AP TET",
      "DSC"
    ],
    "title": {
      "en": "CTET / AP TET / DSC Sanskrit & Hindi Language Pedagogy Guide",
      "te": "CTET / AP TET / DSC సంస్కృతం & హిందీ బోధనా గైడ్"
    },
    "author": {
      "en": "Oriental Language Exam Board",
      "te": "ప్రాచ్య భాషా పరీక్షా బోర్డు"
    },
    "language": "Bilingual",
    "medium": "Sanskrit / Hindi / Telugu",
    "academicYear": "2025-26",
    "pages": 280,
    "popular": false,
    "recommended": true,
    "isOfficialOpenResource": false,
    "officialPortalUrl": "https://ctet.nic.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Sanskrit & Hindi teaching methodology, Sandhi-Samasa-Karaka question bank, and Shikshan Vidhiyan.",
      "te": "సంస్కృత-హిందీ బోధనా పద్ధతులు, సంధి-సమాస-కారక ప్రశ్నల నిధి మరియు శిక్షణ విధులు."
    },
    "chapters": [
      "Sanskrit Bhasha Shikshanam",
      "Sandhi, Samasa & Pratyaya Bank",
      "Hindi Vyakarana & Sahitya",
      "Tri-Language Pedagogy Practice"
    ],
    "colors": [
      "#B45309",
      "#92400E"
    ],
    "icon": "🕉️"
  },
  {
    "id": "ab-cmp-ibps-eng",
    "section": "competitive",
    "stage": "IBPS",
    "classLevel": "IBPS & SBI English",
    "classNum": 14,
    "board": "Other Indian State Boards",
    "subject": "English",
    "examCategories": [
      "Banking",
      "IBPS",
      "SBI",
      "SSC"
    ],
    "title": {
      "en": "Banking & SSC High-Score English (Error Spotting, Cloze & Para Jumbles)",
      "te": "బ్యాంకింగ్ & SSC ఇంగ్లీష్ మాస్టరీ"
    },
    "author": {
      "en": "Banking Verbal Ability Team",
      "te": "బ్యాంకింగ్ వెర్బల్ బృందం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 275,
    "popular": true,
    "recommended": false,
    "isOfficialOpenResource": false,
    "officialPortalUrl": "https://www.ibps.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Grammar rules for IBPS/SBI PO, cloze passages, sentence connectors, idioms, and financial reading comprehension.",
      "te": "IBPS/SBI PO ఇంగ్లీష్ గ్రామర్ నియమాలు, క్లోజ్ టెస్ట్, పారా జంబుల్స్ మరియు RC."
    },
    "chapters": [
      "Subject-Verb & Preposition Rules",
      "Para Jumbles & Starters",
      "Financial & Editorial RC Sets",
      "200 Idioms & Phrasal Verbs"
    ],
    "colors": [
      "#1E3A8A",
      "#B48A34"
    ],
    "icon": "📘"
  },
  {
    "id": "ab-cmp-neet-chem",
    "section": "competitive",
    "stage": "NEET",
    "classLevel": "NEET & JEE Chemistry",
    "classNum": 14,
    "board": "NCERT",
    "subject": "Chemistry",
    "examCategories": [
      "NEET",
      "JEE"
    ],
    "title": {
      "en": "Organic, Inorganic & Physical Chemistry NCERT Extracts (NEET / JEE)",
      "te": "రసాయన శాస్త్రం NCERT సారాంశం (NEET / JEE)"
    },
    "author": {
      "en": "Medical & Engineering Chem Wing",
      "te": "వైద్య & ఇంజనీరింగ్ రసాయన బృందం"
    },
    "language": "English",
    "medium": "English",
    "academicYear": "2025-26",
    "pages": 350,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": false,
    "officialPortalUrl": "https://www.nta.ac.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "GOC inductive/resonance effects, p-block & d-block trends, thermodynamic graphs & named reactions.",
      "te": "GOC ప్రభావాలు, p-బ్లాక్ & d-బ్లాక్ ధర్మాలు, ఉష్ణగతిక శాస్త్రం మరియు నేమ్డ్ రియాక్షన్స్."
    },
    "chapters": [
      "Mole, Kinetics & Electrochemistry",
      "Periodic Trends & Coordination",
      "GOC, Isomerism & Stereochemistry",
      "Carbonyls, Amines & Biomolecules"
    ],
    "colors": [
      "#6D28D9",
      "#4C1D95"
    ],
    "icon": "🧪"
  },
  {
    "id": "ab-cmp-cds-hi",
    "section": "competitive",
    "stage": "CDS",
    "classLevel": "NDA, CDS & SSC Hindi/GS",
    "classNum": 14,
    "board": "NCERT",
    "subject": "Hindi",
    "examCategories": [
      "SSC",
      "RRB",
      "CDS"
    ],
    "title": {
      "en": "SSC GD, CDS & State Exam Samanya Hindi Grammar & Vocabulary",
      "te": "SSC GD & రాష్ట్ర పరీక్షల సామాన్య హిందీ వ్యాకరణం"
    },
    "author": {
      "en": "National Exam Language Cell",
      "te": "జాతీయ పరీక్షా భాషా విభాగం"
    },
    "language": "Hindi",
    "medium": "Hindi / English",
    "academicYear": "2025-26",
    "pages": 240,
    "popular": false,
    "recommended": false,
    "isOfficialOpenResource": false,
    "officialPortalUrl": "https://ssc.gov.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Comprehensive Hindi grammar covering Tatsam-Tadbhav, Paryayvachi, Sandhi, Samas, Ras, Chhand & Alankar.",
      "te": "తత్సమ-తద్భవ, పర్యాయపదాలు, సంధి, సమాసం, రసం, ఛందస్సు మరియు అలంకారాలు."
    },
    "chapters": [
      "Varna Vichar & Sandhi",
      "Samas, Upsarg & Pratyaya",
      "Tatsam-Tadbhav & Vilom",
      "Ras, Chhand & Alankar Practice"
    ],
    "colors": [
      "#9A3412",
      "#B45309"
    ],
    "icon": "📕"
  },
  {
    "id": "ab-cmp-tet-soc",
    "section": "competitive",
    "stage": "CTET",
    "classLevel": "CTET / AP TET / DSC Social",
    "classNum": 14,
    "board": "NCERT",
    "subject": "Social Studies",
    "examCategories": [
      "CTET",
      "AP TET",
      "DSC"
    ],
    "title": {
      "en": "CTET / AP TET Paper II Social Studies (History, Polity & Pedagogy)",
      "te": "CTET / AP TET పేపర్ II సాంఘిక శాస్త్రం & బోధనా పద్ధతులు"
    },
    "author": {
      "en": "Social Science Pedagogy Forum",
      "te": "సాంఘిక శాస్త్ర బోధనా వేదిక"
    },
    "language": "Bilingual",
    "medium": "English & Telugu Guide",
    "academicYear": "2025-26",
    "pages": 310,
    "popular": true,
    "recommended": true,
    "isOfficialOpenResource": false,
    "officialPortalUrl": "https://ctet.nic.in",
    "authorizedPdfUrl": null,
    "sampleNote": "Open official government/university portal for authorized PDFs or read structured chapter summary inside the online viewer.",
    "description": {
      "en": "Classes 6–10 NCERT/SCERT Social Studies synthesis paired with Social Science teaching methodology & CCE evaluation.",
      "te": "6–10 తరగతుల సాంఘిక శాస్త్ర సారాంశం మరియు బోధనా పద్ధతులు."
    },
    "chapters": [
      "Ancient to Modern Indian Heritage",
      "Civics, Parliament & Local Bodies",
      "Geography Maps & Resource Pedagogy",
      "Project Method, CCE & Rubrics"
    ],
    "colors": [
      "#15803D",
      "#1E3A8A"
    ],
    "icon": "🗺️"
  }
];
  }

  function loadBooks() {
    if (BOOKS_CACHE) return Promise.resolve(BOOKS_CACHE);
    if (global.location && global.location.protocol === 'file:') {
      BOOKS_CACHE = getFallbackBooks();
      return Promise.resolve(BOOKS_CACHE);
    }
    var base = CP.router && CP.router.getBasePath ? CP.router.getBasePath() : '../';
    return fetch(base + 'data/all-books-library.json')
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (list) {
        BOOKS_CACHE = Array.isArray(list) && list.length ? list : getFallbackBooks();
        return BOOKS_CACHE;
      })
      .catch(function () {
        BOOKS_CACHE = getFallbackBooks();
        return BOOKS_CACHE;
      });
  }

  function esc(v) {
    return CP.storage && CP.storage.escapeHtml ? CP.storage.escapeHtml(v) : String(v || '');
  }

  function pick(obj) {
    return CP.lang && CP.lang.pick ? CP.lang.pick(obj) : (typeof obj === 'string' ? obj : (obj && obj.en) || '');
  }

  function getFavIds() {
    return CP.storage ? CP.storage.getItem(FAV_KEY, []) : [];
  }

  function toggleFav(bookId) {
    var list = getFavIds().slice();
    var idx = list.indexOf(bookId);
    var added = false;
    if (idx === -1) {
      list.unshift(bookId);
      added = true;
    } else {
      list.splice(idx, 1);
    }
    if (CP.storage) CP.storage.setItem(FAV_KEY, list);
    return added;
  }

  function getRecentIds() {
    return CP.storage ? CP.storage.getItem(RECENT_KEY, []) : [];
  }

  function recordRecent(bookId) {
    var list = [bookId].concat(getRecentIds().filter(function (id) { return id !== bookId; })).slice(0, 12);
    if (CP.storage) CP.storage.setItem(RECENT_KEY, list);
  }

  function buildCoverDataUrl(book) {
    var c1 = (book.colors && book.colors[0]) || '#0F172A';
    var c2 = (book.colors && book.colors[1]) || '#1E3A8A';
    var topTag = String(book.classLevel || book.stage || 'BOOK').slice(0, 16).replace(/[<>&"']/g, '');
    var subTag = String(book.subject || '').slice(0, 16).replace(/[<>&"']/g, '');
    var icon = String(book.icon || '📘').slice(0, 4).replace(/[<>&"']/g, '');
    var brd = String(book.board || 'All India').slice(0, 16).replace(/[<>&"']/g, '');
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 156 208">' +
      '<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="' + c1 + '"/>' +
      '<stop offset="100%" stop-color="' + c2 + '"/>' +
      '</linearGradient></defs>' +
      '<rect width="156" height="208" rx="14" fill="url(#bg)"/>' +
      '<rect x="6" y="6" width="144" height="196" rx="10" fill="none" stroke="#D6AD55" stroke-opacity="0.65" stroke-width="2"/>' +
      '<rect x="14" y="16" width="128" height="22" rx="11" fill="rgba(255,255,255,0.16)"/>' +
      '<text x="78" y="31" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="10" font-weight="700" fill="#FDE68A">' + topTag + '</text>' +
      '<circle cx="78" cy="86" r="28" fill="rgba(255,255,255,0.14)" stroke="rgba(214,173,85,0.5)" stroke-width="1.5"/>' +
      '<text x="78" y="96" text-anchor="middle" font-size="30">' + icon + '</text>' +
      '<text x="78" y="138" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="12" font-weight="800" fill="#FFFFFF">' + subTag + '</text>' +
      '<rect x="18" y="162" width="120" height="24" rx="6" fill="rgba(15,23,42,0.55)"/>' +
      '<text x="78" y="178" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="9.5" font-weight="700" fill="#E2E8F0">' + brd + '</text>' +
      '</svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  function initBooksLibraryPage() {
    var root = global.document.getElementById('bl-root');
    if (!root) return;

    var state = {
      tab: 'all', // 'all' | 'school' | 'higher' | 'competitive' | 'featured' | 'favs' | 'recent'
      query: '',
      schoolStage: 'all',
      classLevel: 'all',
      board: 'all',
      subject: 'all',
      higherStream: 'all',
      examCategory: 'all',
      language: 'all'
    };

    var allBooks = getFallbackBooks();

    function getRecommendedBooks(books) {
      var user = CP.auth && CP.auth.getCurrentUser ? CP.auth.getCurrentUser() : null;
      var lvl = user && user.educationLevel ? user.educationLevel.toLowerCase() : '';
      var matched = books.filter(function (b) {
        if (lvl.indexOf('school') !== -1) return b.section === 'school' && b.recommended;
        if (lvl.indexOf('inter') !== -1) return (b.classNum >= 11 || b.stage.indexOf('Intermediate') !== -1) && b.recommended;
        if (lvl.indexOf('competitive') !== -1) return b.section === 'competitive' && b.recommended;
        if (lvl.indexOf('degree') !== -1 || lvl.indexOf('pg') !== -1) return b.section === 'higher' && b.recommended;
        return b.recommended;
      });
      return matched.length ? matched.slice(0, 6) : books.filter(function (b) { return b.recommended; }).slice(0, 6);
    }

    function openBookReaderModal(book, initialMode) {
      if (!book || !CP.ui || !CP.ui.openModal) return;
      recordRecent(book.id);
      var lang = CP.lang.getLanguage();
      var title = pick(book.title);
      var author = pick(book.author);
      var desc = pick(book.description);
      var coverUrl = buildCoverDataUrl(book);
      var chList = book.chapters || [];
      var activeCh = 0;

      function buildReaderHtml() {
        var chTitle = chList[activeCh] || 'Course Overview & Key Syllabus Unit';
        var portalBtn = book.authorizedPdfUrl
          ? '<a class="btn btn-sm bl-btn-gold" href="' + esc(book.authorizedPdfUrl) + '" target="_blank" rel="noopener noreferrer">⬇ Download Official PDF ↗</a>'
          : '<a class="btn btn-sm bl-btn-gold" href="' + esc(book.officialPortalUrl) + '" target="_blank" rel="noopener noreferrer">🌐 Official Portal &amp; PDFs ↗</a>';

        return (
          '<div style="display:flex;gap:14px;flex-wrap:wrap;align-items:flex-start;margin-bottom:14px;">' +
          '  <img src="' + esc(coverUrl) + '" alt="' + esc(title) + '" class="bl-cover-img" style="width:92px;height:122px;">' +
          '  <div style="flex:1;min-width:220px;">' +
          '    <div class="bl-book-badges" style="margin-bottom:6px;">' +
          '      <span class="bl-badge-navy">' + esc(book.classLevel) + '</span>' +
          '      <span class="bl-badge-gold">' + esc(book.board) + '</span>' +
          '      <span class="bl-badge-navy">' + esc(book.subject) + '</span>' +
          '    </div>' +
          '    <h3 style="margin:0 0 4px;">' + esc(title) + '</h3>' +
          '    <div class="card-muted" style="font-size:0.82rem;margin-bottom:6px;">Author/Publisher: <strong>' + esc(author) + '</strong> • ' + esc(book.medium) + ' • ' + esc(book.pages || 200) + ' pages</div>' +
          '    <p style="margin:0;font-size:0.86rem;">' + esc(desc) + '</p>' +
          '  </div>' +
          '</div>' +
          '<div style="background:#F8FAFC;border:1px solid #CBD5E1;border-radius:12px;padding:12px;margin-bottom:12px;">' +
          '  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">' +
          '    <strong>' + (lang === 'te' ? '📖 ఆన్‌లైన్ PDF / చాప్టర్ రీడర్' : '📖 Online Book & PDF Chapter Viewer') + '</strong>' +
          '    <span class="bl-gold-pill">' + (initialMode === 'pdf' ? 'Official Resource Preview' : 'Interactive Reader') + '</span>' +
          '  </div>' +
          '  <div class="bl-chip-row" style="margin-bottom:10px;">' +
          chList.map(function (c, idx) {
            return '<button type="button" class="btn btn-sm ' + (idx === activeCh ? 'bl-btn-navy' : 'btn-outline') + ' bl-rd-ch" data-idx="' + idx + '">Ch ' + (idx + 1) + ': ' + esc(c) + '</button>';
          }).join('') +
          '  </div>' +
          '  <div id="bl-rd-body" style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:10px;padding:14px;color:#0F172A;">' +
          '    <h4 style="margin:0 0 6px;color:#0F172A;">Chapter ' + (activeCh + 1) + ': ' + esc(chTitle) + '</h4>' +
          '    <p style="margin:0 0 8px;font-size:0.86rem;">' + esc(desc) + '</p>' +
          '    <p style="margin:0;font-size:0.8rem;color:#475569;"><strong>Authorized PDF &amp; Viewing Note:</strong> Official textbooks &amp; full PDFs are hosted on verified public portals (<strong>' + esc(book.officialPortalUrl) + '</strong>). Career Path never uses broken or fake PDF links.</p>' +
          '  </div>' +
          '</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:space-between;align-items:center;">' +
          '  <div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          portalBtn +
          '    <a class="btn btn-sm btn-outline" href="../pages/question-bank.html?q=' + encodeURIComponent(book.subject) + '">❓ Practice ' + esc(book.subject) + ' MCQs</a>' +
          '  </div>' +
          '  <button type="button" class="btn btn-sm btn-outline" id="bl-rd-close">Close Viewer</button>' +
          '</div>'
        );
      }

      CP.ui.openModal({
        title: title,
        bodyHtml: '<div id="bl-modal-wrap">' + buildReaderHtml() + '</div>',
        actions: []
      });

      function bindReaderEvents() {
        var wrap = global.document.getElementById('bl-modal-wrap');
        if (!wrap) return;
        wrap.querySelectorAll('.bl-rd-ch').forEach(function (btn) {
          btn.addEventListener('click', function () {
            activeCh = Number(btn.getAttribute('data-idx') || 0);
            wrap.innerHTML = buildReaderHtml();
            bindReaderEvents();
          });
        });
        var closeBtn = global.document.getElementById('bl-rd-close');
        if (closeBtn) closeBtn.addEventListener('click', function () { CP.ui.closeModal(); render(); });
      }
      bindReaderEvents();
    }

    function matchesFilters(b) {
      if (state.tab === 'school' && b.section !== 'school') return false;
      if (state.tab === 'higher' && b.section !== 'higher') return false;
      if (state.tab === 'competitive' && b.section !== 'competitive') return false;
      if (state.tab === 'featured' && !b.popular && !b.recommended) return false;
      if (state.tab === 'favs' && getFavIds().indexOf(b.id) === -1) return false;
      if (state.tab === 'recent' && getRecentIds().indexOf(b.id) === -1) return false;

      if (state.schoolStage !== 'all' && b.stage !== state.schoolStage) return false;
      if (state.classLevel !== 'all' && b.classLevel !== state.classLevel) return false;
      if (state.board !== 'all' && b.board !== state.board) return false;
      if (state.subject !== 'all' && b.subject !== state.subject) return false;
      if (state.higherStream !== 'all' && b.stage !== state.higherStream) return false;
      if (state.examCategory !== 'all' && (b.examCategories || []).indexOf(state.examCategory) === -1) return false;
      if (state.language !== 'all' && String(b.language || b.medium || '').toLowerCase().indexOf(state.language.toLowerCase()) === -1) return false;

      if (state.query) {
        var q = state.query.toLowerCase();
        var hay = [
          b.title.en, b.title.te,
          b.author.en, b.author.te,
          b.classLevel, b.stage, b.board, b.subject,
          (b.examCategories || []).join(' '),
          (b.chapters || []).join(' ')
        ].join(' ').toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    }

    function renderBookCard(b) {
      var isFav = getFavIds().indexOf(b.id) !== -1;
      var coverUrl = buildCoverDataUrl(b);
      var title = pick(b.title);
      var author = pick(b.author);
      var desc = pick(b.description);
      var lang = CP.lang.getLanguage();
      var examTags = (b.examCategories || []).slice(0, 3).map(function (ec) {
        return '<span class="bl-badge-gold">' + esc(ec) + '</span>';
      }).join('');

      return (
        '<article class="bl-book-card">' +
        '  <div class="bl-book-top">' +
        '    <img src="' + esc(coverUrl) + '" alt="' + esc(title) + '" class="bl-cover-img" loading="lazy">' +
        '    <div class="bl-book-meta">' +
        '      <div class="bl-book-badges">' +
        '        <span class="bl-badge-navy">' + esc(b.classLevel) + '</span>' +
        '        <span class="bl-badge-gold">' + esc(b.board) + '</span>' +
        examTags +
        '      </div>' +
        '      <h3 class="bl-book-title">' + esc(title) + '</h3>' +
        '      <div class="bl-book-author">' + esc(author) + ' • ' + esc(b.subject) + '</div>' +
        '      <p class="bl-book-desc">' + esc(desc.length > 108 ? desc.slice(0, 108) + '...' : desc) + '</p>' +
        '    </div>' +
        '  </div>' +
        '  <div class="bl-book-actions">' +
        '    <button type="button" class="btn btn-sm bl-btn-navy bl-read-btn" data-bid="' + esc(b.id) + '">' + (lang === 'te' ? '📖 చదవండి' : '📖 Read Online') + '</button>' +
        '    <a class="btn btn-sm bl-btn-gold" href="' + esc(b.officialPortalUrl) + '" target="_blank" rel="noopener noreferrer" title="Open Official Resource Portal">' + (lang === 'te' ? '⬇ PDF పోర్టల్ ↗' : '⬇ PDF Portal ↗') + '</a>' +
        '    <button type="button" class="btn btn-sm btn-outline bl-det-btn" data-bid="' + esc(b.id) + '">' + (lang === 'te' ? 'వివరాలు' : 'Details') + '</button>' +
        '    <button type="button" class="btn btn-sm btn-outline bl-fav-btn" data-bid="' + esc(b.id) + '" aria-label="Toggle Favourite">' + (isFav ? '★' : '☆') + '</button>' +
        '  </div>' +
        '</article>'
      );
    }

    function renderGroupSection(title, badgeText, list) {
      if (!list.length) return '';
      return (
        '<section class="bl-section-card">' +
        '  <div class="bl-section-head">' +
        '    <h2 class="bl-section-title">' + esc(title) + '</h2>' +
        '    <span class="bl-gold-pill">' + esc(badgeText) + ' (' + list.length + ')</span>' +
        '  </div>' +
        '  <div class="bl-books-grid">' + list.map(renderBookCard).join('') + '</div>' +
        '</section>'
      );
    }

    function render() {
      var lang = CP.lang ? CP.lang.getLanguage() : 'en';
      var isTe = lang === 'te';
      var favIds = getFavIds();
      var recentIds = getRecentIds();
      var recentBooks = recentIds.map(function (id) { return allBooks.find(function (b) { return b.id === id; }); }).filter(Boolean);
      var popularBooks = allBooks.filter(function (b) { return b.popular; }).slice(0, 6);
      var recommendedBooks = getRecommendedBooks(allBooks);
      var filtered = allBooks.filter(matchesFilters);

      var classLevels = ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12'];

      var hasNarrowFilter = state.query || state.schoolStage !== 'all' || state.classLevel !== 'all' || state.board !== 'all' || state.subject !== 'all' || state.higherStream !== 'all' || state.examCategory !== 'all' || state.language !== 'all';

      var sectionsHtml = '';
      if (state.tab === 'recent') {
        sectionsHtml = recentBooks.length
          ? renderGroupSection(isTe ? '🕒 ఇటీవల చూసిన పుస్తకాలు' : '🕒 Recently Viewed Books', 'History', recentBooks)
          : '<div class="empty-state"><h3>No Recently Viewed Books Yet</h3><p>Click <strong>Read Online</strong> on any book to build your reading history.</p></div>';
      } else if (state.tab === 'favs') {
        sectionsHtml = filtered.length
          ? renderGroupSection(isTe ? '★ నా ఇష్టమైన పుస్తకాలు' : '★ Saved Favourites & Bookmarks', 'Bookmarked', filtered)
          : '<div class="empty-state"><h3>No Favourite Books Saved Yet</h3><p>Click ☆ on any book card to save it to your bookmarks.</p></div>';
      } else if (state.tab === 'featured') {
        sectionsHtml =
          renderGroupSection(isTe ? '⭐ ప్రజాదరణ పొందిన పుస్తకాలు (Popular Books)' : '⭐ Popular Books', 'Top Rated', popularBooks) +
          renderGroupSection(isTe ? '🎯 మీ కోసం సిఫార్సు చేయబడినవి (Recommended)' : '🎯 Recommended for Your Profile', 'Personalized', recommendedBooks);
      } else if (!filtered.length) {
        sectionsHtml = '<div class="empty-state"><h3>No Books Match Your Active Filters</h3><p>Try clearing some sidebar filters or searching another subject/board.</p><button type="button" class="btn btn-sm bl-btn-navy" id="bl-empty-reset">Reset All Filters</button></div>';
      } else if (state.tab === 'all' && !hasNarrowFilter) {
        // Grouped multi-section showcase matching exact user syllabus sections
        SCHOOL_STAGES.forEach(function (stg) {
          var subList = filtered.filter(function (b) { return b.section === 'school' && b.stage === stg; });
          sectionsHtml += renderGroupSection('🏫 ' + stg, 'School Books', subList);
        });
        var higherList = filtered.filter(function (b) { return b.section === 'higher'; });
        sectionsHtml += renderGroupSection(isTe ? '🎓 ఉన్నత విద్యా పుస్తకాలు (Higher Education: Inter to M.Com / Medical / Diploma)' : '🎓 Higher Education Books (Inter 1st/2nd Yr, Degree, B.Tech, B.Sc, B.Com, BA, BBA, BCA, MCA, MBA, M.Sc, MA, M.Com, Engineering, Medical, Diploma)', '16 Streams', higherList);
        var compList = filtered.filter(function (b) { return b.section === 'competitive'; });
        sectionsHtml += renderGroupSection(isTe ? '🏆 పోటీ పరీక్షల పుస్తకాలు (UPSC, APPSC, TSPSC, SSC, RRB, Banking, NEET, JEE, GATE, TET, DSC, Police, Groups 1–4)' : '🏆 Competitive Examination Books (UPSC, APPSC, TSPSC, SSC, RRB, Banking, IBPS, SBI, NDA, CDS, NEET, JEE, GATE, CTET, AP TET, DSC, Police & Groups 1–4)', '21 Exam Categories', compList);
      } else {
        var titleLbl = state.tab === 'school' ? '🏫 School Books (Classes 1–12)' : (state.tab === 'higher' ? '🎓 Higher Education Books' : (state.tab === 'competitive' ? '🏆 Competitive Examination Books' : '📚 Matching Books'));
        sectionsHtml = renderGroupSection(titleLbl, 'Filtered Results', filtered);
      }

      var optList = function (arr, cur, allLabel) {
        return '<option value="all">' + esc(allLabel) + '</option>' +
          arr.map(function (v) { return '<option value="' + esc(v) + '"' + (cur === v ? ' selected' : '') + '>' + esc(v) + '</option>'; }).join('');
      };

      root.innerHTML =
        '<section class="bl-hero">' +
        '  <div class="bl-hero-top">' +
        '    <div>' +
        '      <span class="bl-eyebrow">📚 All India Books Library • NCERT, CBSE, ICSE, State Boards, Higher Ed &amp; Competitive Exams</span>' +
        '      <h1 class="bl-hero-title">' + (isTe ? 'అఖిల భారత పుస్తకాల లైబ్రరీ (Classes 1–12, డిగ్రీ &amp; పోటీ పరీక్షలు)' : 'Career Path — Complete All India Books Library') + '</h1>' +
        '      <p class="bl-hero-sub">' + (isTe ? '1–12 తరగతులు, ఇంటర్, డిగ్రీ, ఇంజనీరింగ్, మెడికల్ మరియు అన్ని పోటీ పరీక్షల పుస్తకాలను సులభంగా శోధించండి మరియు ఆన్‌లైన్‌లో చదవండి.' : 'Browse School (Classes 1–12), All India Boards, 16 Higher Education streams, and 21 Competitive Exam book collections with online chapter preview &amp; official portal PDF links.') + '</p>' +
        '    </div>' +
        '    <div style="display:flex;gap:6px;flex-wrap:wrap;">' +
        '      <button type="button" class="btn btn-sm ' + (!isTe ? 'bl-btn-gold' : 'btn-outline') + ' bl-lang-btn" data-lang="en" style="' + (isTe ? 'color:#fff;border-color:rgba(255,255,255,0.4);' : '') + '">English</button>' +
        '      <button type="button" class="btn btn-sm ' + (isTe ? 'bl-btn-gold' : 'btn-outline') + ' bl-lang-btn" data-lang="te" style="' + (!isTe ? 'color:#fff;border-color:rgba(255,255,255,0.4);' : '') + '">తెలుగు</button>' +
        '    </div>' +
        '  </div>' +
        '  <form id="bl-search-form" class="bl-search-bar" role="search">' +
        '    <span aria-hidden="true">🔍</span>' +
        '    <input id="bl-search-inp" type="search" value="' + esc(state.query) + '" placeholder="' + (isTe ? 'పుస్తకం పేరు, తరగతి, సబ్జెక్టు, రచయిత లేదా పరీక్ష ద్వారా శోధించండి...' : 'Search books by title, class (e.g. Class 10, B.Tech, UPSC), subject (e.g. Sanskrit, Physics), or author...') + '">' +
        '    <button type="submit" class="btn btn-sm bl-btn-navy" style="border-radius:999px;padding:8px 18px;">Search</button>' +
        '  </form>' +
        '</section>' +

        '<section class="bl-stats-row">' +
        '  <div class="bl-stat-box"><strong>' + allBooks.length + ' Books</strong><span>' + (isTe ? 'మొత్తం పుస్తకాలు (1–12, ఉన్నత & పోటీ)' : 'School, Higher Ed & Competitive') + '</span></div>' +
        '  <div class="bl-stat-box"><strong>16 Subjects • 6 Boards</strong><span>NCERT, CBSE, ICSE, AP, TS &amp; State</span></div>' +
        '  <div class="bl-stat-box"><strong>' + favIds.length + ' Saved</strong><span>' + (isTe ? 'మీ ఇష్టమైన బుక్‌మార్క్‌లు' : 'Favourites & Bookmarks') + '</span></div>' +
        '  <div class="bl-stat-box"><strong>' + recentBooks.length + ' Viewed</strong><span>' + (isTe ? 'ఇటీవల చదివినవి' : 'Recently Opened Books') + '</span></div>' +
        '</section>' +

        '<div class="bl-layout">' +
        '  <aside class="bl-filter-sidebar" aria-label="Book Library Sidebar Filters">' +
        '    <div style="display:flex;justify-content:space-between;align-items:center;">' +
        '      <strong style="font-size:0.95rem;">🔎 ' + (isTe ? 'ఫిల్టర్లు' : 'Library Filters') + '</strong>' +
        '      <button type="button" id="bl-reset-btn" class="btn btn-sm btn-ghost">Reset</button>' +
        '    </div>' +
        '    <div class="form-group"><label class="form-label" for="bl-f-board">Education Board</label><select id="bl-f-board" class="form-control">' + optList(ALL_BOARDS, state.board, 'All 6 Education Boards') + '</select></div>' +
        '    <div class="form-group"><label class="form-label" for="bl-f-sub">Subject (16 Subjects)</label><select id="bl-f-sub" class="form-control">' + optList(ALL_SUBJECTS, state.subject, 'All 16 Subjects') + '</select></div>' +
        '    <div class="form-group"><label class="form-label" for="bl-f-stage">School Stage (Classes 1–12)</label><select id="bl-f-stage" class="form-control">' + optList(SCHOOL_STAGES, state.schoolStage, 'All School Stages') + '</select></div>' +
        '    <div class="form-group"><label class="form-label" for="bl-f-cls">Specific Class (1–12)</label><select id="bl-f-cls" class="form-control">' + optList(classLevels, state.classLevel, 'All Classes (1–12)') + '</select></div>' +
        '    <div class="form-group"><label class="form-label" for="bl-f-higher">Higher Education (16 Tracks)</label><select id="bl-f-higher" class="form-control">' + optList(HIGHER_STAGES, state.higherStream, 'All Higher Ed Streams') + '</select></div>' +
        '    <div class="form-group"><label class="form-label" for="bl-f-exam">Competitive Exams (21 Categories)</label><select id="bl-f-exam" class="form-control">' + optList(COMP_CATEGORIES, state.examCategory, 'All Competitive Exams') + '</select></div>' +
        '    <div class="form-group"><label class="form-label" for="bl-f-lang">Book Language</label><select id="bl-f-lang" class="form-control">' + optList(['English', 'Telugu', 'Hindi', 'Sanskrit', 'Bilingual'], state.language, 'All Languages') + '</select></div>' +
        '  </aside>' +

        '  <div class="bl-main-col">' +
        '    <div class="bl-tabs-bar" role="tablist">' +
        [
          { id: 'all', lbl: isTe ? '📚 అన్ని పుస్తకాలు' : '📚 All Library (' + allBooks.length + ')' },
          { id: 'school', lbl: isTe ? '🏫 పాఠశాల (1–12)' : '🏫 School (1–12)' },
          { id: 'higher', lbl: isTe ? '🎓 ఉన్నత విద్య' : '🎓 Higher Education' },
          { id: 'competitive', lbl: isTe ? '🏆 పోటీ పరీక్షలు' : '🏆 Competitive Exams' },
          { id: 'featured', lbl: isTe ? '⭐ ప్రముఖ & సిఫార్సు' : '⭐ Popular & Recommended' },
          { id: 'favs', lbl: isTe ? '★ నా ఇష్టమైనవి (' + favIds.length + ')' : '★ Favourites (' + favIds.length + ')' },
          { id: 'recent', lbl: isTe ? '🕒 ఇటీవలివి (' + recentBooks.length + ')' : '🕒 Recently Viewed (' + recentBooks.length + ')' }
        ].map(function (t) {
          return '<button type="button" class="bl-tab-pill' + (state.tab === t.id ? ' active' : '') + '" data-bl-tab="' + t.id + '">' + esc(t.lbl) + '</button>';
        }).join('') +
        '    </div>' +
        sectionsHtml +
        '  </div>' +
        '</div>';

      // Bind interactive listeners
      root.querySelectorAll('.bl-lang-btn').forEach(function (b) {
        b.addEventListener('click', function () {
          if (CP.lang && CP.lang.setLanguage) CP.lang.setLanguage(b.getAttribute('data-lang'));
          render();
        });
      });

      var sForm = global.document.getElementById('bl-search-form');
      var sInp = global.document.getElementById('bl-search-inp');
      if (sForm && sInp) {
        sInp.addEventListener('input', function () {
          state.query = sInp.value;
          render();
          var elAgain = global.document.getElementById('bl-search-inp');
          if (elAgain) { elAgain.focus(); elAgain.setSelectionRange(elAgain.value.length, elAgain.value.length); }
        });
        sForm.addEventListener('submit', function (e) { e.preventDefault(); state.query = sInp.value; render(); });
      }

      root.querySelectorAll('[data-bl-tab]').forEach(function (b) {
        b.addEventListener('click', function () { state.tab = b.getAttribute('data-bl-tab'); render(); });
      });

      var bindSel = function (id, key, onChangeExtra) {
        var el = global.document.getElementById(id);
        if (!el) return;
        el.addEventListener('change', function () {
          state[key] = el.value;
          if (onChangeExtra) onChangeExtra(el.value);
          render();
        });
      };
      bindSel('bl-f-board', 'board');
      bindSel('bl-f-sub', 'subject');
      bindSel('bl-f-stage', 'schoolStage', function (v) { if (v !== 'all') { state.tab = 'school'; state.higherStream = 'all'; state.examCategory = 'all'; } });
      bindSel('bl-f-cls', 'classLevel', function (v) { if (v !== 'all') { state.tab = 'school'; state.higherStream = 'all'; state.examCategory = 'all'; } });
      bindSel('bl-f-higher', 'higherStream', function (v) { if (v !== 'all') { state.tab = 'higher'; state.schoolStage = 'all'; state.classLevel = 'all'; state.examCategory = 'all'; } });
      bindSel('bl-f-exam', 'examCategory', function (v) { if (v !== 'all') { state.tab = 'competitive'; state.schoolStage = 'all'; state.classLevel = 'all'; state.higherStream = 'all'; } });
      bindSel('bl-f-lang', 'language');

      var resetFn = function () {
        state = { tab: 'all', query: '', schoolStage: 'all', classLevel: 'all', board: 'all', subject: 'all', higherStream: 'all', examCategory: 'all', language: 'all' };
        render();
      };
      var rBtn = global.document.getElementById('bl-reset-btn');
      if (rBtn) rBtn.addEventListener('click', resetFn);
      var erBtn = global.document.getElementById('bl-empty-reset');
      if (erBtn) erBtn.addEventListener('click', resetFn);

      root.querySelectorAll('.bl-fav-btn').forEach(function (b) {
        b.addEventListener('click', function () {
          var added = toggleFav(b.getAttribute('data-bid'));
          if (CP.ui && CP.ui.toast) CP.ui.toast(added ? 'Book saved to Favourites.' : 'Removed from Favourites.', 'info');
          render();
        });
      });

      root.querySelectorAll('.bl-read-btn').forEach(function (b) {
        b.addEventListener('click', function () {
          var book = allBooks.find(function (x) { return x.id === b.getAttribute('data-bid'); });
          openBookReaderModal(book, 'reader');
        });
      });

      root.querySelectorAll('.bl-det-btn').forEach(function (b) {
        b.addEventListener('click', function () {
          var book = allBooks.find(function (x) { return x.id === b.getAttribute('data-bid'); });
          openBookReaderModal(book, 'pdf');
        });
      });
    }

    loadBooks().then(function (list) {
      allBooks = list;
      render();
    });
    global.addEventListener('cp:language-changed', render);
  }

  CP.booksLibrary = {
    initBooksLibraryPage: initBooksLibraryPage,
    buildCoverDataUrl: buildCoverDataUrl,
    ALL_BOARDS: ALL_BOARDS,
    ALL_SUBJECTS: ALL_SUBJECTS,
    SCHOOL_STAGES: SCHOOL_STAGES,
    HIGHER_STAGES: HIGHER_STAGES,
    COMP_CATEGORIES: COMP_CATEGORIES
  };
})(window);
