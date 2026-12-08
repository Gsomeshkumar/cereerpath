/* CareerPath AI Syllabus - Boards, Universities & Authorities Manager */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});
  var SY = (CP.syllabus = CP.syllabus || {});

  SY.boards = {
    getAll: function () { return SY.store.boards.slice(); },
    getById: function (id) { return SY.store.boards.find(function (b) { return b.id === id; }) || null; },
    getByScope: function (scope) { return SY.store.boards.filter(function (b) { return !scope || scope === 'all' || b.scope === scope; }); },
    getSources: function () { return SY.store.sources.slice(); },
    getSourceById: function (id) { return SY.store.sources.find(function (s) { return s.id === id; }) || null; },
    add: function (board) {
      var ov = SY.getOverlay();
      ov.boards.push(board);
      SY.saveOverlay(ov);
      SY.reload();
      return board;
    }
  };
})(window);
