/* Communication Academy - 17-Topic Grammar Learning System + Bilingual Rules + MCQs */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});
  var CM = (CP.commAcademy = CP.commAcademy || {});

  CM.initGrammarPage = function () {
    var root = global.document.getElementById('cm-grammar-root');
    if (!root) return;

    var activeId = 'all';
    var ansMap = {};

    function render() {
      var d = CM.storage.getData();
      var st = CM.storage.getState();
      var list = activeId === 'all' ? d.grammar : d.grammar.filter(function (g) { return g.id === activeId; });
      var pct = Math.round((st.completed.grammar.length / d.grammar.length) * 100);

      root.innerHTML =
        '<section class="card">' +
        '  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><strong>Grammar Mastery Progress (' + st.completed.grammar.length + ' / ' + d.grammar.length + ' Lessons)</strong><strong>' + pct + '%</strong></div>' +
        '  <div class="progress-track" style="margin-bottom:12px;"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
        '  <div class="nc-subject-chips">' +
        '<button type="button" class="cm-pill' + (activeId === 'all' ? ' active' : '') + '" data-gr="all">All 17 Topics</button>' +
        d.grammar.map(function (g) {
          var done = CM.storage.isComplete('grammar', g.id);
          return '<button type="button" class="cm-pill' + (activeId === g.id ? ' active' : '') + '" data-gr="' + CM.esc(g.id) + '">' + (done ? '✅ ' : '') + CM.esc(g.title.en) + '</button>';
        }).join('') +
        '  </div>' +
        '</section>' +

        '<section style="display:flex;flex-direction:column;gap:14px;">' +
        list.map(function (g) {
          var done = CM.storage.isComplete('grammar', g.id);
          var picked = ansMap[g.id];
          return (
            '<article class="cm-grammar-card">' +
            '  <div class="card-header"><h2 class="card-title">' + CM.esc(g.title.en) + ' <span class="card-muted" style="font-size:0.86rem;">(' + CM.esc(g.title.te) + ')</span></h2><span class="badge ' + (done ? 'badge-success' : 'badge-purple') + '">' + (done ? 'Completed ✓' : 'Grammar Rule') + '</span></div>' +
            '  <div class="cm-rule-split">' +
            '    <div class="nc-topic-box"><strong>English Rule:</strong><p style="margin:4px 0 0;">' + CM.esc(g.rule.en) + '</p></div>' +
            '    <div class="cm-bilingual-box"><strong>Telugu Explanation (తెలుగు వివరణ):</strong><p style="margin:4px 0 0;">' + CM.esc(g.rule.te) + '</p></div>' +
            '  </div>' +
            '  <div class="notice-banner info"><div><strong>Example:</strong> ' + CM.esc(g.example) + '</div></div>' +
            '  <div>' +
            '    <strong>Quick Exercise MCQ:</strong> ' + CM.esc(g.mcq.question) +
            '    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px;margin-top:8px;">' +
            g.mcq.options.map(function (opt) {
              var cls = 'nc-opt-btn';
              if (picked) {
                if (opt === g.mcq.correctAnswer) cls += ' correct';
                else if (opt === picked) cls += ' wrong';
              }
              return '<button type="button" class="' + cls + ' gr-opt" data-gid="' + CM.esc(g.id) + '" data-opt="' + CM.esc(opt) + '">' + CM.esc(opt) + '</button>';
            }).join('') +
            '    </div>' +
            (picked ? '<div class="notice-banner ' + (picked === g.mcq.correctAnswer ? 'success' : 'error') + '" style="margin-top:8px;"><strong>' + (picked === g.mcq.correctAnswer ? 'Correct! ' : 'Answer: ' + CM.esc(g.mcq.correctAnswer) + ' — ') + '</strong>' + CM.esc(g.mcq.explanation) + '</div>' : '') +
            '  </div>' +
            '</article>'
          );
        }).join('') +
        '</section>';

      root.querySelectorAll('[data-gr]').forEach(function (b) {
        b.addEventListener('click', function () { activeId = b.getAttribute('data-gr'); render(); });
      });
      root.querySelectorAll('.gr-opt').forEach(function (b) {
        b.addEventListener('click', function () {
          var gid = b.getAttribute('data-gid');
          ansMap[gid] = b.getAttribute('data-opt');
          CM.storage.markComplete('grammar', gid);
          render();
        });
      });
    }

    render();
  };
})(window);
