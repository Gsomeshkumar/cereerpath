/* CareerPath AI - Topic-Wise & Daily Practice Quiz Engine */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});

  function initPracticePage() {
    var container = global.document.getElementById('practice-stage');
    if (!container) return;

    var classSel = global.document.getElementById('pr-class');
    var subSel = global.document.getElementById('pr-subject');
    var topicSel = global.document.getElementById('pr-topic');
    var startBtn = global.document.getElementById('pr-start-btn');

    var classes = CP.data.getClasses();
    var subjects = CP.data.getSubjects();
    var topics = CP.data.getTopics();

    var state = {
      questions: [],
      index: 0,
      answers: {},
      checked: {},
      started: false
    };

    function fillSelectors() {
      var esc = CP.storage.escapeHtml;
      var pick = CP.lang.pick;
      classSel.innerHTML = '<option value="">All Classes</option>' +
        classes.map(function (c) { return '<option value="' + esc(c.id) + '">' + esc(pick(c.name)) + '</option>'; }).join('');
      classSel.value = CP.router.getParam('classId', '') || '';

      var subList = classSel.value ? subjects.filter(function (s) { return s.classId === classSel.value; }) : subjects;
      subSel.innerHTML = '<option value="">All Subjects</option>' +
        subList.map(function (s) { return '<option value="' + esc(s.id) + '">' + esc(pick(s.name)) + '</option>'; }).join('');
      subSel.value = CP.router.getParam('subjectId', '') || '';

      var topList = topics.filter(function (t) {
        if (classSel.value && t.classId !== classSel.value) return false;
        if (subSel.value && t.subjectId !== subSel.value) return false;
        return true;
      });
      topicSel.innerHTML = '<option value="">All Topics</option>' +
        topList.map(function (t) { return '<option value="' + esc(t.id) + '">' + esc(pick(t.title)) + '</option>'; }).join('');
      topicSel.value = CP.router.getParam('topicId', '') || '';
    }

    function startQuiz(overrideQuestions) {
      var list =
        overrideQuestions ||
        CP.data.getQuestions({
          classId: classSel.value,
          subjectId: subSel.value,
          topicId: topicSel.value,
          chapterId: CP.router.getParam('chapterId', ''),
          publishedOnly: true
        });
      if (list.length === 0) {
        container.innerHTML =
          '<div class="empty-state">' +
          '  <h3>No Questions Available for Selection</h3>' +
          '  <p>Select a different topic or add MCQs in Admin & Coverage Manager.</p>' +
          '</div>';
        return;
      }
      state.questions = list;
      state.index = 0;
      state.answers = {};
      state.checked = {};
      state.started = true;
      renderStage();
    }

    function renderStage() {
      if (!state.started) return;
      var q = state.questions[state.index];
      var answeredCount = Object.keys(state.checked).length;
      var correctCount = Object.keys(state.checked).filter(function (qid) {
        var found = state.questions.find(function (x) { return x.id === qid; });
        return found && state.answers[qid] === found.correctIndex;
      }).length;

      var progPct = Math.round(((state.index + 1) / state.questions.length) * 100);

      var cardWrap = global.document.createElement('div');
      cardWrap.innerHTML = CP.questionBank.renderQuestionCard(q, {
        selectedIndex: state.answers[q.id],
        showFeedback: Boolean(state.checked[q.id])
      });

      var footerHtml =
        '<div class="card" style="margin-top:14px;">' +
        '  <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:10px;flex-wrap:wrap;">' +
        '    <span class="badge badge-navy">Question ' + (state.index + 1) + ' / ' + state.questions.length + '</span>' +
        '    <span class="badge badge-success">Checked: ' + answeredCount + ' • Correct: ' + correctCount + '</span>' +
        '  </div>' +
        '  <div class="progress-track" style="margin-bottom:14px;"><div class="progress-fill" style="width:' + progPct + '%"></div></div>' +
        '  <div class="question-actions" style="border-top:none;padding-top:0;">' +
        '    <div style="display:flex;gap:8px;flex-wrap:wrap;">' +
        '      <button type="button" class="btn btn-outline" id="pr-prev" ' + (state.index === 0 ? 'disabled' : '') + '>← Previous</button>' +
        '      <button type="button" class="btn btn-primary" id="pr-check">Check Answer</button>' +
        '      <button type="button" class="btn btn-outline" id="pr-next" ' + (state.index >= state.questions.length - 1 ? 'disabled' : '') + '>Next →</button>' +
        '    </div>' +
        '    <button type="button" class="btn btn-gold" id="pr-finish">Finish & View Summary</button>' +
        '  </div>' +
        '</div>';

      container.innerHTML = '';
      container.appendChild(cardWrap);
      var fDiv = global.document.createElement('div');
      fDiv.innerHTML = footerHtml;
      container.appendChild(fDiv);

      CP.questionBank.bindCardActions(
        cardWrap,
        q,
        {
          selectedIndex: state.answers[q.id],
          onSelect: function (question, idx) {
            state.answers[question.id] = idx;
          }
        },
        renderStage
      );

      global.document.getElementById('pr-prev').addEventListener('click', function () {
        if (state.index > 0) { state.index--; renderStage(); }
      });
      global.document.getElementById('pr-next').addEventListener('click', function () {
        if (state.index < state.questions.length - 1) { state.index++; renderStage(); }
      });
      global.document.getElementById('pr-check').addEventListener('click', function () {
        if (state.answers[q.id] === undefined) {
          CP.ui.toast('Please select an option first.', 'error');
          return;
        }
        if (!state.checked[q.id]) {
          state.checked[q.id] = true;
          CP.storage.recordAttempt({
            questionId: q.id,
            topicId: q.topicId,
            chapterId: q.chapterId,
            subjectId: q.subjectId,
            classId: q.classId,
            isCorrect: state.answers[q.id] === q.correctIndex,
            selectedIndex: state.answers[q.id],
            mode: 'topic-practice'
          });
        }
        renderStage();
      });
      global.document.getElementById('pr-finish').addEventListener('click', function () {
        var total = state.questions.length;
        var attempted = Object.keys(state.answers).length;
        var correct = state.questions.filter(function (item) {
          return state.answers[item.id] === item.correctIndex;
        }).length;
        var acc = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
        container.innerHTML =
          '<div class="card">' +
          '  <h2>Practice Session Complete</h2>' +
          '  <p class="card-muted">Your attempts and any incorrect questions have been saved locally to your Dashboard and Mistake Notebook.</p>' +
          '  <div class="kpi-grid" style="margin:16px 0;">' +
          '    <div class="kpi-card"><span class="kpi-label">Total</span><span class="kpi-value">' + total + '</span></div>' +
          '    <div class="kpi-card"><span class="kpi-label">Attempted</span><span class="kpi-value">' + attempted + '</span></div>' +
          '    <div class="kpi-card"><span class="kpi-label">Correct</span><span class="kpi-value" style="color:var(--cp-success)">' + correct + '</span></div>' +
          '    <div class="kpi-card"><span class="kpi-label">Accuracy</span><span class="kpi-value">' + acc + '%</span></div>' +
          '  </div>' +
          '  <div style="display:flex;gap:10px;flex-wrap:wrap;">' +
          '    <button type="button" class="btn btn-primary" id="pr-restart">Practice Again</button>' +
          '    <a class="btn btn-secondary" href="' + CP.router.url('pages/revision.html') + '">Open Smart Revision</a>' +
          '    <a class="btn btn-outline" href="' + CP.router.url('pages/dashboard.html') + '">Go to Dashboard</a>' +
          '  </div>' +
          '</div>';
        global.document.getElementById('pr-restart').addEventListener('click', function () {
          startQuiz(state.questions);
        });
      });
    }

    classSel.addEventListener('change', function () {
      var subList = classSel.value ? subjects.filter(function (s) { return s.classId === classSel.value; }) : subjects;
      subSel.innerHTML = '<option value="">All Subjects</option>' +
        subList.map(function (s) { return '<option value="' + CP.storage.escapeHtml(s.id) + '">' + CP.storage.escapeHtml(CP.lang.pick(s.name)) + '</option>'; }).join('');
      var topList = topics.filter(function (t) { return !classSel.value || t.classId === classSel.value; });
      topicSel.innerHTML = '<option value="">All Topics</option>' +
        topList.map(function (t) { return '<option value="' + CP.storage.escapeHtml(t.id) + '">' + CP.storage.escapeHtml(CP.lang.pick(t.title)) + '</option>'; }).join('');
    });

    startBtn.addEventListener('click', function () {
      startQuiz();
    });

    fillSelectors();

    // Auto-start if launched with topicId/chapterId/daily/mistake param
    var mode = CP.router.getParam('mode', '');
    if (mode === 'mistakes') {
      var act = CP.storage.getActivity();
      var wrongIds = Object.keys(act.mistakes).filter(function (id) { return !act.mistakes[id].resolved; });
      var qs = CP.data.getQuestions({ publishedOnly: true }).filter(function (q) { return wrongIds.indexOf(q.id) !== -1; });
      if (qs.length) startQuiz(qs);
    } else if (CP.router.getParam('topicId') || CP.router.getParam('chapterId') || mode === 'daily') {
      startQuiz();
    }

    global.addEventListener('cp:language-changed', function () {
      fillSelectors();
      if (state.started) renderStage();
    });
  }

  CP.quiz = {
    initPracticePage: initPracticePage
  };
})(window);
