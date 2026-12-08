/* CareerPath AI - Verified Official Scholarships & College Exploration (No Invented Rules/Deadlines) */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});

  var SCHOLARSHIPS = [
    {
      id: 'SCH-NSP',
      category: 'Central Government',
      name: 'National Scholarship Portal (NSP) — Central Schemes',
      eligibilityNote: 'Covers Pre-Matric, Post-Matric, and Merit-cum-Means schemes. Exact income/marks thresholds vary by ministry scheme — verify on NSP.',
      documents: ['Aadhaar / Identity Proof', 'Academic Marksheets', 'Income & Caste/Category Certificate (if applicable)', 'Bank Account Passbook & Bonafide Certificate'],
      process: 'Register on official NSP portal → Select applicable scheme → Upload verified documents → Institute verification.',
      deadlines: 'Check official NSP portal for active cycle opening & closing dates.',
      officialUrl: 'https://scholarships.gov.in',
      verifiedDate: '2026-12-01'
    },
    {
      id: 'SCH-NMMS',
      category: 'School Merit',
      name: 'National Means-cum-Merit Scholarship (NMMS)',
      eligibilityNote: 'State-administered examination for Class 8 students meeting Ministry of Education criteria. Check state SCERT/DGE notification.',
      documents: ['School Bonafide Certificate', 'Class 7/8 Marks Record', 'Parental Income Certificate', 'Bank Details'],
      process: 'Apply through State Education / SCERT portal → Appear for MAT & SAT exam → Selection list published by state.',
      deadlines: 'Check your State SCERT / NSP portal for current cycle dates.',
      officialUrl: 'https://scholarships.gov.in',
      verifiedDate: '2026-12-01'
    },
    {
      id: 'SCH-AP-JNANABHUMI',
      category: 'State Government (AP)',
      name: 'Andhra Pradesh Jnanabhumi Scholarship Portal',
      eligibilityNote: 'Official AP state post-matric & pre-matric scholarship portal. Verify exact eligibility rules on Jnanabhumi.',
      documents: ['Aadhaar', 'College Admission Details', 'Income & Caste Certificate', 'Bank Account'],
      process: 'Verify student details via College / Sachivalayam → Submit e-KYC & biometric/portal verification.',
      deadlines: 'Check official AP Jnanabhumi portal for current academic year schedule.',
      officialUrl: 'https://jnanabhumi.ap.gov.in',
      verifiedDate: '2026-12-01'
    },
    {
      id: 'SCH-TS-EPASS',
      category: 'State Government (Telangana)',
      name: 'Telangana ePASS Scholarship Portal',
      eligibilityNote: 'Official Telangana Electronic Payment & Application System of Scholarships. Confirm scheme guidelines directly on ePASS.',
      documents: ['SSC Hall Ticket / Marks', 'Bonafide & Study Certificates', 'Income & Caste Certificate', 'Bank Account'],
      process: 'Apply online on Telangana ePASS → Submit physical copy at institution → District officer verification.',
      deadlines: 'Check official Telangana ePASS portal for current application deadlines.',
      officialUrl: 'https://telanganaepass.cgg.gov.in',
      verifiedDate: '2026-12-01'
    }
  ];

  var COLLEGES = [
    {
      id: 'COL-IITM',
      name: 'Indian Institute of Technology Madras (IIT Madras)',
      location: 'Chennai, Tamil Nadu',
      type: 'Central Technical Institute',
      courses: ['B.Tech', 'M.Tech', 'B.S. Data Science', 'PhD'],
      entrance: 'JEE Advanced / GATE / IITM BS Qualifier',
      officialUrl: 'https://www.iitm.ac.in',
      nirfPortal: 'https://www.nirfindia.org',
      verifiedDate: '2026-12-01'
    },
    {
      id: 'COL-AIIMS',
      name: 'All India Institute of Medical Sciences (AIIMS New Delhi)',
      location: 'New Delhi',
      type: 'Central Medical Institute',
      courses: ['MBBS', 'B.Sc Nursing', 'MD/MS'],
      entrance: 'NEET UG / INI-CET',
      officialUrl: 'https://www.aiims.edu',
      nirfPortal: 'https://www.nirfindia.org',
      verifiedDate: '2026-12-01'
    },
    {
      id: 'COL-DU',
      name: 'University of Delhi (Central University)',
      location: 'New Delhi',
      type: 'Central University',
      courses: ['B.A.', 'B.Sc.', 'B.Com', 'M.A. / M.Sc.'],
      entrance: 'CUET UG / CUET PG',
      officialUrl: 'https://www.du.ac.in',
      nirfPortal: 'https://www.nirfindia.org',
      verifiedDate: '2026-12-01'
    },
    {
      id: 'COL-UOH',
      name: 'University of Hyderabad (Central University)',
      location: 'Hyderabad, Telangana',
      type: 'Central University',
      courses: ['Integrated M.Sc.', 'Integrated M.A.', 'M.Tech', 'MCA'],
      entrance: 'CUET UG / CUET PG / GATE',
      officialUrl: 'https://uohyd.ac.in',
      nirfPortal: 'https://www.nirfindia.org',
      verifiedDate: '2026-12-01'
    },
    {
      id: 'COL-NITW',
      name: 'National Institute of Technology Warangal (NITW)',
      location: 'Warangal, Telangana',
      type: 'Institute of National Importance',
      courses: ['B.Tech', 'M.Tech', 'M.Sc.', 'MBA'],
      entrance: 'JEE Main / GATE / JAM',
      officialUrl: 'https://www.nitw.ac.in',
      nirfPortal: 'https://www.nirfindia.org',
      verifiedDate: '2026-12-01'
    },
    {
      id: 'COL-AU',
      name: 'Andhra University',
      location: 'Visakhapatnam, Andhra Pradesh',
      type: 'State Public University',
      courses: ['B.Tech', 'B.Sc.', 'B.A.', 'MBA', 'M.Sc.'],
      entrance: 'AP EAPCET / AP ICET / AP PGCET',
      officialUrl: 'https://www.andhrauniversity.edu.in',
      nirfPortal: 'https://www.nirfindia.org',
      verifiedDate: '2026-12-01'
    }
  ];

  function initPage() {
    var root = global.document.getElementById('sc-root');
    if (!root) return;

    var tab = 'scholarships';
    var schCat = '';
    var colSearch = '';
    var courseFilter = '';
    var compareIds = ['COL-IITM', 'COL-NITW'];

    function render() {
      var act = CP.storage.getActivity();
      var savedSch = act.savedScholarships || [];
      var savedCol = act.savedColleges || [];
      var esc = CP.storage.escapeHtml;

      var tabs =
        '<div class="tabs">' +
        '  <button type="button" class="tab-btn ' + (tab === 'scholarships' ? 'active' : '') + '" data-sc-tab="scholarships">Scholarships (' + SCHOLARSHIPS.length + ')</button>' +
        '  <button type="button" class="tab-btn ' + (tab === 'colleges' ? 'active' : '') + '" data-sc-tab="colleges">College &amp; Course Finder</button>' +
        '  <button type="button" class="tab-btn ' + (tab === 'compare' ? 'active' : '') + '" data-sc-tab="compare">Compare Colleges</button>' +
        '  <button type="button" class="tab-btn ' + (tab === 'saved' ? 'active' : '') + '" data-sc-tab="saved">Saved (' + (savedSch.length + savedCol.length) + ')</button>' +
        '</div>';

      var body = '';
      if (tab === 'scholarships') {
        var cats = [];
        SCHOLARSHIPS.forEach(function (s) { if (cats.indexOf(s.category) === -1) cats.push(s.category); });
        var list = schCat ? SCHOLARSHIPS.filter(function (s) { return s.category === schCat; }) : SCHOLARSHIPS;

        body =
          '<div class="filter-bar">' +
          '  <div class="form-group"><label class="form-label" for="sc-cat">Scholarship Category</label><select id="sc-cat" class="form-control"><option value="">All Categories</option>' +
          cats.map(function (c) { return '<option value="' + esc(c) + '" ' + (schCat === c ? 'selected' : '') + '>' + esc(c) + '</option>'; }).join('') +
          '  </select></div>' +
          '</div>' +
          '<div class="grid-2">' +
          list.map(function (s) {
            var isSaved = savedSch.indexOf(s.id) !== -1;
            return (
              '<article class="card">' +
              '  <div class="card-header"><span class="badge badge-purple">' + esc(s.category) + '</span>' +
              '    <button type="button" class="btn btn-sm ' + (isSaved ? 'btn-gold' : 'btn-outline') + '" data-save-sch="' + s.id + '">' + (isSaved ? '🔖 Saved' : 'Save') + '</button></div>' +
              '  <h3 class="card-title">' + esc(s.name) + '</h3>' +
              '  <p class="card-muted" style="margin:6px 0;"><strong>Eligibility:</strong> ' + esc(s.eligibilityNote) + '</p>' +
              '  <p style="font-size:0.86rem;"><strong>Documents:</strong> ' + esc(s.documents.join(', ')) + '</p>' +
              '  <p style="font-size:0.86rem;"><strong>Process:</strong> ' + esc(s.process) + '</p>' +
              '  <p style="font-size:0.86rem;color:var(--cp-warning);"><strong>Deadlines:</strong> ' + esc(s.deadlines) + '</p>' +
              '  <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;">' +
              '    <a class="btn btn-sm btn-primary" href="' + esc(s.officialUrl) + '" target="_blank" rel="noopener noreferrer">Official Portal ↗</a>' +
              '    <span class="card-muted" style="font-size:0.75rem;">Verified: ' + esc(s.verifiedDate) + '</span>' +
              '  </div>' +
              '</article>'
            );
          }).join('') +
          '</div>';
      } else if (tab === 'colleges') {
        var filtered = COLLEGES.filter(function (c) {
          if (courseFilter && c.courses.join(' ').toLowerCase().indexOf(courseFilter.toLowerCase()) === -1) return false;
          if (colSearch) {
            var hay = (c.name + ' ' + c.location + ' ' + c.entrance + ' ' + c.courses.join(' ')).toLowerCase();
            if (hay.indexOf(colSearch.toLowerCase()) === -1) return false;
          }
          return true;
        });

        body =
          '<div class="filter-bar">' +
          '  <div class="form-group"><label class="form-label" for="col-search">Search College, City or Entrance Exam</label><input id="col-search" class="form-control" value="' + esc(colSearch) + '" placeholder="IIT, NIT, Hyderabad, CUET, JEE..."></div>' +
          '  <div class="form-group"><label class="form-label" for="col-course">Course Filter</label><select id="col-course" class="form-control"><option value="">All Courses</option><option ' + (courseFilter === 'B.Tech' ? 'selected' : '') + '>B.Tech</option><option ' + (courseFilter === 'MBBS' ? 'selected' : '') + '>MBBS</option><option ' + (courseFilter === 'B.Sc' ? 'selected' : '') + '>B.Sc</option><option ' + (courseFilter === 'M.Sc' ? 'selected' : '') + '>M.Sc</option><option ' + (courseFilter === 'MBA' ? 'selected' : '') + '>MBA</option></select></div>' +
          '</div>' +
          '<div class="grid-3">' +
          filtered.map(function (c) {
            var isSaved = savedCol.indexOf(c.id) !== -1;
            return (
              '<article class="card">' +
              '  <div class="card-header"><span class="badge badge-navy">' + esc(c.type) + '</span>' +
              '    <button type="button" class="btn btn-sm ' + (isSaved ? 'btn-gold' : 'btn-outline') + '" data-save-col="' + c.id + '">' + (isSaved ? '🔖 Saved' : 'Save') + '</button></div>' +
              '  <h3 class="card-title">' + esc(c.name) + '</h3>' +
              '  <p class="card-muted">' + esc(c.location) + '</p>' +
              '  <div style="display:flex;gap:5px;flex-wrap:wrap;margin:8px 0;">' +
              c.courses.map(function (cr) { return '<span class="badge badge-purple">' + esc(cr) + '</span>'; }).join('') +
              '  </div>' +
              '  <p style="font-size:0.85rem;"><strong>Entrance:</strong> ' + esc(c.entrance) + '</p>' +
              '  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">' +
              '    <a class="btn btn-sm btn-primary" href="' + esc(c.officialUrl) + '" target="_blank" rel="noopener noreferrer">Official Site ↗</a>' +
              '    <a class="btn btn-sm btn-outline" href="' + esc(c.nirfPortal) + '" target="_blank" rel="noopener noreferrer">NIRF Rankings ↗</a>' +
              '  </div>' +
              '</article>'
            );
          }).join('') +
          '</div>';
      } else if (tab === 'compare') {
        var c1 = COLLEGES.find(function (c) { return c.id === compareIds[0]; }) || COLLEGES[0];
        var c2 = COLLEGES.find(function (c) { return c.id === compareIds[1]; }) || COLLEGES[1];
        body =
          '<div class="filter-bar">' +
          '  <div class="form-group"><label class="form-label" for="cmp-1">College A</label><select id="cmp-1" class="form-control">' +
          COLLEGES.map(function (c) { return '<option value="' + c.id + '" ' + (c.id === c1.id ? 'selected' : '') + '>' + esc(c.name) + '</option>'; }).join('') +
          '  </select></div>' +
          '  <div class="form-group"><label class="form-label" for="cmp-2">College B</label><select id="cmp-2" class="form-control">' +
          COLLEGES.map(function (c) { return '<option value="' + c.id + '" ' + (c.id === c2.id ? 'selected' : '') + '>' + esc(c.name) + '</option>'; }).join('') +
          '  </select></div>' +
          '</div>' +
          '<div class="card"><div class="table-wrap"><table class="data-table">' +
          '  <thead><tr><th>Attribute</th><th>' + esc(c1.name) + '</th><th>' + esc(c2.name) + '</th></tr></thead>' +
          '  <tbody>' +
          '    <tr><td><strong>Location</strong></td><td>' + esc(c1.location) + '</td><td>' + esc(c2.location) + '</td></tr>' +
          '    <tr><td><strong>Institute Type</strong></td><td>' + esc(c1.type) + '</td><td>' + esc(c2.type) + '</td></tr>' +
          '    <tr><td><strong>Sample Courses</strong></td><td>' + esc(c1.courses.join(', ')) + '</td><td>' + esc(c2.courses.join(', ')) + '</td></tr>' +
          '    <tr><td><strong>Entrance Exam</strong></td><td>' + esc(c1.entrance) + '</td><td>' + esc(c2.entrance) + '</td></tr>' +
          '    <tr><td><strong>Official Portal</strong></td><td><a href="' + esc(c1.officialUrl) + '" target="_blank" rel="noopener noreferrer">Visit ↗</a></td><td><a href="' + esc(c2.officialUrl) + '" target="_blank" rel="noopener noreferrer">Visit ↗</a></td></tr>' +
          '  </tbody>' +
          '</table></div></div>';
      } else {
        var mySch = SCHOLARSHIPS.filter(function (s) { return savedSch.indexOf(s.id) !== -1; });
        var myCol = COLLEGES.filter(function (c) { return savedCol.indexOf(c.id) !== -1; });
        body =
          '<div class="grid-2">' +
          '  <div class="card"><h3 class="card-title">Saved Scholarships (' + mySch.length + ')</h3>' +
          (mySch.length ? mySch.map(function (s) { return '<div style="padding:8px 0;border-bottom:1px solid var(--cp-border);display:flex;justify-content:space-between;"><span>' + esc(s.name) + '</span><a href="' + esc(s.officialUrl) + '" target="_blank" rel="noopener noreferrer">Portal ↗</a></div>'; }).join('') : '<p class="card-muted">No saved scholarships yet.</p>') +
          '  </div>' +
          '  <div class="card"><h3 class="card-title">Saved Colleges (' + myCol.length + ')</h3>' +
          (myCol.length ? myCol.map(function (c) { return '<div style="padding:8px 0;border-bottom:1px solid var(--cp-border);display:flex;justify-content:space-between;"><span>' + esc(c.name) + '</span><a href="' + esc(c.officialUrl) + '" target="_blank" rel="noopener noreferrer">Site ↗</a></div>'; }).join('') : '<p class="card-muted">No saved colleges yet.</p>') +
          '  </div>' +
          '</div>';
      }

      root.innerHTML =
        '<div class="notice-banner info">Official Portals Only: We never fabricate scholarship deadlines, fees, cutoffs, or eligibility rules. Always verify active notifications on the linked official portals.</div>' +
        tabs +
        body;

      root.querySelectorAll('[data-sc-tab]').forEach(function (b) {
        b.addEventListener('click', function () { tab = b.getAttribute('data-sc-tab'); render(); });
      });
      var scCatEl = global.document.getElementById('sc-cat');
      if (scCatEl) scCatEl.addEventListener('change', function () { schCat = scCatEl.value; render(); });
      var csEl = global.document.getElementById('col-search');
      if (csEl) csEl.addEventListener('input', function () { colSearch = csEl.value; render(); });
      var ccEl = global.document.getElementById('col-course');
      if (ccEl) ccEl.addEventListener('change', function () { courseFilter = ccEl.value; render(); });

      var cmp1 = global.document.getElementById('cmp-1');
      var cmp2 = global.document.getElementById('cmp-2');
      if (cmp1) cmp1.addEventListener('change', function () { compareIds[0] = cmp1.value; render(); });
      if (cmp2) cmp2.addEventListener('change', function () { compareIds[1] = cmp2.value; render(); });

      root.querySelectorAll('[data-save-sch]').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = b.getAttribute('data-save-sch');
          var a = CP.storage.getActivity();
          var idx = a.savedScholarships.indexOf(id);
          if (idx === -1) a.savedScholarships.push(id);
          else a.savedScholarships.splice(idx, 1);
          CP.storage.saveActivity(a);
          render();
        });
      });

      root.querySelectorAll('[data-save-col]').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = b.getAttribute('data-save-col');
          var a = CP.storage.getActivity();
          var idx = a.savedColleges.indexOf(id);
          if (idx === -1) a.savedColleges.push(id);
          else a.savedColleges.splice(idx, 1);
          CP.storage.saveActivity(a);
          render();
        });
      });
    }

    render();
  }

  CP.scholarships = {
    SCHOLARSHIPS: SCHOLARSHIPS,
    COLLEGES: COLLEGES,
    initPage: initPage
  };
})(window);
