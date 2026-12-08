/* Communication Academy - Reading Skills & Speed WPM Practice */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});
  var CM = (CP.commAcademy = CP.commAcademy || {});

  CM.initReadingPage = function () {
    var root = global.document.getElementById('cm-reading-root');
    if (!root) return;

    var activeId = null;
    var startTs = null;
    var measuredWpm = null;
    var ansMap = {};

    function render() {
      var d = CM.storage.getData();
      var list = d.lessons.readingPassages;
      if (!activeId && list[0]) activeId = list[0].id;
      var cur = list.find(function (p) { return p.id === activeId; }) || list[0];
      var done = CM.storage.isComplete('reading', cur.id);

      root.innerHTML =
        '<div class="nc-subject-chips">' +
        list.map(function (p) {
          var isDone = CM.storage.isComplete('reading', p.id);
          return '<button type="button" class="cm-pill' + (p.id === cur.id ? ' active' : '') + '" data-rd="' + CM.esc(p.id) + '">' + (isDone ? '✅ ' : '📖 ') + CM.esc(p.category) + '</button>';
        }).join('') +
        '</div>' +

        '<section class="card">' +
        '  <div class="card-header">' +
        '    <div><span class="badge badge-purple">' + CM.esc(cur.level) + ' • ' + cur.wordCount + ' Words</span><h2 class="card-title" style="margin-top:6px;">' + CM.esc(cur.title.en) + '</h2><div class="card-muted" style="font-size:0.84rem;">' + CM.esc(cur.title.te) + '</div></div>' +
        '    <button type="button" id="rd-done-btn" class="btn btn-sm ' + (done ? 'btn-outline' : 'btn-secondary') + '">' + (done ? 'Completed ✓' : 'Mark Passage Complete') + '</button>' +
        '  </div>' +
        '  <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:10px 0;">' +
        '    <button type="button" id="rd-start-wpm" class="btn btn-sm btn-primary">' + (startTs ? '⏱ Reading in Progress...' : '▶ Start Reading Speed Timer') + '</button>' +
        '    <button type="button" id="rd-stop-wpm" class="btn btn-sm btn-outline"' + (startTs ? '' : ' disabled') + '>⏹ Finish &amp; Compute WPM</button>' +
        '    <button type="button" id="rd-tts" class="btn btn-sm btn-outline">🔊 Listen to Passage</button>' +
        (measuredWpm ? '<span class="badge badge-gold">Measured Speed: ' + measuredWpm + ' WPM</span>' : '') +
        '  </div>' +
        '  <div class="cm-passage-box">' + CM.esc(cur.passage) + '</div>' +
        '  <div style="margin-top:12px;"><strong style="font-size:0.86rem;">Reading Vocabulary:</strong> ' +
        cur.vocab.map(function (v) { return '<span class="nc-formula-pill">' + CM.esc(v) + '</span>'; }).join('') +
        '  </div>' +
        '</section>' +

        '<section class="card">' +
        '  <h3 class="card-title">Comprehension Questions</h3>' +
        cur.qa.map(function (item, idx) {
          var picked = ansMap[cur.id + '_' + idx];
          return (
            '<div class="nc-topic-box" style="margin-top:10px;">' +
            '  <strong>Q' + (idx + 1) + ': ' + CM.esc(item.q) + '</strong>' +
            '  <div style="display:flex;flex-direction:column;gap:8px;margin-top:8px;">' +
            item.options.map(function (opt) {
              var cls = 'nc-opt-btn';
              if (picked) {
                if (opt === item.ans) cls += ' correct';
                else if (opt === picked) cls += ' wrong';
              }
              return '<button type="button" class="' + cls + ' rd-opt" data-qidx="' + idx + '" data-opt="' + CM.esc(opt) + '">' + CM.esc(opt) + '</button>';
            }).join('') +
            '  </div>' +
            (picked ? '<div class="notice-banner ' + (picked === item.ans ? 'success' : 'info') + '" style="margin-top:8px;">' + CM.esc(item.exp) + '</div>' : '') +
            '</div>'
          );
        }).join('') +
        '</section>';

      root.querySelectorAll('[data-rd]').forEach(function (b) {
        b.addEventListener('click', function () {
          activeId = b.getAttribute('data-rd'); startTs = null; measuredWpm = null; render();
        });
      });
      global.document.getElementById('rd-start-wpm').addEventListener('click', function () {
        startTs = Date.now(); measuredWpm = null; render();
      });
      global.document.getElementById('rd-stop-wpm').addEventListener('click', function () {
        if (!startTs) return;
        var mins = Math.max(0.1, (Date.now() - startTs) / 60000);
        measuredWpm = Math.round(cur.wordCount / mins);
        startTs = null;
        CM.storage.markComplete('reading', cur.id);
        render();
      });
      global.document.getElementById('rd-tts').addEventListener('click', function () {
        CM.speechTools.speak(cur.passage, 0.92);
      });
      global.document.getElementById('rd-done-btn').addEventListener('click', function () {
        CM.storage.toggleComplete('reading', cur.id); render();
      });
      root.querySelectorAll('.rd-opt').forEach(function (b) {
        b.addEventListener('click', function () {
          ansMap[cur.id + '_' + b.getAttribute('data-qidx')] = b.getAttribute('data-opt');
          CM.storage.markComplete('reading', cur.id);
          render();
        });
      });
    }

    render();
  };
})(window);
