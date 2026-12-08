/* CareerPath AI - What Next? Sub-Navigation, Theme Switcher, Home Dashboard & Catalogue */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});

  var WN_LINKS = [
    { file: 'what-next-home.html', key: 'wn.nav.home' },
    { file: 'education-selection.html', key: 'wn.nav.select' },
    { file: 'after-ssc.html', key: 'wn.nav.ssc' },
    { file: 'after-intermediate.html', key: 'wn.nav.inter' },
    { file: 'after-diploma.html', key: 'wn.nav.diploma' },
    { file: 'after-degree.html', key: 'wn.nav.degree' },
    { file: 'after-pg.html', key: 'wn.nav.pg' },
    { file: 'after-phd.html', key: 'wn.nav.phd' },
    { file: 'postdoctoral.html', key: 'wn.nav.postdoc' },
    { file: 'after-exams.html', key: 'wn.nav.exams' },
    { file: 'after-skills.html', key: 'wn.nav.skills' },
    { file: 'after-course.html', key: 'wn.nav.course' },
    { file: 'after-job.html', key: 'wn.nav.job' },
    { file: 'career-comparison.html', key: 'wn.nav.compare' },
    { file: 'education-flowchart.html', key: 'wn.nav.flowchart', labelFallback: 'Flowchart' },
    { file: 'career-roadmap.html', key: 'wn.nav.roadmap' },
    { file: 'journey-tracker.html', key: 'wn.nav.journey' }
  ];

  function renderSubNav() {
    var nav = global.document.getElementById('wn-subnav');
    if (!nav) return;
    var current = CP.router.getCurrentPage();
    var esc = CP.storage.escapeHtml;
    var theme = CP.wnStorage.getTheme();

    nav.className = 'wn-subnav no-print';
    nav.innerHTML =
      '<div class="wn-subnav-links">' +
      WN_LINKS.map(function (l) {
        var active = current === l.file ? ' active' : '';
        var lbl = CP.lang.t(l.key);
        if (lbl === l.key && l.labelFallback) lbl = l.labelFallback;
        return '<a class="wn-pill' + active + '" href="' + CP.router.url('pages/what-next/' + l.file) + '" data-i18n="' + l.key + '">' + esc(lbl) + '</a>';
      }).join('') +
      '</div>' +
      '<button type="button" class="btn btn-sm btn-outline" id="wn-theme-btn">' + (theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode') + '</button>';

    global.document.getElementById('wn-theme-btn').addEventListener('click', function () {
      CP.wnStorage.toggleTheme();
      renderSubNav();
    });
  }

  function ready(cb) {
    CP.ui.ready(function () {
      CP.wnStorage.applyTheme(CP.wnStorage.getTheme());
      CP.wnData.init().then(function () {
        renderSubNav();
        CP.lang.applyTranslations();
        if (cb) cb();
      });
    });
  }

  function initHomeDashboard() {
    var root = global.document.getElementById('wn-home-root');
    if (!root) return;

    var selectedCat = '';
    var search = '';

    function render() {
      var st = CP.wnStorage.getState();
      var act = CP.storage.getActivity();
      var data = CP.wnData.getData();
      var esc = CP.storage.escapeHtml;
      var pick = CP.lang.pick;

      var categories = (data.careerOptions && data.careerOptions.categories) || [];
      var courses = data.courses || [];
      var pathways = (data.careerOptions && data.careerOptions.pathways) || [];

      var doneStages = (st.roadmapStages || []).filter(function (s) { return s.done; }).length;
      var upcomingMs = [];
      (st.roadmapStages || []).forEach(function (s) {
        (s.tasks || []).forEach(function (t) { if (!t.done) upcomingMs.push(t); });
      });

      var filteredCatalog = pathways.filter(function (p) {
        if (selectedCat && p.category !== selectedCat) return false;
        if (search) {
          var hay = (pick(p.title) + ' ' + p.jobOpportunities + ' ' + p.requiredSkills.join(' ')).toLowerCase();
          if (hay.indexOf(search.toLowerCase()) === -1) return false;
        }
        return true;
      });

      var recs = CP.wnRecommender.evaluate(st.wizardProfile).slice(0, 3);

      root.innerHTML =
        '<section class="wn-hero">' +
        '  <div style="max-width:760px;">' +
        '    <span class="hero-eyebrow">🧭 CareerPath AI • Education to Career Navigation</span>' +
        '    <h1 data-i18n="wn.title">' + esc(CP.lang.t('wn.title')) + '</h1>' +
        '    <p class="wn-hero-tagline" data-i18n="wn.tagline">' + esc(CP.lang.t('wn.tagline')) + '</p>' +
        '    <p style="opacity:0.9;margin-bottom:16px;">Explore multiple pathways after 10th/SSC, Intermediate, Diploma/ITI, Degree, PG, PhD, Postdoc, Competitive Exams, Skills, Courses, or Work Experience.</p>' +
        '    <div style="display:flex;gap:10px;flex-wrap:wrap;">' +
        '      <a class="btn btn-gold" href="education-selection.html">Select Qualification &amp; Run Decision Wizard</a>' +
        '      <a class="btn btn-outline" style="background:rgba(255,255,255,0.12);color:#fff;border-color:rgba(255,255,255,0.35);" href="career-comparison.html">Compare Up to 4 Paths</a>' +
        '      <a class="btn btn-outline" style="background:rgba(255,255,255,0.12);color:#fff;border-color:rgba(255,255,255,0.35);" href="career-roadmap.html">12-Stage Roadmap</a>' +
        '    </div>' +
        '  </div>' +
        '</section>' +

        '<div class="kpi-grid">' +
        '  <div class="kpi-card"><span class="kpi-label">Current Qualification</span><span class="kpi-value" style="font-size:1.2rem;">' + esc(st.selectedQualification || st.wizardProfile.currentLevel || 'Not set') + '</span><span class="kpi-sub"><a href="education-selection.html">Change Qualification</a></span></div>' +
        '  <div class="kpi-card"><span class="kpi-label">Saved Pathways &amp; Courses</span><span class="kpi-value">' + (st.savedPathways.length + st.savedCourses.length) + '</span><span class="kpi-sub">Completed courses: ' + st.completedCourses.length + '</span></div>' +
        '  <div class="kpi-card"><span class="kpi-label">Skill Development</span><span class="kpi-value">' + (st.mySkills || []).length + ' / 24</span><span class="kpi-sub"><a href="after-skills.html">Skill Gap Analysis →</a></span></div>' +
        '  <div class="kpi-card"><span class="kpi-label">Roadmap &amp; Journey</span><span class="kpi-value">' + doneStages + ' / 12</span><span class="kpi-sub">Milestones due: ' + upcomingMs.length + ' • Timeline: ' + (st.journeyEntries || []).length + '</span></div>' +
        '</div>' +

        '<div class="card">' +
        '  <div class="card-header"><h2 class="card-title">Rule-Based Next-Step Recommendations (From Your Wizard Profile)</h2><a class="btn btn-sm btn-outline" href="education-selection.html#wizard">Edit Wizard Answers →</a></div>' +
        '  <div class="grid-3">' +
        recs.map(function (r) {
          return '<div class="wn-rec-card"><span class="wn-match-score">' + r.matchPct + '% Match</span><h4 style="margin:8px 0 4px;">' + esc(pick(r.pathway.title)) + '</h4><p class="card-muted" style="font-size:0.84rem;">' + esc(r.reasons[0]) + '</p><div style="font-size:0.8rem;"><strong>Next:</strong> ' + esc(r.suggestedAction) + '</div></div>';
        }).join('') +
        '  </div>' +
        '</div>' +

        '<div class="card">' +
        '  <div class="card-header"><h2 class="card-title">18 Career Categories &amp; Searchable Pathway Catalogue</h2>' +
        '    <input id="wn-cat-search" class="form-control" style="max-width:280px;" value="' + esc(search) + '" placeholder="Search roles, skills, courses..."></div>' +
        '  <div class="wn-category-grid" style="margin-bottom:14px;">' +
        categories.map(function (c) {
          return '<button type="button" class="wn-cat-chip' + (selectedCat === c.id ? ' active' : '') + '" data-wn-cat="' + esc(c.id) + '"><span>' + c.icon + '</span><span>' + esc(pick(c.name)) + '</span></button>';
        }).join('') +
        '  </div>' +
        '  <div class="grid-2">' +
        filteredCatalog.map(function (p) {
          var isSaved = st.savedPathways.indexOf(p.id) !== -1;
          return '<div class="card">' +
            '<div class="card-header"><strong>' + esc(pick(p.title)) + '</strong><button type="button" class="btn btn-sm ' + (isSaved ? 'btn-gold' : 'btn-outline') + '" data-wn-save-p="' + esc(p.id) + '">' + (isSaved ? '🔖 Saved' : 'Save') + '</button></div>' +
            '<p class="card-muted">Qualification: ' + esc(p.qualificationReq) + '</p>' +
            '<p style="font-size:0.86rem;"><strong>Careers:</strong> ' + esc(p.jobOpportunities) + '</p>' +
            '<div style="display:flex;gap:5px;flex-wrap:wrap;">' + p.requiredSkills.slice(0, 5).map(function (sk) { return '<span class="badge badge-navy">' + esc(sk) + '</span>'; }).join('') + '</div>' +
            '</div>';
        }).join('') +
        '  </div>' +
        '</div>' +

        '<div class="card">' +
        '  <div class="card-header"><h2 class="card-title">Course Catalogue &amp; Verified Scholarship/College Guidance</h2><a class="btn btn-sm btn-primary" href="' + CP.router.url('pages/scholarships-colleges.html') + '">Full College &amp; Scholarship Finder →</a></div>' +
        '  <div class="table-wrap"><table class="data-table"><thead><tr><th>Course</th><th>Eligibility</th><th>Duration</th><th>Official Source</th><th>Save</th></tr></thead><tbody>' +
        courses.map(function (c) {
          var isS = st.savedCourses.indexOf(c.id) !== -1;
          return '<tr><td><strong>' + esc(pick(c.name)) + '</strong></td><td>' + esc(c.eligibility) + '</td><td>' + esc(c.duration) + '</td>' +
            '<td><a href="' + esc(c.officialUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(c.sourceStatus) + ' ↗</a></td>' +
            '<td><button type="button" class="btn btn-sm ' + (isS ? 'btn-gold' : 'btn-outline') + '" data-wn-save-c="' + esc(c.id) + '">' + (isS ? 'Saved' : 'Save') + '</button></td></tr>';
        }).join('') +
        '  </tbody></table></div>' +
        '</div>';

      global.document.getElementById('wn-cat-search').addEventListener('input', function (e) { search = e.target.value; render(); });
      root.querySelectorAll('[data-wn-cat]').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = b.getAttribute('data-wn-cat');
          selectedCat = selectedCat === id ? '' : id;
          render();
        });
      });
      root.querySelectorAll('[data-wn-save-p]').forEach(function (b) {
        b.addEventListener('click', function () { CP.wnStorage.toggleSaved('savedPathways', b.getAttribute('data-wn-save-p')); render(); });
      });
      root.querySelectorAll('[data-wn-save-c]').forEach(function (b) {
        b.addEventListener('click', function () { CP.wnStorage.toggleSaved('savedCourses', b.getAttribute('data-wn-save-c')); render(); });
      });
    }

    render();
    global.addEventListener('cp:language-changed', render);
  }

  CP.whatNext = {
    ready: ready,
    renderSubNav: renderSubNav,
    initHomeDashboard: initHomeDashboard
  };
})(window);
