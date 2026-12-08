/* CareerPath AI Syllabus - Competitive Examination Syllabus Manager (8 Categories) */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});
  var SY = (CP.syllabus = CP.syllabus || {});

  var EXAM_CATEGORIES = [
    'All', 'Government', 'Banking', 'Railways', 'Defence',
    'Teaching', 'Medical', 'Engineering & Entrance', 'Other Examinations'
  ];

  SY.exams = {
    CATEGORIES: EXAM_CATEGORIES,
    getAll: function () { return SY.store.competitiveExams.slice(); },
    getById: function (id) { return SY.store.competitiveExams.find(function (e) { return e.id === id; }) || null; },
    filter: function (opts) {
      opts = opts || {};
      var q = (opts.q || '').trim().toLowerCase();
      return SY.store.competitiveExams.filter(function (ex) {
        if (opts.category && opts.category !== 'All' && ex.category !== opts.category) return false;
        if (q) {
          var hay = (ex.name + ' ' + ex.authority + ' ' + (ex.units || []).join(' ')).toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });
    },
    add: function (ex) {
      var ov = SY.getOverlay();
      ov.competitiveExams.push(ex);
      SY.saveOverlay(ov);
      SY.reload();
      return ex;
    }
  };
})(window);
