/* CareerPath AI Syllabus - Chapter & Unit Manager */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});
  var SY = (CP.syllabus = CP.syllabus || {});

  SY.chapters = {
    getAll: function () { return SY.store.chapters.slice(); },
    getById: function (id) { return SY.store.chapters.find(function (c) { return c.id === id; }) || null; },
    getBySubject: function (subjectId) {
      return SY.store.chapters.filter(function (c) { return c.subjectId === subjectId; });
    },
    add: function (ch) {
      var ov = SY.getOverlay();
      ov.chapters.push(ch);
      SY.saveOverlay(ov);
      SY.reload();
      return ch;
    }
  };
})(window);
