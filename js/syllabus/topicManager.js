/* CareerPath AI Syllabus - Topic, Subtopic & Question Bank Cross-Link Manager */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});
  var SY = (CP.syllabus = CP.syllabus || {});

  SY.topics = {
    getAll: function () { return SY.store.topics.slice(); },
    getById: function (id) { return SY.store.topics.find(function (t) { return t.id === id; }) || null; },
    getByChapter: function (chapterId) { return SY.store.topics.filter(function (t) { return t.chapterId === chapterId; }); },
    getBySubject: function (subjectId) { return SY.store.topics.filter(function (t) { return t.subjectId === subjectId; }); },
    add: function (tp) {
      var ov = SY.getOverlay();
      ov.topics.push(tp);
      SY.saveOverlay(ov);
      SY.reload();
      return tp;
    }
  };
})(window);
