/* Communication Academy - English Communication Training (14 Topics + Telugu Support) */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});
  var CM = (CP.commAcademy = CP.commAcademy || {});

  CM.initEnglishPage = function () {
    var root = global.document.getElementById('cm-english-root');
    if (!root) return;

    var activeLevel = 'All';
    var qStr = '';

    function render() {
      var d = CM.storage.getData();
      var list = d.lessons.englishTopics.filter(function (t) {
        if (activeLevel !== 'All' && t.level !== activeLevel) return false;
        if (qStr) {
          var hay = (t.title.en + ' ' + t.title.te + ' ' + t.summary.en).toLowerCase();
          if (hay.indexOf(qStr.toLowerCase()) === -1) return false;
        }
        return true;
      });

      root.innerHTML =
        '<div class="nc-filter-panel">' +
        '  <div style="display:flex;gap:6px;flex-wrap:wrap;">' +
        ['All', 'Beginner', 'Intermediate', 'Advanced'].map(function (lvl) {
          return '<button type="button" class="cm-pill' + (activeLevel === lvl ? ' active' : '') + '" data-lvl="' + lvl + '">' + lvl + '</button>';
        }).join('') +
        '  </div>' +
        '  <input id="eng-search" type="search" class="form-control" placeholder="Search 14 English topics..." value="' + CM.esc(qStr) + '">' +
        '</div>' +

        '<section class="card">' +
        '  <h2 class="card-title">Bilingual English ↔ Telugu Everyday Phrase Guide</h2>' +
        '  <div class="grid-3" style="margin-top:10px;">' +
        d.translations.phrasePairs.slice(0, 6).map(function (p) {
          return (
            '<div class="cm-bilingual-box">' +
            '  <span class="badge badge-purple">' + CM.esc(p.context) + '</span>' +
            '  <div style="margin-top:6px;"><strong>EN:</strong> ' + CM.esc(p.en) + '</div>' +
            '  <div><strong>TE:</strong> ' + CM.esc(p.te) + '</div>' +
            '  <button type="button" class="btn btn-sm btn-outline eng-say" data-say="' + CM.esc(p.en) + '" style="margin-top:6px;">🔊 Listen</button>' +
            '</div>'
          );
        }).join('') +
        '  </div>' +
        '</section>' +

        '<section class="grid-2">' +
        list.map(function (t) {
          var done = CM.storage.isComplete('english', t.id);
          return (
            '<article class="card">' +
            '  <div class="card-header"><span class="badge badge-purple">' + CM.esc(t.level) + '</span><span class="badge ' + (done ? 'badge-success' : 'badge-gold') + '">' + (done ? 'Completed ✓' : 'Lesson') + '</span></div>' +
            '  <h3 class="card-title">' + CM.esc(t.title.en) + '</h3>' +
            '  <div class="card-muted" style="font-size:0.84rem;margin-bottom:8px;">' + CM.esc(t.title.te) + '</div>' +
            '  <p style="font-size:0.88rem;margin:0 0 8px;">' + CM.esc(t.summary.en) + '</p>' +
            '  <div class="cm-bilingual-box" style="margin-bottom:10px;"><strong>Telugu Explanation:</strong> ' + CM.esc(t.summary.te) + '</div>' +
            (t.examples || []).map(function (ex) {
              return '<div class="notice-banner info" style="margin-bottom:10px;"><div><strong>Example:</strong> ' + CM.esc(ex.en) + '<br><strong>తెలుగు:</strong> ' + CM.esc(ex.te) + '</div></div>';
            }).join('') +
            '  <div style="display:flex;gap:8px;flex-wrap:wrap;">' +
            '    <button type="button" class="btn btn-sm btn-outline eng-say" data-say="' + CM.esc((t.examples && t.examples[0] && t.examples[0].en) || t.summary.en) + '">🔊 Hear Example</button>' +
            '    <button type="button" class="btn btn-sm ' + (done ? 'btn-outline' : 'btn-secondary') + ' eng-done" data-id="' + CM.esc(t.id) + '">' + (done ? 'Completed ✓' : 'Mark Complete') + '</button>' +
            '    <button type="button" class="btn btn-sm btn-outline eng-plan" data-title="' + CM.esc(t.title.en) + '">+ Planner</button>' +
            '  </div>' +
            '</article>'
          );
        }).join('') +
        '</section>';

      root.querySelectorAll('[data-lvl]').forEach(function (b) {
        b.addEventListener('click', function () { activeLevel = b.getAttribute('data-lvl'); render(); });
      });
      var sEl = global.document.getElementById('eng-search');
      if (sEl) {
        sEl.addEventListener('input', function () { qStr = sEl.value; render(); });
      }
      root.querySelectorAll('.eng-say').forEach(function (b) {
        b.addEventListener('click', function () { CM.speechTools.speak(b.getAttribute('data-say')); });
      });
      root.querySelectorAll('.eng-done').forEach(function (b) {
        b.addEventListener('click', function () {
          CM.storage.toggleComplete('english', b.getAttribute('data-id'));
          render();
        });
      });
      root.querySelectorAll('.eng-plan').forEach(function (b) {
        b.addEventListener('click', function () {
          CM.storage.scheduleInPlanner(b.getAttribute('data-title'), 20);
        });
      });
    }

    render();
    global.addEventListener('cp:language-changed', render);
  };
})(window);
