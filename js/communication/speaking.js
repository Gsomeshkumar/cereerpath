/* Communication Academy - Spoken English Practice (10 Conversation Scenarios) */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});
  var CM = (CP.commAcademy = CP.commAcademy || {});

  CM.initSpokenPage = function () {
    var root = global.document.getElementById('cm-spoken-root');
    if (!root) return;

    var activeId = null;

    function render() {
      var d = CM.storage.getData();
      var list = d.conversations;
      if (!activeId && list[0]) activeId = list[0].id;
      var cur = list.find(function (c) { return c.id === activeId; }) || list[0];
      var done = CM.storage.isComplete('spoken', cur.id);

      root.innerHTML =
        '<div class="nc-subject-chips">' +
        list.map(function (c) {
          var isDone = CM.storage.isComplete('spoken', c.id);
          return '<button type="button" class="cm-pill' + (c.id === cur.id ? ' active' : '') + '" data-cv="' + CM.esc(c.id) + '">' + (isDone ? '✅ ' : '') + CM.esc(c.title.en) + '</button>';
        }).join('') +
        '</div>' +

        '<section class="card">' +
        '  <div class="card-header">' +
        '    <div><h2 class="card-title">' + CM.esc(cur.title.en) + '</h2><div class="card-muted" style="font-size:0.84rem;">' + CM.esc(cur.title.te) + '</div></div>' +
        '    <div style="display:flex;gap:8px;flex-wrap:wrap;">' +
        '      <button type="button" id="sp-play-all" class="btn btn-sm btn-secondary">🔊 Play Entire Dialogue</button>' +
        '      <button type="button" id="sp-mark-done" class="btn btn-sm ' + (done ? 'btn-outline' : 'btn-primary') + '">' + (done ? 'Completed ✓' : 'Mark Dialogue Practised') + '</button>' +
        '    </div>' +
        '  </div>' +
        '  <div class="notice-banner info" style="margin-bottom:12px;"><strong>Pronunciation Guidance:</strong> ' + CM.esc(cur.pronunciationTip) + '</div>' +
        '  <div class="cm-dialogue-list">' +
        cur.lines.map(function (ln) {
          return (
            '<div class="cm-dialogue-line ' + (ln.speaker === 'A' ? 'is-a' : 'is-b') + '">' +
            '  <div><strong>Speaker ' + CM.esc(ln.speaker) + ':</strong> ' + CM.esc(ln.en) + '<div class="card-muted" style="font-size:0.82rem;margin-top:4px;">తెలుగు: ' + CM.esc(ln.te) + '</div></div>' +
            '  <button type="button" class="btn btn-sm btn-outline sp-say-line" data-txt="' + CM.esc(ln.en) + '">🔊</button>' +
            '</div>'
          );
        }).join('') +
        '  </div>' +
        '</section>' +

        '<div id="sp-voice-box"></div>';

      CM.speechTools.renderVoiceStudio('sp-voice-box', cur.lines.map(function (l) { return l.en; }).join(' '));

      root.querySelectorAll('[data-cv]').forEach(function (b) {
        b.addEventListener('click', function () { activeId = b.getAttribute('data-cv'); render(); });
      });
      root.querySelectorAll('.sp-say-line').forEach(function (b) {
        b.addEventListener('click', function () { CM.speechTools.speak(b.getAttribute('data-txt')); });
      });
      global.document.getElementById('sp-play-all').addEventListener('click', function () {
        CM.speechTools.speak(cur.lines.map(function (l) { return l.en; }).join('. '));
      });
      global.document.getElementById('sp-mark-done').addEventListener('click', function () {
        CM.storage.toggleComplete('spoken', cur.id);
        render();
      });
    }

    render();
    global.addEventListener('cp:language-changed', render);
  };
})(window);
