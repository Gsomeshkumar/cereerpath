/* CareerPath AI Syllabus System - Core Data Loader, Overlay & Shared Navigation */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});
  var SY = (CP.syllabus = CP.syllabus || {});
  var OVERLAY_KEY = 'cp_syllabus_overlay_v1';

  var store = {
    loaded: false,
    boards: [],
    classes: [],
    courses: [],
    subjects: [],
    semesters: [],
    chapters: [],
    topics: [],
    competitiveExams: [],
    sources: []
  };
  var loadPromise = null;

  function getOverlay() {
    return CP.storage.getItem(OVERLAY_KEY, {
      boards: [], classes: [], courses: [], subjects: [], semesters: [],
      chapters: [], topics: [], competitiveExams: [], sources: [],
      edited: {}, verifiedOverrides: {}
    });
  }

  function saveOverlay(ov) {
    CP.storage.setItem(OVERLAY_KEY, ov);
  }

  function merge(base, extra, ov) {
    var map = {};
    var out = [];
    (base || []).concat(extra || []).forEach(function (item) {
      if (!item || !item.id) return;
      var copy = Object.assign({}, item);
      if (ov && ov.edited && ov.edited[item.id]) Object.assign(copy, ov.edited[item.id]);
      if (ov && ov.verifiedOverrides && ov.verifiedOverrides[item.id]) copy.verificationStatus = ov.verifiedOverrides[item.id];
      if (!map[item.id]) { map[item.id] = copy; out.push(copy); }
      else { Object.assign(map[item.id], copy); }
    });
    return out;
  }

  function applyOverlay(raw) {
    var ov = getOverlay();
    store.boards = merge(raw.boards, ov.boards, ov);
    store.classes = merge(raw.classes, ov.classes, ov);
    store.courses = merge(raw.courses, ov.courses, ov);
    store.subjects = merge(raw.subjects, ov.subjects, ov);
    store.semesters = merge(raw.semesters, ov.semesters, ov);
    store.chapters = merge(raw.chapters, ov.chapters, ov);
    store.topics = merge(raw.topics, ov.topics, ov);
    store.competitiveExams = merge(raw.competitiveExams, ov.competitiveExams, ov);
    store.sources = merge(raw.sources, ov.sources, ov);
    store.loaded = true;
  }

  function fetchJson(file) {
    var base = CP.router ? CP.router.getBasePath() : '../';
    return fetch(base + 'data/syllabus/' + file).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status + ' for ' + file);
      return r.json();
    });
  }

  function initData() {
    if (loadPromise) return loadPromise;
    loadPromise = Promise.all([
      fetchJson('boards.json'),
      fetchJson('classes.json'),
      fetchJson('courses.json'),
      fetchJson('subjects.json'),
      fetchJson('semesters.json'),
      fetchJson('chapters.json'),
      fetchJson('topics.json'),
      fetchJson('competitiveExams.json'),
      fetchJson('syllabusSources.json')
    ]).then(function (res) {
      var raw = {
        boards: res[0], classes: res[1], courses: res[2], subjects: res[3],
        semesters: res[4], chapters: res[5], topics: res[6],
        competitiveExams: res[7], sources: res[8]
      };
      store._raw = raw;
      applyOverlay(raw);
      return store;
    });
    return loadPromise;
  }

  function reload() {
    if (store._raw) applyOverlay(store._raw);
  }

  function renderSubnav() {
    // Subnav bar intentionally omitted so syllabus navigation stays clean and non-repetitive.
  }

  function ready(cb) {
    return CP.ui.ready(function () {
      return initData().then(function () {
        if (typeof cb === 'function') return cb();
      });
    });
  }

  SY.store = store;
  SY.ready = ready;
  SY.getOverlay = getOverlay;
  SY.saveOverlay = saveOverlay;
  SY.reload = reload;
  SY.renderSubnav = renderSubnav;
  SY.esc = function (s) { return CP.storage.escapeHtml(s == null ? '' : String(s)); };
})(window);
