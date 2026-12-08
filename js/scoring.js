/* CareerPath AI - Scoring Calculator & Test Result Review Renderer */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});

  function calculateResult(config) {
    var questions = config.questions || [];
    var answers = config.answers || {};
    var total = questions.length;
    var attempted = 0;
    var correct = 0;
    var incorrect = 0;
    var topicMap = {};
    var review = [];

    questions.forEach(function (q) {
      var sel = answers[q.id];
      var isAttempted = sel !== undefined && sel !== null;
      var isCorrect = isAttempted && sel === q.correctIndex;
      if (isAttempted) {
        attempted++;
        if (isCorrect) correct++;
        else incorrect++;
      }

      if (!topicMap[q.topicId]) {
        var tp = CP.data.findById('topics', q.topicId);
        topicMap[q.topicId] = {
          topicId: q.topicId,
          title: tp ? tp.title : { en: q.topicId, te: q.topicId },
          total: 0,
          correct: 0,
          attempted: 0
        };
      }
      topicMap[q.topicId].total++;
      if (isAttempted) topicMap[q.topicId].attempted++;
      if (isCorrect) topicMap[q.topicId].correct++;

      review.push({
        questionId: q.id,
        selectedIndex: isAttempted ? sel : null,
        correctIndex: q.correctIndex,
        isCorrect: isCorrect,
        isAttempted: isAttempted
      });
    });

    var neg = Number(config.negativeMark || 0);
    var rawScore = correct * 1 - incorrect * neg;
    var score = Math.round(rawScore * 100) / 100;
    var accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;

    return {
      id: 'res-' + Date.now(),
      title: config.title || 'Mock Test',
      examId: config.examId || '',
      totalQuestions: total,
      attempted: attempted,
      unattempted: total - attempted,
      correct: correct,
      incorrect: incorrect,
      score: score,
      maxScore: total,
      accuracy: accuracy,
      timeTakenSeconds: config.timeTakenSeconds || 0,
      topicBreakdown: Object.values(topicMap),
      review: review,
      submittedAt: new Date().toISOString()
    };
  }

  function formatDuration(sec) {
    sec = Math.max(0, Math.floor(sec || 0));
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  function initResultPage() {
    var root = global.document.getElementById('result-root');
    if (!root) return;

    var resId = CP.router.getParam('id', '');
    var act = CP.storage.getActivity();
    var result = null;
    if (resId) {
      result = (act.mockResults || []).find(function (r) { return r.id === resId; });
    }
    if (!result) {
      result = CP.storage.getItem(CP.storage.KEYS.LAST_RESULT, null) || (act.mockResults && act.mockResults[0]);
    }

    if (!result) {
      root.innerHTML =
        '<div class="empty-state">' +
        '  <h3>No Mock Test Result Found</h3>' +
        '  <p>Complete a mock test to view detailed scores, accuracy, and answer explanations.</p>' +
        '  <a class="btn btn-primary" href="' + CP.router.url('pages/mock-test.html') + '">Take a Mock Test</a>' +
        '</div>';
      return;
    }

    function render() {
      var esc = CP.storage.escapeHtml;
      var pick = CP.lang.pick;
      var letters = ['A', 'B', 'C', 'D'];

      var topicRows = (result.topicBreakdown || [])
        .map(function (tb) {
          var pct = tb.total > 0 ? Math.round((tb.correct / tb.total) * 100) : 0;
          return (
            '<div class="bar-row">' +
            '  <span class="bar-row-label">' + esc(pick(tb.title)) + '</span>' +
            '  <div class="progress-track"><div class="progress-fill ' + (pct >= 70 ? 'success' : pct >= 40 ? 'gold' : 'warning') + '" style="width:' + pct + '%"></div></div>' +
            '  <span class="bar-row-val">' + tb.correct + '/' + tb.total + '</span>' +
            '</div>'
          );
        })
        .join('');

      var reviewCards = (result.review || [])
        .map(function (item, i) {
          var q = CP.data.findById('questions', item.questionId);
          if (!q) return '';
          var statusBadge = !item.isAttempted
            ? '<span class="badge badge-warning">Unattempted</span>'
            : item.isCorrect
              ? '<span class="badge badge-success">Correct</span>'
              : '<span class="badge badge-danger">Incorrect</span>';

          var opts = (q.options || [])
            .map(function (opt, idx) {
              var cls = 'option-btn';
              if (idx === q.correctIndex) cls += ' correct';
              else if (item.selectedIndex === idx && !item.isCorrect) cls += ' incorrect';
              return (
                '<div class="' + cls + '">' +
                '  <span class="option-key">' + (letters[idx] || idx + 1) + '</span>' +
                '  <span>' + esc(pick(opt)) + '</span>' +
                '</div>'
              );
            })
            .join('');

          return (
            '<article class="question-card">' +
            '  <div class="question-meta-row">' +
            '    <strong>Q' + (i + 1) + ' • ' + esc(q.id) + '</strong>' +
            statusBadge +
            '  </div>' +
            (q.context ? '<div class="question-context-box">' + esc(pick(q.context)) + '</div>' : '') +
            '  <div class="question-prompt">' + esc(pick(q.prompt)) + '</div>' +
            '  <div class="options-list">' + opts + '</div>' +
            '  <div class="explanation-box">' +
            '    <strong>Explanation:</strong> ' + esc(pick(q.explanation)) +
            '  </div>' +
            '</article>'
          );
        })
        .join('');

      root.innerHTML =
        '<div class="card">' +
        '  <div class="card-header">' +
        '    <div>' +
        '      <h2 style="margin-bottom:4px;">' + esc(result.title) + '</h2>' +
        '      <p class="card-muted">Submitted: ' + esc(new Date(result.submittedAt).toLocaleString()) + '</p>' +
        '    </div>' +
        '    <div style="display:flex;gap:8px;flex-wrap:wrap;">' +
        '      <a class="btn btn-primary" href="' + CP.router.url('pages/mock-test.html') + '">New Mock Test</a>' +
        '      <a class="btn btn-outline" href="' + CP.router.url('pages/dashboard.html') + '">Dashboard</a>' +
        '    </div>' +
        '  </div>' +
        '  <div class="kpi-grid">' +
        '    <div class="kpi-card"><span class="kpi-label">Score</span><span class="kpi-value">' + result.score + ' / ' + result.maxScore + '</span></div>' +
        '    <div class="kpi-card"><span class="kpi-label">Accuracy</span><span class="kpi-value" style="color:var(--cp-purple-600)">' + result.accuracy + '%</span></div>' +
        '    <div class="kpi-card"><span class="kpi-label">Attempted / Unattempted</span><span class="kpi-value">' + result.attempted + ' / ' + result.unattempted + '</span></div>' +
        '    <div class="kpi-card"><span class="kpi-label">Correct / Incorrect</span><span class="kpi-value"><span style="color:var(--cp-success)">' + result.correct + '</span> / <span style="color:var(--cp-danger)">' + result.incorrect + '</span></span></div>' +
        '    <div class="kpi-card"><span class="kpi-label">Time Taken</span><span class="kpi-value">' + formatDuration(result.timeTakenSeconds) + '</span></div>' +
        '  </div>' +
        '</div>' +
        '<div class="card">' +
        '  <h3 style="margin-bottom:12px;">Topic-Wise Performance</h3>' +
        '  <div class="css-bar-chart">' + (topicRows || '<p class="card-muted">No topic breakdown available.</p>') + '</div>' +
        '</div>' +
        '<div style="display:flex;flex-direction:column;gap:14px;">' +
        '  <h3 style="margin:0;">Detailed Answer Review</h3>' +
        reviewCards +
        '</div>';
    }

    render();
    global.addEventListener('cp:language-changed', render);
  }

  CP.scoring = {
    calculateResult: calculateResult,
    formatDuration: formatDuration,
    initResultPage: initResultPage
  };
})(window);
