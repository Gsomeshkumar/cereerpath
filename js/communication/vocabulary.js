/* Communication Academy - Vocabulary Builder (10 Categories, 3D Flashcards, Bookmarks & Revision) */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});
  var CM = (CP.commAcademy = CP.commAcademy || {});

  CM.initVocabPage = function () {
    var root = global.document.getElementById('cm-vocab-root');
    if (!root) return;

    var activeCat = 'All';
    var qStr = '';
    var fcIndex = 0;
    var flipped = false;
    var onlyBookmarked = false;

    var CATEGORIES = [
      'All', 'Word of the Day', 'Daily 10 Words', 'Synonyms', 'Antonyms',
      'One-word Substitutions', 'Idioms & Phrases', 'Phrasal Verbs',
      'Commonly Confused Words', 'Academic Vocabulary', 'Professional Vocabulary'
    ];

    function render() {
      var d = CM.storage.getData();
      var st = CM.storage.getState();
      var wod = d.vocabulary[0];

      var filtered = d.vocabulary.filter(function (v) {
        if (onlyBookmarked && st.vocabBookmarks.indexOf(v.id) === -1) return false;
        if (activeCat !== 'All' && v.category !== activeCat) return false;
        if (qStr) {
          var hay = (v.word + ' ' + v.meaningEn + ' ' + v.meaningTe + ' ' + v.category).toLowerCase();
          if (hay.indexOf(qStr.toLowerCase()) === -1) return false;
        }
        return true;
      });

      if (fcIndex >= filtered.length) fcIndex = 0;
      var fc = filtered[fcIndex] || wod;

      root.innerHTML =
        '<section class="card">' +
        '  <div class="card-header"><span class="badge badge-gold">🌟 Word of the Day</span><button type="button" class="btn btn-sm btn-outline voc-say" data-say="' + CM.esc(wod.word + '. ' + wod.exampleEn) + '">🔊 Pronounce</button></div>' +
        '  <h2 class="card-title">' + CM.esc(wod.word) + ' <span class="card-muted" style="font-size:0.86rem;">/' + CM.esc(wod.pronunciation) + '/ • ' + CM.esc(wod.pos) + '</span></h2>' +
        '  <p style="margin:6px 0;">' + CM.esc(wod.meaningEn) + '<br><strong>తెలుగు:</strong> ' + CM.esc(wod.meaningTe) + '</p>' +
        '  <div class="cm-bilingual-box"><strong>Example:</strong> ' + CM.esc(wod.exampleEn) + '</div>' +
        '</section>' +

        '<section class="card">' +
        '  <div class="section-head"><h2 class="card-title">Interactive 3D Vocabulary Flashcard (' + (filtered.length ? (fcIndex + 1) + '/' + filtered.length : '0/0') + ')</h2><span class="card-muted" style="font-size:0.8rem;">Click card to flip</span></div>' +
        (fc
          ? '<div class="cm-flashcard-stage">' +
            '  <div id="voc-fc" class="cm-flashcard' + (flipped ? ' flipped' : '') + '">' +
            '    <div class="cm-fc-face">' +
            '      <span class="badge badge-purple" style="margin-bottom:8px;">' + CM.esc(fc.category) + '</span>' +
            '      <h2 style="font-size:1.7rem;margin:4px 0;">' + CM.esc(fc.word) + '</h2>' +
            '      <span class="card-muted">/' + CM.esc(fc.pronunciation) + '/ • ' + CM.esc(fc.pos) + '</span>' +
            '      <p class="card-muted" style="font-size:0.78rem;margin-top:12px;">Click to reveal English &amp; Telugu meanings →</p>' +
            '    </div>' +
            '    <div class="cm-fc-face back">' +
            '      <strong style="font-size:1rem;">' + CM.esc(fc.meaningEn) + '</strong>' +
            '      <p style="color:var(--cp-purple-600);margin:6px 0;">' + CM.esc(fc.meaningTe) + '</p>' +
            '      <p style="font-size:0.82rem;margin:4px 0;"><em>"' + CM.esc(fc.exampleEn) + '"</em></p>' +
            '      <span class="badge badge-gold">Syn: ' + CM.esc(fc.synonym) + ' | Ant: ' + CM.esc(fc.antonym) + '</span>' +
            '    </div>' +
            '  </div>' +
            '  <div style="display:flex;justify-content:center;gap:10px;margin-top:14px;flex-wrap:wrap;">' +
            '    <button type="button" id="fc-prev" class="btn btn-sm btn-outline">← Prev Card</button>' +
            '    <button type="button" id="fc-know" class="btn btn-sm btn-secondary">Mark Learned ✓</button>' +
            '    <button type="button" id="fc-next" class="btn btn-sm btn-outline">Next Card →</button>' +
            '  </div>' +
            '</div>'
          : '') +
        '</section>' +

        '<section class="nc-filter-panel">' +
        '  <div class="nc-subject-chips" style="flex:2;">' +
        CATEGORIES.map(function (c) {
          return '<button type="button" class="cm-pill' + (activeCat === c ? ' active' : '') + '" data-vcat="' + CM.esc(c) + '">' + CM.esc(c) + '</button>';
        }).join('') +
        '  </div>' +
        '  <button type="button" id="voc-bm-filter" class="cm-pill' + (onlyBookmarked ? ' active' : '') + '">🔖 Saved Only (' + st.vocabBookmarks.length + ')</button>' +
        '  <input id="voc-q" type="search" class="form-control" placeholder="Search word or meaning..." value="' + CM.esc(qStr) + '">' +
        '</section>' +

        '<section class="cm-word-grid">' +
        filtered.map(function (v) {
          var isBm = st.vocabBookmarks.indexOf(v.id) !== -1;
          var done = CM.storage.isComplete('vocabulary', v.id);
          return (
            '<article class="card">' +
            '  <div class="card-header"><span class="badge badge-purple">' + CM.esc(v.category) + '</span><button type="button" class="btn btn-sm btn-outline voc-bm" data-vid="' + CM.esc(v.id) + '">' + (isBm ? '★ Saved' : '☆ Save') + '</button></div>' +
            '  <h3 class="card-title">' + CM.esc(v.word) + '</h3>' +
            '  <div class="card-muted" style="font-size:0.78rem;margin-bottom:6px;">/' + CM.esc(v.pronunciation) + '/ • ' + CM.esc(v.pos) + '</div>' +
            '  <p style="font-size:0.86rem;margin:0 0 6px;">' + CM.esc(v.meaningEn) + '</p>' +
            '  <div class="cm-bilingual-box" style="margin-bottom:8px;font-size:0.84rem;">' + CM.esc(v.meaningTe) + '</div>' +
            '  <p class="card-muted" style="font-size:0.8rem;margin:0 0 10px;"><strong>Syn:</strong> ' + CM.esc(v.synonym) + ' • <strong>Ant:</strong> ' + CM.esc(v.antonym) + '</p>' +
            '  <div style="display:flex;gap:8px;flex-wrap:wrap;">' +
            '    <button type="button" class="btn btn-sm btn-outline voc-say" data-say="' + CM.esc(v.word + '. ' + v.exampleEn) + '">🔊 Listen</button>' +
            '    <button type="button" class="btn btn-sm ' + (done ? 'btn-outline' : 'btn-secondary') + ' voc-done" data-vid="' + CM.esc(v.id) + '">' + (done ? 'Learned ✓' : 'Mark Learned') + '</button>' +
            '  </div>' +
            '</article>'
          );
        }).join('') +
        '</section>';

      var fcEl = global.document.getElementById('voc-fc');
      if (fcEl) fcEl.addEventListener('click', function () { flipped = !flipped; fcEl.classList.toggle('flipped', flipped); });
      var prevBtn = global.document.getElementById('fc-prev');
      if (prevBtn) prevBtn.addEventListener('click', function () { flipped = false; fcIndex = (fcIndex - 1 + filtered.length) % Math.max(1, filtered.length); render(); });
      var nextBtn = global.document.getElementById('fc-next');
      if (nextBtn) nextBtn.addEventListener('click', function () { flipped = false; fcIndex = (fcIndex + 1) % Math.max(1, filtered.length); render(); });
      var knowBtn = global.document.getElementById('fc-know');
      if (knowBtn && fc) knowBtn.addEventListener('click', function () { CM.storage.markComplete('vocabulary', fc.id); flipped = false; fcIndex = (fcIndex + 1) % Math.max(1, filtered.length); render(); });

      root.querySelectorAll('[data-vcat]').forEach(function (b) {
        b.addEventListener('click', function () { activeCat = b.getAttribute('data-vcat'); fcIndex = 0; render(); });
      });
      global.document.getElementById('voc-bm-filter').addEventListener('click', function () { onlyBookmarked = !onlyBookmarked; render(); });
      global.document.getElementById('voc-q').addEventListener('input', function (e) { qStr = e.target.value; render(); });
      root.querySelectorAll('.voc-say').forEach(function (b) {
        b.addEventListener('click', function () { CM.speechTools.speak(b.getAttribute('data-say')); });
      });
      root.querySelectorAll('.voc-bm').forEach(function (b) {
        b.addEventListener('click', function () { CM.storage.toggleVocabBookmark(b.getAttribute('data-vid')); render(); });
      });
      root.querySelectorAll('.voc-done').forEach(function (b) {
        b.addEventListener('click', function () { CM.storage.toggleComplete('vocabulary', b.getAttribute('data-vid')); render(); });
      });
    }

    render();
  };
})(window);
