/* CareerPath AI Syllabus - Subject Manager */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});
  var SY = (CP.syllabus = CP.syllabus || {});

  SY.subjects = {
    getAll: function () { return SY.store.subjects.slice(); },
    getById: function (id) { return SY.store.subjects.find(function (s) { return s.id === id; }) || null; },
    filter: function (opts) {
      opts = opts || {};
      var q = (opts.q || '').trim().toLowerCase();
      return SY.store.subjects.filter(function (s) {
        if (opts.level && opts.level !== 'all' && s.level !== opts.level) return false;
        if (opts.classId && opts.classId !== 'all' && s.classId !== opts.classId) return false;
        if (opts.courseId && opts.courseId !== 'all' && s.courseId !== opts.courseId) return false;
        if (opts.boardId && opts.boardId !== 'all' && s.boardId !== opts.boardId) return false;
        if (opts.semesterId && opts.semesterId !== 'all' && s.semesterId !== opts.semesterId) return false;
        if (opts.letter && opts.letter !== 'All' && (s.name || '').charAt(0).toUpperCase() !== opts.letter) return false;
        if (q && (s.name || '').toLowerCase().indexOf(q) === -1) return false;
        return true;
      });
    },
    add: function (sub) {
      var ov = SY.getOverlay();
      ov.subjects.push(sub);
      SY.saveOverlay(ov);
      SY.reload();
      return sub;
    }
  };
})(window);
