/* CareerPath AI Syllabus - Syllabus Bookmarks Manager */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});
  var SY = (CP.syllabus = CP.syllabus || {});
  var BM_KEY = 'cp_syllabus_bookmarks_v1';

  function load() {
    return CP.storage.getItem(BM_KEY, []);
  }

  function save(list) {
    CP.storage.setItem(BM_KEY, list);
  }

  SY.bookmarks = {
    getAll: load,
    isSaved: function (id) {
      return load().some(function (b) { return b.id === id; });
    },
    toggle: function (item) {
      var list = load();
      var idx = list.findIndex(function (b) { return b.id === item.id; });
      var added = false;
      if (idx !== -1) {
        list.splice(idx, 1);
      } else {
        list.unshift({
          id: item.id,
          kind: item.kind || 'Syllabus',
          title: item.title,
          sub: item.sub || '',
          href: item.href || 'index.html',
          savedAt: CP.storage.todayStr()
        });
        added = true;
      }
      save(list);
      if (CP.ui && CP.ui.toast) {
        CP.ui.toast(added ? 'Syllabus bookmarked!' : 'Removed syllabus bookmark.', added ? 'success' : 'info');
      }
      return added;
    },
    remove: function (id) {
      save(load().filter(function (b) { return b.id !== id; }));
    }
  };
})(window);
