/* CareerPath AI - Verified Learning Resource Library (No Fabricated PDF Links) */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});

  var RESOURCES = [
    {
      id: 'RES-DIKSHA',
      type: 'Learning Videos & Study Materials',
      classId: 'all',
      subject: 'All School Subjects',
      chapter: 'Interactive Chapters',
      language: 'en',
      title: { en: 'DIKSHA — Digital Infrastructure for School Education (Govt. of India)', te: 'దీక్ష (DIKSHA) — పాఠశాల విద్యా డిజిటల్ వేదిక' },
      desc: { en: 'Official Ministry of Education portal offering videos, worksheets, and multilingual state board resources including Telugu.', te: 'కేంద్ర విద్యా మంత్రిత్వ శాఖ యొక్క అధికారిక పోర్టల్ — వీడియోలు, వర్క్‌షీట్లు మరియు తెలుగు వనరులు.' },
      url: 'https://diksha.gov.in',
      isExternal: true,
      licenseNote: 'Official Govt Portal'
    },
    {
      id: 'RES-EPATHSHALA',
      type: 'Chapter Notes & Study Materials',
      classId: 'all',
      subject: 'School Textbooks & Audio-Visuals',
      chapter: 'Classes 1–12',
      language: 'en',
      title: { en: 'ePathshala Official Portal (Govt. of India)', te: 'ఈ-పాఠశాల (ePathshala) అధికారిక పోర్టల్' },
      desc: { en: 'Verified e-resources, audio-visual content, and curricular materials published for school education.', te: 'ధృవీకరించబడిన ఈ-వనరులు మరియు పాఠ్యాంశాలు.' },
      url: 'https://epathshala.nic.in',
      isExternal: true,
      licenseNote: 'Official Education Portal'
    },
    {
      id: 'RES-INAPP-SYLLABUS',
      type: 'Syllabus Notes',
      classId: 'class-10',
      subject: 'Science & Mathematics',
      chapter: 'Electricity, Ohm\'s Law & Quadratics',
      language: 'te',
      title: { en: 'In-App All India Syllabus & Topic Explorer', te: 'యాప్‌లో అఖిల భారత సిలబస్ & అంశాల ఎక్స్‌ప్లోరర్' },
      desc: { en: 'Browse structured syllabus units, topics, learning objectives, and verified coverage directly inside CareerPath AI.', te: 'CareerPath AI లోనే సిలబస్ యూనిట్లు, అంశాలు మరియు కవరేజ్ స్థితిని చూడండి.' },
      url: 'syllabus/syllabus-search.html',
      isExternal: false,
      licenseNote: 'In-App Demo Module'
    },
    {
      id: 'RES-INAPP-WORKSHEET',
      type: 'Practice Worksheets',
      classId: 'class-6',
      subject: 'Science & Maths',
      chapter: 'Components of Food & Place Value',
      language: 'en',
      title: { en: 'Interactive Bilingual Practice Worksheets (14 MCQ Formats)', te: 'ఇంటరాక్టివ్ ద్విభాషా ప్రాక్టీస్ వర్క్‌షీట్లు' },
      desc: { en: 'Practice with instant answer verification, step-by-step explanations, and mistake logging.', te: 'తక్షణ సమాధాన ధృవీకరణ మరియు వివరణలతో సాధన చేయండి.' },
      url: 'pages/question-bank.html',
      isExternal: false,
      licenseNote: 'In-App Demo Module'
    },
    {
      id: 'RES-UPSC-PYQ',
      type: 'Previous Year Papers & Answer Keys',
      classId: 'class-11',
      subject: 'Polity, Economy & GS',
      chapter: 'Competitive Exam Archives',
      language: 'en',
      title: { en: 'UPSC Official Previous Question Papers & Answer Keys', te: 'UPSC అధికారిక గత ప్రశ్నాపత్రాలు & కీలు' },
      desc: { en: 'Official Union Public Service Commission archive for verified previous exam papers and official keys.', te: 'UPSC అధికారిక వెబ్‌సైట్‌లోని మునుపటి ప్రశ్నాపత్రాలు మరియు సమాధాన కీలు.' },
      url: 'https://upsc.gov.in/examinations/previous-question-papers',
      isExternal: true,
      licenseNote: 'Official UPSC Portal'
    },
    {
      id: 'RES-NTA-MOCK',
      type: 'Previous Year Papers & Answer Keys',
      classId: 'class-12',
      subject: 'NEET / JEE / CUET',
      chapter: 'NTA Official Portal',
      language: 'en',
      title: { en: 'NTA Official Downloads & Abhyas Practice Portal', te: 'NTA అధికారిక డౌన్‌లోడ్లు & ప్రాక్టీస్ పోర్టల్' },
      desc: { en: 'National Testing Agency official portal for verified question archives and bulletins.', te: 'నేషనల్ టెస్టింగ్ ఏజెన్సీ అధికారిక ప్రశ్నాపత్రాలు మరియు సమాచార బులెటిన్‌లు.' },
      url: 'https://www.nta.ac.in',
      isExternal: true,
      licenseNote: 'Official NTA Portal'
    },
    {
      id: 'RES-INAPP-FORMULAS',
      type: 'Formula Sheets & Revision Notes',
      classId: 'class-8',
      subject: 'Physics, Maths & Economics',
      chapter: 'Formulas & Definitions',
      language: 'te',
      title: { en: 'Formula Sheets, Definitions & Quick Revision Mode', te: 'సూత్రాల పట్టిక, నిర్వచనాలు & క్విక్ రివిజన్' },
      desc: { en: 'Review formulas (Pressure, Ohm\'s Law, Discriminant, GNP) and maintain your personal Formula Notebook.', te: 'ముఖ్యమైన సూత్రాలు మరియు నిర్వచనాలను త్వరగా పునశ్చరణ చేయండి.' },
      url: 'pages/revision.html?tab=notebook',
      isExternal: false,
      licenseNote: 'In-App Demo Module'
    },
    {
      id: 'RES-INAPP-SUMMARIES',
      type: 'Subject Summaries & Educational Links',
      classId: 'class-9',
      subject: 'Social Science & Polity',
      chapter: 'All Verified Topics',
      language: 'en',
      title: { en: 'Subject Summaries & Exam Mapping', te: 'సబ్జెక్ట్ సారాంశాలు & పరీక్షల మ్యాపింగ్' },
      desc: { en: 'See how core subjects connect directly to UPSC, APPSC, TSPSC, SSC, NEET, and JEE.', te: 'సబ్జెక్టులు వివిధ పోటీ పరీక్షలతో ఎలా అనుసంధానమవుతాయో చూడండి.' },
      url: 'pages/competitive-exams.html',
      isExternal: false,
      licenseNote: 'In-App Demo Module'
    }
  ];

  function initPage() {
    var root = global.document.getElementById('resources-root');
    if (!root) return;

    var fClass = '';
    var fType = '';
    var fLang = '';
    var fSearch = '';

    function render() {
      var esc = CP.storage.escapeHtml;
      var pick = CP.lang.pick;
      var classes = CP.data.getClasses();
      var types = [];
      RESOURCES.forEach(function (r) { if (types.indexOf(r.type) === -1) types.push(r.type); });

      var filtered = RESOURCES.filter(function (r) {
        if (fClass && r.classId !== 'all' && r.classId !== fClass) return false;
        if (fType && r.type !== fType) return false;
        if (fLang && r.language !== fLang) return false;
        if (fSearch) {
          var hay = (pick(r.title) + ' ' + pick(r.desc) + ' ' + r.subject + ' ' + r.type).toLowerCase();
          if (hay.indexOf(fSearch.toLowerCase()) === -1) return false;
        }
        return true;
      });

      var cards = filtered.length
        ? filtered.map(function (r) {
            var href = r.isExternal ? r.url : CP.router.url(r.url);
            var attrs = r.isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
            return (
              '<article class="card card-hover" style="display:flex;flex-direction:column;justify-content:space-between;">' +
              '  <div>' +
              '    <div class="card-header"><span class="badge badge-purple">' + esc(r.type) + '</span><span class="badge badge-success">' + esc(r.licenseNote) + '</span></div>' +
              '    <h3 class="card-title">' + esc(pick(r.title)) + '</h3>' +
              '    <p class="card-muted" style="margin:6px 0 10px;">' + esc(r.subject) + ' • ' + esc(r.chapter) + '</p>' +
              '    <p style="font-size:0.9rem;">' + esc(pick(r.desc)) + '</p>' +
              '  </div>' +
              '  <div style="margin-top:12px;">' +
              '    <a class="btn btn-sm btn-primary" href="' + esc(href) + '"' + attrs + '>' + (r.isExternal ? 'Open Official Portal ↗' : 'Open In-App Resource →') + '</a>' +
              '  </div>' +
              '</article>'
            );
          }).join('')
        : '<div class="empty-state" style="grid-column:1/-1"><h3>No Matching Resources</h3><p>Try clearing one of the filters.</p></div>';

      root.innerHTML =
        '<div class="notice-banner info">Verified Links Only: External links point strictly to official portals (DIKSHA, ePathshala, UPSC, NTA). No fabricated PDF download URLs are included.</div>' +
        '<div class="filter-bar">' +
        '  <div class="form-group"><label class="form-label" for="rl-class">Class</label><select id="rl-class" class="form-control"><option value="">All Classes</option>' +
        classes.map(function (c) { return '<option value="' + esc(c.id) + '" ' + (fClass === c.id ? 'selected' : '') + '>' + esc(pick(c.name)) + '</option>'; }).join('') +
        '  </select></div>' +
        '  <div class="form-group"><label class="form-label" for="rl-type">Resource Type</label><select id="rl-type" class="form-control"><option value="">All Resource Types</option>' +
        types.map(function (t) { return '<option value="' + esc(t) + '" ' + (fType === t ? 'selected' : '') + '>' + esc(t) + '</option>'; }).join('') +
        '  </select></div>' +
        '  <div class="form-group"><label class="form-label" for="rl-lang">Language</label><select id="rl-lang" class="form-control"><option value="">All Languages</option><option value="en" ' + (fLang === 'en' ? 'selected' : '') + '>English</option><option value="te" ' + (fLang === 'te' ? 'selected' : '') + '>Telugu</option></select></div>' +
        '  <div class="form-group"><label class="form-label" for="rl-search">Search</label><input id="rl-search" class="form-control" value="' + esc(fSearch) + '" placeholder="Textbook, video, worksheet..."></div>' +
        '</div>' +
        '<div class="grid-3">' + cards + '</div>';

      global.document.getElementById('rl-class').addEventListener('change', function (e) { fClass = e.target.value; render(); });
      global.document.getElementById('rl-type').addEventListener('change', function (e) { fType = e.target.value; render(); });
      global.document.getElementById('rl-lang').addEventListener('change', function (e) { fLang = e.target.value; render(); });
      global.document.getElementById('rl-search').addEventListener('input', function (e) { fSearch = e.target.value; render(); });
    }

    render();
    global.addEventListener('cp:language-changed', render);
  }

  CP.resources = {
    RESOURCES: RESOURCES,
    initPage: initPage
  };
})(window);
