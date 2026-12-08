/* Communication Academy - Interview Communication (10 Tracks + Mock Interview Link) & Soft Skills (12 Modules) */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});
  var CM = (CP.commAcademy = CP.commAcademy || {});

  CM.initInterviewPage = function () {
    var root = global.document.getElementById('cm-interview-root');
    if (!root) return;

    var activeCat = 'All';

    function render() {
      var d = CM.storage.getData();
      var cats = ['All'].concat(d.interviewQuestions.map(function (q) { return q.category; }));
      var list = activeCat === 'All'
        ? d.interviewQuestions
        : d.interviewQuestions.filter(function (q) { return q.category === activeCat; });

      root.innerHTML =
        '<section class="card">' +
        '  <div class="section-head">' +
        '    <div><h2 class="card-title">Connected to CareerPath AI Interactive Mock Interview</h2><p class="card-muted" style="margin:0;font-size:0.84rem;">Practise communication answers here, then launch timed HR, Technical, Govt &amp; Campus Mock Interviews.</p></div>' +
        '    <a class="btn btn-secondary" href="' + CP.router.url('pages/mock-interview.html') + '">Launch Mock Interview Simulator →</a>' +
        '  </div>' +
        '  <div class="nc-subject-chips">' +
        cats.map(function (c) {
          return '<button type="button" class="cm-pill' + (activeCat === c ? ' active' : '') + '" data-icat="' + CM.esc(c) + '">' + CM.esc(c) + '</button>';
        }).join('') +
        '  </div>' +
        '</section>' +
        '<div id="int-voice-box"></div>' +
        '<section class="grid-2">' +
        list.map(function (item) {
          var done = CM.storage.isComplete('interview', item.id);
          return (
            '<article class="card">' +
            '  <div class="card-header"><span class="badge badge-purple">' + CM.esc(item.category) + '</span><span class="badge ' + (done ? 'badge-success' : 'badge-gold') + '">' + (done ? 'Practised ✓' : 'Interview Track') + '</span></div>' +
            '  <h3 class="card-title">' + CM.esc(item.qEn) + '</h3>' +
            '  <div class="card-muted" style="font-size:0.82rem;margin:4px 0 8px;">తెలుగు: ' + CM.esc(item.qTe) + '</div>' +
            '  <div class="cm-bilingual-box" style="margin-bottom:8px;"><strong>Structured Response Blueprint:</strong> ' + CM.esc(item.sample) + '</div>' +
            '  <p class="card-muted" style="font-size:0.8rem;margin:0 0 10px;"><strong>Tip:</strong> ' + CM.esc(item.tip) + '</p>' +
            '  <div style="display:flex;gap:8px;flex-wrap:wrap;">' +
            '    <button type="button" class="btn btn-sm btn-outline int-say" data-say="' + CM.esc(item.qEn + '. ' + item.sample) + '">🔊 Hear Question &amp; Structure</button>' +
            '    <button type="button" class="btn btn-sm ' + (done ? 'btn-outline' : 'btn-secondary') + ' int-done" data-id="' + CM.esc(item.id) + '">' + (done ? 'Practised ✓' : 'Mark Practised') + '</button>' +
            '  </div>' +
            '</article>'
          );
        }).join('') +
        '</section>';

      CM.speechTools.renderVoiceStudio('int-voice-box', 'Good morning! My name is... I am passionate about continuous learning and problem solving.');

      root.querySelectorAll('[data-icat]').forEach(function (b) {
        b.addEventListener('click', function () { activeCat = b.getAttribute('data-icat'); render(); });
      });
      root.querySelectorAll('.int-say').forEach(function (b) {
        b.addEventListener('click', function () { CM.speechTools.speak(b.getAttribute('data-say')); });
      });
      root.querySelectorAll('.int-done').forEach(function (b) {
        b.addEventListener('click', function () { CM.storage.toggleComplete('interview', b.getAttribute('data-id')); render(); });
      });
    }

    render();
  };

  CM.initSoftSkillsPage = function () {
    var root = global.document.getElementById('cm-soft-root');
    if (!root) return;

    function render() {
      var d = CM.storage.getData();
      var st = CM.storage.getState();
      var pct = Math.round((st.completed.softSkills.length / d.lessons.softSkills.length) * 100);

      root.innerHTML =
        '<section class="card">' +
        '  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><strong>Personality &amp; Soft Skills Progress (' + st.completed.softSkills.length + ' / ' + d.lessons.softSkills.length + ')</strong><strong>' + pct + '%</strong></div>' +
        '  <div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
        '</section>' +
        '<section class="grid-3">' +
        d.lessons.softSkills.map(function (s) {
          var done = CM.storage.isComplete('softSkills', s.id);
          return (
            '<article class="card">' +
            '  <div class="card-header"><span class="badge badge-purple">Soft Skill</span><span class="badge ' + (done ? 'badge-success' : 'badge-gold') + '">' + (done ? 'Completed ✓' : 'Action Plan') + '</span></div>' +
            '  <h3 class="card-title">' + CM.esc(s.title.en) + '</h3>' +
            '  <div class="card-muted" style="font-size:0.82rem;margin-bottom:8px;">' + CM.esc(s.title.te) + '</div>' +
            '  <p style="font-size:0.86rem;margin:0 0 8px;">' + CM.esc(s.tip) + '</p>' +
            '  <div class="cm-bilingual-box" style="margin-bottom:10px;font-size:0.82rem;"><strong>Practice Action:</strong> ' + CM.esc(s.action) + '</div>' +
            '  <div style="display:flex;gap:8px;flex-wrap:wrap;">' +
            '    <button type="button" class="btn btn-sm ' + (done ? 'btn-outline' : 'btn-secondary') + ' ss-done" data-id="' + CM.esc(s.id) + '">' + (done ? 'Done ✓' : 'Complete') + '</button>' +
            '    <button type="button" class="btn btn-sm btn-outline ss-plan" data-title="' + CM.esc(s.title.en) + '">+ Study Planner</button>' +
            '  </div>' +
            '</article>'
          );
        }).join('') +
        '</section>';

      root.querySelectorAll('.ss-done').forEach(function (b) {
        b.addEventListener('click', function () { CM.storage.toggleComplete('softSkills', b.getAttribute('data-id')); render(); });
      });
      root.querySelectorAll('.ss-plan').forEach(function (b) {
        b.addEventListener('click', function () { CM.storage.scheduleInPlanner(b.getAttribute('data-title'), 15); });
      });
    }

    render();
  };
})(window);
