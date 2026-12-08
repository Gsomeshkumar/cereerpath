/* CareerPath AI - Predefined & Rule-Based Mock Interview System (Demo) */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});

  var CATEGORIES = [
    { id: 'hr', name: { en: 'HR Interview', te: 'HR ఇంటర్వ్యూ' } },
    { id: 'technical', name: { en: 'Technical Interview', te: 'టెక్నికల్ ఇంటర్వ్యూ' } },
    { id: 'python', name: { en: 'Python', te: 'పైథాన్ (Python)' } },
    { id: 'java', name: { en: 'Java', te: 'జావా (Java)' } },
    { id: 'html', name: { en: 'HTML', te: 'HTML' } },
    { id: 'css', name: { en: 'CSS', te: 'CSS' } },
    { id: 'javascript', name: { en: 'JavaScript', te: 'జావాస్క్రిప్ట్ (JavaScript)' } },
    { id: 'django', name: { en: 'Django', te: 'జాంగో (Django)' } },
    { id: 'sql', name: { en: 'SQL', te: 'SQL' } },
    { id: 'dbms', name: { en: 'Database Management', te: 'డేటాబేస్ మేనేజ్‌మెంట్' } },
    { id: 'communication', name: { en: 'Communication Skills', te: 'కమ్యూనికేషన్ నైపుణ్యాలు' } },
    { id: 'gd', name: { en: 'Group Discussion', te: 'గ్రూప్ డిస్కషన్' } },
    { id: 'govt', name: { en: 'Government Job Interview', te: 'ప్రభుత్వ ఉద్యోగ ఇంటర్వ్యూ' } },
    { id: 'banking', name: { en: 'Banking Interview', te: 'బ్యాంకింగ్ ఇంటర్వ్యూ' } },
    { id: 'upsc', name: { en: 'UPSC Personality Test', te: 'UPSC పర్సనాలిటీ టెస్ట్' } },
    { id: 'campus', name: { en: 'Campus Placement', te: 'క్యాంపస్ ప్లేస్‌మెంట్' } },
    { id: 'fresher', name: { en: 'Fresher Interview', te: 'ఫ్రెషర్ ఇంటర్వ్యూ' } },
    { id: 'admission', name: { en: 'College Admission Interview', te: 'కళాశాల ప్రవేశ ఇంటర్వ్యూ' } }
  ];

  var QUESTION_BANK = [
    {
      id: 'INT-HR-1', category: 'hr', level: 'fresher', difficulty: 'easy',
      question: { en: 'Tell me about yourself and how your academic background prepares you for this role.', te: 'మీ గురించి చెప్పండి మరియు మీ విద్యా నేపథ్యం ఈ ఉద్యోగానికి ఎలా సహాయపడుతుందో వివరించండి.' },
      sample: { en: 'Present a concise 60-second summary: education, core skills/projects, relevant strengths, and why you want to contribute to this organization.', te: 'మీ విద్య, ముఖ్య నైపుణ్యాలు/ప్రాజెక్టులు, బలాలు మరియు ఈ సంస్థలో ఎందుకు పనిచేయాలనుకుంటున్నారో 60 సెకన్లలో స్పష్టంగా చెప్పండి.' },
      tips: ['Keep it structured: Present → Past → Future.', 'Connect 1-2 measurable projects or achievements to the role.', 'Avoid reciting your entire resume word-for-word.'],
      criteria: ['Clarity & Structure', 'Role Relevance', 'Confidence & Conciseness'],
      keywords: ['education', 'skill', 'project', 'learn', 'role', 'strength', 'experience']
    },
    {
      id: 'INT-HR-2', category: 'hr', level: 'intermediate', difficulty: 'medium',
      question: { en: 'Describe a challenging situation or conflict in a team and how you resolved it.', te: 'మీ బృందంలో ఎదురైన ఒక క్లిష్ట పరిస్థితి లేదా అభిప్రాయభేదాన్ని మీరు ఎలా పరిష్కరించారో వివరించండి.' },
      sample: { en: 'Use the STAR method (Situation, Task, Action, Result): explain the disagreement objectively, focus on active listening, and highlight the collaborative outcome.', te: 'STAR పద్ధతి (పరిస్థితి, బాధ్యత, చర్య, ఫలితం) ఉపయోగించి సమస్యను ఎలా చర్చించి పరిష్కరించారో చెప్పండి.' },
      tips: ['Use STAR format.', 'Never blame teammates; focus on constructive resolution.'],
      criteria: ['STAR Structure', 'Empathy & Teamwork', 'Measurable Outcome'],
      keywords: ['situation', 'team', 'listen', 'resolve', 'result', 'action']
    },
    {
      id: 'INT-TECH-1', category: 'technical', level: 'fresher', difficulty: 'medium',
      question: { en: 'Explain the difference between a process and a thread, and when multithreading helps.', te: 'ప్రాసెస్ మరియు థ్రెడ్ మధ్య తేడాను వివరించండి.' },
      sample: { en: 'A process has its own isolated memory space, while threads share memory within a process. Multithreading improves responsiveness for I/O or parallelizable tasks.', te: 'ప్రాసెస్‌కు ప్రత్యేక మెమరీ ఉంటుంది, కానీ ఒకే ప్రాసెస్‌లోని థ్రెడ్‌లు మెమరీని పంచుకుంటాయి.' },
      tips: ['Mention memory isolation vs shared heap.', 'Give a practical web server or UI responsiveness example.'],
      criteria: ['Memory Model Accuracy', 'Practical Example', 'Trade-off Awareness'],
      keywords: ['memory', 'share', 'isolated', 'parallel', 'cpu', 'io']
    },
    {
      id: 'INT-PY-1', category: 'python', level: 'fresher', difficulty: 'easy',
      question: { en: 'What is the difference between a Python list and a tuple, and when do you prefer each?', te: 'పైథాన్‌లో list మరియు tuple మధ్య తేడా ఏమిటి? దేనిని ఎప్పుడు ఉపయోగిస్తారు?' },
      sample: { en: 'Lists are mutable ([]) and suited for dynamic collections; tuples are immutable (()), slightly faster, and can serve as dictionary keys when containing hashable items.', te: 'List మార్చదగినది (mutable), Tuple మార్చలేనిది (immutable). స్థిరమైన డేటాకు Tuple ఉపయోగిస్తారు.' },
      tips: ['Highlight mutability, syntax, performance, and hashability.'],
      criteria: ['Mutability Contrast', 'Use-Case Clarity', 'Hashability Note'],
      keywords: ['mutable', 'immutable', 'list', 'tuple', 'key', 'dictionary']
    },
    {
      id: 'INT-JAVA-1', category: 'java', level: 'fresher', difficulty: 'medium',
      question: { en: 'Explain the four core principles of Object-Oriented Programming in Java with brief examples.', te: 'జావాలో OOP యొక్క నాలుగు ప్రధాన సూత్రాలను ఉదాహరణలతో వివరించండి.' },
      sample: { en: 'Encapsulation (private fields + getters/setters), Inheritance (extends), Polymorphism (overloading/overriding), and Abstraction (abstract classes/interfaces).', te: 'ఎన్‌క్యాప్సులేషన్, ఇన్హెరిటెన్స్, పాలిమార్ఫిజం మరియు అబ్‌స్ట్రాక్షన్ గురించి ఉదాహరణలతో చెప్పండి.' },
      tips: ['Name all 4 pillars cleanly and give a 1-line Java example for each.'],
      criteria: ['All 4 Pillars Covered', 'Java Syntax Concepts', 'Clarity'],
      keywords: ['encapsulation', 'inheritance', 'polymorphism', 'abstraction', 'interface', 'class']
    },
    {
      id: 'INT-HTML-1', category: 'html', level: 'fresher', difficulty: 'easy',
      question: { en: 'Why are semantic HTML5 tags like <header>, <main>, <article>, and <nav> important?', te: 'సెమాంటిక్ HTML5 ట్యాగ్‌లు (<header>, <main>, <article>, <nav>) ఎందుకు ముఖ్యమైనవి?' },
      sample: { en: 'Semantic tags convey structural meaning to browsers, screen readers (accessibility), and search engines (SEO), making code easier to maintain than nested generic <div> tags.', te: 'సెమాంటిక్ ట్యాగ్‌లు యాక్సెసిబిలిటీ (స్క్రీన్ రీడర్లు), SEO మరియు కోడ్ స్పష్టతను మెరుగుపరుస్తాయి.' },
      tips: ['Cover Accessibility (ARIA/screen readers), SEO, and Developer Maintainability.'],
      criteria: ['Accessibility Focus', 'SEO Benefit', 'Maintainability'],
      keywords: ['accessibility', 'screen', 'seo', 'meaning', 'structure', 'maintain']
    },
    {
      id: 'INT-CSS-1', category: 'css', level: 'fresher', difficulty: 'medium',
      question: { en: 'When would you choose CSS Flexbox versus CSS Grid for a layout?', te: 'లేఅవుట్ కోసం CSS Flexbox మరియు CSS Grid లలో దేనిని ఎప్పుడు ఎంచుకుంటారు?' },
      sample: { en: 'Flexbox is ideal for 1-dimensional layouts (either a row or a column, like navbars and button groups). CSS Grid excels at 2-dimensional layouts controlling rows and columns simultaneously.', te: '1D లేఅవుట్ (వరుస లేదా నిలువు వరుస) కోసం Flexbox, 2D లేఅవుట్ (వరుసలు మరియు నిలువు వరుసలు) కోసం CSS Grid వాడతారు.' },
      tips: ['Contrast 1D vs 2D and mention combining both in real dashboards.'],
      criteria: ['1D vs 2D Distinction', 'Practical Example'],
      keywords: ['one', 'two', 'dimensional', 'row', 'column', 'flex', 'grid']
    },
    {
      id: 'INT-JS-1', category: 'javascript', level: 'intermediate', difficulty: 'medium',
      question: { en: 'What is a closure in JavaScript, and give a real use case?', te: 'జావాస్క్రిప్ట్‌లో క్లోజర్ (Closure) అంటే ఏమిటి? ఒక ఉపయోగం చెప్పండి.' },
      sample: { en: 'A closure is formed when an inner function remembers and accesses variables from its outer lexical scope even after the outer function has returned. Useful for private state, debouncing, and factory functions.', te: 'బయటి ఫంక్షన్ పూర్తయిన తర్వాత కూడా లోపలి ఫంక్షన్ దాని వేరియబుల్స్‌ను గుర్తుంచుకుని ఉపయోగించడాన్ని క్లోజర్ అంటారు.' },
      tips: ['Explain lexical scope retention and cite private counters or debounce helpers.'],
      criteria: ['Lexical Scope Explanation', 'Real Use Case'],
      keywords: ['outer', 'inner', 'scope', 'lexical', 'remember', 'private', 'debounce']
    },
    {
      id: 'INT-DJ-1', category: 'django', level: 'fresher', difficulty: 'medium',
      question: { en: 'Describe Django\'s MVT (Model-View-Template) architecture and how a request flows through it.', te: 'జాంగో MVT నిర్మాణం మరియు అభ్యర్థన (request) ప్రవాహాన్ని వివరించండి.' },
      sample: { en: 'URLconf routes the HTTP request to a View, which queries/updates data via Models (ORM) and passes context to a Template to render the HTTP response.', te: 'URL రూటింగ్ అభ్యర్థనను View కు పంపుతుంది; View Model ద్వారా డేటాను పొంది Template ద్వారా HTML ప్రతిస్పందన ఇస్తుంది.' },
      tips: ['Walk through URLs → View → Model/ORM → Template → Response.'],
      criteria: ['Request Lifecycle', 'MVT vs MVC clarity'],
      keywords: ['url', 'view', 'model', 'template', 'orm', 'request', 'response']
    },
    {
      id: 'INT-SQL-1', category: 'sql', level: 'fresher', difficulty: 'medium',
      question: { en: 'Explain the difference between INNER JOIN, LEFT JOIN, and WHERE vs HAVING in SQL.', te: 'SQL లో INNER JOIN, LEFT JOIN మరియు WHERE vs HAVING మధ్య తేడాను వివరించండి.' },
      sample: { en: 'INNER JOIN returns matching rows from both tables; LEFT JOIN keeps all left-table rows plus matches. WHERE filters individual rows before grouping, whereas HAVING filters aggregated groups after GROUP BY.', te: 'INNER JOIN సరిపోలిన వరుసలను ఇస్తుంది; LEFT JOIN ఎడమ పట్టికలోని అన్ని వరుసలను ఉంచుతుంది. WHERE సమూహాలకు ముందు, HAVING GROUP BY తర్వాత ఫిల్టర్ చేస్తుంది.' },
      tips: ['Clearly distinguish pre-aggregation (WHERE) vs post-aggregation (HAVING).'],
      criteria: ['Join Semantics', 'GROUP BY Filtering Accuracy'],
      keywords: ['match', 'left', 'where', 'having', 'group', 'aggregate']
    },
    {
      id: 'INT-DBMS-1', category: 'dbms', level: 'intermediate', difficulty: 'hard',
      question: { en: 'What are ACID properties in Database Management, and why does Normalization matter?', te: 'DBMS లో ACID లక్షణాలు ఏమిటి మరియు నార్మలైజేషన్ ఎందుకు అవసరం?' },
      sample: { en: 'ACID stands for Atomicity, Consistency, Isolation, Durability to guarantee reliable transactions. Normalization reduces data redundancy and update/delete anomalies.', te: 'ACID (Atomicity, Consistency, Isolation, Durability) లావాదేవీల విశ్వసనీయతను కాపాడుతుంది. నార్మలైజేషన్ డేటా పునరావృతాన్ని తగ్గిస్తుంది.' },
      tips: ['Define all 4 ACID letters and mention 1NF/2NF/3NF anomaly reduction.'],
      criteria: ['ACID Completeness', 'Redundancy & Anomalies'],
      keywords: ['atomicity', 'consistency', 'isolation', 'durability', 'redundancy', 'anomaly']
    },
    {
      id: 'INT-COMM-1', category: 'communication', level: 'fresher', difficulty: 'easy',
      question: { en: 'How do you explain a complex technical or academic topic to a non-technical listener?', te: 'క్లిష్టమైన సాంకేతిక అంశాన్ని సాంకేతిక నేపథ్యం లేని వ్యక్తికి ఎలా వివరిస్తారు?' },
      sample: { en: 'Start with the everyday problem it solves, use a relatable analogy, avoid jargon, and check understanding with a brief question.', te: 'సాధారణ జీవిత ఉదాహరణలతో, కష్టమైన పదాలు లేకుండా, సమస్య పరిష్కారంపై దృష్టి పెట్టి వివరించాలి.' },
      tips: ['Emphasize analogy, simplicity, and active audience check-ins.'],
      criteria: ['Empathy for Listener', 'Analogy Use', 'Clarity'],
      keywords: ['analogy', 'simple', 'jargon', 'example', 'problem', 'understand']
    },
    {
      id: 'INT-GD-1', category: 'gd', level: 'fresher', difficulty: 'medium',
      question: { en: 'Group Discussion Topic: "Digital Education vs Traditional Classrooms — How to balance both in India?" Give your 1-minute opening stance.', te: 'గ్రూప్ డిస్కషన్ అంశం: "డిజిటల్ విద్య vs సాంప్రదాయ తరగతి గదులు — రెండింటినీ ఎలా సమతుల్యం చేయాలి?"' },
      sample: { en: 'Take a balanced stance: Digital tools expand access, bilingual practice, and self-paced revision, while classrooms build peer collaboration, mentorship, and hands-on discipline. Blended learning unites both.', te: 'డిజిటల్ విద్య అందరికీ అందుబాటులో ఉంచి స్వీయ-అభ్యాసాన్ని ఇస్తుంది; తరగతి గదులు మార్గదర్శకత్వం మరియు క్రమశిక్షణను ఇస్తాయి. బ్లెండెడ్ విధానం ఉత్తమం.' },
      tips: ['Stay balanced, cite inclusion/rural access, and invite other viewpoints politely.'],
      criteria: ['Balanced Viewpoint', 'Respectful Tone', 'Structured Points'],
      keywords: ['balance', 'access', 'teacher', 'digital', 'classroom', 'blended']
    },
    {
      id: 'INT-GOVT-1', category: 'govt', level: 'fresher', difficulty: 'medium',
      question: { en: 'Why do you wish to join public/government service, and how will you handle administrative pressure ethically?', te: 'మీరు ప్రభుత్వ సేవలో ఎందుకు చేరాలనుకుంటున్నారు మరియు ఒత్తిడిని నైతికంగా ఎలా నిర్వహిస్తారు?' },
      sample: { en: 'Highlight public impact, constitutional values, transparency, and rule-based decision-making without succumbing to undue pressure.', te: 'ప్రజా సేవ, రాజ్యాంగ విలువలు, పారదర్శకత మరియు నిబంధనలకు లోబడి నిష్పక్షపాతంగా పనిచేయడాన్ని వివరించండి.' },
      tips: ['Anchor your answer in integrity, empathy for citizens, and rule of law.'],
      criteria: ['Integrity & Ethics', 'Public Service Motivation', 'Composure'],
      keywords: ['integrity', 'citizen', 'transparent', 'rule', 'constitution', 'service']
    },
    {
      id: 'INT-BANK-1', category: 'banking', level: 'fresher', difficulty: 'medium',
      question: { en: 'What is Financial Inclusion, and how do digital payments and Jan Dhan accounts help rural households?', te: 'ఆర్థిక సమ్మిళితత్వం (Financial Inclusion) అంటే ఏమిటి మరియు గ్రామీణ కుటుంబాలకు ఇది ఎలా ఉపయోగపడుతుంది?' },
      sample: { en: 'Financial inclusion ensures affordable access to banking, savings, credit, and insurance for underserved citizens. Direct Benefit Transfers and UPI reduce leakage and transaction costs.', te: 'అందరికీ సరసమైన బ్యాంకింగ్, పొదుపు మరియు రుణ సేవలు అందడమే ఆర్థిక సమ్మిళితత్వం. DBT మరియు UPI ద్వారా పారదర్శకత పెరుగుతుంది.' },
      tips: ['Mention savings, credit, insurance, DBT, and digital literacy.'],
      criteria: ['Definition Accuracy', 'Economic Impact', 'Customer Empathy'],
      keywords: ['access', 'bank', 'credit', 'saving', 'digital', 'rural', 'transfer']
    },
    {
      id: 'INT-UPSC-1', category: 'upsc', level: 'intermediate', difficulty: 'hard',
      question: { en: 'Suppose you are a District Officer facing a conflict between rapid infrastructure development and local environmental protection. How would you proceed?', te: 'జిల్లా అధికారిగా అభివృద్ధి ప్రాజెక్టు మరియు పర్యావరణ పరిరక్షణ మధ్య సంఘర్షణ ఎదురైతే మీరు ఎలా వ్యవహరిస్తారు?' },
      sample: { en: 'Avoid false binaries: review statutory environmental impact assessments, hold transparent stakeholder consultations with local communities, explore sustainable mitigation or alternate alignments, and strictly follow legal frameworks.', te: 'పర్యావరణ ప్రభావ అంచనాను పరిశీలించి, స్థానిక ప్రజలతో పారదర్శకంగా చర్చించి, చట్టపరమైన మరియు స్థిరమైన పరిష్కారాన్ని అనుసరించాలి.' },
      tips: ['Show administrative balance: legality + stakeholder dialogue + sustainable mitigation.'],
      criteria: ['Balanced Judgment', 'Statutory Awareness', 'Stakeholder Empathy'],
      keywords: ['stakeholder', 'impact', 'sustainable', 'legal', 'community', 'balance']
    },
    {
      id: 'INT-CAMPUS-1', category: 'campus', level: 'fresher', difficulty: 'easy',
      question: { en: 'How did your final-year academic project solve a real problem, and what was your specific contribution?', te: 'మీ ఫైనల్ ఇయర్ ప్రాజెక్ట్ ఏ సమస్యను పరిష్కరించింది మరియు అందులో మీ వ్యక్తిగత పాత్ర ఏమిటి?' },
      sample: { en: 'State the problem in one sentence, explain the tech stack, specify your exact module (e.g. API, UI, database), and share one bug or trade-off you learned from.', te: 'సమస్య, ఉపయోగించిన టెక్నాలజీ, మీరు చేసిన నిర్దిష్ట భాగం మరియు నేర్చుకున్న అంశాన్ని స్పష్టంగా చెప్పండి.' },
      tips: ['Use "I built" for your own work and "We" for team efforts.'],
      criteria: ['Ownership Clarity', 'Technical Depth', 'Lessons Learned'],
      keywords: ['problem', 'module', 'built', 'database', 'test', 'learned']
    },
    {
      id: 'INT-FRESH-1', category: 'fresher', level: 'fresher', difficulty: 'easy',
      question: { en: 'You have no full-time industry experience yet. Why should we hire you?', te: 'మీకు ఇంకా పూర్తికాల ఉద్యోగ అనుభవం లేదు. మిమ్మల్ని మేము ఎందుకు తీసుకోవాలి?' },
      sample: { en: 'Emphasize strong fundamentals, quick learnability, hands-on practice projects, adaptability, and high ownership.', te: 'బలమైన ప్రాథమిక అవగాహన, త్వరగా నేర్చుకునే తత్వం, ప్రాజెక్ట్ అనుభవం మరియు పని పట్ల అంకితభావాన్ని హైలైట్ చేయండి.' },
      tips: ['Turn fresher status into energy, adaptability, and verified fundamentals.'],
      criteria: ['Positive Framing', 'Evidence of Learning', 'Attitude'],
      keywords: ['learn', 'fundamental', 'project', 'adapt', 'ownership', 'skill']
    },
    {
      id: 'INT-HR-3', category: 'hr', level: 'fresher', difficulty: 'easy',
      question: { en: 'What are your greatest strengths and one real area you are working to improve?', te: 'మీ ప్రధాన బలాలు ఏమిటి మరియు మీరు మెరుగుపరుచుకుంటున్న ఒక అంశం ఏమిటి?' },
      sample: { en: 'Share a strength backed by evidence (e.g. structured problem solving) and pair a genuine improvement area (e.g. pacing in presentations) with a concrete habit you adopted.', te: 'ఉదాహరణతో కూడిన ఒక బలాన్ని చెప్పి, మీరు చురుకుగా మెరుగుపరుచుకుంటున్న అంశాన్ని మరియు దాని కోసం చేస్తున్న ప్రయత్నాన్ని వివరించండి.' },
      tips: ['Never say "I am a perfectionist" as a fake weakness.', 'Always close weakness with measurable corrective action.'],
      criteria: ['Self-Awareness', 'Authenticity', 'Growth Action'],
      keywords: ['strength', 'improve', 'practice', 'feedback', 'learn', 'progress']
    },
    {
      id: 'INT-HR-4', category: 'hr', level: 'fresher', difficulty: 'medium',
      question: { en: 'Where do you see yourself in the next 3 to 5 years, and how does this role fit?', te: 'రాబోయే 3 నుండి 5 సంవత్సరాలలో మిమ్మల్ని మీరు ఎక్కడ చూసుకుంటున్నారు?' },
      sample: { en: 'Focus on building deep domain mastery in years 1–2, owning end-to-end deliverables, mentoring juniors by year 3–5, and growing responsibly with the organization.', te: 'మొదటి 1–2 సంవత్సరాలలో నైపుణ్యం సాధించి, 3–5 సంవత్సరాలలో బాధ్యతాయుతమైన ప్రాజెక్టులు మరియు జట్టుకు సహకరించే స్థాయికి ఎదగాలని వివరించండి.' },
      tips: ['Align career growth with skills relevant to the company.', 'Avoid rigid salary/title demands.'],
      criteria: ['Realistic Roadmap', 'Company Alignment', 'Commitment'],
      keywords: ['master', 'grow', 'responsibility', 'mentor', 'team', 'skill']
    },
    {
      id: 'INT-TECH-2', category: 'technical', level: 'intermediate', difficulty: 'medium',
      question: { en: 'What happens under the hood from typing a URL in a browser until the webpage renders?', te: 'బ్రౌజర్‌లో URL టైప్ చేసినప్పటి నుండి వెబ్‌పేజీ కనిపించే వరకు జరిగే ప్రక్రియను వివరించండి.' },
      sample: { en: 'Browser resolves DNS to IP, opens a TCP/TLS handshake, sends an HTTP/HTTPS GET request, receives HTML/CSS/JS, constructs DOM + CSSOM render tree, and paints pixels to screen.', te: 'DNS ద్వారా IP గుర్తింపు, TCP/TLS కనెక్షన్, HTTP అభ్యర్థన, HTML/CSS/JS ప్రతిస్పందన మరియు DOM/రెండరింగ్ జరుగుతాయి.' },
      tips: ['Walk cleanly step-by-step: DNS → TCP/TLS → HTTP → DOM/CSSOM → Paint.'],
      criteria: ['Networking Accuracy', 'Browser Rendering Steps', 'Clarity'],
      keywords: ['dns', 'ip', 'tcp', 'http', 'https', 'dom', 'render', 'server']
    },
    {
      id: 'INT-TECH-3', category: 'technical', level: 'fresher', difficulty: 'easy',
      question: { en: 'How do you choose between an Array/List and a HashMap/Dictionary when solving a coding problem?', te: 'సమస్యను పరిష్కరించేటప్పుడు Array మరియు HashMap/Dictionary లలో దేనిని ఎప్పుడు ఎంచుకుంటారు?' },
      sample: { en: 'Use an Array for ordered indexed access or sequential iteration (O(1) by index). Use a HashMap for fast key-based lookups, frequency counting, and deduplication in average O(1) time.', te: 'వరుస క్రమం మరియు ఇండెక్స్ ఆధారిత యాక్సెస్ కోసం Array; వేగవంతమైన కీ-విలువ శోధన కోసం HashMap వాడతారు.' },
      tips: ['Compare time complexity O(1) vs O(n) searches and space trade-offs.'],
      criteria: ['Time Complexity Reasoning', 'Use-Case Match'],
      keywords: ['index', 'key', 'lookup', 'order', 'complexity', 'hash']
    },
    {
      id: 'INT-PY-2', category: 'python', level: 'intermediate', difficulty: 'medium',
      question: { en: 'Explain Python list comprehensions vs generators, and when a generator saves memory.', te: 'పైథాన్‌లో list comprehension మరియు generator మధ్య తేడా ఏమిటి? మెమరీ ఎప్పుడు ఆదా అవుతుంది?' },
      sample: { en: 'A list comprehension builds all elements eagerly in memory ([]), whereas a generator uses lazy evaluation (yield or ()) producing one item at a time — critical for large files or streams.', te: 'List comprehension మొత్తం డేటాను మెమరీలో నిల్వ చేస్తుంది, కానీ generator అవసరమైనప్పుడు ఒక్కొక్క అంశాన్ని మాత్రమే ఇచ్చి మెమరీని ఆదా చేస్తుంది.' },
      tips: ['Contrast eager memory allocation vs lazy yield iteration.'],
      criteria: ['Memory Efficiency', 'Syntax Awareness'],
      keywords: ['memory', 'lazy', 'yield', 'iterate', 'list', 'large']
    },
    {
      id: 'INT-PY-3', category: 'python', level: 'fresher', difficulty: 'medium',
      question: { en: 'How do *args and **kwargs work in Python functions?', te: 'పైథాన్ ఫంక్షన్లలో *args మరియు **kwargs ఎలా పనిచేస్తాయి?' },
      sample: { en: '*args collects variable positional arguments into a tuple, while **kwargs collects variable keyword arguments into a dictionary — great for wrapper functions and flexible APIs.', te: '*args అదనపు positional arguments ను tuple గా, **kwargs కీవర్డ్ arguments ను dictionary గా తీసుకుంటాయి.' },
      tips: ['Mention exact parameter ordering: normal args, *args, **kwargs.'],
      criteria: ['Tuple vs Dict Distinction', 'Practical Example'],
      keywords: ['positional', 'keyword', 'tuple', 'dictionary', 'flexible', 'wrapper']
    },
    {
      id: 'INT-JAVA-2', category: 'java', level: 'intermediate', difficulty: 'medium',
      question: { en: 'What is the difference between an Abstract Class and an Interface in Java?', te: 'జావాలో Abstract Class మరియు Interface మధ్య తేడాలు ఏమిటి?' },
      sample: { en: 'A class extends only one abstract class (can hold state/constructors) for shared "is-a" hierarchy, while a class can implement multiple interfaces defining pure capability contracts (and default/static methods since Java 8).', te: 'ఒక క్లాస్ ఒకే abstract class ను extend చేయగలదు, కానీ అనేక interfaces ను implement చేయగలదు.' },
      tips: ['Mention single vs multiple inheritance, state fields, constructors, and Java 8 default methods.'],
      criteria: ['Inheritance Rule', 'Design Intent', 'Java 8+ Awareness'],
      keywords: ['extends', 'implements', 'multiple', 'constructor', 'state', 'contract']
    },
    {
      id: 'INT-JAVA-3', category: 'java', level: 'intermediate', difficulty: 'hard',
      question: { en: 'Why is String immutable in Java, and when should you use StringBuilder instead?', te: 'జావాలో String ఎందుకు మార్చలేనిది (immutable), మరియు StringBuilder ఎప్పుడు వాడాలి?' },
      sample: { en: 'String immutability enables String Pool caching, thread safety, and reliable hashcode keys. When building strings inside loops, StringBuilder avoids creating excessive garbage objects.', te: 'భద్రత, String Pool మరియు థ్రెడ్ సేఫ్టీ కోసం String immutable గా ఉంటుంది. లూప్‌లలో స్ట్రింగ్‌లు కలపడానికి StringBuilder వాడాలి.' },
      tips: ['Tie immutability to String Pool, security, and loop performance.'],
      criteria: ['String Pool Understanding', 'Memory/Performance Contrast'],
      keywords: ['pool', 'immutable', 'thread', 'hash', 'loop', 'mutable', 'performance']
    },
    {
      id: 'INT-HTML-2', category: 'html', level: 'fresher', difficulty: 'medium',
      question: { en: 'What are accessible HTML form practices (labels, aria attributes, keyboard focus)?', te: 'యాక్సెసిబుల్ HTML ఫారమ్‌ల కోసం పాటించాల్సిన ముఖ్య పద్ధతులు ఏమిటి?' },
      sample: { en: 'Pair every input with a <label for="...">, use appropriate input types/autocomplete, associate error alerts with aria-live or aria-describedby, and ensure visible keyboard focus order.', te: 'ప్రతి ఇన్‌పుట్‌కు సరైన <label>, సరైన input type, aria-live దోష సూచనలు మరియు కీబోర్డ్ నావిగేషన్ ఉండాలి.' },
      tips: ['Screen readers rely on explicit <label> associations and ARIA live feedback.'],
      criteria: ['Label Binding', 'Keyboard & ARIA Usage'],
      keywords: ['label', 'aria', 'keyboard', 'focus', 'screen', 'error']
    },
    {
      id: 'INT-CSS-2', category: 'css', level: 'intermediate', difficulty: 'medium',
      question: { en: 'How does CSS Specificity work, and why should !important be avoided?', te: 'CSS Specificity ఎలా పనిచేస్తుంది మరియు !important ఎందుకు తక్కువగా వాడాలి?' },
      sample: { en: 'Browser resolves conflicting rules by weight: inline styles > ID selectors (#) > class/attribute/pseudo-class (.) > element tags. Overusing !important breaks cascade predictability and makes overrides hard to maintain.', te: 'సెలెక్టర్ బరువు (inline > ID > class > element) ఆధారంగా CSS వర్తిస్తుంది. !important ఎక్కువగా వాడితే నిర్వహణ కష్టమవుతుంది.' },
      tips: ['State the specificity hierarchy clearly and mention BEM/utility organization as better alternatives.'],
      criteria: ['Selector Priority Order', 'Maintainability Reasoning'],
      keywords: ['inline', 'id', 'class', 'element', 'cascade', 'maintain']
    },
    {
      id: 'INT-JS-2', category: 'javascript', level: 'intermediate', difficulty: 'hard',
      question: { en: 'Explain the JavaScript Event Loop, microtasks (Promises), and macrotasks (setTimeout).', te: 'జావాస్క్రిప్ట్‌లో Event Loop, microtasks (Promises) మరియు macrotasks (setTimeout) ఎలా పనిచేస్తాయి?' },
      sample: { en: 'JS runs synchronous code on the single call stack first, then drains the entire microtask queue (Promise callbacks) before picking each callback from the macrotask queue (setTimeout, UI events).', te: 'సింక్రోనస్ కోడ్ తర్వాత microtask క్యూ (Promises) మొత్తం పూర్తవుతుంది, ఆ తర్వాతే macrotask (setTimeout) నడుస్తుంది.' },
      tips: ['Explain call stack → microtasks → next macrotask order cleanly.'],
      criteria: ['Call Stack & Queue Order', 'Promise Priority Clarity'],
      keywords: ['stack', 'microtask', 'macrotask', 'promise', 'timeout', 'async']
    },
    {
      id: 'INT-JS-3', category: 'javascript', level: 'fresher', difficulty: 'easy',
      question: { en: 'What are the differences between var, let, and const, and == vs ===?', te: 'జావాస్క్రిప్ట్‌లో var, let, const మరియు == vs === మధ్య తేడాలు ఏమిటి?' },
      sample: { en: 'var is function-scoped and hoisted with undefined; let and const are block-scoped (TDZ until initialized), with const preventing reassignment. === checks strict type and value without coercion.', te: 'var ఫంక్షన్ స్కోప్ కలిగి ఉంటుంది; let/const బ్లాక్ స్కోప్ కలిగి ఉంటాయి. === డేటా టైప్ మరియు విలువ రెండింటినీ పోల్చుతుంది.' },
      tips: ['Cover scope, reassignment, hoisting/TDZ, and strict equality.'],
      criteria: ['Scope Rules', 'Strict Equality'],
      keywords: ['block', 'function', 'reassign', 'type', 'strict', 'hoist']
    },
    {
      id: 'INT-DJ-2', category: 'django', level: 'intermediate', difficulty: 'medium',
      question: { en: 'How do Django select_related and prefetch_related prevent the N+1 query problem?', te: 'జాంగో ORM లో select_related మరియు prefetch_related ద్వారా N+1 క్వెరీ సమస్యను ఎలా తగ్గిస్తారు?' },
      sample: { en: 'select_related performs an SQL JOIN for single-valued relations (ForeignKey/OneToOne), while prefetch_related runs a separate batch query and joins in Python for ManyToMany/reverse relations — eliminating N extra queries per loop item.', te: 'ForeignKey కోసం select_related SQL JOIN ఉపయోగిస్తుంది; ManyToMany కోసం prefetch_related తక్కువ క్వెరీలతో డేటాను తెస్తుంది.' },
      tips: ['Contrast ForeignKey SQL JOIN vs ManyToMany separate batch lookup.'],
      criteria: ['Query Optimization', 'Relation Mapping Accuracy'],
      keywords: ['join', 'foreignkey', 'manytomany', 'query', 'performance', 'orm']
    },
    {
      id: 'INT-SQL-2', category: 'sql', level: 'intermediate', difficulty: 'medium',
      question: { en: 'What is a database Index, how does it speed up SELECT queries, and what is its trade-off?', te: 'డేటాబేస్ Index అంటే ఏమిటి? ఇది SELECT ను ఎలా వేగవంతం చేస్తుంది మరియు దీని పరిమితి ఏమిటి?' },
      sample: { en: 'An index builds an ordered lookup structure (like B-Tree) avoiding full table scans on large datasets, dramatically speeding up WHERE/JOIN lookups while adding modest disk overhead and slower INSERT/UPDATE writes.', te: 'Index వల్ల పెద్ద టేబుల్‌ను పూర్తిగా స్కాన్ చేయకుండా వేగంగా వెతకవచ్చు, కానీ INSERT/UPDATE కొంచెం నెమ్మదిగా ఉంటాయి.' },
      tips: ['Always balance read speed gain vs write maintenance cost.'],
      criteria: ['Lookup Speed Concept', 'Write Overhead Awareness'],
      keywords: ['scan', 'btree', 'fast', 'where', 'insert', 'update', 'tradeoff']
    },
    {
      id: 'INT-DBMS-2', category: 'dbms', level: 'intermediate', difficulty: 'medium',
      question: { en: 'Explain Database Deadlock and two strategies to prevent or recover from it.', te: 'DBMS లో డెడ్‌లాక్ (Deadlock) అంటే ఏమిటి మరియు దానిని ఎలా నివారిస్తారు?' },
      sample: { en: 'A deadlock occurs when two transactions hold locks each other needs in a cyclic wait. Prevent via consistent lock ordering/timeouts, or resolve via deadlock detection that aborts and rolls back the lower-cost victim transaction.', te: 'రెండు లావాదేవీలు పరస్పరం లాక్‌ల కోసం నిలిచిపోవడాన్ని డెడ్‌లాక్ అంటారు. ఒకే క్రమంలో లాక్ తీసుకోవడం లేదా టైమ్‌అవుట్ ద్వారా దీనిని నివారిస్తారు.' },
      tips: ['Explain circular wait clearly plus prevention (lock ordering) vs rollback recovery.'],
      criteria: ['Circular Wait Concept', 'Mitigation Strategies'],
      keywords: ['lock', 'wait', 'cycle', 'order', 'timeout', 'rollback']
    },
    {
      id: 'INT-COMM-2', category: 'communication', level: 'fresher', difficulty: 'medium',
      question: { en: 'How do you handle a situation where you strongly disagree with a manager or teammate respectfully?', te: 'మేనేజర్ లేదా సహోద్యోగితో మీకు అభిప్రాయభేదం వచ్చినప్పుడు మర్యాదపూర్వకంగా ఎలా చర్చిస్తారు?' },
      sample: { en: 'Listen fully first to confirm their goal, share objective data or user impact neutrally without personal blame, propose an alternative test/option, and commit once the team decision is made.', te: 'ముందుగా వారి ఉద్దేశ్యాన్ని వినండి, వ్యక్తిగత విమర్శలు లేకుండా డేటా ఆధారంగా మీ సూచనను తెలియజేయండి, చివరికి జట్టు నిర్ణయానికి కట్టుబడి ఉండండి.' },
      tips: ['Show active listening, data-based reasoning, and "disagree and commit" maturity.'],
      criteria: ['Respectful Tone', 'Evidence Over Emotion', 'Team Commitment'],
      keywords: ['listen', 'data', 'goal', 'respect', 'alternative', 'commit']
    },
    {
      id: 'INT-GD-2', category: 'gd', level: 'fresher', difficulty: 'medium',
      question: { en: 'Group Discussion Topic: "Artificial Intelligence in Careers — Job Creator or Job Disrupter?" Summarize your key points.', te: 'గ్రూప్ డిస్కషన్ అంశం: "కెరీర్‌లలో ఆర్టిఫిషియల్ ఇంటెలిజెన్స్ — ఉద్యోగాల సృష్టికర్తా లేదా సవాలా?" మీ ముఖ్యాంశాలు చెప్పండి.' },
      sample: { en: 'Acknowledge routine-task automation while highlighting productivity boosts and new roles in AI ops, verification, domain-specific workflows, and human empathy/judgment — making continuous upskilling decisive.', te: 'సాధారణ పనులు ఆటోమేట్ అయినప్పటికీ AI ఆపరేషన్స్ మరియు క్రియేటివ్ రంగాలలో కొత్త అవకాశాలు వస్తాయి. నిరంతర నైపుణ్యాభివృద్ధి కీలకం.' },
      tips: ['Offer concrete examples and conclude with actionable upskilling advice.'],
      criteria: ['Balanced Evidence', 'Forward-Looking Summary'],
      keywords: ['automate', 'upskill', 'productivity', 'new', 'human', 'balance']
    },
    {
      id: 'INT-GOVT-2', category: 'govt', level: 'intermediate', difficulty: 'medium',
      question: { en: 'How can e-Governance and citizen charters reduce delays and improve last-mile public service delivery?', te: 'ఈ-గవర్నెన్స్ మరియు సిటిజన్ చార్టర్ పౌర సేవలలో ఆలస్యాన్ని తగ్గించడానికి ఎలా సహాయపడతాయి?' },
      sample: { en: 'Online tracking creates timestamped accountability and cuts middlemen; citizen charters set transparent turnaround timelines and grievance escalation paths while keeping offline assistance desks for non-digital citizens.', te: 'ఆన్‌లైన్ ట్రాకింగ్ పారదర్శకతను పెంచుతుంది, సిటిజన్ చార్టర్ సమయపాలనను నిర్ధారిస్తుంది, అలాగే డిజిటల్ అందుబాటు లేని వారికి ఆఫ్‌లైన్ సహాయ కేంద్రాలు అవసరం.' },
      tips: ['Pair digital accountability with inclusive offline grievance desks.'],
      criteria: ['Accountability Mechanism', 'Inclusivity Awareness'],
      keywords: ['transparent', 'timeline', 'track', 'grievance', 'offline', 'accountability']
    },
    {
      id: 'INT-BANK-2', category: 'banking', level: 'fresher', difficulty: 'medium',
      question: { en: 'How do Repo Rate changes by the RBI impact common borrowers and inflation?', te: 'RBI రెపో రేటును మార్చినప్పుడు సాధారణ రుణగ్రహీతలు మరియు ద్రవ్యోల్బణంపై ఎలాంటి ప్రభావం పడుతుంది?' },
      sample: { en: 'Raising the Repo Rate makes commercial bank borrowing costlier, pushing up loan EMIs and deposit rates to cool excess demand and inflation; lowering it encourages affordable credit and investment growth.', te: 'రెపో రేటు పెంచితే రుణ వడ్డీ రేట్లు పెరిగి ద్రవ్యోల్బణం నియంత్రణలోకి వస్తుంది; తగ్గిస్తే రుణాలు చౌకగా లభించి ఆర్థిక వృద్ధికి తోడ్పడుతుంది.' },
      tips: ['Link Repo Rate → Bank Lending Rate → EMIs & Inflation clearly.'],
      criteria: ['Transmission Chain Accuracy', 'Real-World Clarity'],
      keywords: ['rbi', 'interest', 'loan', 'emi', 'inflation', 'credit']
    },
    {
      id: 'INT-UPSC-2', category: 'upsc', level: 'intermediate', difficulty: 'hard',
      question: { en: 'What does constitutional morality mean in everyday administration, and why is it crucial for civil servants?', te: 'రోజువారీ పాలనలో రాజ్యాంగ నైతికత (Constitutional Morality) అంటే ఏమిటి మరియు ఇది ఎందుకు అవసరం?' },
      sample: { en: 'Constitutional morality means upholding fundamental rights, rule of law, dignity, equality, and due process even when facing social or political pressure — placing constitutional values above personal bias.', te: 'సామాజిక లేదా రాజకీయ ఒత్తిళ్లు ఉన్నా సరే వ్యక్తిగత పక్షపాతం లేకుండా రాజ్యాంగ విలువలు, చట్ట పాలన మరియు ప్రాథమిక హక్కులను కాపాడటమే రాజ్యాంగ నైతికత.' },
      tips: ['Cite rule of law, due process, dignity, and impartiality in discretionary decisions.'],
      criteria: ['Philosophical Clarity', 'Administrative Application'],
      keywords: ['rights', 'law', 'equality', 'bias', 'due process', 'dignity']
    },
    {
      id: 'INT-CAMPUS-2', category: 'campus', level: 'fresher', difficulty: 'easy',
      question: { en: 'If you receive feedback that a piece of code or report you submitted has errors, how do you respond?', te: 'మీరు సమర్పించిన కోడ్ లేదా రిపోర్ట్‌లో తప్పులు ఉన్నాయని ఫీడ్‌బ్యాక్ వస్తే మీరు ఎలా స్పందిస్తారు?' },
      sample: { en: 'Thank the reviewer, reproduce and verify each issue calmly, trace root causes rather than quick patches, fix and test thoroughly, and add a checklist step so it does not recur.', te: 'సమీక్షకునికి ధన్యవాదాలు తెలిపి, లోపాల మూల కారణాన్ని సరిచేసి, పరీక్షించి, మళ్లీ రాకుండా జాగ్రత్తలు తీసుకుంటాను.' },
      tips: ['Show non-defensive ownership and root-cause verification.'],
      criteria: ['Coachability', 'Verification Mindset'],
      keywords: ['thank', 'verify', 'root', 'test', 'fix', 'checklist']
    },
    {
      id: 'INT-FRESH-2', category: 'fresher', level: 'fresher', difficulty: 'easy',
      question: { en: 'Are you comfortable adapting to new tools, technologies, or team locations as projects evolve?', te: 'ప్రాజెక్టు అవసరాలకు అనుగుణంగా కొత్త టెక్నాలజీలు నేర్చుకోవడానికి లేదా పని ప్రదేశం మారడానికి మీరు సిద్ధంగా ఉన్నారా?' },
      sample: { en: 'Express genuine readiness with proof — describe a time you quickly picked up a new language, framework, or syllabus topic independently to finish a deadline.', te: 'కొత్త విషయాలను త్వరగా నేర్చుకున్న గత అనుభవాన్ని ఉదాహరణగా చూపుతూ సానుకూల సంసిద్ధతను వ్యక్తం చేయండి.' },
      tips: ['Back flexibility claims with 1 real self-learning story.'],
      criteria: ['Adaptability Proof', 'Positive Attitude'],
      keywords: ['adapt', 'learn', 'quick', 'new', 'example', 'ready']
    },
    {
      id: 'INT-ADM-2', category: 'admission', level: 'fresher', difficulty: 'medium',
      question: { en: 'Tell us about a recent book, scientific breakthrough, or civic issue you read about and what perspective you formed.', te: 'మీరు ఇటీవల చదివిన ఒక ముఖ్యమైన పుస్తకం, శాస్త్రీయ ఆవిష్కరణ లేదా సామాజిక అంశంపై మీ అభిప్రాయం చెప్పండి.' },
      sample: { en: 'Summarize the core idea concisely in 2 sentences, highlight two balanced viewpoints or evidence points, and connect why it matters for your field of study.', te: 'ఆ అంశంలోని ప్రధాన సారాంశాన్ని, రెండు కోణాల విశ్లేషణను మరియు మీ చదువుతో దాని సంబంధాన్ని సంక్షిప్తంగా వివరించండి.' },
      tips: ['Shows intellectual curiosity beyond textbooks — keep it crisp and well-reasoned.'],
      criteria: ['Critical Thinking', 'Intellectual Curiosity', 'Coherence'],
      keywords: ['read', 'perspective', 'evidence', 'impact', 'study', 'think']
    },
    {
      id: 'INT-ADM-1', category: 'admission', level: 'fresher', difficulty: 'easy',
      question: { en: 'Why are you applying to this programme or university, and how does it connect to your academic interests?', te: 'మీరు ఈ కోర్సు లేదా విశ్వవిద్యాలయంలో ఎందుకు చేరాలనుకుంటున్నారు మరియు ఇది మీ లక్ష్యాలకు ఎలా సరిపోతుంది?' },
      sample: { en: 'Explain which core subjects motivated you, mention one lab/project/book that sparked your interest, and describe your 3-year academic plan.', te: 'మీకు ఆసక్తి ఉన్న సబ్జెక్టులు, ఒక ప్రాజెక్ట్ లేదా అభ్యాస అనుభవాన్ని ప్రస్తావిస్తూ మీ లక్ష్యాన్ని చెప్పండి.' },
      tips: ['Connect curriculum strengths with genuine curiosity.'],
      criteria: ['Academic Clarity', 'Motivation Authenticity', 'Goal Alignment'],
      keywords: ['subject', 'curriculum', 'research', 'interest', 'goal', 'learn']
    }
  ];

  function evaluateAnswerRuleBased(q, text) {
    var clean = String(text || '').trim();
    var words = clean ? clean.split(/\s+/).length : 0;
    var lower = clean.toLowerCase();
    var matched = (q.keywords || []).filter(function (kw) { return lower.indexOf(kw) !== -1; });
    var kwPct = q.keywords && q.keywords.length ? Math.round((matched.length / q.keywords.length) * 100) : 50;
    var lengthScore = words >= 35 ? 100 : words >= 18 ? 70 : words > 0 ? 40 : 0;
    var overall = Math.round(kwPct * 0.55 + lengthScore * 0.45);
    return {
      words: words,
      matchedKeywords: matched,
      missingKeywords: (q.keywords || []).filter(function (kw) { return lower.indexOf(kw) === -1; }),
      scorePct: overall
    };
  }

  function initPage() {
    var root = global.document.getElementById('interview-root');
    if (!root) return;

    var state = {
      tab: 'practice',
      category: 'hr',
      level: 'fresher',
      difficulty: '',
      qIndex: 0,
      answerText: '',
      feedback: null,
      showSample: false,
      recording: false,
      audioUrl: '',
      mediaRecorder: null,
      chunks: []
    };

    function getFilteredQuestions() {
      var list = QUESTION_BANK.filter(function (q) {
        if (state.category && q.category !== state.category) return false;
        if (state.difficulty && q.difficulty !== state.difficulty) return false;
        return true;
      });
      if (list.length === 0) {
        list = QUESTION_BANK.filter(function (q) { return q.category === state.category; });
      }
      return list.length ? list : [QUESTION_BANK[0]];
    }

    function render() {
      var esc = CP.storage.escapeHtml;
      var pick = CP.lang.pick;
      var act = CP.storage.getActivity();
      var list = getFilteredQuestions();
      if (state.qIndex >= list.length) state.qIndex = 0;
      var q = list[state.qIndex];
      var isSaved = (act.savedInterviewQuestions || []).indexOf(q.id) !== -1;
      var voiceSupported = Boolean(global.navigator && global.navigator.mediaDevices && global.MediaRecorder);

      var tabs =
        '<div class="tabs">' +
        '  <button type="button" class="tab-btn ' + (state.tab === 'practice' ? 'active' : '') + '" data-mi-tab="practice">Interview Practice</button>' +
        '  <button type="button" class="tab-btn ' + (state.tab === 'history' ? 'active' : '') + '" data-mi-tab="history">History &amp; Report (' + (act.interviews || []).length + ')</button>' +
        '  <button type="button" class="tab-btn ' + (state.tab === 'saved' ? 'active' : '') + '" data-mi-tab="saved">Saved for Revision (' + (act.savedInterviewQuestions || []).length + ')</button>' +
        '</div>';

      var body = '';

      if (state.tab === 'practice') {
        body =
          '<div class="filter-bar">' +
          '  <div class="form-group"><label class="form-label" for="mi-cat">Interview Category (17)</label><select id="mi-cat" class="form-control">' +
          CATEGORIES.map(function (c) { return '<option value="' + c.id + '" ' + (state.category === c.id ? 'selected' : '') + '>' + esc(pick(c.name)) + '</option>'; }).join('') +
          '  </select></div>' +
          '  <div class="form-group"><label class="form-label" for="mi-lvl">Experience Level</label><select id="mi-lvl" class="form-control">' +
          '    <option value="fresher" ' + (state.level === 'fresher' ? 'selected' : '') + '>Fresher / Student</option>' +
          '    <option value="intermediate" ' + (state.level === 'intermediate' ? 'selected' : '') + '>Intermediate (1–3 yrs)</option>' +
          '    <option value="experienced" ' + (state.level === 'experienced' ? 'selected' : '') + '>Experienced</option>' +
          '  </select></div>' +
          '  <div class="form-group"><label class="form-label" for="mi-diff">Difficulty</label><select id="mi-diff" class="form-control">' +
          '    <option value="">All Levels</option>' +
          '    <option value="easy" ' + (state.difficulty === 'easy' ? 'selected' : '') + '>Easy</option>' +
          '    <option value="medium" ' + (state.difficulty === 'medium' ? 'selected' : '') + '>Medium</option>' +
          '    <option value="hard" ' + (state.difficulty === 'hard' ? 'selected' : '') + '>Hard</option>' +
          '  </select></div>' +
          '</div>' +

          '<div class="question-card">' +
          '  <div class="question-meta-row">' +
          '    <div class="question-badges">' +
          '      <span class="badge badge-navy">' + esc(q.id) + '</span>' +
          '      <span class="badge badge-purple">Question ' + (state.qIndex + 1) + ' of ' + list.length + '</span>' +
          '      <span class="badge badge-gold">' + esc(q.difficulty) + '</span>' +
          '    </div>' +
          '    <button type="button" class="btn btn-sm ' + (isSaved ? 'btn-gold' : 'btn-outline') + '" id="mi-save-q">' + (isSaved ? '🔖 Saved' : '🔖 Save Question') + '</button>' +
          '  </div>' +
          '  <div class="question-prompt">' + esc(pick(q.question)) + '</div>' +
          '  <div><strong style="font-size:0.84rem;">Evaluation Criteria:</strong> ' +
          (q.criteria || []).map(function (cr) { return '<span class="badge badge-navy" style="margin:2px;">' + esc(cr) + '</span>'; }).join('') +
          '  </div>' +
          '  <div class="form-group">' +
          '    <label class="form-label" for="mi-answer">Your Answer Draft (English or Telugu)</label>' +
          '    <textarea id="mi-answer" class="form-control" style="min-height:130px;" placeholder="Type your structured interview response here...">' + esc(state.answerText) + '</textarea>' +
          '  </div>' +
          '  <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">' +
          '    <button type="button" class="btn btn-primary" id="mi-eval-btn">Get Rule-Based Feedback &amp; Save</button>' +
          '    <button type="button" class="btn btn-secondary" id="mi-sample-btn">' + (state.showSample ? 'Hide Sample Answer' : 'View Sample Answer &amp; Tips') + '</button>' +
          (voiceSupported
            ? '<button type="button" class="btn ' + (state.recording ? 'btn-danger' : 'btn-outline') + '" id="mi-rec-btn">' + (state.recording ? '⏹ Stop Voice Recording' : '🎙️ Record Voice Practice') + '</button>'
            : '<span class="card-muted" style="font-size:0.8rem;">Voice recording unavailable in this browser context.</span>') +
          '  </div>' +
          (state.audioUrl ? '<div><p class="card-muted" style="font-size:0.8rem;margin-bottom:4px;">Local Voice Playback (not uploaded or AI-analyzed):</p><audio controls src="' + state.audioUrl + '"></audio></div>' : '') +

          (state.feedback
            ? '<div class="explanation-box">' +
              '  <strong>Rule-Based Feedback Score: ' + state.feedback.scorePct + '%</strong> (' + state.feedback.words + ' words)<br>' +
              '  <span class="card-muted">Covered key concepts: ' + (state.feedback.matchedKeywords.length ? esc(state.feedback.matchedKeywords.join(', ')) : 'None detected yet') + '</span><br>' +
              '  <span class="card-muted">Consider adding: ' + (state.feedback.missingKeywords.length ? esc(state.feedback.missingKeywords.join(', ')) : 'Great coverage!') + '</span>' +
              '</div>'
            : '') +

          (state.showSample
            ? '<div class="question-context-box">' +
              '  <strong>Sample Answer:</strong> ' + esc(pick(q.sample)) +
              '  <ul style="margin:8px 0 0 18px;">' + (q.tips || []).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
              '</div>'
            : '') +

          '  <div class="question-actions">' +
          '    <button type="button" class="btn btn-outline" id="mi-prev" ' + (state.qIndex === 0 ? 'disabled' : '') + '>← Previous</button>' +
          '    <button type="button" class="btn btn-outline" id="mi-next" ' + (state.qIndex >= list.length - 1 ? 'disabled' : '') + '>Next →</button>' +
          '  </div>' +
          '</div>';
      } else if (state.tab === 'history') {
        var hist = act.interviews || [];
        var avg = hist.length ? Math.round(hist.reduce(function (s, x) { return s + x.scorePct; }, 0) / hist.length) : 0;
        body =
          '<div class="kpi-grid">' +
          '  <div class="kpi-card"><span class="kpi-label">Responses Practiced</span><span class="kpi-value">' + hist.length + '</span></div>' +
          '  <div class="kpi-card"><span class="kpi-label">Average Rubric Score</span><span class="kpi-value" style="color:var(--cp-purple-600)">' + avg + '%</span></div>' +
          '</div>' +
          '<div class="card"><div class="table-wrap"><table class="data-table"><thead><tr><th>Question ID</th><th>Category</th><th>Words</th><th>Rubric Score</th><th>Date</th></tr></thead><tbody>' +
          (hist.length
            ? hist.map(function (h) {
                return '<tr><td>' + esc(h.questionId) + '</td><td>' + esc(h.category) + '</td><td>' + h.words + '</td><td><span class="badge badge-purple">' + h.scorePct + '%</span></td><td>' + esc(new Date(h.at).toLocaleString()) + '</td></tr>';
              }).join('')
            : '<tr><td colspan="5" class="card-muted">No interview practice sessions recorded yet.</td></tr>') +
          '</tbody></table></div></div>';
      } else {
        var savedList = (act.savedInterviewQuestions || []).map(function (id) {
          return QUESTION_BANK.find(function (x) { return x.id === id; });
        }).filter(Boolean);
        body = savedList.length
          ? savedList.map(function (item) {
              return (
                '<div class="card">' +
                '  <div class="card-header"><strong>' + esc(item.id) + ' (' + esc(item.category.toUpperCase()) + ')</strong><button type="button" class="btn btn-sm btn-danger" data-mi-unsave="' + esc(item.id) + '">Remove</button></div>' +
                '  <p style="font-weight:600;">' + esc(pick(item.question)) + '</p>' +
                '  <div class="explanation-box"><strong>Sample Answer:</strong> ' + esc(pick(item.sample)) + '</div>' +
                '</div>'
              );
            }).join('')
          : '<div class="empty-state"><h3>No Saved Interview Questions</h3><p>Save questions during practice to review them here.</p></div>';
      }

      root.innerHTML =
        '<div class="notice-banner info">Predefined &amp; Rule-Based Demo: Uses curated interview prompts and deterministic keyword/length feedback. Does not perform live AI or speech-to-text evaluation.</div>' +
        tabs +
        body;

      root.querySelectorAll('[data-mi-tab]').forEach(function (b) {
        b.addEventListener('click', function () { state.tab = b.getAttribute('data-mi-tab'); render(); });
      });

      var catEl = global.document.getElementById('mi-cat');
      if (catEl) {
        catEl.addEventListener('change', function () {
          state.category = catEl.value;
          state.qIndex = 0;
          state.answerText = '';
          state.feedback = null;
          state.showSample = false;
          render();
        });
      }
      var lvlEl = global.document.getElementById('mi-lvl');
      if (lvlEl) lvlEl.addEventListener('change', function () { state.level = lvlEl.value; });
      var diffEl = global.document.getElementById('mi-diff');
      if (diffEl) diffEl.addEventListener('change', function () { state.difficulty = diffEl.value; state.qIndex = 0; render(); });

      var ansEl = global.document.getElementById('mi-answer');
      if (ansEl) ansEl.addEventListener('input', function () { state.answerText = ansEl.value; });

      var evalBtn = global.document.getElementById('mi-eval-btn');
      if (evalBtn) {
        evalBtn.addEventListener('click', function () {
          var fb = evaluateAnswerRuleBased(q, state.answerText);
          state.feedback = fb;
          var a = CP.storage.getActivity();
          a.interviews.unshift({
            id: 'int-' + Date.now(),
            questionId: q.id,
            category: q.category,
            level: state.level,
            words: fb.words,
            scorePct: fb.scorePct,
            at: new Date().toISOString()
          });
          CP.storage.saveActivity(a);
          CP.storage.logActivity('interview', 'Mock Interview (' + q.category + '): ' + fb.scorePct + '%');
          CP.ui.toast('Rule-based feedback generated & saved to history.', 'success');
          render();
        });
      }

      var sampBtn = global.document.getElementById('mi-sample-btn');
      if (sampBtn) sampBtn.addEventListener('click', function () { state.showSample = !state.showSample; render(); });

      var saveBtn = global.document.getElementById('mi-save-q');
      if (saveBtn) {
        saveBtn.addEventListener('click', function () {
          var a = CP.storage.getActivity();
          var idx = a.savedInterviewQuestions.indexOf(q.id);
          if (idx === -1) a.savedInterviewQuestions.push(q.id);
          else a.savedInterviewQuestions.splice(idx, 1);
          CP.storage.saveActivity(a);
          render();
        });
      }

      var recBtn = global.document.getElementById('mi-rec-btn');
      if (recBtn) {
        recBtn.addEventListener('click', function () {
          if (state.recording && state.mediaRecorder) {
            state.mediaRecorder.stop();
            state.recording = false;
            return;
          }
          global.navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
            state.chunks = [];
            var mr = new global.MediaRecorder(stream);
            state.mediaRecorder = mr;
            mr.ondataavailable = function (e) { if (e.data.size > 0) state.chunks.push(e.data); };
            mr.onstop = function () {
              var blob = new Blob(state.chunks, { type: 'audio/webm' });
              state.audioUrl = URL.createObjectURL(blob);
              stream.getTracks().forEach(function (tr) { tr.stop(); });
              render();
            };
            mr.start();
            state.recording = true;
            render();
          }).catch(function () {
            CP.ui.toast('Microphone permission denied or unavailable.', 'error');
          });
        });
      }

      var prevB = global.document.getElementById('mi-prev');
      if (prevB) prevB.addEventListener('click', function () { if (state.qIndex > 0) { state.qIndex--; state.answerText = ''; state.feedback = null; state.showSample = false; render(); } });
      var nextB = global.document.getElementById('mi-next');
      if (nextB) nextB.addEventListener('click', function () { if (state.qIndex < list.length - 1) { state.qIndex++; state.answerText = ''; state.feedback = null; state.showSample = false; render(); } });

      root.querySelectorAll('[data-mi-unsave]').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = b.getAttribute('data-mi-unsave');
          var a = CP.storage.getActivity();
          a.savedInterviewQuestions = a.savedInterviewQuestions.filter(function (x) { return x !== id; });
          CP.storage.saveActivity(a);
          render();
        });
      });
    }

    render();
    global.addEventListener('cp:language-changed', render);
  }

  CP.mockInterview = {
    CATEGORIES: CATEGORIES,
    initPage: initPage
  };
})(window);
