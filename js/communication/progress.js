/* Communication Academy - Achievement Badges, Weekly Goals & Criteria-Gated Demo Certificate */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});
  var CM = (CP.commAcademy = CP.commAcademy || {});

  CM.initProgressPage = function () {
    var root = global.document.getElementById('cm-progress-root');
    if (!root) return;

    function render() {
      var d = CM.storage.getData();
      var st = CM.storage.getState();
      var comp = st.completed;

      var badges = [
        { id: 'b-voc', title: 'Vocabulary Beginner', rule: 'Learn 3+ Vocabulary entries', cur: comp.vocabulary.length, req: 3, icon: '💡' },
        { id: 'b-gram', title: 'Grammar Master', rule: 'Complete 5+ Grammar lessons', cur: comp.grammar.length, req: 5, icon: '📐' },
        { id: 'b-spk', title: 'English Speaker', rule: 'Practise 2+ Spoken Dialogues', cur: comp.spoken.length, req: 2, icon: '🗣️' },
        { id: 'b-read', title: 'Reading Champion', rule: 'Complete 2+ Reading Passages', cur: comp.reading.length, req: 2, icon: '📖' },
        { id: 'b-writ', title: 'Writing Explorer', rule: 'Save & complete 2+ Writing tasks', cur: comp.writing.length, req: 2, icon: '✍️' },
        { id: 'b-pub', title: 'Public Speaking Practice', rule: 'Complete 2+ Public Speaking modules', cur: comp.speaking.length, req: 2, icon: '🎤' },
        { id: 'b-prog', title: 'Communication Skills Progress', rule: 'Complete 1+ Assessment Test', cur: st.testScores.length, req: 1, icon: '🏆' }
      ];

      var earnedCount = badges.filter(function (b) { return b.cur >= b.req; }).length;
      var certUnlocked = earnedCount >= 5;
      var user = CP.auth && CP.auth.getCurrentUser ? CP.auth.getCurrentUser() : null;
      var learnerName = (user && user.fullName) ? user.fullName : 'CareerPath AI Learner';

      root.innerHTML =
        '<section class="card">' +
        '  <h2 class="card-title">Personal Weekly Learning Goals</h2>' +
        '  <form id="pg-goals-form" class="grid-4" style="margin-top:10px;align-items:end;">' +
        '    <div><label class="form-label" for="pg-les">Lessons Target</label><input id="pg-les" type="number" min="1" max="50" class="form-control" value="' + st.weeklyGoals.lessonsTarget + '"></div>' +
        '    <div><label class="form-label" for="pg-wrd">Words Target</label><input id="pg-wrd" type="number" min="1" max="100" class="form-control" value="' + st.weeklyGoals.wordsTarget + '"></div>' +
        '    <div><label class="form-label" for="pg-spk">Speaking Drills Target</label><input id="pg-spk" type="number" min="1" max="30" class="form-control" value="' + st.weeklyGoals.speakingTarget + '"></div>' +
        '    <button type="submit" class="btn btn-secondary">Update Weekly Goals</button>' +
        '  </form>' +
        '</section>' +

        '<section class="card">' +
        '  <div class="section-head"><h2 class="card-title">Achievement Badges (' + earnedCount + ' / ' + badges.length + ' Unlocked)</h2><span class="badge badge-gold">Unlock 5+ badges for Demo Certificate</span></div>' +
        '  <div class="cm-badge-grid">' +
        badges.map(function (b) {
          var ok = b.cur >= b.req;
          return (
            '<article class="cm-badge-card' + (ok ? ' earned' : '') + '">' +
            '  <div style="display:flex;justify-content:space-between;align-items:center;"><span style="font-size:1.5rem;">' + b.icon + '</span><span class="badge ' + (ok ? 'badge-success' : 'badge-navy') + '">' + (ok ? 'Earned ✓' : b.cur + '/' + b.req) + '</span></div>' +
            '  <strong>' + CM.esc(b.title) + '</strong>' +
            '  <span class="card-muted" style="font-size:0.8rem;">Criteria: ' + CM.esc(b.rule) + '</span>' +
            '</article>'
          );
        }).join('') +
        '  </div>' +
        '</section>' +

        '<section class="cm-cert-card">' +
        (certUnlocked
          ? '<span class="badge badge-gold" style="margin-bottom:8px;">DEMO COMPLETION CERTIFICATE (Local Frontend Verification)</span>' +
            '<h2 style="font-size:1.65rem;margin:6px 0;">Certificate of Achievement</h2>' +
            '<p class="card-muted">Presented to</p>' +
            '<h3 style="font-size:1.4rem;color:var(--cp-purple-600);margin:6px 0;">' + CM.esc(learnerName) + '</h3>' +
            '<p>For genuinely completing <strong>' + earnedCount + ' of 7</strong> skill milestones in the CareerPath AI Communication &amp; Personality Development Academy.</p>' +
            '<p class="card-muted" style="font-size:0.78rem;margin-bottom:12px;">Issued locally on ' + CM.esc(CP.storage.todayStr()) + ' • Demo certificate generated from browser LocalStorage activity.</p>' +
            '<button type="button" onclick="window.print()" class="btn btn-secondary no-print">Print / Save Demo Certificate PDF</button>'
          : '<span class="badge badge-navy" style="margin-bottom:8px;">Certificate Locked Until Criteria Met</span>' +
            '<h2 style="margin:6px 0;">Earn ' + (5 - earnedCount) + ' More Badge(s) to Unlock</h2>' +
            '<p class="card-muted" style="margin:0;">Completion certificates are never issued until required learning, vocabulary, speaking, and assessment milestones are satisfied.</p>') +
        '</section>';

      global.document.getElementById('pg-goals-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var curSt = CM.storage.getState();
        curSt.weeklyGoals = {
          lessonsTarget: Number(global.document.getElementById('pg-les').value || 10),
          wordsTarget: Number(global.document.getElementById('pg-wrd').value || 20),
          speakingTarget: Number(global.document.getElementById('pg-spk').value || 5)
        };
        CM.storage.saveState(curSt);
        CP.ui.toast('Weekly goals saved!', 'success');
      });
    }

    render();
  };
})(window);
