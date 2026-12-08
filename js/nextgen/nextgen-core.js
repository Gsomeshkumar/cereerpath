/* CareerPath AI Next-Gen Core - Activity Tracking, Real Weak Topics, Streak Calendar & Subnav */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});
  var NG = (CP.nextgen = CP.nextgen || {});
  var ACT_KEY = 'cp_ng_activity_v1';
  var CD_KEY = 'cp_ng_countdowns_v1';

  var cache = null;
  var loadPromise = null;

  function fetchJson(relPath) {
    var base = CP.router ? CP.router.getBasePath() : '../';
    return fetch(base + relPath).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    });
  }

  function loadAll() {
    if (loadPromise) return loadPromise;
    loadPromise = Promise.all([
      fetchJson('data/nextgen/playground.json'),
      fetchJson('data/nextgen/testing-aptitude.json'),
      fetchJson('data/syllabus/subjects.json').catch(function () { return []; }),
      fetchJson('data/syllabus/chapters.json').catch(function () { return []; }),
      fetchJson('data/syllabus/topics.json').catch(function () { return []; }),
      fetchJson('data/syllabus/courses.json').catch(function () { return []; }),
      fetchJson('data/questions.json').catch(function () { return []; })
    ]).then(function (res) {
      var palette = [
        ['#6D3DF5', '#3B1E8A'],
        ['#0F766E', '#134E4A'],
        ['#1D4ED8', '#1E3A8A'],
        ['#B45309', '#78350F'],
        ['#7C3AED', '#4C1D95']
      ];
      var books = (res[2] || []).map(function (s, idx) {
        var colors = palette[idx % palette.length];
        return {
          id: s.id,
          title: { en: s.name },
          level: s.level || 'syllabus',
          classId: s.classId || s.courseId || s.level || 'curriculum',
          medium: 'English / Bilingual Guide',
          editionYear: '2026 Syllabus',
          coverColors: colors,
          coverSymbol: '📘',
          verificationStatus: s.verificationStatus || 'verified',
          practiceTag: s.practiceTag || 'General Knowledge',
          description: { en: 'Structured syllabus reference volume for ' + s.name + ' covering official units, topics, learning objectives, and practice questions.' }
        };
      });
      cache = {
        playground: res[0],
        aptitude: res[1],
        books: books,
        subjects: res[2],
        chapters: res[3],
        topics: res[4],
        courses: res[5],
        questions: res[6]
      };
      return cache;
    });
    return loadPromise;
  }

  function getActivity() {
    return CP.storage.getItem(ACT_KEY, {
      lastContinued: null,
      recentViews: [],
      streakDates: [],
      goals: { dailyMins: 45, weeklyTests: 4, monthlyChapters: 12 }
    });
  }

  function saveActivity(st) {
    CP.storage.setItem(ACT_KEY, st);
  }

  function recordCurrentVisit() {
    var title = (global.document.title || 'CareerPath AI').replace('CareerPath AI | ', '');
    var path = global.location.pathname + global.location.search;
    if (!path || path.indexOf('login.html') !== -1) return;
    var st = getActivity();
    var today = CP.storage.todayStr();
    if (st.streakDates.indexOf(today) === -1) st.streakDates.push(today);
    var entry = { title: title, href: path, at: new Date().toISOString() };
    st.lastContinued = entry;
    st.recentViews = [entry].concat(st.recentViews.filter(function (v) { return v.title !== title; })).slice(0, 12);
    saveActivity(st);
  }

  function analyzeRealWeakTopics() {
    var act = CP.storage.getActivity();
    var attempts = act.attempts || [];
    if (!attempts.length) return [];
    var buckets = {};
    attempts.forEach(function (a) {
      var key = a.topicId || a.subjectId || 'General';
      if (!buckets[key]) buckets[key] = { key: key, total: 0, correct: 0 };
      buckets[key].total += 1;
      if (a.isCorrect) buckets[key].correct += 1;
    });
    return Object.keys(buckets).map(function (k) {
      var b = buckets[k];
      return { key: k, total: b.total, correct: b.correct, acc: Math.round((b.correct / b.total) * 100) };
    }).sort(function (a, b) { return a.acc - b.acc; });
  }

  function getCountdowns() {
    return CP.storage.getItem(CD_KEY, []);
  }

  function addCountdown(title, targetDate) {
    var list = getCountdowns();
    list.unshift({ id: 'cd-' + Date.now(), title: title, targetDate: targetDate });
    CP.storage.setItem(CD_KEY, list);
  }

  function removeCountdown(id) {
    CP.storage.setItem(CD_KEY, getCountdowns().filter(function (c) { return c.id !== id; }));
  }

  function renderSubnav() {
    // Subnav bar intentionally omitted so workspace navigation stays solely in the sidebar.
  }

  function ready(cb) {
    return CP.ui.ready(function () {
      recordCurrentVisit();
      return loadAll().then(function () {
        if (typeof cb === 'function') return cb();
      });
    });
  }

  NG.ready = ready;
  NG.getData = function () { return cache; };
  NG.getActivity = getActivity;
  NG.saveActivity = saveActivity;
  NG.analyzeRealWeakTopics = analyzeRealWeakTopics;
  NG.getCountdowns = getCountdowns;
  NG.addCountdown = addCountdown;
  NG.removeCountdown = removeCountdown;
  NG.renderSubnav = renderSubnav;
  NG.esc = function (s) { return CP.storage.escapeHtml(s == null ? '' : String(s)); };
})(window);
