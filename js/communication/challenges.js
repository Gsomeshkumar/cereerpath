/* Communication Academy - Daily Communication Challenges (9 Daily Habits + 1-Min Timer) */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});
  var CM = (CP.commAcademy = CP.commAcademy || {});

  CM.initChallengesPage = function () {
    var root = global.document.getElementById('cm-challenges-root');
    if (!root) return;

    var secLeft = 60;
    var timerId = null;
    var running = false;

    function fmt(s) {
      return '00:' + String(Math.max(0, s)).padStart(2, '0');
    }

    function render() {
      var d = CM.storage.getData();
      var todayDone = CM.storage.getTodayChallenges();
      var pct = Math.round((todayDone.length / d.challenges.length) * 100);

      root.innerHTML =
        '<section class="card">' +
        '  <div class="section-head">' +
        '    <div><h2 class="card-title">Today\'s Challenge Progress (' + CP.storage.todayStr() + ')</h2><p class="card-muted" style="margin:0;">Complete all 9 bite-sized habits daily to build unstoppable fluency.</p></div>' +
        '    <div style="text-align:right;"><div id="dc-clock" class="cm-timer-clock">' + fmt(secLeft) + '</div><span class="card-muted" style="font-size:0.75rem;">1-Min Speak Challenge Timer</span></div>' +
        '  </div>' +
        '  <div class="progress-track" style="margin-bottom:10px;"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
        '  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
        '    <strong>Completed Today: ' + todayDone.length + ' / ' + d.challenges.length + ' (' + pct + '%)</strong>' +
        '    <div style="display:flex;gap:8px;">' +
        '      <button type="button" id="dc-timer-btn" class="btn btn-sm btn-secondary">' + (running ? '⏸ Pause 1-Min Timer' : '▶ Start 1-Min Timer') + '</button>' +
        '      <button type="button" id="dc-timer-reset" class="btn btn-sm btn-outline">Reset 60s</button>' +
        '    </div>' +
        '  </div>' +
        '</section>' +
        '<section class="grid-3">' +
        d.challenges.map(function (c, i) {
          var done = todayDone.indexOf(c.id) !== -1;
          return (
            '<article class="card">' +
            '  <div class="card-header"><span class="badge badge-purple">Challenge ' + (i + 1) + ' • ' + c.mins + 'm</span><span class="badge ' + (done ? 'badge-success' : 'badge-gold') + '">' + (done ? 'Done ✓' : 'Pending') + '</span></div>' +
            '  <h3 class="card-title">' + CM.esc(c.title.en) + '</h3>' +
            '  <div class="card-muted" style="font-size:0.82rem;margin-bottom:6px;">' + CM.esc(c.title.te) + '</div>' +
            '  <p style="font-size:0.86rem;margin:0 0 12px;">' + CM.esc(c.desc) + '</p>' +
            '  <div style="display:flex;gap:8px;flex-wrap:wrap;">' +
            '    <a class="btn btn-sm btn-outline" href="' + CM.esc(c.page) + '">Go to Lab →</a>' +
            '    <button type="button" class="btn btn-sm ' + (done ? 'btn-outline' : 'btn-secondary') + ' dc-toggle" data-id="' + CM.esc(c.id) + '">' + (done ? 'Undo' : 'Mark Complete ✓') + '</button>' +
            '  </div>' +
            '</article>'
          );
        }).join('') +
        '</section>';

      global.document.getElementById('dc-timer-btn').addEventListener('click', function () {
        if (running) { clearInterval(timerId); timerId = null; running = false; render(); return; }
        running = true;
        timerId = setInterval(function () {
          secLeft -= 1;
          var clk = global.document.getElementById('dc-clock');
          if (clk) clk.textContent = fmt(secLeft);
          if (secLeft <= 0) {
            clearInterval(timerId); timerId = null; running = false;
            CM.storage.toggleDailyChallenge('dc-1');
            CP.ui.toast('1-Minute Speaking Challenge Completed!', 'success');
            render();
          }
        }, 1000);
        render();
      });

      global.document.getElementById('dc-timer-reset').addEventListener('click', function () {
        if (timerId) { clearInterval(timerId); timerId = null; }
        running = false; secLeft = 60; render();
      });

      root.querySelectorAll('.dc-toggle').forEach(function (b) {
        b.addEventListener('click', function () {
          CM.storage.toggleDailyChallenge(b.getAttribute('data-id')); render();
        });
      });
    }

    render();
  };
})(window);
