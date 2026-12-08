/* Communication & Personality Development Academy - Shell, Navigation & Dashboard */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});
  var CM = (CP.commAcademy = CP.commAcademy || {});

  var SUBNAV_ITEMS = [
    { slug: 'communication-home.html', label: 'Academy Hub', icon: '🏠' },
    { slug: 'english-learning.html', label: 'English', icon: '📘' },
    { slug: 'spoken-english.html', label: 'Spoken', icon: '🗣️' },
    { slug: 'listening-practice.html', label: 'Listening', icon: '🎧' },
    { slug: 'reading-practice.html', label: 'Reading', icon: '📖' },
    { slug: 'writing-practice.html', label: 'Writing', icon: '✍️' },
    { slug: 'grammar.html', label: 'Grammar (17)', icon: '📐' },
    { slug: 'vocabulary.html', label: 'Vocabulary', icon: '💡' },
    { slug: 'public-speaking.html', label: 'Public Speaking', icon: '🎤' },
    { slug: 'group-discussion.html', label: 'GD Training', icon: '👥' },
    { slug: 'interview-communication.html', label: 'Interview', icon: '💼' },
    { slug: 'soft-skills.html', label: 'Soft Skills', icon: '🌟' },
    { slug: 'daily-challenges.html', label: 'Daily Challenges', icon: '🔥' },
    { slug: 'communication-tests.html', label: 'Tests', icon: '✅' },
    { slug: 'communication-progress.html', label: 'Progress & Badges', icon: '🏆' }
  ];

  function ready(cb) {
    return CP.ui.ready(function () {
      return CM.storage.loadAllData().then(function () {
        if (typeof cb === 'function') return cb();
      });
    });
  }

  function pick(val) {
    if (!val) return '';
    if (typeof val === 'string') return val;
    var lang = CP.lang && CP.lang.getLanguage ? CP.lang.getLanguage() : 'en';
    return val[lang] || val.en || val.te || '';
  }

  function esc(str) {
    return CP.storage.escapeHtml(str == null ? '' : String(str));
  }

  function renderSubnav(containerId) {
    var el = global.document.getElementById(containerId || 'cm-subnav');
    if (!el) return;
    var cur = CP.router.getCurrentPage();
    el.className = 'cm-subnav';
    el.innerHTML = SUBNAV_ITEMS.map(function (it) {
      var active = cur === it.slug ? ' active' : '';
      return '<a class="cm-pill' + active + '" href="' + CP.router.url('communication/' + it.slug) + '">' + it.icon + ' ' + esc(it.label) + '</a>';
    }).join('');
  }

  function initDashboard() {
    var root = global.document.getElementById('cm-dash-root');
    if (!root) return;

    function render() {
      var d = CM.storage.getData();
      var st = CM.storage.getState();
      var todayDone = CM.storage.getTodayChallenges();

      var engDone = st.completed.english.length;
      var engTotal = d.lessons.englishTopics.length;
      var gramDone = st.completed.grammar.length;
      var gramTotal = d.grammar.length;
      var vocabDone = st.completed.vocabulary.length;
      var vocabTotal = d.vocabulary.length;
      var speakDone = st.completed.spoken.length + st.completed.speaking.length;
      var speakTotal = d.conversations.length + d.speakingTopics.length;
      var readDone = st.completed.reading.length;
      var readTotal = d.lessons.readingPassages.length;
      var writeDone = st.completed.writing.length;
      var writeTotal = d.lessons.writingModules.length;
      var listenDone = st.completed.listening.length;
      var listenTotal = d.conversations.length;

      var pct = function (a, b) { return b ? Math.round((a / b) * 100) : 0; };

      var cards = [
        { title: 'English Communication', icon: '📘', val: engDone + '/' + engTotal, p: pct(engDone, engTotal), href: 'english-learning.html' },
        { title: 'Spoken & Public Speaking', icon: '🎤', val: speakDone + '/' + speakTotal, p: pct(speakDone, speakTotal), href: 'spoken-english.html' },
        { title: 'Grammar System (17)', icon: '📐', val: gramDone + '/' + gramTotal, p: pct(gramDone, gramTotal), href: 'grammar.html' },
        { title: 'Vocabulary Builder', icon: '💡', val: vocabDone + '/' + vocabTotal, p: pct(vocabDone, vocabTotal), href: 'vocabulary.html' },
        { title: 'Listening Practice', icon: '🎧', val: listenDone + '/' + listenTotal, p: pct(listenDone, listenTotal), href: 'listening-practice.html' },
        { title: 'Reading Skills', icon: '📖', val: readDone + '/' + readTotal, p: pct(readDone, readTotal), href: 'reading-practice.html' },
        { title: 'Writing Workshop', icon: '✍️', val: writeDone + '/' + writeTotal, p: pct(writeDone, writeTotal), href: 'writing-practice.html' },
        { title: 'Today Challenges', icon: '🔥', val: todayDone.length + '/' + d.challenges.length, p: pct(todayDone.length, d.challenges.length), href: 'daily-challenges.html' }
      ];

      root.innerHTML =
        '<section class="cm-hero">' +
        '  <div style="flex:1;min-width:260px;">' +
        '    <span class="hero-eyebrow">✨ CareerPath AI Communication &amp; Personality Development Academy</span>' +
        '    <h1>Communication Skills &amp; Personality Development</h1>' +
        '    <p class="cm-hero-tagline">Speak Confidently. Communicate Clearly. Grow Professionally.</p>' +
        '    <p class="card-muted" style="margin:0;">Bilingual English + Telugu lessons, interactive voice practice, 17 grammar modules, vocabulary flashcards, GD training, and mock interview readiness.</p>' +
        '  </div>' +
        '  <div style="display:flex;gap:8px;flex-wrap:wrap;">' +
        '    <a class="btn btn-secondary" href="daily-challenges.html">🔥 Daily Challenges</a>' +
        '    <a class="btn btn-gold" href="communication-tests.html">✅ Take Assessment</a>' +
        '    <a class="btn btn-outline" href="' + CP.router.url('pages/mock-interview.html') + '">💼 Mock Interview →</a>' +
        '  </div>' +
        '</section>' +

        '<section class="cm-kpi-grid">' +
        cards.map(function (c) {
          return (
            '<article class="cm-kpi-card">' +
            '  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><span>' + c.icon + ' ' + esc(c.title) + '</span><strong>' + c.p + '%</strong></div>' +
            '  <div class="progress-track" style="margin-bottom:8px;"><div class="progress-fill" style="width:' + c.p + '%"></div></div>' +
            '  <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.78rem;">' +
            '    <span>Completed: <strong>' + esc(c.val) + '</strong></span>' +
            '    <a href="' + esc(c.href) + '">Open →</a>' +
            '  </div>' +
            '</article>'
          );
        }).join('') +
        '</section>' +

        '<section class="grid-2">' +
        '  <div class="card">' +
        '    <div class="section-head"><h2 class="card-title">Today\'s Daily Communication Activities</h2><a class="btn btn-sm btn-outline" href="daily-challenges.html">View All 9 →</a></div>' +
        '    <div style="display:flex;flex-direction:column;gap:8px;">' +
        d.challenges.slice(0, 5).map(function (ch) {
          var done = todayDone.indexOf(ch.id) !== -1;
          return (
            '<div class="mini-stat-box" style="justify-content:space-between;">' +
            '  <div><strong>' + (done ? '✅ ' : '⏳ ') + esc(pick(ch.title)) + '</strong><div class="card-muted" style="font-size:0.75rem;">' + esc(ch.desc) + '</div></div>' +
            '  <a class="btn btn-sm btn-outline" href="' + esc(ch.page) + '">Start</a>' +
            '</div>'
          );
        }).join('') +
        '    </div>' +
        '  </div>' +

        '  <div class="card">' +
        '    <div class="section-head"><h2 class="card-title">Weekly Goals &amp; Integrated Career Tools</h2><a class="btn btn-sm btn-outline" href="communication-progress.html">Badges &amp; Certificate →</a></div>' +
        '    <div class="cm-bilingual-box" style="margin-bottom:12px;">' +
        '      <strong>Bilingual Phrase Spotlight:</strong><br>' +
        '      <span>English: <strong>"How are you?"</strong></span><br>' +
        '      <span>Telugu: <strong>"మీరు ఎలా ఉన్నారు?"</strong></span>' +
        '    </div>' +
        '    <div style="display:flex;flex-direction:column;gap:8px;">' +
        '      <div class="mini-stat-box"><span>🎯</span><span>Weekly Lesson Target: <strong>' + (engDone + gramDone) + ' / ' + st.weeklyGoals.lessonsTarget + '</strong></span></div>' +
        '      <div class="mini-stat-box"><span>💡</span><span>Weekly Vocabulary Target: <strong>' + vocabDone + ' / ' + st.weeklyGoals.wordsTarget + '</strong></span></div>' +
        '      <div class="mini-stat-box"><span>🗣️</span><span>Weekly Speaking Drills: <strong>' + speakDone + ' / ' + st.weeklyGoals.speakingTarget + '</strong></span></div>' +
        '    </div>' +
        '    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">' +
        '      <button type="button" id="cm-dash-plan" class="btn btn-sm btn-secondary">+ Add 15m Daily Practice to Study Planner</button>' +
        '      <a class="btn btn-sm btn-outline" href="' + CP.router.url('pages/study-planner.html') + '">Open Study Planner</a>' +
        '    </div>' +
        '  </div>' +
        '</section>';

      var planBtn = global.document.getElementById('cm-dash-plan');
      if (planBtn) {
        planBtn.addEventListener('click', function () {
          CM.storage.scheduleInPlanner('Daily 15-min Spoken & Vocabulary Drill', 15);
        });
      }
    }

    render();
    global.addEventListener('cp:language-changed', render);
  }

  CM.ready = ready;
  CM.pick = pick;
  CM.esc = esc;
  CM.renderSubnav = renderSubnav;
  CM.initDashboard = initDashboard;
})(window);
