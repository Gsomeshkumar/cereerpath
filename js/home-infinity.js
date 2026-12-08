/* CareerPath AI - Mint-Emerald Front Page Controller (Explore Courses, Live Career Dashboard, Search & Command Palette) */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});
  var doc = global.document;
  var HOME_DATA = null;

  var SESSION_ROLE_PRESETS = [
    { label: 'School (1-12)', educationLevel: 'School Student', currentClass: 'Class 10', targetExam: 'CBSE & State SCERT Boards', fullName: 'Riya Sharma (School)' },
    { label: 'Intermediate', educationLevel: 'Intermediate Student', currentClass: 'Class 12 MPC', targetExam: 'EAMCET / JEE / NEET', fullName: 'Karthik Rao (Inter)' },
    { label: 'Degree & Jobs', educationLevel: 'Degree Student', currentClass: 'B.Tech Final Year', targetExam: 'Software & Placements', fullName: 'Ananya Verma (Degree)' },
    { label: 'Competitive Exams', educationLevel: 'Competitive Exam Aspirant', currentClass: 'Graduate Aspirant', targetExam: 'UPSC / APPSC / SSC', fullName: 'Vikram Nair (Aspirant)' }
  ];

  var EXPLORE_COURSES = [
    { tint: 'mint-tint-blue', icon: '📖', title: 'DSC & Exam Prep', sub: 'SGT, TET & State Exams', href: 'pages/competitive-exams.html?cat=state' },
    { tint: 'mint-tint-green', icon: '➕', title: 'Mathematics', sub: 'Basics to Advanced', href: 'pages/question-bank.html?q=Mathematics' },
    { tint: 'mint-tint-purple', icon: '🔤', title: 'English', sub: 'Grammar & Communication', href: 'communication/communication-home.html' },
    { tint: 'mint-tint-amber', icon: '💻', title: 'Full Stack Development', sub: 'HTML, CSS, JS & More', href: 'pages/coding-skills.html' }
  ];

  var MOTIVATION_QUOTES = [
    {
      tag: 'Dreams & Vision',
      en: 'Dream is not that which you see while sleeping; it is something that does not let you sleep.',
      te: 'నిద్రలో కనిపించేది కల కాదు; నిన్ను నిద్రపోనివ్వకుండా ముందుకు నడిపించేదే నిజమైన కల.',
      authorEn: 'Dr. A.P.J. Abdul Kalam',
      authorTe: 'డా. ఏ.పీ.జే. అబ్దుల్ కలాం'
    },
    {
      tag: 'Self Belief',
      en: 'Arise, awake, and stop not until the goal is reached.',
      te: 'లేవండి, మేల్కొనండి, గమ్యం చేరేవరకు ఎక్కడా ఆగకండి.',
      authorEn: 'Swami Vivekananda',
      authorTe: 'స్వామి వివేకానంద'
    },
    {
      tag: 'Education Power',
      en: 'Cultivation of mind should be the ultimate aim of human existence.',
      te: 'మనస్సును జ్ఞానంతో వికసింపజేయడమే మానవ జీవితానికి అసలైన లక్ష్యం కావాలి.',
      authorEn: 'Dr. B.R. Ambedkar',
      authorTe: 'డా. బి.ఆర్. అంబేద్కర్'
    },
    {
      tag: 'Daily Consistency',
      en: 'Small daily progress in study builds extraordinary exam confidence over time.',
      te: 'ప్రతిరోజూ చదువులో చేసే చిన్న ప్రయత్నం కాలక్రమేణా అద్భుతమైన ఆత్మవిశ్వాసాన్ని ఇస్తుంది.',
      authorEn: 'CareerPath Study Wisdom',
      authorTe: 'కెరీర్‌పాత్ ప్రేరణ'
    },
    {
      tag: 'Courage',
      en: 'You cannot cross the sea merely by standing and staring at the water.',
      te: 'సముద్రం ఒడ్డున నిలబడి నీటిని చూస్తూ ఉంటే సరిపోదు; సాహసంతో అడుగు ముందుకు వేయాలి.',
      authorEn: 'Rabindranath Tagore',
      authorTe: 'రవీంద్రనాథ్ ఠాగూర్'
    },
    {
      tag: 'Hard Work',
      en: 'Do not wait for luck. Discipline and honest effort create your own opportunity.',
      te: 'అదృష్టం కోసం ఎదురుచూడకు; క్రమశిక్షణ, నిజాయితీతో కూడిన కృషే నీకు అవకాశాన్ని సృష్టిస్తాయి.',
      authorEn: 'CareerPath Career Guide',
      authorTe: 'కెరీర్‌పాత్ మార్గదర్శి'
    },
    {
      tag: 'Lifelong Learning',
      en: 'Knowledge gives humility, humility gives worthiness, and worthiness brings success.',
      te: 'విద్య వినయాన్ని ఇస్తుంది, వినయం యోగ్యతను తెస్తుంది, యోగ్యత విజయానికి బాట వేస్తుంది.',
      authorEn: 'Indian Proverb',
      authorTe: 'భారతీయ సూక్తి'
    },
    {
      tag: 'Growth Mindset',
      en: 'Every mock test mistake is a stepping stone showing exactly what to master next.',
      te: 'మాక్ టెస్ట్‌లో చేసే ప్రతి తప్పు, నీవు తర్వాత ఏ అంశంపై పట్టు సాధించాలో చూపే మెట్టు.',
      authorEn: 'Exam Toppers Mantra',
      authorTe: 'విజేతల సూత్రం'
    },
    {
      tag: 'Focus & Effort',
      en: 'Work hard in silence; let your rank, skills, and achievements make the noise.',
      te: 'నిశ్శబ్దంగా కష్టపడు; నీ ర్యాంకు, నైపుణ్యం, విజయమే ప్రపంచానికి సమాధానం చెప్పనివ్వు.',
      authorEn: 'Student Inspiration',
      authorTe: 'విద్యార్థి ప్రేరణ'
    }
  ];

  var quotePageStart = 0;
  var quoteLangMode = 'both';

  function esc(v) {
    return CP.storage ? CP.storage.escapeHtml(v) : String(v || '');
  }

  function pick(obj) {
    return CP.lang && CP.lang.pick ? CP.lang.pick(obj) : (typeof obj === 'string' ? obj : (obj && obj.en) || '');
  }

  function fetchJson(path) {
    return fetch(path).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
  }

  function computeSessionStats() {
    var act = CP.storage.getActivity();
    var cov = CP.coverage && CP.coverage.getCoverageSummary ? CP.coverage.getCoverageSummary() : { totalTopics: 20 };
    var attempts = act.attempts || [];
    var correct = attempts.filter(function (a) { return a.isCorrect; }).length;
    var accPct = attempts.length ? Math.round((correct / attempts.length) * 100) : 0;
    var completedTopics = (act.completedTopics || []).length;
    var syllabusPct = cov.totalTopics ? Math.min(100, Math.round((completedTopics / cov.totalTopics) * 100)) : 0;
    var mocks = (act.mockResults || []).length;
    var codingDone = Array.isArray(act.codingCompleted) ? act.codingCompleted.length : 0;
    var commDone = Array.isArray(act.commCompleted) ? act.commCompleted.length : 0;
    var streak = CP.storage.computeStreak ? CP.storage.computeStreak(act.activeDates) : 0;
    var skillsPct = Math.min(100, Math.round(((codingDone + commDone) / 23) * 100));
    var mockAvg = mocks ? Math.round(act.mockResults.reduce(function (s, m) { return s + (Number(m.accuracyPct) || 0); }, 0) / mocks) : 0;
    var overallPct = Math.round((syllabusPct + accPct + mockAvg + skillsPct) / 4);

    return {
      overallPct: overallPct,
      completedTopics: completedTopics,
      mocksCount: mocks,
      streak: streak,
      attemptsCount: attempts.length
    };
  }

  function renderSessionStrip() {
    var el = doc.getElementById('fp-session-strip');
    if (!el) return;
    var user = CP.auth && CP.auth.getCurrentUser ? CP.auth.getCurrentUser() : null;
    var sessScope = CP.storage.getActiveSessionScope ? CP.storage.getActiveSessionScope() : 'guest';
    var name = user ? user.fullName : 'Guest Learner';
    var level = (user && user.educationLevel) || 'All Tracks';

    var avatarHtml = (CP.auth && CP.auth.getUserAvatarHtml) ? CP.auth.getUserAvatarHtml(user, 28) : '';

    el.innerHTML =
      '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;font-size:0.84rem;">' +
      avatarHtml +
      '  <span class="badge badge-success">Active Session</span>' +
      '  <strong>' + esc(name) + '</strong>' +
      '  <span class="badge badge-navy">' + esc(level) + '</span>' +
      '  <span style="color:var(--cp-text-500);">ID: <code>' + esc(sessScope) + '</code></span>' +
      '</div>' +
      '<div class="inf-session-pills">' +
      SESSION_ROLE_PRESETS.map(function (p, i) {
        var cur = user && user.educationLevel === p.educationLevel;
        return '<button type="button" class="btn btn-sm ' + (cur ? 'btn-primary' : 'btn-outline') + '" data-fp-role="' + i + '">' + esc(p.label) + '</button>';
      }).join('') +
      '  <button type="button" class="btn btn-sm btn-secondary" id="fp-new-session">✨ Fresh Session</button>' +
      '</div>';

    el.querySelectorAll('[data-fp-role]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var preset = SESSION_ROLE_PRESETS[Number(btn.getAttribute('data-fp-role'))];
        if (!preset || !CP.auth || !CP.auth.startFreshSession) return;
        CP.auth.startFreshSession(preset);
        if (CP.ui && CP.ui.renderTopbar) CP.ui.renderTopbar();
        renderAll();
        if (CP.ui && CP.ui.toast) CP.ui.toast('Switched to isolated ' + preset.label + ' session.', 'success');
      });
    });

    var newBtn = doc.getElementById('fp-new-session');
    if (newBtn) {
      newBtn.addEventListener('click', function () {
        if (!CP.auth || !CP.auth.startFreshSession) return;
        CP.auth.startFreshSession();
        if (CP.ui && CP.ui.renderTopbar) CP.ui.renderTopbar();
        renderAll();
        if (CP.ui && CP.ui.toast) CP.ui.toast('Started a fresh isolated session.', 'success');
      });
    }
  }

  function renderCourses() {
    var el = doc.getElementById('mint-courses-grid');
    if (!el) return;
    el.innerHTML = EXPLORE_COURSES.map(function (c) {
      return (
        '<a class="mint-course-card ' + c.tint + '" href="' + esc(c.href) + '">' +
        '  <span class="mint-course-icon" aria-hidden="true">' + c.icon + '</span>' +
        '  <div>' +
        '    <strong style="display:block;font-size:0.92rem;line-height:1.25;">' + esc(c.title) + '</strong>' +
        '    <span style="font-size:0.75rem;color:#475569;">' + esc(c.sub) + '</span>' +
        '  </div>' +
        '  <div class="mint-course-foot"><span>Start Learning</span><span class="mint-arrow-dot">→</span></div>' +
        '</a>'
      );
    }).join('');
  }

  function renderCareerDashboard() {
    var el = doc.getElementById('mint-dash-card');
    if (!el) return;
    var s = computeSessionStats();
    var r = 46;
    var circ = 2 * Math.PI * r;
    var offset = circ - (s.overallPct / 100) * circ;

    el.innerHTML =
      '<div class="mint-dash-body">' +
      '  <div class="mint-ring-wrap">' +
      '    <svg viewBox="0 0 118 118" width="118" height="118">' +
      '      <circle cx="59" cy="59" r="' + r + '" fill="none" stroke="#E2E8F0" stroke-width="10"/>' +
      '      <circle cx="59" cy="59" r="' + r + '" fill="none" stroke="#0A8446" stroke-width="10" stroke-linecap="round" stroke-dasharray="' + circ.toFixed(1) + '" stroke-dashoffset="' + offset.toFixed(1) + '"/>' +
      '    </svg>' +
      '    <strong class="mint-ring-pct" style="font-size:1.3rem;line-height:1;">' + s.overallPct + '%</strong>' +
      '    <span style="font-size:0.64rem;color:#64748B;line-height:1.15;margin-top:2px;">Overall<br>Progress</span>' +
      '  </div>' +
      '  <div class="mint-kpis-3">' +
      '    <div class="mint-kpi-mini"><span class="badge badge-success" style="align-self:flex-start;">📚</span><strong style="font-size:1.2rem;">' + s.completedTopics + '</strong><span class="card-muted" style="font-size:0.75rem;">Topics Done</span></div>' +
      '    <div class="mint-kpi-mini"><span class="badge badge-gold" style="align-self:flex-start;">🏆</span><strong style="font-size:1.2rem;">' + s.mocksCount + '</strong><span class="card-muted" style="font-size:0.75rem;">Mocks Taken</span></div>' +
      '    <div class="mint-kpi-mini"><span class="badge badge-info" style="align-self:flex-start;">📅</span><strong style="font-size:1.2rem;">' + s.streak + '</strong><span class="card-muted" style="font-size:0.75rem;">Days Streak</span></div>' +
      '  </div>' +
      '</div>' +
      '<div class="mint-tip-banner">🏆 Keep Going! Practice consistently in this session to grow your real progress. 🚀</div>';
  }

  function renderPlatformCoverage() {
    var el = doc.getElementById('mint-impact-grid');
    if (!el) return;
    var examsCount = (CP.data && CP.data.getExams ? CP.data.getExams('all').length : 12) || 12;
    var qCount = (CP.data && CP.data.getQuestions ? CP.data.getQuestions({ publishedOnly: true }).length : 51) || 51;
    var subCount = (CP.data && CP.data.getSubjects ? CP.data.getSubjects().length : 34) || 34;

    var stats = [
      { icon: '📚', val: '62', lbl: 'Textbooks (1-12)', color: '#0A8446' },
      { icon: '❓', val: String(qCount), lbl: 'Bilingual MCQs', color: '#0D9451' },
      { icon: '🏛️', val: String(examsCount), lbl: 'Competitive Exams', color: '#15803D' },
      { icon: '⭐', val: String(subCount), lbl: 'Subjects Mapped', color: '#D97706' }
    ];

    el.innerHTML = stats.map(function (st) {
      return (
        '<div class="mint-impact-box">' +
        '  <div style="font-size:1.35rem;margin-bottom:2px;">' + st.icon + '</div>' +
        '  <strong style="display:block;font-size:1.15rem;color:' + st.color + ';">' + esc(st.val) + '</strong>' +
        '  <span class="card-muted" style="font-size:0.74rem;display:block;line-height:1.2;">' + esc(st.lbl) + '</span>' +
        '</div>'
      );
    }).join('');
  }

  function runUniversalSearch(term, outEl) {
    var q = (term || '').trim().toLowerCase();
    if (!q) { if (outEl) outEl.innerHTML = ''; return; }
    var hits = [];

    if (HOME_DATA && HOME_DATA.launcher) {
      HOME_DATA.launcher.forEach(function (l) {
        if ((l.title + ' ' + l.sub).toLowerCase().indexOf(q) !== -1) {
          hits.push({ cat: 'Module', title: l.title + ' — ' + l.sub, href: l.href });
        }
      });
    }
    if (HOME_DATA && HOME_DATA.subjectsCatalog) {
      HOME_DATA.subjectsCatalog.forEach(function (s) {
        if ((s.name + ' ' + s.topics.join(' ')).toLowerCase().indexOf(q) !== -1) {
          hits.push({ cat: 'Subject', title: s.name + ' (' + s.classGroup + ')', href: 'pages/question-bank.html?q=' + encodeURIComponent(s.tag) });
        }
      });
    }
    (CP.data.getExams('all') || []).forEach(function (ex) {
      if (pick(ex.name).toLowerCase().indexOf(q) !== -1) {
        hits.push({ cat: 'Exam', title: pick(ex.name), href: 'pages/exam-details.html?id=' + encodeURIComponent(ex.id) });
      }
    });
    (CP.data.getTopics() || []).forEach(function (t) {
      if (pick(t.title).toLowerCase().indexOf(q) !== -1) {
        hits.push({ cat: 'Topic', title: pick(t.title), href: 'pages/practice.html?topicId=' + encodeURIComponent(t.id) });
      }
    });

    if (outEl) {
      outEl.innerHTML = hits.length
        ? '<div class="card" style="padding:12px;color:#172033;margin-top:8px;"><strong>Live Matches (' + hits.length + ')</strong><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">' +
          hits.slice(0, 8).map(function (h) {
            return '<a class="btn btn-sm btn-outline" href="' + esc(h.href) + '">' + esc(h.cat) + ': ' + esc(h.title) + '</a>';
          }).join('') +
          '</div></div>'
        : '<div class="card" style="padding:12px;color:#172033;margin-top:8px;">No instant match found. Try <a href="nextgen/universal-search.html?q=' + encodeURIComponent(q) + '">Universal Search across all domains →</a></div>';
    }
    return hits;
  }

  function initCmdKPalette() {
    var bd = doc.getElementById('inf-cmdk-backdrop');
    var inp = doc.getElementById('inf-cmdk-input');
    var listEl = doc.getElementById('inf-cmdk-list');
    var openBtn = doc.getElementById('inf-open-cmdk');
    var closeBtn = doc.getElementById('inf-cmdk-close');
    if (!bd || !inp || !listEl) return;

    var selectedIdx = 0;
    var currentItems = [];

    function getAllCommands() {
      var base = (HOME_DATA && HOME_DATA.launcher ? HOME_DATA.launcher : []).map(function (l) {
        return { cat: 'Quick Launch', title: l.icon + ' ' + l.title, href: l.href };
      });
      (CP.data.getExams('all') || []).slice(0, 8).forEach(function (ex) {
        base.push({ cat: 'Exam', title: '🏆 ' + pick(ex.name), href: 'pages/exam-details.html?id=' + encodeURIComponent(ex.id) });
      });
      return base;
    }

    function renderList(q) {
      var term = (q || '').trim().toLowerCase();
      var all = getAllCommands();
      if (HOME_DATA && HOME_DATA.subjectsCatalog) {
        HOME_DATA.subjectsCatalog.forEach(function (s) {
          all.push({ cat: 'Subject', title: '📘 ' + s.name, href: 'pages/question-bank.html?q=' + encodeURIComponent(s.tag) });
        });
      }
      currentItems = term
        ? all.filter(function (x) { return (x.title + ' ' + x.cat).toLowerCase().indexOf(term) !== -1; }).slice(0, 10)
        : all.slice(0, 10);
      if (selectedIdx >= currentItems.length) selectedIdx = 0;

      listEl.innerHTML = currentItems.length
        ? currentItems.map(function (it, idx) {
            return '<a class="inf-cmdk-row' + (idx === selectedIdx ? ' selected' : '') + '" href="' + esc(it.href) + '"><span>' + esc(it.title) + '</span><span class="badge badge-purple">' + esc(it.cat) + '</span></a>';
          }).join('')
        : '<div style="padding:14px;text-align:center;" class="card-muted">No matching routes. Press Enter for full Universal Search.</div>';
    }

    function openPalette() {
      bd.classList.add('open');
      inp.value = '';
      selectedIdx = 0;
      renderList('');
      setTimeout(function () { inp.focus(); }, 20);
    }

    function closePalette() {
      bd.classList.remove('open');
    }

    if (openBtn) openBtn.addEventListener('click', openPalette);
    if (closeBtn) closeBtn.addEventListener('click', closePalette);
    bd.addEventListener('click', function (e) { if (e.target === bd) closePalette(); });
    inp.addEventListener('input', function () { selectedIdx = 0; renderList(inp.value); });

    inp.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' && currentItems.length) {
        e.preventDefault();
        selectedIdx = (selectedIdx + 1) % currentItems.length;
        renderList(inp.value);
      } else if (e.key === 'ArrowUp' && currentItems.length) {
        e.preventDefault();
        selectedIdx = (selectedIdx - 1 + currentItems.length) % currentItems.length;
        renderList(inp.value);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (currentItems[selectedIdx]) {
          global.location.href = currentItems[selectedIdx].href;
        } else if (inp.value.trim()) {
          CP.router.navigate('nextgen/universal-search.html', { q: inp.value.trim() });
        }
      } else if (e.key === 'Escape') {
        closePalette();
      }
    });

    doc.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (bd.classList.contains('open')) closePalette();
        else openPalette();
      }
    }, true);
  }

  function initHeroEffects() {
    var searchForm = doc.getElementById('inf-hero-search-form');
    var searchInp = doc.getElementById('inf-hero-search-input');
    var resOut = doc.getElementById('inf-hero-search-results');
    if (searchForm && searchInp) {
      searchInp.addEventListener('input', function () { runUniversalSearch(searchInp.value, resOut); });
      searchForm.addEventListener('submit', function (e) {
        e.preventDefault();
        runUniversalSearch(searchInp.value, resOut);
      });
    }

    var btt = doc.getElementById('inf-back-top');
    if (btt) {
      global.addEventListener('scroll', function () {
        btt.classList.toggle('show', (global.scrollY || 0) > 420);
      }, { passive: true });
      btt.addEventListener('click', function () {
        global.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  function renderMotivationQuotes() {
    var el = doc.getElementById('mint-motivation-section');
    if (!el || !MOTIVATION_QUOTES.length) return;
    var pageSize = 3;
    var total = MOTIVATION_QUOTES.length;
    var start = ((quotePageStart % total) + total) % total;
    var visible = [];
    for (var i = 0; i < Math.min(pageSize, total); i++) {
      visible.push({ idx: (start + i) % total, item: MOTIVATION_QUOTES[(start + i) % total] });
    }

    var langBtn = function (mode, label) {
      var active = quoteLangMode === mode;
      return '<button type="button" class="btn btn-sm ' + (active ? 'btn-primary' : 'btn-outline') + '" data-mq-lang="' + mode + '">' + esc(label) + '</button>';
    };

    el.innerHTML =
      '<div class="mint-panel-head" style="flex-wrap:wrap;gap:12px;">' +
      '  <div>' +
      '    <h2 class="mint-panel-title">Daily Motivation • రోజువారీ ప్రేరణ</h2>' +
      '    <p class="card-muted" style="margin:2px 0 0;font-size:0.84rem;">Inspiring thoughts in English &amp; తెలుగు to keep your preparation strong (' + (start + 1) + '–' + Math.min(start + pageSize, total) + ' of ' + total + ').</p>' +
      '  </div>' +
      '  <div class="mint-quote-controls">' +
      langBtn('both', 'Both (EN + తె)') +
      langBtn('en', 'English') +
      langBtn('te', 'తెలుగు') +
      '    <button type="button" class="btn btn-sm btn-outline" id="mq-prev" title="Previous quotes">← Prev</button>' +
      '    <button type="button" class="btn btn-sm btn-outline" id="mq-next" title="Next quotes">Next →</button>' +
      '    <button type="button" class="btn btn-sm btn-secondary" id="mq-shuffle" title="Shuffle motivational quotes">🎲 Shuffle</button>' +
      '  </div>' +
      '</div>' +
      '<div class="mint-quote-grid">' +
      visible.map(function (entry) {
        var q = entry.item;
        var showEn = quoteLangMode === 'both' || quoteLangMode === 'en';
        var showTe = quoteLangMode === 'both' || quoteLangMode === 'te';
        var authorText = quoteLangMode === 'te'
          ? '— ' + q.authorTe
          : (quoteLangMode === 'en' ? '— ' + q.authorEn : '— ' + q.authorEn + ' • ' + q.authorTe);
        return (
          '<article class="mint-quote-card">' +
          '  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
          '    <span class="badge badge-success">' + esc(q.tag) + '</span>' +
          '    <span style="font-size:1rem;" aria-hidden="true">💡</span>' +
          '  </div>' +
          (showEn ? '  <p class="mint-quote-en">“' + esc(q.en) + '”</p>' : '') +
          (showTe ? '  <p class="mint-quote-te"' + (showEn ? '' : ' style="border-top:0;padding-top:0;"') + '>“' + esc(q.te) + '”</p>' : '') +
          '  <div class="mint-quote-foot">' +
          '    <strong>' + esc(authorText) + '</strong>' +
          '    <button type="button" class="btn btn-sm btn-ghost" data-mq-copy="' + entry.idx + '" style="padding:3px 8px;font-size:0.74rem;">📋 Copy</button>' +
          '  </div>' +
          '</article>'
        );
      }).join('') +
      '</div>';

    el.querySelectorAll('[data-mq-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        quoteLangMode = btn.getAttribute('data-mq-lang') || 'both';
        renderMotivationQuotes();
      });
    });

    var prevBtn = doc.getElementById('mq-prev');
    var nextBtn = doc.getElementById('mq-next');
    var shufBtn = doc.getElementById('mq-shuffle');
    if (prevBtn) prevBtn.addEventListener('click', function () { quotePageStart = (quotePageStart - pageSize + total) % total; renderMotivationQuotes(); });
    if (nextBtn) nextBtn.addEventListener('click', function () { quotePageStart = (quotePageStart + pageSize) % total; renderMotivationQuotes(); });
    if (shufBtn) shufBtn.addEventListener('click', function () {
      var nextIdx = Math.floor(Math.random() * total);
      if (nextIdx === quotePageStart) nextIdx = (quotePageStart + pageSize) % total;
      quotePageStart = nextIdx;
      renderMotivationQuotes();
    });

    el.querySelectorAll('[data-mq-copy]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var q = MOTIVATION_QUOTES[Number(btn.getAttribute('data-mq-copy'))];
        if (!q) return;
        var text = '"' + q.en + '"\n"' + q.te + '"\n— ' + q.authorEn + ' (' + q.authorTe + ')';
        if (global.navigator && global.navigator.clipboard && global.navigator.clipboard.writeText) {
          global.navigator.clipboard.writeText(text).catch(function () {});
        }
        if (CP.ui && CP.ui.toast) CP.ui.toast('Motivational quote copied!', 'success');
      });
    });
  }

  function renderAll() {
    renderSessionStrip();
    renderCourses();
    renderCareerDashboard();
    renderMotivationQuotes();
    renderPlatformCoverage();
  }

  function init() {
    initHeroEffects();
    fetchJson('data/home-infinity.json').then(function (data) {
      HOME_DATA = data || {};
      initCmdKPalette();
      renderAll();
    });
    global.addEventListener('cp:language-changed', renderAll);
  }

  CP.infinityHome = {
    init: init,
    renderAll: renderAll
  };
})(window);
