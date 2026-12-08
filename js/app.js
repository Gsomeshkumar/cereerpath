/* CareerPath AI - Shared Application Shell, Dark-Indigo Sidebar, Topbar & Modals */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});
  var THEME_KEY = 'cp_theme_v1';

  var SIDEBAR_GROUPS = [
    {
      label: { en: 'Learn & Syllabus', te: 'సిలబస్ & అభ్యాసం' },
      items: [
        { page: 'index.html', path: 'index.html', key: 'nav.home', icon: '🏠' },
        { page: 'index.html#syllabus', path: 'syllabus/index.html', key: 'nav.allSyllabus', labelFallback: 'All India Syllabus', icon: '📑' },
        { page: 'books-library.html', path: 'pages/books-library.html', key: 'nav.booksLibrary', labelFallback: 'All Books Library', icon: '📚' }
      ]
    },
    {
      label: { en: 'Practice & Exams', te: 'సాధన & పరీక్షలు' },
      items: [
        { page: 'question-bank.html', path: 'pages/question-bank.html', key: 'nav.questionBank', icon: '❓' },
        { page: 'practice.html', path: 'pages/practice.html', key: 'nav.practice', icon: '🎯' },
        { page: 'mock-test.html', path: 'pages/mock-test.html', key: 'nav.mockTest', icon: '🏆' },
        { page: 'competitive-exams.html', path: 'pages/competitive-exams.html', key: 'nav.exams', icon: '⭐' },
        { page: 'exam-syllabus.html', path: 'pages/exam-syllabus.html', key: 'nav.examSyllabus', icon: '📑' },
        { page: 'daily-newspaper.html', path: 'pages/daily-newspaper.html', key: 'nav.dailyNewspaper', icon: '🗞️' },
        { page: 'current-affairs.html', path: 'pages/current-affairs.html', key: 'nav.currentAffairs', icon: '📰' },
        { page: 'job-notifications.html', path: 'pages/job-notifications.html', key: 'nav.jobNotifications', icon: '📢' }
      ]
    },
    {
      label: { en: 'My Workspace', te: 'నా స్టడీ స్పేస్' },
      items: [
        { page: 'smart-learning.html', path: 'nextgen/smart-learning.html', key: 'nav.smartLearning', labelFallback: 'Smart Learning Hub', icon: '🧠' },
        { page: 'testing-centre.html', path: 'nextgen/testing-centre.html', key: 'nav.testingCentre', labelFallback: 'Testing Centre', icon: '📝' },
        { page: 'playground.html', path: 'nextgen/playground.html', key: 'nav.playground', labelFallback: 'Knowledge Playground', icon: '🔬' },
        { page: 'challenge-arena.html', path: 'nextgen/challenge-arena.html', key: 'nav.arena', labelFallback: 'Challenge Arena', icon: '🏆' },
        { page: 'revision.html', path: 'pages/revision.html', key: 'nav.revision', icon: '⚡' },
        { page: 'study-planner.html', path: 'pages/study-planner.html', key: 'nav.planner', icon: '📅' }
      ]
    },
    {
      label: { en: 'Career & Skills', te: 'కెరీర్ & నైపుణ్యాలు' },
      items: [
        { page: 'what-next-home.html', path: 'pages/what-next/what-next-home.html', key: 'nav.whatNext', icon: '🚀' },
        { page: 'communication-home.html', path: 'communication/communication-home.html', key: 'nav.commAcademy', labelFallback: 'Communication Academy', icon: '🎙️' },
        { page: 'daily-challenges.html', path: 'communication/daily-challenges.html', key: 'nav.commChallenges', labelFallback: 'Daily Challenges', icon: '🔥' },
        { page: 'mock-interview.html', path: 'pages/mock-interview.html', key: 'nav.mockInterview', icon: '🎤' },
        { page: 'career-prep.html', path: 'pages/career-prep.html', key: 'nav.career', icon: '💼' },
        { page: 'coding-skills.html', path: 'pages/coding-skills.html', key: 'nav.coding', icon: '💻' }
      ]
    },
    {
      label: { en: 'Resources & Community', te: 'వనరులు & కమ్యూనిటీ' },
      items: [
        { page: 'resource-library.html', path: 'pages/resource-library.html', key: 'nav.resources', icon: '📂' },
        { page: 'doubt-solver.html', path: 'pages/doubt-solver.html', key: 'nav.doubtSolver', icon: '💡' },
        { page: 'study-groups.html', path: 'pages/study-groups.html', key: 'nav.studyGroups', icon: '👥' },
        { page: 'scholarships-colleges.html', path: 'pages/scholarships-colleges.html', key: 'nav.scholarships', icon: '🏫' }
      ]
    },
    {
      label: { en: 'Content & Coverage', te: 'కంటెంట్ & కవరేజ్' },
      items: [
        { page: 'admin.html', path: 'pages/admin.html', key: 'nav.admin', icon: '🛠️' }
      ]
    },
    {
      label: { en: 'Account & Analytics', te: 'ఖాతా & పురోగతి' },
      items: [
        { page: 'dashboard.html', path: 'pages/dashboard.html', key: 'nav.dashboard', icon: '📊' },
        { page: 'profile.html', path: 'pages/profile.html', key: 'nav.profile', icon: '👤' },
        { page: 'progress.html', path: 'pages/progress.html', key: 'nav.progress', icon: '📈' }
      ]
    }
  ];

  function getTheme() {
    var t = CP.storage.getItem(THEME_KEY, 'light');
    return t === 'dark' ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    var next = theme === 'dark' ? 'dark' : 'light';
    CP.storage.setItem(THEME_KEY, next);
    if (global.document && global.document.documentElement) {
      global.document.documentElement.setAttribute('data-theme', next);
    }
    return next;
  }

  function toggleTheme() {
    var next = applyTheme(getTheme() === 'dark' ? 'light' : 'dark');
    renderTopbar();
    return next;
  }

  function renderTopbar() {
    var topbar = global.document.getElementById('cp-topbar');
    if (!topbar) return;
    var currentPage = CP.router.getCurrentPage();
    var user = CP.auth && CP.auth.getCurrentUser ? CP.auth.getCurrentUser() : null;
    var lang = CP.lang.getLanguage();
    var theme = getTheme();
    var act = CP.storage.getActivity();
    var today = CP.storage.todayStr();
    var dueCount = (act.plannerTasks || []).filter(function (t) { return !t.completed && t.date <= today; }).length;
    var esc = CP.storage.escapeHtml;

    var avatarChip = (user && CP.auth && CP.auth.getUserAvatarHtml)
      ? CP.auth.getUserAvatarHtml(user, 22)
      : '👤';

    var profileMenuHtml =
      '<div class="topbar-profile-wrap">' +
      '  <button type="button" id="cp-profile-btn" class="btn btn-sm ' + (user ? 'btn-outline' : 'btn-secondary') + '" style="border-radius:999px;display:inline-flex;align-items:center;gap:6px;padding:4px 10px 4px 5px;">' + avatarChip + ' <span>' + (user ? esc(user.fullName.split(' ')[0]) : 'Account') + ' ▾</span></button>' +
      '  <div id="cp-profile-dd" class="cp-profile-dropdown" role="menu">' +
      '    <a href="' + CP.router.url('syllabus/syllabus-bookmarks.html') + '">🔖 My Bookmarks</a>' +
      (user
        ? '    <a href="' + CP.router.url('pages/profile.html') + '">👤 My Profile (' + esc(user.fullName) + ')</a>' +
          '    <button type="button" id="cp-logout-dd">🚪 Logout</button>'
        : '    <a href="' + CP.router.url('auth/login.html') + '">🔑 Login</a>' +
          '    <a href="' + CP.router.url('auth/register.html') + '">✨ Register</a>') +
      '  </div>' +
      '</div>';

    topbar.className = 'app-topbar';
    topbar.innerHTML =
      '<div class="topbar-row-main">' +
      '  <div class="topbar-left">' +
      '    <button type="button" class="topbar-menu-btn" id="cp-menu-toggle" aria-label="Toggle navigation menu">☰</button>' +
      '  </div>' +
      '  <div class="topbar-actions">' +
      '    <button type="button" class="icon-circle-btn" id="cp-bell-btn" aria-label="In-App Reminders" title="Study Reminders">' +
      '      🔔' + (dueCount ? '<span class="notif-dot">' + dueCount + '</span>' : '') +
      '    </button>' +
      '    <button type="button" class="icon-circle-btn" id="cp-theme-toggle" aria-label="Toggle Light/Dark Mode" title="Toggle Light/Dark Mode">' +
      (theme === 'dark' ? '☀️' : '🌙') +
      '    </button>' +
      '    <div class="lang-switcher" role="group" aria-label="Language Switcher">' +
      '      <button type="button" class="lang-btn ' + (lang === 'en' ? 'active' : '') + '" data-lang="en">EN</button>' +
      '      <button type="button" class="lang-btn ' + (lang === 'te' ? 'active' : '') + '" data-lang="te">తెలుగు</button>' +
      '    </div>' +
      profileMenuHtml +
      '  </div>' +
      '</div>';

    topbar.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        CP.lang.setLanguage(btn.getAttribute('data-lang'));
        renderSidebar();
      });
    });

    var menuBtn = global.document.getElementById('cp-menu-toggle');
    if (menuBtn) menuBtn.addEventListener('click', toggleSidebar);

    var themeBtn = global.document.getElementById('cp-theme-toggle');
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

    var bellBtn = global.document.getElementById('cp-bell-btn');
    if (bellBtn) {
      bellBtn.addEventListener('click', function () {
        var tasks = (CP.storage.getActivity().plannerTasks || []).filter(function (t) { return !t.completed; });
        openModal({
          title: 'In-App Study Reminders',
          bodyHtml: tasks.length
            ? '<p class="card-muted">Pending tasks in your LocalStorage Study Planner:</p><ul style="padding-left:18px;">' +
              tasks.slice(0, 6).map(function (t) { return '<li><strong>' + esc(t.title) + '</strong> (' + esc(t.date) + ')</li>'; }).join('') +
              '</ul>'
            : '<p class="card-muted">No pending tasks scheduled. Add study blocks in the Study Planner!</p>',
          actions: [
            { label: 'Open Study Planner', cls: 'btn-primary', onClick: function () { closeModal(); CP.router.navigate('pages/study-planner.html'); } },
            { label: 'Close', cls: 'btn-outline', onClick: closeModal }
          ]
        });
      });
    }

    var profBtn = global.document.getElementById('cp-profile-btn');
    var profDd = global.document.getElementById('cp-profile-dd');

    if (profBtn && profDd) {
      profBtn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        profDd.classList.toggle('open');
      });
    }
    var logoutDd = global.document.getElementById('cp-logout-dd');
    if (logoutDd && CP.auth && CP.auth.logout) {
      logoutDd.addEventListener('click', function () {
        CP.auth.logout(true);
      });
    }
    global.document.addEventListener('click', function (ev) {
      if (profDd && profBtn && !profDd.contains(ev.target) && !profBtn.contains(ev.target)) profDd.classList.remove('open');
    });
  }

  function renderSidebar() {
    var sidebar = global.document.getElementById('cp-sidebar');
    if (!sidebar) return;
    var currentPage = CP.router.getCurrentPage();

    sidebar.className = 'app-sidebar';
    sidebar.setAttribute('aria-label', 'Sidebar Navigation');

    var brandHtml =
      '<a class="sidebar-brand" href="' + CP.router.url('index.html') + '">' +
      '  <span class="sidebar-brand-icon" aria-hidden="true">📖</span>' +
      '  <span>' +
      '    <span class="sidebar-brand-title" style="display:block;">Career Path</span>' +
      '    <span class="sidebar-brand-sub">Build Your Dream Career.</span>' +
      '  </span>' +
      '</a>';

    var groupsHtml = SIDEBAR_GROUPS.map(function (group) {
      var links = group.items
        .map(function (item) {
          var active = currentPage === item.page ? ' active' : '';
          return (
            '<a class="sidebar-link' + active + '" href="' + CP.router.url(item.path) + '">' +
            '  <span class="sidebar-icon" aria-hidden="true">' + item.icon + '</span>' +
            '  <span data-i18n="' + item.key + '">' + (CP.lang.t(item.key) !== item.key ? CP.lang.t(item.key) : (item.labelFallback || item.key)) + '</span>' +
            '</a>'
          );
        })
        .join('');
      return (
        '<div>' +
        '  <div class="sidebar-group-label">' + CP.storage.escapeHtml(CP.lang.pick(group.label)) + '</div>' +
        '  <nav class="sidebar-nav">' + links + '</nav>' +
        '</div>'
      );
    }).join('');

    var promoHtml =
      '<div class="sidebar-demo-box">' +
      '  <div style="font-size:1.5rem;">🏆</div>' +
      '  <strong>Your Learning Journey Awaits!</strong>' +
      '  <a class="btn btn-sm btn-secondary" style="width:100%;border-radius:999px;" href="' + CP.router.url('pages/practice.html') + '">Start Now →</a>' +
      '</div>';

    sidebar.innerHTML = brandHtml + groupsHtml + promoHtml;
  }

  function renderFooter() {
    var footer = global.document.getElementById('cp-footer');
    if (!footer) return;
    footer.className = 'app-footer';
    footer.innerHTML =
      '<div class="footer-grid">' +
      '  <div>' +
      '    <h4>Career Path</h4>' +
      '    <p style="font-size:0.86rem;opacity:0.86;" data-i18n="footer.about">' + CP.lang.t('footer.about') + '</p>' +
      '    <p style="font-size:0.78rem;opacity:0.7;" data-i18n="footer.disclaimer">' + CP.lang.t('footer.disclaimer') + '</p>' +
      '  </div>' +
      '  <div>' +
      '    <h4>Syllabus &amp; AI</h4>' +
      '    <ul class="footer-links">' +
      '      <li><a href="' + CP.router.url('syllabus/index.html') + '">All India Syllabus Hub</a></li>' +
      '      <li><a href="' + CP.router.url('pages/books-library.html') + '">All Books Library</a></li>' +
      '      <li><a href="' + CP.router.url('syllabus/index.html#sy-books-section') + '">Classes 1–12 Textbooks</a></li>' +
      '      <li><a href="' + CP.router.url('pages/question-bank.html') + '">Bilingual Question Bank</a></li>' +
      '      <li><a href="' + CP.router.url('ai/ai-hub.html') + '">AI Studio &amp; Settings</a></li>' +
      '    </ul>' +
      '  </div>' +
      '  <div>' +
      '    <h4>Exam Preparation</h4>' +
      '    <ul class="footer-links">' +
      '      <li><a href="' + CP.router.url('pages/competitive-exams.html') + '">National &amp; State Exams</a></li>' +
      '      <li><a href="' + CP.router.url('pages/exam-syllabus.html') + '">Exam Syllabus Tracker</a></li>' +
      '      <li><a href="' + CP.router.url('pages/daily-newspaper.html') + '">Daily Newspaper &amp; Current Affairs</a></li>' +
      '      <li><a href="' + CP.router.url('pages/mock-test.html') + '">Timed Mock Test Engine</a></li>' +
      '    </ul>' +
      '  </div>' +
      '  <div>' +
      '    <h4>Career, Skills &amp; Space</h4>' +
      '    <ul class="footer-links">' +
      '      <li><a href="' + CP.router.url('pages/dashboard.html') + '">Student Dashboard</a></li>' +
      '      <li><a href="' + CP.router.url('pages/what-next/what-next-home.html') + '">What Next? Education to Career</a></li>' +
      '      <li><a href="' + CP.router.url('pages/mock-interview.html') + '">Mock Interview &amp; Career Hub</a></li>' +
      '      <li><a href="' + CP.router.url('communication/communication-home.html') + '">Communication Academy</a></li>' +
      '      <li><a href="' + CP.router.url('pages/coding-skills.html') + '">Coding &amp; Tech Skills</a></li>' +
      '      <li><a href="' + CP.router.url('pages/scholarships-colleges.html') + '">Scholarships, Colleges &amp; Groups</a></li>' +
      '      <li><a href="' + CP.router.url('pages/admin.html') + '">Coverage &amp; Admin Tracker</a></li>' +
      '    </ul>' +
      '  </div>' +
      '</div>' +
      '<div class="footer-bottom">' +
      '  <span>Career Path — Build Your Dream Career.</span>' +
      '  <span>Frontend Demo (HTML5 / CSS3 / Vanilla JS / LocalStorage)</span>' +
      '</div>';
  }

  function ensureOverlays() {
    if (!global.document.getElementById('cp-sidebar-backdrop')) {
      var bd = global.document.createElement('div');
      bd.id = 'cp-sidebar-backdrop';
      bd.className = 'sidebar-backdrop';
      bd.addEventListener('click', closeSidebar);
      global.document.body.appendChild(bd);
    }
    if (!global.document.getElementById('cp-toast-container')) {
      var tc = global.document.createElement('div');
      tc.id = 'cp-toast-container';
      tc.className = 'toast-container';
      tc.setAttribute('aria-live', 'polite');
      global.document.body.appendChild(tc);
    }
    if (!global.document.getElementById('cp-modal-backdrop')) {
      var mb = global.document.createElement('div');
      mb.id = 'cp-modal-backdrop';
      mb.className = 'modal-backdrop';
      mb.innerHTML =
        '<div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="cp-modal-title">' +
        '  <div class="modal-header">' +
        '    <h3 id="cp-modal-title" style="margin:0">Notice</h3>' +
        '    <button type="button" class="btn btn-sm btn-ghost" id="cp-modal-close" aria-label="Close modal">✕</button>' +
        '  </div>' +
        '  <div id="cp-modal-body"></div>' +
        '  <div class="modal-footer" id="cp-modal-footer"></div>' +
        '</div>';
      mb.addEventListener('click', function (e) {
        if (e.target === mb) closeModal();
      });
      global.document.body.appendChild(mb);
      global.document.getElementById('cp-modal-close').addEventListener('click', closeModal);
    }
  }

  function toggleSidebar() {
    var sb = global.document.getElementById('cp-sidebar');
    var bd = global.document.getElementById('cp-sidebar-backdrop');
    if (!sb) return;
    var open = sb.classList.toggle('open');
    if (bd) bd.classList.toggle('open', open);
  }

  function closeSidebar() {
    var sb = global.document.getElementById('cp-sidebar');
    var bd = global.document.getElementById('cp-sidebar-backdrop');
    if (sb) sb.classList.remove('open');
    if (bd) bd.classList.remove('open');
  }

  function toast(message, type) {
    ensureOverlays();
    var tc = global.document.getElementById('cp-toast-container');
    var el = global.document.createElement('div');
    el.className = 'toast ' + (type || 'info');
    el.innerHTML =
      '<span>' + CP.storage.escapeHtml(message) + '</span>' +
      '<button type="button" class="btn btn-sm btn-ghost" style="color:#fff;min-height:24px;padding:2px 6px" aria-label="Dismiss">✕</button>';
    el.querySelector('button').addEventListener('click', function () {
      el.remove();
    });
    tc.appendChild(el);
    setTimeout(function () {
      if (el.parentNode) el.remove();
    }, 3800);
  }

  function openModal(opts) {
    ensureOverlays();
    var mb = global.document.getElementById('cp-modal-backdrop');
    global.document.getElementById('cp-modal-title').textContent = opts.title || 'Details';
    global.document.getElementById('cp-modal-body').innerHTML = opts.bodyHtml || '';
    var footer = global.document.getElementById('cp-modal-footer');
    footer.innerHTML = '';
    (opts.actions || [{ label: 'Close', cls: 'btn-outline', onClick: closeModal }]).forEach(function (act) {
      var btn = global.document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn ' + (act.cls || 'btn-primary');
      btn.textContent = act.label;
      btn.addEventListener('click', function () {
        if (act.onClick) act.onClick();
      });
      footer.appendChild(btn);
    });
    mb.classList.add('open');
  }

  function closeModal() {
    var mb = global.document.getElementById('cp-modal-backdrop');
    if (mb) mb.classList.remove('open');
  }

  var shortcutBound = false;
  function bindGlobalShortcuts() {
    if (shortcutBound) return;
    shortcutBound = true;
    global.document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        var inp = global.document.getElementById('cp-global-search-input');
        if (inp) {
          e.preventDefault();
          inp.focus();
        }
      }
    });
  }

  function ensureUniversalSearch() {
    if (CP.nextgen && CP.nextgen.search && CP.nextgen.search.enhanceTopbarSearch) {
      CP.nextgen.search.enhanceTopbarSearch();
      return;
    }
    var src = CP.router && CP.router.url ? CP.router.url('js/nextgen/universal-search.js') : 'js/nextgen/universal-search.js';
    if (global.document.querySelector('script[data-univsearch]')) return;
    var s = global.document.createElement('script');
    s.src = src;
    s.defer = true;
    s.setAttribute('data-univsearch', '1');
    s.onload = function () {
      if (CP.nextgen && CP.nextgen.search && CP.nextgen.search.enhanceTopbarSearch) {
        CP.nextgen.search.enhanceTopbarSearch();
      }
    };
    global.document.head.appendChild(s);
  }

  function ensurePremiumEffects() {
    if (CP.effects && CP.effects.init) {
      CP.effects.init();
      return;
    }
    var src = CP.router && CP.router.url ? CP.router.url('js/premium-effects.js') : 'js/premium-effects.js';
    if (global.document.querySelector('script[data-premeff]')) return;
    var s = global.document.createElement('script');
    s.src = src;
    s.defer = true;
    s.setAttribute('data-premeff', '1');
    global.document.head.appendChild(s);
  }

  function ensureAiAssistant() {
    var cssUrl = CP.router && CP.router.url ? CP.router.url('css/ai-suite.css') : 'css/ai-suite.css';
    if (!global.document.querySelector('link[href*="ai-suite.css"]')) {
      var lk = global.document.createElement('link');
      lk.rel = 'stylesheet';
      lk.href = cssUrl;
      global.document.head.appendChild(lk);
    }
    if (CP.ai && CP.ai.mountFloatingAssistant) {
      CP.ai.mountFloatingAssistant();
      return;
    }
    if (global.document.querySelector('script[data-aicore]')) return;
    var s = global.document.createElement('script');
    s.src = CP.router && CP.router.url ? CP.router.url('js/ai-core.js') : 'js/ai-core.js';
    s.defer = true;
    s.setAttribute('data-aicore', '1');
    s.onload = function () {
      if (CP.ai && CP.ai.mountFloatingAssistant) CP.ai.mountFloatingAssistant();
    };
    global.document.head.appendChild(s);
  }

  function ensureEdu3DBackground() {
    ensureUniversalSearch();
    ensurePremiumEffects();
    ensureAiAssistant();
    if (CP.edu3d && typeof CP.edu3d.init === 'function') {
      CP.edu3d.init();
      return;
    }
    var src = CP.router && CP.router.url ? CP.router.url('js/edu-3d-bg.js') : 'js/edu-3d-bg.js';
    if (global.document.querySelector('script[data-edu3d]')) return;
    var s = global.document.createElement('script');
    s.src = src;
    s.defer = true;
    s.setAttribute('data-edu3d', '1');
    s.onload = function () {
      if (CP.edu3d && typeof CP.edu3d.init === 'function') CP.edu3d.init();
    };
    global.document.head.appendChild(s);
  }

  var initPromise = null;
  function ready(cb) {
    if (!initPromise) {
      initPromise = new Promise(function (resolve) {
        function start() {
          if (CP.session && CP.session.enforceFirstEntry) {
            CP.session.enforceFirstEntry();
            if (!CP.session.isAuthRoute() && !CP.session.isAuthenticated()) return;
          }
          applyTheme(getTheme());
          CP.data.init().then(function () {
            ensureOverlays();
            renderTopbar();
            renderSidebar();
            renderFooter();
            bindGlobalShortcuts();
            CP.lang.applyTranslations();
            ensureEdu3DBackground();
            resolve();
          });
        }
        if (global.document.readyState === 'loading') {
          global.document.addEventListener('DOMContentLoaded', start);
        } else {
          start();
        }
      });
    }
    return initPromise.then(function () {
      var res = typeof cb === 'function' ? cb() : undefined;
      if (CP.edu3d && typeof CP.edu3d.refreshSections === 'function') {
        CP.edu3d.refreshSections();
      }
      return res;
    });
  }

  CP.ui = {
    toast: toast,
    openModal: openModal,
    closeModal: closeModal,
    renderTopbar: renderTopbar,
    renderSidebar: renderSidebar,
    toggleSidebar: toggleSidebar,
    toggleTheme: toggleTheme,
    ready: ready
  };
})(window);
