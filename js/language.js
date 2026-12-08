/* CareerPath AI - Bilingual English / Telugu Translation Engine */
(function (global) {
 'use strict';

 var CP = (global.CP = global.CP || {});

 var DICT = {
 en: {
 'app.name': 'Career Path',
 'app.tagline': 'Build Your Dream Career.',
 'app.demoBadge': 'Frontend Demo • LocalStorage Mode',
 'nav.home': 'Home',
 'nav.booksLibrary': 'All Books Library',
 'nav.classes': 'School Syllabus',
 'nav.subjects': 'Subjects',
 'nav.chapters': 'Chapters',
 'nav.questionBank': 'Question Bank',
 'nav.practice': 'Topic Practice',
 'nav.mockTest': 'Mock Test',
 'nav.exams': 'Competitive Exams',
 'nav.examSyllabus': 'Competitive Exams Syllabus',
 'nav.dailyNewspaper': 'Daily Newspaper',
 'nav.currentAffairs': 'Current Affairs',
 'nav.jobNotifications': 'Job Notifications',
 'nav.dashboard': 'Dashboard',
 'nav.revision': 'Smart Revision',
 'nav.bookmarks': 'Bookmarks',
 'nav.planner': 'Study Planner',
 'nav.progress': 'Progress',
 'nav.profile': 'Profile',
 'nav.admin': 'Admin & Coverage',
 'nav.mockInterview': 'Mock Interview',
 'nav.resources': 'Resource Library',
 'nav.career': 'Career & Jobs',
 'nav.communication': 'Communication Skills',
 'nav.coding': 'Coding & Tech',
 'nav.doubtSolver': 'Doubt Solver',
 'nav.studyGroups': 'Study Groups',
 'nav.scholarships': 'Scholarships & Colleges',
 'nav.whatNext': 'What Next? Journey',
 'nav.login': 'Login',
 'nav.register': 'Register',
 'btn.startPractice': 'Start Practice',
 'btn.startMock': 'Start Mock Test',
 'btn.search': 'Search',
 'btn.save': 'Save',
 'btn.cancel': 'Cancel',
 'btn.reset': 'Reset',
 'btn.submit': 'Submit',
 'btn.previous': 'Previous',
 'btn.next': 'Next',
 'btn.markReview': 'Mark for Review',
 'btn.clearResponse': 'Clear Response',
 'btn.showExplanation': 'Show Explanation',
 'btn.bookmark': 'Bookmark',
 'btn.report': 'Report Issue',
 'btn.practiceAgain': 'Practice Again',
 'label.class': 'Class',
 'label.subject': 'Subject',
 'label.chapter': 'Chapter',
 'label.topic': 'Topic',
 'label.difficulty': 'Difficulty',
 'label.questionType': 'Question Type',
 'label.language': 'Language',
 'label.status': 'Verification Status',
 'label.accuracy': 'Accuracy',
 'label.score': 'Score',
 'label.timeTaken': 'Time Taken',
 'label.coverage': 'Coverage',
 'label.verified': 'Source Verified',
 'label.pending': 'Pending Verification',
 'hero.title': 'Master Your Syllabus & Crack Every Competitive Exam',
 'hero.desc': 'Structured syllabus-based learning, verified coverage tracking, 14 MCQ formats in English & Telugu, timed mock tests, and rule-based smart revision.',
 'hero.searchPlaceholder': 'Search syllabus levels, subjects, exams, or career paths...',
 'notice.ruleBased': 'Rule-Based Smart Learning (Demo): Recommendations are computed locally using accuracy and attempt rules — not a live external AI service.',
 'notice.localAuth': 'Demo Only: LocalStorage login is for demonstration and is NOT secure authentication. Never enter real passwords.',
 'footer.about': 'Bilingual All India Syllabus & Competitive Exam preparation frontend demo with honest coverage tracking.',
 'footer.disclaimer': 'All sample curriculum units, questions, and current affairs entries are local demo data unless marked verified.'
 },
 te: {
 'app.name': 'Career Path',
 'app.tagline': 'Build Your Dream Career.',
 'app.demoBadge': 'ఫ్రంటెండ్ డెమో • లోకల్‌స్టోరేజ్ మోడ్',
 'nav.home': 'హోమ్',
 'nav.booksLibrary': 'అఖిల భారత పుస్తకాల లైబ్రరీ',
 'nav.classes': 'Syllabus తరగతులు 6–12',
 'nav.subjects': 'సబ్జెక్టులు',
 'nav.chapters': 'అధ్యాయాలు',
 'nav.questionBank': 'ప్రశ్నల నిధి',
 'nav.practice': 'అంశాల సాధన',
 'nav.mockTest': 'మాక్ టెస్ట్',
 'nav.exams': 'పోటీ పరీక్షలు',
 'nav.examSyllabus': 'పోటీ పరీక్షల సిలబస్',
 'nav.dailyNewspaper': 'రోజువారీ వార్తాపత్రిక',
 'nav.currentAffairs': 'కరెంట్ అఫైర్స్',
 'nav.jobNotifications': 'ఉద్యోగ నోటిఫికేషన్లు',
 'nav.dashboard': 'డ్యాష్‌బోర్డ్',
 'nav.revision': 'స్మార్ట్ రివిజన్',
 'nav.bookmarks': 'బుక్‌మార్క్స్',
 'nav.planner': 'స్టడీ ప్లానర్',
 'nav.progress': 'పురోగతి',
 'nav.profile': 'ప్రొఫైల్',
 'nav.admin': 'అడ్మిన్ & కవరేజ్',
 'nav.mockInterview': 'మాక్ ఇంటర్వ్యూ',
 'nav.resources': 'వనరుల గ్రంథాలయం',
 'nav.career': 'కెరీర్ & ఉద్యోగాలు',
 'nav.communication': 'కమ్యూనికేషన్ నైపుణ్యాలు',
 'nav.coding': 'కోడింగ్ & టెక్',
 'nav.doubtSolver': 'సందేహాల నివృత్తి',
 'nav.studyGroups': 'స్టడీ గ్రూప్స్',
 'nav.scholarships': 'స్కాలర్‌షిప్‌లు & కళాశాలలు',
 'nav.whatNext': 'తదుపరి ఏమిటి? (What Next?)',
 'nav.login': 'లాగిన్',
 'nav.register': 'నమోదు',
 'btn.startPractice': 'సాధన ప్రారంభించండి',
 'btn.startMock': 'మాక్ టెస్ట్ ప్రారంభించండి',
 'btn.search': 'వెతకండి',
 'btn.save': 'సేవ్ చేయండి',
 'btn.cancel': 'రద్దు',
 'btn.reset': 'రీసెట్',
 'btn.submit': 'సమర్పించండి',
 'btn.previous': 'మునుపటి',
 'btn.next': 'తరువాతి',
 'btn.markReview': 'సమీక్షకు గుర్తించండి',
 'btn.clearResponse': 'సమాధానం తొలగించండి',
 'btn.showExplanation': 'వివరణ చూడండి',
 'btn.bookmark': 'బుక్‌మార్క్',
 'btn.report': 'లోపం నివేదించండి',
 'btn.practiceAgain': 'మళ్ళీ సాధన చేయండి',
 'label.class': 'తరగతి',
 'label.subject': 'సబ్జెక్ట్',
 'label.chapter': 'అధ్యాయం',
 'label.topic': 'అంశం',
 'label.difficulty': 'క్లిష్టత స్థాయి',
 'label.questionType': 'ప్రశ్న రకం',
 'label.language': 'భాష',
 'label.status': 'ధృవీకరణ స్థితి',
 'label.accuracy': 'ఖచ్చితత్వం',
 'label.score': 'స్కోర్',
 'label.timeTaken': 'పట్టిన సమయం',
 'label.coverage': 'కవరేజ్',
 'label.verified': 'ధృవీకరించబడింది',
 'label.pending': 'ధృవీకరణ పెండింగ్',
 'hero.title': '6–12 తరగతుల సిలబస్ను నేర్చుకోండి & ప్రతి పోటీ పరీక్షలో విజయం సాధించండి',
 'hero.desc': 'అధ్యాయాల వారీ Syllabus అభ్యాసం, కవరేజ్ ట్రాకింగ్, ఇంగ్లీష్ & తెలుగులో 14 రకాల MCQలు, టైమర్ మాక్ టెస్టులు మరియు రూల్-బేస్డ్ స్మార్ట్ రివిజన్.',
 'hero.searchPlaceholder': 'Syllabus తరగతులు, సబ్జెక్టులు, అధ్యాయాలు, అంశాలు లేదా పరీక్షలు వెతకండి...',
 'notice.ruleBased': 'రూల్-బేస్డ్ స్మార్ట్ లెర్నింగ్ (డెమో): ఖచ్చితత్వం మరియు ప్రయత్న నియమాల ఆధారంగా సూచనలు ఇవ్వబడతాయి — ఇది నిజమైన బాహ్య AI సేవ కాదు.',
 'notice.localAuth': 'డెమో మాత్రమే: LocalStorage లాగిన్ సురక్షితమైన ప్రమాణీకరణ కాదు. నిజమైన పాస్‌వర్డ్‌లను నమోదు చేయకండి.',
 'footer.about': 'Syllabus (6–12 తరగతులు) మరియు పోటీ పరీక్షల తయారీ కోసం ద్విభాషా (ఇంగ్లీష్ & తెలుగు) ఫ్రంటెండ్ డెమో.',
 'footer.disclaimer': 'ధృవీకరించినవిగా గుర్తించబడని నమూనా పాఠ్యాంశాలు, ప్రశ్నలు మరియు కరెంట్ అఫైర్స్ అంశాలు స్థానిక డెమో డేటా మాత్రమే.'
 }
 };

 function getLanguage() {
 var saved = CP.storage.getItem(CP.storage.KEYS.LANG, 'en');
 return saved === 'te' ? 'te' : 'en';
 }

 function mergeExternalDict(ext) {
 if (!ext || typeof ext !== 'object') return;
 if (ext.en) Object.assign(DICT.en, ext.en);
 if (ext.te) Object.assign(DICT.te, ext.te);
 }

 function getOverrides() {
 var content = CP.storage.getItem(CP.storage.KEYS.CONTENT, null);
 return (content && content.translationsOverrides) || { en: {}, te: {} };
 }

 function t(key, fallback) {
 var lang = getLanguage();
 var ov = getOverrides();
 if (ov[lang] && ov[lang][key]) return ov[lang][key];
 if (DICT[lang] && DICT[lang][key]) return DICT[lang][key];
 if (DICT.en && DICT.en[key]) return DICT.en[key];
 return fallback !== undefined ? fallback : key;
 }

 function pick(obj) {
 if (obj === null || obj === undefined) return '';
 if (typeof obj === 'string') return obj;
 var lang = getLanguage();
 return obj[lang] || obj.en || obj.te || '';
 }

 function applyTranslations(root) {
 var scope = root || global.document;
 if (!scope) return;
 var lang = getLanguage();
 global.document.documentElement.lang = lang === 'te' ? 'te' : 'en';

 scope.querySelectorAll('[data-i18n]').forEach(function (el) {
 var key = el.getAttribute('data-i18n');
 el.textContent = t(key, el.textContent);
 });
 scope.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
 var key = el.getAttribute('data-i18n-placeholder');
 el.setAttribute('placeholder', t(key, el.getAttribute('placeholder') || ''));
 });
 scope.querySelectorAll('[data-i18n-title]').forEach(function (el) {
 var key = el.getAttribute('data-i18n-title');
 el.setAttribute('title', t(key, el.getAttribute('title') || ''));
 });
 global.document.querySelectorAll('.lang-btn').forEach(function (btn) {
 btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
 });
 }

 function setLanguage(lang) {
 var next = lang === 'te' ? 'te' : 'en';
 CP.storage.setItem(CP.storage.KEYS.LANG, next);
 applyTranslations();
 global.dispatchEvent(new CustomEvent('cp:language-changed', { detail: { lang: next } }));
 return next;
 }

 function getDictionary() {
 return DICT;
 }

 CP.lang = {
 getLanguage: getLanguage,
 setLanguage: setLanguage,
 t: t,
 pick: pick,
 applyTranslations: applyTranslations,
 mergeExternalDict: mergeExternalDict,
 getDictionary: getDictionary
 };
})(window);
