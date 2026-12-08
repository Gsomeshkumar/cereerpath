/* Communication Academy - Listening Skills (Web SpeechSynthesis Clearly Labeled Demo Audio) */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});
  var CM = (CP.commAcademy = CP.commAcademy || {});

  CM.initListeningPage = function () {
    var root = global.document.getElementById('cm-listen-root');
    if (!root) return;

    var activeId = null;
    var rate = 0.95;
    var showTranscript = false;
    var quizChoice = null;
    var quizChecked = false;

    function render() {
      var d = CM.storage.getData();
      var list = d.conversations;
      if (!activeId && list[0]) activeId = list[0].id;
      var cur = list.find(function (c) { return c.id === activeId; }) || list[0];
      var done = CM.storage.isComplete('listening', cur.id);

      root.innerHTML =
        '<div class="notice-banner info"><strong>Audio Source Transparency:</strong> Audio playback here uses browser-generated <code>SpeechSynthesis</code> text-to-speech for listening demonstrations — it is synthesized computer voice, not an authentic studio recording.</div>' +
        '<div class="nc-subject-chips">' +
        list.map(function (c) {
          var isDone = CM.storage.isComplete('listening', c.id);
          return '<button type="button" class="cm-pill' + (c.id === cur.id ? ' active' : '') + '" data-ls="' + CM.esc(c.id) + '">' + (isDone ? '✅ ' : '🎧 ') + CM.esc(c.title.en) + '</button>';
        }).join('') +
        '</div>' +

        '<section class="card">' +
        '  <div class="card-header">' +
        '    <div><h2 class="card-title">' + CM.esc(cur.title.en) + '</h2><div class="card-muted" style="font-size:0.84rem;">Generated Speech Synthesis • ' + CM.esc(cur.title.te) + '</div></div>' +
        '    <span class="badge ' + (done ? 'badge-success' : 'badge-gold') + '">' + (done ? 'Completed ✓' : 'Listening Drill') + '</span>' +
        '  </div>' +
        '  <div class="cm-audio-bar" style="margin:10px 0;">' +
        '    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">' +
        '      <button type="button" id="ls-play" class="btn btn-sm btn-secondary">▶ Play Audio Lesson</button>' +
        '      <button type="button" id="ls-stop" class="btn btn-sm btn-outline">⏹ Stop</button>' +
        '      <button type="button" id="ls-toggle-tx" class="btn btn-sm btn-outline">' + (showTranscript ? 'Hide Transcript' : 'Show Transcript') + '</button>' +
        '    </div>' +
        '    <div style="display:flex;gap:6px;align-items:center;">' +
        '      <span style="font-size:0.8rem;">Speed:</span>' +
        [0.8, 0.95, 1.15].map(function (r) {
          return '<button type="button" class="cm-pill ls-rate' + (rate === r ? ' active' : '') + '" data-rate="' + r + '">' + r + 'x</button>';
        }).join('') +
        '    </div>' +
        '  </div>' +
        (showTranscript
          ? '<div class="cm-dialogue-list" style="margin-bottom:14px;">' +
            cur.lines.map(function (ln) {
              return '<div class="cm-dialogue-line"><div><strong>' + CM.esc(ln.speaker) + ':</strong> ' + CM.esc(ln.en) + '<div class="card-muted" style="font-size:0.8rem;">' + CM.esc(ln.te) + '</div></div></div>';
            }).join('') +
            '</div>'
          : '') +
        '  <div class="nc-topic-box">' +
        '    <h3 class="card-title" style="font-size:1rem;">Listen &amp; Answer Question</h3>' +
        '    <p style="margin:6px 0 10px;">' + CM.esc(cur.listeningQuiz.question) + '</p>' +
        '    <div style="display:flex;flex-direction:column;gap:8px;">' +
        cur.listeningQuiz.options.map(function (opt) {
          var cls = 'nc-opt-btn';
          if (quizChecked) {
            if (opt === cur.listeningQuiz.correctAnswer) cls += ' correct';
            else if (opt === quizChoice) cls += ' wrong';
          } else if (opt === quizChoice) cls += ' selected';
          return '<button type="button" class="' + cls + ' ls-opt" data-opt="' + CM.esc(opt) + '">' + CM.esc(opt) + '</button>';
        }).join('') +
        '    </div>' +
        (quizChecked ? '<div class="notice-banner ' + (quizChoice === cur.listeningQuiz.correctAnswer ? 'success' : 'error') + '" style="margin-top:10px;"><strong>' + (quizChoice === cur.listeningQuiz.correctAnswer ? 'Correct! Great listening comprehension.' : 'Expected Answer: ' + CM.esc(cur.listeningQuiz.correctAnswer)) + '</strong></div>' : '') +
        '  </div>' +
        '</section>';

      root.querySelectorAll('[data-ls]').forEach(function (b) {
        b.addEventListener('click', function () {
          activeId = b.getAttribute('data-ls');
          quizChoice = null; quizChecked = false; showTranscript = false;
          render();
        });
      });
      global.document.getElementById('ls-play').addEventListener('click', function () {
        CM.speechTools.speak(cur.lines.map(function (l) { return l.en; }).join('. '), rate);
      });
      global.document.getElementById('ls-stop').addEventListener('click', function () {
        if (global.speechSynthesis) global.speechSynthesis.cancel();
      });
      global.document.getElementById('ls-toggle-tx').addEventListener('click', function () {
        showTranscript = !showTranscript; render();
      });
      root.querySelectorAll('.ls-rate').forEach(function (b) {
        b.addEventListener('click', function () { rate = Number(b.getAttribute('data-rate')); render(); });
      });
      root.querySelectorAll('.ls-opt').forEach(function (b) {
        b.addEventListener('click', function () {
          quizChoice = b.getAttribute('data-opt');
          quizChecked = true;
          if (quizChoice === cur.listeningQuiz.correctAnswer) CM.storage.markComplete('listening', cur.id);
          render();
        });
      });
    }

    render();
  };
})(window);
