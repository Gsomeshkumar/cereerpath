/* CareerPath AI - Predefined Demo Doubt Solver & Future AI API Adapter Stub */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});

  // Future backend AI integration contract (no live API key or call in frontend demo)
  var apiAdapter = {
    configured: false,
    endpoint: null,
    askRemote: function () {
      return Promise.reject(new Error('Live AI backend not configured in frontend-only demo mode.'));
    }
  };

  function resolveDoubtLocally(queryText, topicId, chapterId, subjectId, classId) {
    var topics = CP.data.getTopics();
    var questions = CP.data.getQuestions({ publishedOnly: true });
    var pick = CP.lang.pick;
    var qNorm = CP.storage.normalizeText(queryText);
    var tokens = qNorm.split(' ').filter(function (w) { return w.length > 2; });

    var matchedTopics = topics.map(function (t) {
      var score = 0;
      if (topicId && t.id === topicId) score += 100;
      if (chapterId && t.chapterId === chapterId) score += 25;
      if (subjectId && t.subjectId === subjectId) score += 15;
      if (classId && t.classId === classId) score += 10;
      var hay = CP.storage.normalizeText(pick(t.title) + ' ' + pick(t.concepts));
      tokens.forEach(function (tk) {
        if (hay.indexOf(tk) !== -1) score += 12;
      });
      return { topic: t, score: score };
    }).sort(function (a, b) { return b.score - a.score; });

    var primary = matchedTopics[0] && matchedTopics[0].score > 0 ? matchedTopics[0].topic : topics[0];
    var relatedTopics = matchedTopics.slice(1, 4).map(function (m) { return m.topic; });
    var recQuestions = questions.filter(function (q) {
      return primary && (q.topicId === primary.id || q.subjectId === primary.subjectId);
    }).slice(0, 3);

    return {
      sourceLabel: 'Predefined Sample Concept Bank (Local Rule-Based Match)',
      primaryTopic: primary,
      explanation: primary
        ? pick(primary.concepts)
        : 'No exact match found in the sample demo bank. Try selecting a topic directly.',
      formulas: primary && primary.formulas ? primary.formulas.map(pick) : [],
      definitions: primary && primary.definitions ? primary.definitions.map(pick) : [],
      relatedTopics: relatedTopics,
      recommendedQuestions: recQuestions
    };
  }

  function initPage() {
    var root = global.document.getElementById('doubt-root');
    if (!root) return;

    var lastAnswer = null;

    function render() {
      var act = CP.storage.getActivity();
      var esc = CP.storage.escapeHtml;
      var pick = CP.lang.pick;
      var classes = CP.data.getClasses();
      var subjects = CP.data.getSubjects();
      var chapters = CP.data.getChapters({ publishedOnly: true });
      var topics = CP.data.getTopics();
      var history = act.doubtHistory || [];

      root.innerHTML =
        '<div class="notice-banner info">Sample &amp; AI Answer Bank: Matches verified syllabus concepts locally in Demo Mode (zero API keys exposed) and supports backend endpoint connection via <a href="../ai/ai-hub.html">AI Hub Settings</a>.</div>' +

        '<div class="card">' +
        '  <h2 class="card-title" style="margin-bottom:12px;">Ask an Academic or Concept Doubt</h2>' +
        '  <form id="ds-form" class="form-grid">' +
        '    <div class="form-group"><label class="form-label" for="ds-class">Class</label><select id="ds-class" class="form-control"><option value="">Any Class</option>' +
        classes.map(function (c) { return '<option value="' + esc(c.id) + '">' + esc(pick(c.name)) + '</option>'; }).join('') +
        '    </select></div>' +
        '    <div class="form-group"><label class="form-label" for="ds-sub">Subject</label><select id="ds-sub" class="form-control"><option value="">Any Subject</option>' +
        subjects.map(function (s) { return '<option value="' + esc(s.id) + '">' + esc(pick(s.name)) + ' (' + esc(s.classId) + ')</option>'; }).join('') +
        '    </select></div>' +
        '    <div class="form-group"><label class="form-label" for="ds-chap">Chapter</label><select id="ds-chap" class="form-control"><option value="">Any Chapter</option>' +
        chapters.map(function (c) { return '<option value="' + esc(c.id) + '">' + esc(pick(c.title)) + '</option>'; }).join('') +
        '    </select></div>' +
        '    <div class="form-group"><label class="form-label" for="ds-top">Topic</label><select id="ds-top" class="form-control"><option value="">Auto-Match Topic</option>' +
        topics.map(function (t) { return '<option value="' + esc(t.id) + '">' + esc(pick(t.title)) + '</option>'; }).join('') +
        '    </select></div>' +
        '    <div class="form-group full"><label class="form-label" for="ds-query">Your Question or Pasted Study Text (English or Telugu)</label><textarea id="ds-query" class="form-control" required placeholder="e.g. Why does parallel resistance decrease total resistance? or paste paragraph notes..."></textarea></div>' +
        '    <div class="form-group full"><label class="form-label" for="ds-doc">Optional Local Study Note Excerpt (.txt / .md — server doc upload requires backend)</label><input id="ds-doc" type="file" accept=".txt,.md" class="form-control"></div>' +
        '    <div class="form-group full" style="flex-direction:row;gap:10px;flex-wrap:wrap;"><button type="submit" class="btn btn-primary">Solve Step-by-Step →</button><a class="btn btn-outline" href="../ai/study-assistant.html">Open Full AI Study Chat</a></div>' +
        '  </form>' +
        '</div>' +

        (lastAnswer
          ? '<div class="card">' +
            '  <div class="card-header"><h3 class="card-title">' + esc(pick(lastAnswer.primaryTopic.title)) + '</h3><span class="badge badge-purple">' + esc(lastAnswer.sourceLabel) + '</span></div>' +
            '  <p>' + esc(lastAnswer.explanation) + '</p>' +
            (lastAnswer.formulas.length ? '<div class="explanation-box" style="margin:8px 0;"><strong>Formula(s):</strong> ' + lastAnswer.formulas.map(esc).join(' | ') + '</div>' : '') +
            '  <div style="margin-top:12px;"><strong>Related Topics:</strong><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px;">' +
            lastAnswer.relatedTopics.map(function (rt) {
              return '<a class="btn btn-sm btn-outline" href="' + CP.router.url('pages/practice.html', { topicId: rt.id }) + '">' + esc(pick(rt.title)) + '</a>';
            }).join('') +
            '  </div></div>' +
            '  <div style="margin-top:12px;"><strong>Recommended Practice Questions:</strong><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px;">' +
            lastAnswer.recommendedQuestions.map(function (rq) {
              return '<a class="btn btn-sm btn-secondary" href="' + CP.router.url('pages/practice.html', { topicId: rq.topicId }) + '">Practice ' + esc(rq.id) + ' →</a>';
            }).join('') +
            '  </div></div>' +
            '</div>'
          : '') +

        '<div class="card">' +
        '  <h3 class="card-title" style="margin-bottom:10px;">Saved Doubt History (' + history.length + ')</h3>' +
        (history.length
          ? '<div style="display:flex;flex-direction:column;gap:8px;">' +
            history.slice(0, 8).map(function (h) {
              return '<div class="roadmap-step"><div style="flex:1;"><strong>' + esc(h.query) + '</strong><div class="card-muted">Matched: ' + esc(h.matchedTopic) + ' • ' + esc(new Date(h.at).toLocaleString()) + '</div></div></div>';
            }).join('') + '</div>'
          : '<p class="card-muted">No doubts asked yet.</p>') +
        '</div>';

      var docInp = global.document.getElementById('ds-doc');
      if (docInp) {
        docInp.addEventListener('change', function (e) {
          var f = e.target.files && e.target.files[0];
          if (!f) return;
          var reader = new FileReader();
          reader.onload = function () {
            var excerpt = String(reader.result || '').slice(0, 1200);
            var qArea = global.document.getElementById('ds-query');
            if (qArea) qArea.value = (qArea.value ? qArea.value + '\n\n' : '') + 'Explain this study note excerpt:\n' + excerpt;
          };
          reader.readAsText(f);
        });
      }

      global.document.getElementById('ds-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var qTxt = global.document.getElementById('ds-query').value.trim();
        var cls = global.document.getElementById('ds-class').value;
        var sub = global.document.getElementById('ds-sub').value;
        var chap = global.document.getElementById('ds-chap').value;
        var top = global.document.getElementById('ds-top').value;

        lastAnswer = resolveDoubtLocally(qTxt, top, chap, sub, cls);
        var a = CP.storage.getActivity();
        if (!a.doubtHistory) a.doubtHistory = [];
        a.doubtHistory.unshift({
          id: 'dbt-' + Date.now(),
          query: qTxt,
          matchedTopic: lastAnswer.primaryTopic ? CP.lang.pick(lastAnswer.primaryTopic.title) : 'General',
          at: new Date().toISOString()
        });
        CP.storage.saveActivity(a);
        CP.storage.logActivity('doubt', 'Asked doubt: ' + qTxt.slice(0, 40));
        render();
      });
    }

    render();
    global.addEventListener('cp:language-changed', render);
  }

  CP.doubtSolver = {
    apiAdapter: apiAdapter,
    resolveDoubtLocally: resolveDoubtLocally,
    initPage: initPage
  };
})(window);
