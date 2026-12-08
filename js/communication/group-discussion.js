/* Communication Academy - Group Discussion Training (7 Guides + 8 Topics + Self-Assessment) */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});
  var CM = (CP.commAcademy = CP.commAcademy || {});

  CM.initGdPage = function () {
    var root = global.document.getElementById('cm-gd-root');
    if (!root) return;

    var activeTopicId = null;

    function render() {
      var d = CM.storage.getData();
      var topics = d.gd.topics;
      if (!activeTopicId && topics[0]) activeTopicId = topics[0].id;
      var cur = topics.find(function (t) { return t.id === activeTopicId; }) || topics[0];
      var done = CM.storage.isComplete('gd', cur.id);

      root.innerHTML =
        '<section class="card">' +
        '  <h2 class="card-title">7 Essential Group Discussion Strategies</h2>' +
        '  <div class="grid-2" style="margin-top:10px;">' +
        d.gd.skills.map(function (s) {
          return (
            '<div class="nc-topic-box">' +
            '  <strong>' + CM.esc(s.title.en) + '</strong> <span class="card-muted" style="font-size:0.8rem;">(' + CM.esc(s.title.te) + ')</span>' +
            '  <p style="font-size:0.84rem;margin:4px 0 0;">' + CM.esc(s.guide) + '</p>' +
            '</div>'
          );
        }).join('') +
        '  </div>' +
        '</section>' +

        '<section class="card">' +
        '  <h2 class="card-title">8 GD Practice Topics (Select Topic)</h2>' +
        '  <div class="nc-subject-chips" style="margin:10px 0 14px;">' +
        topics.map(function (t) {
          var isDone = CM.storage.isComplete('gd', t.id);
          return '<button type="button" class="cm-pill' + (t.id === cur.id ? ' active' : '') + '" data-gdt="' + CM.esc(t.id) + '">' + (isDone ? '✅ ' : '') + CM.esc(t.title.en.split(':')[0]) + '</button>';
        }).join('') +
        '  </div>' +
        '  <div class="card-header"><h3 class="card-title">' + CM.esc(cur.title.en) + '</h3><button type="button" id="gd-done-btn" class="btn btn-sm ' + (done ? 'btn-outline' : 'btn-secondary') + '">' + (done ? 'Practised ✓' : 'Mark Topic Practised') + '</button></div>' +
        '  <p class="card-muted" style="font-size:0.84rem;">' + CM.esc(cur.title.te) + '</p>' +
        '  <div class="notice-banner info" style="margin-bottom:12px;"><div><strong>Suggested Opening Phrase:</strong> "' + CM.esc(cur.starter) + '" <button type="button" id="gd-say" class="btn btn-sm btn-outline" style="margin-left:8px;">🔊 Listen</button></div></div>' +
        '  <div class="cm-gd-split">' +
        '    <div class="nc-topic-box"><strong>Supporting Points (For):</strong><ul style="padding-left:18px;margin:6px 0 0;">' + cur.forPoints.map(function (p) { return '<li>' + CM.esc(p) + '</li>'; }).join('') + '</ul></div>' +
        '    <div class="cm-bilingual-box"><strong>Counter-Angles / Challenges:</strong><ul style="padding-left:18px;margin:6px 0 0;">' + cur.againstPoints.map(function (p) { return '<li>' + CM.esc(p) + '</li>'; }).join('') + '</ul></div>' +
        '  </div>' +
        '</section>' +
        '<div id="gd-voice-box"></div>';

      CM.speechTools.renderVoiceStudio('gd-voice-box', cur.starter);

      root.querySelectorAll('[data-gdt]').forEach(function (b) {
        b.addEventListener('click', function () { activeTopicId = b.getAttribute('data-gdt'); render(); });
      });
      global.document.getElementById('gd-say').addEventListener('click', function () {
        CM.speechTools.speak(cur.starter);
      });
      global.document.getElementById('gd-done-btn').addEventListener('click', function () {
        CM.storage.toggleComplete('gd', cur.id); render();
      });
    }

    render();
  };
})(window);
