/* CareerPath AI - Progress Analytics & Demo Data Management */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});

  function initAnalyticsPage() {
    var root = global.document.getElementById('analytics-root');
    if (!root) return;

    function render() {
      var act = CP.storage.getActivity();
      var cov = CP.coverage.getCoverageSummary();
      var classes = CP.data.getClasses();
      var esc = CP.storage.escapeHtml;
      var pick = CP.lang.pick;

      var total = act.attempts.length;
      var correct = act.attempts.filter(function (a) { return a.isCorrect; }).length;
      var acc = total > 0 ? Math.round((correct / total) * 100) : 0;

      var classBars = classes
        .map(function (c) {
          var cCov = CP.coverage.getClassCoverage(c.id);
          var cAttempts = act.attempts.filter(function (a) { return a.classId === c.id; });
          var cCorrect = cAttempts.filter(function (a) { return a.isCorrect; }).length;
          var cAcc = cAttempts.length ? Math.round((cCorrect / cAttempts.length) * 100) : 0;
          return (
            '<tr>' +
            '  <td><strong>' + esc(pick(c.name)) + '</strong></td>' +
            '  <td>' + cCov.complete + ' / ' + cCov.topics + ' (' + cCov.pct + '%)</td>' +
            '  <td>' + cAttempts.length + '</td>' +
            '  <td>' + cAcc + '%</td>' +
            '</tr>'
          );
        })
        .join('');

      var mockRows = act.mockResults.length
        ? act.mockResults
            .map(function (m) {
              return (
                '<tr>' +
                '  <td>' + esc(m.title) + '</td>' +
                '  <td>' + m.score + '/' + m.maxScore + '</td>' +
                '  <td>' + m.accuracy + '%</td>' +
                '  <td>' + CP.scoring.formatDuration(m.timeTakenSeconds) + '</td>' +
                '  <td>' + esc(new Date(m.submittedAt).toLocaleDateString()) + '</td>' +
                '</tr>'
              );
            })
            .join('')
        : '<tr><td colspan="5" class="card-muted">No mock test history yet.</td></tr>';

      root.innerHTML =
        '<div class="grid-3">' +
        '  <div class="card ring-wrap">' +
        '    <div class="css-ring" style="--pct:' + acc + '"><div class="css-ring-inner">' + acc + '%</div></div>' +
        '    <div><h3 class="card-title">Practice Accuracy</h3><p class="card-muted">' + correct + ' correct out of ' + total + ' attempts</p></div>' +
        '  </div>' +
        '  <div class="card ring-wrap">' +
        '    <div class="css-ring" style="--pct:' + cov.overallCoveragePct + '"><div class="css-ring-inner">' + cov.overallCoveragePct + '%</div></div>' +
        '    <div><h3 class="card-title">Curriculum Coverage</h3><p class="card-muted">' + cov.coveredTopics + ' / ' + cov.totalTopics + ' verified complete topics</p></div>' +
        '  </div>' +
        '  <div class="card">' +
        '    <h3 class="card-title">Demo Data Controls</h3>' +
        '    <p class="card-muted" style="margin:6px 0 12px;">Export your progress JSON or reset local demo storage.</p>' +
        '    <div style="display:flex;gap:8px;flex-wrap:wrap;">' +
        '      <button type="button" class="btn btn-sm btn-outline" id="an-export">Export Activity JSON</button>' +
        '      <button type="button" class="btn btn-sm btn-danger" id="an-reset">Reset Demo Data</button>' +
        '    </div>' +
        '  </div>' +
        '</div>' +

        '<div class="card">' +
        '  <h3 style="margin-bottom:12px;">Class-Wise Curriculum & Practice Breakdown</h3>' +
        '  <div class="table-wrap"><table class="data-table"><thead><tr><th>Class</th><th>Verified Topic Coverage</th><th>Your Attempts</th><th>Your Accuracy</th></tr></thead><tbody>' + classBars + '</tbody></table></div>' +
        '</div>' +

        '<div class="card">' +
        '  <h3 style="margin-bottom:12px;">Mock Test Performance Log</h3>' +
        '  <div class="table-wrap"><table class="data-table"><thead><tr><th>Test Title</th><th>Score</th><th>Accuracy</th><th>Duration</th><th>Date</th></tr></thead><tbody>' + mockRows + '</tbody></table></div>' +
        '</div>';

      global.document.getElementById('an-export').addEventListener('click', function () {
        var blob = new Blob([JSON.stringify(CP.storage.getActivity(), null, 2)], { type: 'application/json' });
        var a = global.document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'careerpath-activity-demo.json';
        a.click();
        CP.ui.toast('Exported demo activity JSON.', 'success');
      });

      global.document.getElementById('an-reset').addEventListener('click', function () {
        CP.ui.openModal({
          title: 'Reset All Local Demo Data?',
          bodyHtml: '<p>This clears your saved demo profile, attempts, mock results, notes, planner tasks, and admin edits from LocalStorage.</p>',
          actions: [
            { label: 'Cancel', cls: 'btn-outline', onClick: CP.ui.closeModal },
            {
              label: 'Confirm Reset',
              cls: 'btn-danger',
              onClick: function () {
                CP.storage.resetAllDemoData();
                CP.ui.closeModal();
                global.location.reload();
              }
            }
          ]
        });
      });
    }

    render();
    global.addEventListener('cp:language-changed', render);
  }

  CP.analytics = {
    initAnalyticsPage: initAnalyticsPage
  };
})(window);
