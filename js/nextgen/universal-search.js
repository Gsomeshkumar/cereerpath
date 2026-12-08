/* CareerPath AI - Universal 9-Domain Search (Books, Subjects, Chapters, Topics, Questions, Exams, Careers, Skills, Resources) */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});
  var NG = (CP.nextgen = CP.nextgen || {});
  var HIST_KEY = 'cp_ng_search_hist_v1';

  var CATEGORIES = ['All', 'Books', 'Subjects', 'Chapters', 'Topics', 'Questions', 'Exams', 'Careers', 'Skills', 'Resources'];

  var STATIC_CAREERS_SKILLS_RESOURCES = [
    { cat: 'Careers', title: 'What Next After 10th / SSC? (MPC, BiPC, MEC, CEC, Polytechnic, ITI)', href: 'pages/what-next/after-ssc.html' },
    { cat: 'Careers', title: 'What Next After Intermediate / Degree / PG / PhD?', href: 'pages/what-next/what-next-home.html' },
    { cat: 'Careers', title: 'Career Comparison Tool & Side-by-Side Matrix', href: 'pages/what-next/career-comparison.html' },
    { cat: 'Careers', title: 'Interactive Education Flowchart & Career Roadmap', href: 'pages/what-next/career-roadmap.html' },
    { cat: 'Careers', title: 'Government & Private IT Job Notifications Portal', href: 'pages/job-notifications.html' },
    { cat: 'Skills', title: 'Communication & Personality Development Academy (EN + Telugu)', href: 'communication/communication-home.html' },
    { cat: 'Skills', title: '17-Topic English Grammar & Vocabulary 3D Flashcards', href: 'communication/grammar.html' },
    { cat: 'Skills', title: 'Public Speaking, Group Discussion & Interview Prep', href: 'communication/interview-communication.html' },
    { cat: 'Skills', title: 'Coding & Technical Skills Roadmap', href: 'pages/coding-skills.html' },
    { cat: 'Resources', title: 'Daily Newspaper Digest & Competitive Current Affairs', href: 'pages/daily-newspaper.html' },
    { cat: 'Resources', title: 'All India Verified Syllabus & Exam Blueprint Hub', href: 'syllabus/index.html' },
    { cat: 'Resources', title: 'Interactive Science & Math Knowledge Playground', href: 'nextgen/playground.html' }
  ];

  var indexCache = null;
  var indexPromise = null;

  function fetchJson(rel) {
    var base = CP.router ? CP.router.getBasePath() : '';
    return fetch(base + rel).then(function (r) { return r.ok ? r.json() : []; }).catch(function () { return []; });
  }

  function buildIndex() {
    if (indexPromise) return indexPromise;
    indexPromise = Promise.all([
      fetchJson('data/syllabus/courses.json'),
      fetchJson('data/syllabus/subjects.json'),
      fetchJson('data/syllabus/chapters.json'),
      fetchJson('data/syllabus/topics.json'),
      fetchJson('data/questions.json'),
      fetchJson('data/nextgen/testing-aptitude.json')
    ]).then(function (res) {
      var items = [];
      (res[0] || []).forEach(function (cr) {
        items.push({ cat: 'Books', title: cr.name || cr.id, sub: (cr.level || '') + ' • ' + (cr.duration || ''), href: 'syllabus/index.html#sy-books-section' });
      });
      (res[1] || []).forEach(function (s) {
        items.push({ cat: 'Subjects', title: s.name || s.id, sub: (s.level || '') + ' • ' + (s.practiceTag || ''), href: 'syllabus/syllabus-details.html?subjectId=' + encodeURIComponent(s.id) });
      });
      (res[2] || []).forEach(function (c) {
        items.push({ cat: 'Chapters', title: 'Unit ' + (c.unitNumber || '') + ': ' + (c.title || c.id), sub: c.objectives || '', href: 'syllabus/syllabus-details.html?subjectId=' + encodeURIComponent(c.subjectId || '') });
      });
      (res[3] || []).forEach(function (t) {
        items.push({ cat: 'Topics', title: t.title || t.id, sub: (t.subtopics || []).join(', ') + ' ' + (t.concepts || '').slice(0, 80), href: 'pages/question-bank.html?q=' + encodeURIComponent(t.title || '') });
      });
      (res[4] || []).forEach(function (q) {
        items.push({ cat: 'Questions', title: (q.question && q.question.en) || (q.text && q.text.en) || q.id, sub: (q.type || 'MCQ') + ' • ' + (q.difficulty || 'Medium'), href: 'pages/question-bank.html?q=' + encodeURIComponent(q.id) });
      });
      (res[5] || []).forEach(function (q) {
        items.push({ cat: 'Questions', title: q.q, sub: q.category + ' • ' + q.difficulty, href: 'nextgen/testing-centre.html' });
      });
      if (CP.data && CP.data.getExams) {
        CP.data.getExams('all').forEach(function (ex) {
          items.push({ cat: 'Exams', title: (ex.name && ex.name.en) || ex.id, sub: ex.category || 'Competitive Exam', href: 'pages/exam-details.html?id=' + encodeURIComponent(ex.id) });
        });
      }
      STATIC_CAREERS_SKILLS_RESOURCES.forEach(function (x) {
        items.push({ cat: x.cat, title: x.title, sub: x.cat, href: x.href });
      });
      indexCache = items;
      return items;
    });
    return indexPromise;
  }

  function highlightMatch(text, q) {
    var esc = CP.storage.escapeHtml;
    var safe = esc(text || '');
    if (!q) return safe;
    var re = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig');
    return safe.replace(re, '<mark>$1</mark>');
  }

  function getHistory() {
    return CP.storage.getItem(HIST_KEY, []);
  }

  function pushHistory(term) {
    var t = (term || '').trim();
    if (!t) return;
    var list = [t].concat(getHistory().filter(function (x) { return x.toLowerCase() !== t.toLowerCase(); })).slice(0, 8);
    CP.storage.setItem(HIST_KEY, list);
  }

  function runQuery(qStr, catFilter) {
    var q = (qStr || '').trim().toLowerCase();
    return buildIndex().then(function (items) {
      if (!q) return [];
      return items.filter(function (it) {
        if (catFilter && catFilter !== 'All' && it.cat !== catFilter) return false;
        return (it.title + ' ' + it.sub + ' ' + it.cat).toLowerCase().indexOf(q) !== -1;
      });
    });
  }

  function enhanceTopbarSearch() {
    var form = global.document.getElementById('cp-global-search-form');
    var input = global.document.getElementById('cp-global-search-input');
    if (!form || !input || form.dataset.universalBound) return;
    form.dataset.universalBound = '1';

    var dd = global.document.createElement('div');
    dd.className = 'ng-search-dropdown';
    dd.id = 'ng-global-dd';
    form.appendChild(dd);

    var kbIndex = -1;

    function closeDd() {
      dd.classList.remove('open');
      kbIndex = -1;
    }

    function renderDd(term) {
      var q = (term || '').trim();
      if (!q) {
        var hist = getHistory();
        if (!hist.length) { closeDd(); return; }
        dd.innerHTML =
          '<div style="font-size:0.75rem;color:var(--cp-text-500);padding:4px 8px;">Recent Searches</div>' +
          hist.map(function (h) {
            return '<div class="ng-sd-row" data-hist="' + CP.storage.escapeHtml(h) + '"><span>🕒 ' + CP.storage.escapeHtml(h) + '</span><span class="badge badge-navy">History</span></div>';
          }).join('');
        dd.classList.add('open');
        dd.querySelectorAll('[data-hist]').forEach(function (row) {
          row.addEventListener('mousedown', function (ev) {
            ev.preventDefault();
            input.value = row.getAttribute('data-hist');
            renderDd(input.value);
          });
        });
        return;
      }

      runQuery(q, 'All').then(function (hits) {
        kbIndex = -1;
        var head = '<div style="display:flex;justify-content:space-between;align-items:center;padding:4px 8px 8px;border-bottom:1px solid var(--cp-border);margin-bottom:6px;font-size:0.78rem;"><strong>' + hits.length + ' Universal Matches</strong><a href="' + CP.router.url('nextgen/universal-search.html', { q: q }) + '">Full Search Page →</a></div>';
        if (!hits.length) {
          dd.innerHTML = head + '<div style="padding:10px;font-size:0.84rem;color:var(--cp-text-500);">No direct matches across 9 domains. Press Enter for full search.</div>';
        } else {
          dd.innerHTML = head + hits.slice(0, 9).map(function (h) {
            return (
              '<a class="ng-sd-row" href="' + CP.router.url(h.href) + '">' +
              '  <span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + highlightMatch(h.title, q) + '</span>' +
              '  <span class="badge badge-purple">' + CP.storage.escapeHtml(h.cat) + '</span>' +
              '</a>'
            );
          }).join('');
        }
        dd.classList.add('open');
      });
    }

    input.addEventListener('focus', function () { renderDd(input.value); });
    input.addEventListener('input', function () { renderDd(input.value); });
    input.addEventListener('keydown', function (e) {
      var rows = dd.querySelectorAll('.ng-sd-row');
      if (e.key === 'Escape') { closeDd(); return; }
      if (!rows.length) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        kbIndex = (kbIndex + 1) % rows.length;
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        kbIndex = (kbIndex - 1 + rows.length) % rows.length;
      } else if (e.key === 'Enter' && kbIndex >= 0) {
        e.preventDefault();
        rows[kbIndex].click();
        return;
      } else {
        return;
      }
      rows.forEach(function (r, idx) { r.classList.toggle('active-kb', idx === kbIndex); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = input.value.trim();
      if (!q) return;
      pushHistory(q);
      CP.router.navigate('nextgen/universal-search.html', { q: q });
    });

    global.document.addEventListener('click', function (e) {
      if (!form.contains(e.target)) closeDd();
    });
  }

  NG.search = {
    CATEGORIES: CATEGORIES,
    runQuery: runQuery,
    highlightMatch: highlightMatch,
    getHistory: getHistory,
    pushHistory: pushHistory,
    enhanceTopbarSearch: enhanceTopbarSearch
  };

  global.addEventListener('DOMContentLoaded', function () {
    if (CP.ui && CP.ui.ready) {
      CP.ui.ready(enhanceTopbarSearch);
    }
  });
})(window);
