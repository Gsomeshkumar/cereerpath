/* CareerPath AI - Knowledge Challenge Arena (Speed Quiz, Tournaments, Badges & Local Demo Scoreboard) */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});
  var NG = (CP.nextgen = CP.nextgen || {});
  var ARENA_KEY = 'cp_ng_arena_v1';

  NG.initChallengeArena = function () {
    var root = global.document.getElementById('ng-arena-root');
    if (!root) return;

    var mode = null;
    var qs = [];
    var idx = 0;
    var score = 0;
    var secLeft = 60;
    var timerId = null;
    var finished = null;
    var reviewLog = [];

    function getArena() {
      return CP.storage.getItem(ARENA_KEY, { scores: [], bestSpeed: 0 });
    }

    function stopTimer() {
      if (timerId) { clearInterval(timerId); timerId = null; }
    }

    function getPoolForTrack(catLabel) {
      var all = (NG.getData().aptitude || []).slice();
      if (catLabel === 'Daily All-Rounder' || catLabel === '60s Speed Quiz') return all;
      return all.filter(function (q) { return q.category === catLabel; });
    }

    function startChallenge(catLabel, durationSec) {
      stopTimer();
      var pool = getPoolForTrack(catLabel);
      qs = pool.sort(function () { return 0.5 - Math.random(); });
      if (catLabel === 'Daily All-Rounder' && qs.length > 15) qs = qs.slice(0, 15);
      mode = catLabel;
      idx = 0;
      score = 0;
      secLeft = durationSec;
      finished = null;
      reviewLog = [];
      render();
      timerId = setInterval(function () {
        secLeft -= 1;
        var cl = global.document.getElementById('ar-clock');
        if (cl) cl.textContent = secLeft + 's';
        if (secLeft <= 0) finishChallenge();
      }, 1000);
    }

    function finishChallenge() {
      stopTimer();
      var arena = getArena();
      var user = CP.auth && CP.auth.getCurrentUser ? CP.auth.getCurrentUser() : null;
      var entry = {
        name: (user && user.fullName) ? user.fullName : 'You (Local Session)',
        challenge: mode,
        score: score,
        total: qs.length,
        at: new Date().toISOString().slice(0, 10)
      };
      arena.scores.unshift(entry);
      arena.scores = arena.scores.slice(0, 20);
      if (mode === '60s Speed Quiz' && score > arena.bestSpeed) arena.bestSpeed = score;
      CP.storage.setItem(ARENA_KEY, arena);
      finished = entry;
      render();
    }

    function render() {
      var arena = getArena();
      var esc = NG.esc;
      var allApt = NG.getData().aptitude || [];

      if (finished) {
        root.innerHTML =
          '<section class="card">' +
          '  <span class="badge badge-gold">Challenge Complete!</span>' +
          '  <h2 class="card-title" style="margin-top:8px;">' + esc(finished.challenge) + '</h2>' +
          '  <div class="nc-stat-row" style="margin:12px 0;">' +
          '    <div class="nc-stat-card"><strong>' + finished.score + ' / ' + finished.total + '</strong><span>Final Score</span></div>' +
          '    <div class="nc-stat-card"><strong>' + Math.round((finished.score / Math.max(1, finished.total)) * 100) + '%</strong><span>Accuracy</span></div>' +
          '  </div>' +
          (reviewLog.length
            ? '<div style="display:flex;flex-direction:column;gap:8px;margin:12px 0;">' +
              reviewLog.map(function (r, i) {
                var ok = r.picked === r.ans;
                return '<div class="nc-topic-box" style="border-left:4px solid ' + (ok ? '#10B981' : '#EF4444') + ';">' +
                  '<strong>' + (ok ? '✓' : '✗') + ' Q' + (i + 1) + ': ' + esc(r.q) + '</strong>' +
                  '<div class="card-muted" style="font-size:0.82rem;margin-top:4px;">Your Answer: <strong>' + esc(r.picked) + '</strong> • Correct: <strong>' + esc(r.ans) + '</strong><br>' + esc(r.exp) + '</div>' +
                  '</div>';
              }).join('') +
              '</div>'
            : '') +
          '  <button type="button" id="ar-back" class="btn btn-secondary">Back to Arena Hub</button>' +
          '</section>';
        global.document.getElementById('ar-back').addEventListener('click', function () { finished = null; mode = null; render(); });
        return;
      }

      if (mode && qs.length) {
        var cur = qs[idx];
        root.innerHTML =
          '<section class="card">' +
          '  <div class="test-topbar" style="margin-bottom:14px;"><strong>' + esc(mode) + ' • Q' + (idx + 1) + '/' + qs.length + ' • Score: ' + score + '</strong><span id="ar-clock" class="timer-pill">' + secLeft + 's</span></div>' +
          '  <h2 class="card-title">' + esc(cur.q) + '</h2>' +
          '  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin:14px 0;">' +
          cur.options.map(function (opt) {
            return '<button type="button" class="nc-opt-btn ar-opt" data-opt="' + esc(opt) + '">' + esc(opt) + '</button>';
          }).join('') +
          '  </div>' +
          '  <button type="button" id="ar-quit" class="btn btn-sm btn-outline">End Early &amp; Save</button>' +
          '</section>';

        root.querySelectorAll('.ar-opt').forEach(function (b) {
          b.addEventListener('click', function () {
            var picked = b.getAttribute('data-opt');
            if (picked === cur.ans) score += 1;
            reviewLog.push({ q: cur.q, picked: picked, ans: cur.ans, exp: cur.exp || '' });
            if (idx + 1 < qs.length) { idx += 1; render(); }
            else finishChallenge();
          });
        });
        global.document.getElementById('ar-quit').addEventListener('click', finishChallenge);
        return;
      }

      var tracks = [
        { title: 'Daily All-Rounder', secs: 180, desc: '15-question mixed tournament across Syllabus, GK, Quant, Verbal & Reasoning.' },
        { title: '60s Speed Quiz', secs: 60, desc: 'Rapid-fire 60-second sprint across all ' + allApt.length + ' questions — beat your record!' },
        { title: 'General Knowledge', secs: 120, desc: 'Indian Constitution, Geography, History, Economy & Everyday GK.' },
        { title: 'Mathematics Challenge', secs: 120, desc: 'Quadratics, Arithmetic Progressions, Matrices, Derivatives & Geometry.' },
        { title: 'Science Challenge', secs: 120, desc: 'Physics circuits, Chemistry formulas, Genetics & Cellular Biology.' },
        { title: 'Logical Reasoning', secs: 120, desc: 'Number Series, Coding-Decoding, Direction Sense & Clocks.' },
        { title: 'Quantitative Aptitude', secs: 120, desc: 'Percentages, Speed & Distance, Ratio, Work & Simple Interest.' },
        { title: 'Verbal Ability', secs: 90, desc: 'Synonyms, Grammar, Prepositions, Passive Voice & Question Tags.' }
      ];

      root.innerHTML =
        '<section class="grid-3">' +
        tracks.map(function (t) {
          var qCount = t.title === 'Daily All-Rounder' ? Math.min(15, allApt.length) : getPoolForTrack(t.title).length;
          return (
            '<article class="card card-hover">' +
            '  <div class="card-header"><span class="badge badge-purple">' + qCount + ' Questions</span><span class="badge badge-gold">' + t.secs + 's</span></div>' +
            '  <h3 class="card-title">' + esc(t.title) + '</h3>' +
            '  <p class="card-muted" style="font-size:0.84rem;margin:6px 0 12px;">' + esc(t.desc) + '</p>' +
            '  <button type="button" class="btn btn-sm btn-secondary ar-go" data-title="' + esc(t.title) + '" data-secs="' + t.secs + '">Start Challenge →</button>' +
            '</article>'
          );
        }).join('') +
        '</section>' +
        '<section class="card">' +
        '  <div class="section-head"><h2 class="card-title">Personal Leaderboard &amp; Achievement Log (Local Demo Data)</h2><span class="badge badge-gold">Best 60s Speed Score: ' + arena.bestSpeed + '</span></div>' +
        '  <p class="card-muted" style="font-size:0.8rem;">Transparency Note: Scores below come strictly from your actual browser challenge runs (never fabricated live rankings).</p>' +
        (arena.scores.length
          ? '<div class="table-wrap"><table class="data-table"><thead><tr><th>Rank</th><th>Participant</th><th>Challenge</th><th>Score</th><th>Date</th></tr></thead><tbody>' +
            arena.scores.slice().sort(function (a, b) { return b.score - a.score; }).slice(0, 10).map(function (s, i) {
              return '<tr><td><strong>#' + (i + 1) + '</strong></td><td>' + esc(s.name) + '</td><td>' + esc(s.challenge) + '</td><td><strong>' + s.score + '/' + s.total + '</strong></td><td>' + esc(s.at) + '</td></tr>';
            }).join('') +
            '</tbody></table></div>'
          : '<div class="empty-state"><h3>No Arena runs recorded yet</h3><p>Complete any speed quiz or tournament above to claim #1 on your personal leaderboard.</p></div>') +
        '</section>';

      root.querySelectorAll('.ar-go').forEach(function (b) {
        b.addEventListener('click', function () {
          startChallenge(b.getAttribute('data-title'), Number(b.getAttribute('data-secs')));
        });
      });
    }

    render();
  };
})(window);
