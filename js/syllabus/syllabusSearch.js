/* CareerPath AI Syllabus - Universal Syllabus Search & Alphabetical Explorer */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});
  var SY = (CP.syllabus = CP.syllabus || {});

  SY.search = {
    query: function (opts) {
      opts = opts || {};
      var q = (opts.q || '').trim().toLowerCase();
      var level = opts.level || 'all';
      var board = opts.boardId || 'all';
      var sem = opts.semesterId || 'all';
      var letter = opts.letter || 'All';

      var matchedCourses = SY.courses.getAll().filter(function (c) {
        if (level !== 'all' && c.level !== level) return false;
        if (board !== 'all' && c.boardId !== board) return false;
        if (q && (c.name + ' ' + (c.practicals || '')).toLowerCase().indexOf(q) === -1) return false;
        return !letter || letter === 'All' || c.name.charAt(0).toUpperCase() === letter;
      });

      var matchedSubjects = SY.subjects.filter({
        level: level,
        boardId: board,
        semesterId: sem,
        letter: letter,
        q: q
      });

      var matchedChapters = SY.chapters.getAll().filter(function (ch) {
        return !q || (ch.title + ' ' + (ch.objectives || '')).toLowerCase().indexOf(q) !== -1;
      });

      var matchedTopics = SY.topics.getAll().filter(function (tp) {
        return !q || (tp.title + ' ' + (tp.concepts || '') + ' ' + (tp.subtopics || []).join(' ')).toLowerCase().indexOf(q) !== -1;
      });

      var matchedExams = SY.exams.filter({ q: q });

      return {
        courses: matchedCourses,
        subjects: matchedSubjects,
        chapters: matchedChapters,
        topics: matchedTopics,
        exams: matchedExams
      };
    }
  };
})(window);
