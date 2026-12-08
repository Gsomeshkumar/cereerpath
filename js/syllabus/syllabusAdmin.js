/* CareerPath AI Syllabus - Frontend Admin Syllabus Manager */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});
  var SY = (CP.syllabus = CP.syllabus || {});

  SY.admin = {
    setVerifiedStatus: function (id, status) {
      var ov = SY.getOverlay();
      ov.verifiedOverrides = ov.verifiedOverrides || {};
      ov.verifiedOverrides[id] = status === 'verified' ? 'verified' : 'pending';
      SY.saveOverlay(ov);
      SY.reload();
    },

    exportBundle: function () {
      return {
        exportedAt: new Date().toISOString(),
        boards: SY.store.boards,
        classes: SY.store.classes,
        courses: SY.store.courses,
        subjects: SY.store.subjects,
        semesters: SY.store.semesters,
        chapters: SY.store.chapters,
        topics: SY.store.topics,
        competitiveExams: SY.store.competitiveExams,
        sources: SY.store.sources
      };
    },

    importJson: function (payload) {
      if (!payload || typeof payload !== 'object') return { ok: false, message: 'Invalid JSON object.' };
      var ov = SY.getOverlay();
      var count = 0;
      ['boards', 'classes', 'courses', 'subjects', 'semesters', 'chapters', 'topics', 'competitiveExams', 'sources'].forEach(function (k) {
        if (Array.isArray(payload[k])) {
          ov[k] = (ov[k] || []).concat(payload[k].filter(function (x) { return x && x.id; }));
          count += payload[k].length;
        }
      });
      if (!count) return { ok: false, message: 'No valid syllabus arrays found.' };
      SY.saveOverlay(ov);
      SY.reload();
      return { ok: true, message: 'Imported ' + count + ' syllabus record(s) into LocalStorage overlay.' };
    },

    resetOverlay: function () {
      SY.saveOverlay({
        boards: [], classes: [], courses: [], subjects: [], semesters: [],
        chapters: [], topics: [], competitiveExams: [], sources: [],
        edited: {}, verifiedOverrides: {}
      });
      SY.reload();
    }
  };
})(window);
