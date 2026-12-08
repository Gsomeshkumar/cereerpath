/* Communication Academy - Writing Skills Workshop (10 Formats & LocalStorage Drafts) */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});
  var CM = (CP.commAcademy = CP.commAcademy || {});

  CM.initWritingPage = function () {
    var root = global.document.getElementById('cm-writing-root');
    if (!root) return;

    var activeId = null;

    function countStats(txt) {
      var words = (txt || '').trim().split(/\s+/).filter(Boolean).length;
      var sents = (txt || '').split(/[.!?]+/).filter(function (x) { return x.trim().length > 0; }).length;
      return { words: words, sents: sents, chars: (txt || '').length };
    }

    function render() {
      var d = CM.storage.getData();
      var st = CM.storage.getState();
      var list = d.lessons.writingModules;
      if (!activeId && list[0]) activeId = list[0].id;
      var cur = list.find(function (w) { return w.id === activeId; }) || list[0];
      var draft = st.writingDrafts[cur.id] !== undefined ? st.writingDrafts[cur.id] : '';
      var counts = countStats(draft);
      var done = CM.storage.isComplete('writing', cur.id);

      root.innerHTML =
        '<div class="nc-subject-chips">' +
        list.map(function (w) {
          var isDone = CM.storage.isComplete('writing', w.id);
          return '<button type="button" class="cm-pill' + (w.id === cur.id ? ' active' : '') + '" data-wr="' + CM.esc(w.id) + '">' + (isDone ? '✅ ' : '✍️ ') + CM.esc(w.title.en) + '</button>';
        }).join('') +
        '</div>' +

        '<section class="grid-2">' +
        '  <div class="card">' +
        '    <div class="card-header"><h2 class="card-title">' + CM.esc(cur.title.en) + '</h2><span class="badge ' + (done ? 'badge-success' : 'badge-gold') + '">' + (done ? 'Completed ✓' : 'Format Guide') + '</span></div>' +
        '    <div class="card-muted" style="font-size:0.84rem;margin-bottom:8px;">' + CM.esc(cur.title.te) + '</div>' +
        '    <div class="notice-banner info" style="margin-bottom:10px;"><strong>Writing Tip:</strong> ' + CM.esc(cur.tips) + '</div>' +
        '    <strong style="font-size:0.84rem;display:block;margin-bottom:6px;">Sample Format Template:</strong>' +
        '    <pre style="white-space:pre-wrap;background:var(--cp-surface-alt);border:1px solid var(--cp-border);padding:12px;border-radius:10px;font-size:0.84rem;margin:0 0 10px;">' + CM.esc(cur.template) + '</pre>' +
        '    <button type="button" id="wr-load-tpl" class="btn btn-sm btn-outline">Load Sample Template into Editor</button>' +
        '  </div>' +

        '  <div class="card">' +
        '    <h2 class="card-title">Interactive Writing Practice Area</h2>' +
        '    <textarea id="wr-editor" rows="10" class="form-control" placeholder="Write or edit your ' + CM.esc(cur.title.en) + ' draft here..." style="margin-top:8px;">' + CM.esc(draft) + '</textarea>' +
        '    <div id="wr-meta" class="cm-editor-meta" style="margin:8px 0;">Words: <strong>' + counts.words + '</strong> • Sentences: <strong>' + counts.sents + '</strong> • Characters: <strong>' + counts.chars + '</strong></div>' +
        '    <div style="display:flex;gap:8px;flex-wrap:wrap;">' +
        '      <button type="button" id="wr-save" class="btn btn-sm btn-secondary">Save Draft &amp; Mark Practised</button>' +
        '      <button type="button" id="wr-done" class="btn btn-sm btn-outline">' + (done ? 'Completed ✓' : 'Toggle Complete') + '</button>' +
        '    </div>' +
        '  </div>' +
        '</section>';

      root.querySelectorAll('[data-wr]').forEach(function (b) {
        b.addEventListener('click', function () { activeId = b.getAttribute('data-wr'); render(); });
      });

      var ed = global.document.getElementById('wr-editor');
      ed.addEventListener('input', function () {
        var c = countStats(ed.value);
        global.document.getElementById('wr-meta').innerHTML = 'Words: <strong>' + c.words + '</strong> • Sentences: <strong>' + c.sents + '</strong> • Characters: <strong>' + c.chars + '</strong>';
        CM.storage.saveDraft(cur.id, ed.value);
      });

      global.document.getElementById('wr-load-tpl').addEventListener('click', function () {
        CM.storage.saveDraft(cur.id, cur.template);
        render();
      });

      global.document.getElementById('wr-save').addEventListener('click', function () {
        CM.storage.saveDraft(cur.id, ed.value);
        CM.storage.markComplete('writing', cur.id);
        CP.ui.toast('Draft saved to LocalStorage!', 'success');
        render();
      });

      global.document.getElementById('wr-done').addEventListener('click', function () {
        CM.storage.toggleComplete('writing', cur.id);
        render();
      });
    }

    render();
  };
})(window);
