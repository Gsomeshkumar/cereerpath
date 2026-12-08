/* CareerPath AI Syllabus - Real Activity Progress, Notes, Revision & Recently Viewed Tracker */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});
  var SY = (CP.syllabus = CP.syllabus || {});
  var PROG_KEY = 'cp_syllabus_progress_v1';

  function load() {
    return CP.storage.getItem(PROG_KEY, {
      completedTopics: [],
      revisionTopics: [],
      notes: {},
      recent: [],
      lastStudied: null
    });
  }

  function save(st) {
    CP.storage.setItem(PROG_KEY, st);
  }

  SY.progress = {
    getState: load,

    isCompleted: function (id) {
      return load().completedTopics.indexOf(id) !== -1;
    },

    isRevision: function (id) {
      return load().revisionTopics.indexOf(id) !== -1;
    },

    toggleCompleted: function (id) {
      var st = load();
      var idx = st.completedTopics.indexOf(id);
      if (idx === -1) st.completedTopics.push(id);
      else st.completedTopics.splice(idx, 1);
      st.lastStudied = CP.storage.todayStr();
      save(st);
      return idx === -1;
    },

    toggleRevision: function (id) {
      var st = load();
      var idx = st.revisionTopics.indexOf(id);
      if (idx === -1) st.revisionTopics.push(id);
      else st.revisionTopics.splice(idx, 1);
      save(st);
      return idx === -1;
    },

    saveNote: function (targetId, text) {
      var st = load();
      st.notes[targetId] = text;
      st.lastStudied = CP.storage.todayStr();
      save(st);
    },

    getNote: function (targetId) {
      return load().notes[targetId] || '';
    },

    recordRecent: function (title, href) {
      var st = load();
      st.recent = [{ title: title, href: href, at: CP.storage.todayStr() }]
        .concat(st.recent.filter(function (r) { return r.title !== title; }))
        .slice(0, 10);
      st.lastStudied = CP.storage.todayStr();
      save(st);
    },

    scheduleRevision: function (title) {
      var act = CP.storage.getActivity();
      act.plannerTasks = act.plannerTasks || [];
      act.plannerTasks.unshift({
        id: 'sy-task-' + Date.now(),
        title: 'Syllabus Revision: ' + title,
        classLabel: 'All Syllabus',
        subjectName: title,
        chapterTitle: title,
        topicTitle: 'Revision Block',
        date: CP.storage.todayStr(),
        startTime: '17:30',
        durationMins: 30,
        priority: 'Medium',
        completed: false,
        createdAt: new Date().toISOString()
      });
      CP.storage.setItem('cp_activity_v1', act);
      if (CP.ui && CP.ui.toast) CP.ui.toast('Added "' + title + '" to Study Planner!', 'success');
    },

    getAnalytics: function () {
      var st = load();
      var allTopics = SY.topics.getAll();
      var verifiedTopics = allTopics.filter(function (t) { return t.verificationStatus === 'verified'; });
      var allUnits = SY.chapters.getAll();
      var verifiedUnits = allUnits.filter(function (u) { return u.verificationStatus === 'verified'; });
      var allSubs = SY.subjects.getAll();

      var doneCount = verifiedTopics.filter(function (t) { return st.completedTopics.indexOf(t.id) !== -1; }).length;
      var overallPct = verifiedTopics.length ? Math.round((doneCount / verifiedTopics.length) * 100) : 0;

      return {
        totalSubjects: allSubs.length,
        totalVerifiedUnits: verifiedUnits.length,
        totalVerifiedTopics: verifiedTopics.length,
        completedCount: st.completedTopics.length,
        pendingTopicsCount: Math.max(0, verifiedTopics.length - doneCount),
        revisionCount: st.revisionTopics.length,
        overallPct: overallPct,
        lastStudied: st.lastStudied || 'Not started yet',
        notesCount: Object.keys(st.notes || {}).length,
        recent: st.recent || []
      };
    }
  };
})(window);
