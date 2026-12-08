/* CareerPath AI - Timed Mock Test Engine with Question Palette & Anti-Double-Submit */
(function (global) {
 'use strict';

 var CP = (global.CP = global.CP || {});

 function initMockTestPage() {
 var setupCard = global.document.getElementById('mock-setup-card');
 var runnerWrap = global.document.getElementById('mock-runner-wrap');
 if (!setupCard || !runnerWrap) return;

 var selClass = global.document.getElementById('mt-class');
 var selSub = global.document.getElementById('mt-subject');
 var selChap = global.document.getElementById('mt-chapter');
 var selTopic = global.document.getElementById('mt-topic');
 var selExam = global.document.getElementById('mt-exam');
 var selDiff = global.document.getElementById('mt-difficulty');
 var selCount = global.document.getElementById('mt-count');
 var selDuration = global.document.getElementById('mt-duration');
 var startBtn = global.document.getElementById('mt-start-btn');

 var state = {
 questions: [],
 index: 0,
 answers: {},
 marked: {},
 visited: {},
 durationSec: 600,
 remainingSec: 600,
 timerId: null,
 submitted: false,
 title: 'Custom Mock Test'
 };

 function computeMatchingPool() {
 var examObj = selExam.value ? CP.data.findById('exams', selExam.value) : null;
 var pool = CP.data.getQuestions({
 classId: selClass.value,
 subjectId: selSub.value,
 chapterId: selChap.value,
 topicId: selTopic.value,
 difficulty: selDiff.value,
 publishedOnly: true
 });
 if (examObj) {
 var examPool = pool.filter(function (q) {
 var qExams = q.examIds || (q.examId ? [q.examId] : []);
 return (
 qExams.indexOf(examObj.id) !== -1 ||
 (examObj.chapterIds || []).indexOf(q.chapterId) !== -1 ||
 (!selClass.value && !selSub.value && !selChap.value && !selTopic.value && (examObj.classIds || []).indexOf(q.classId) !== -1)
 );
 });
 if (examPool.length > 0) pool = examPool;
 }
 return pool;
 }

 function updatePoolHint() {
 var hintEl = global.document.getElementById('mt-pool-hint');
 if (!hintEl) return;
 var pool = computeMatchingPool();
 hintEl.innerHTML = 'Matching Questions Ready: <strong>' + pool.length + ' MCQs</strong>';
 }

 function refreshCascadeOptions() {
 var esc = CP.storage.escapeHtml;
 var pick = CP.lang.pick;
 var cid = selClass.value;
 var prevSub = selSub.value;
 var subs = CP.data.getSubjects(cid || null);
 selSub.innerHTML = '<option value="">All Subjects (' + subs.length + ')</option>' +
 subs.map(function (s) {
 var lbl = cid ? pick(s.name) : pick(s.name) + ' (' + s.classId + ')';
 return '<option value="' + esc(s.id) + '">' + esc(lbl) + '</option>';
 }).join('');
 if (prevSub && subs.some(function (s) { return s.id === prevSub; })) selSub.value = prevSub;

 var sid = selSub.value;
 var prevChap = selChap.value;
 var chaps = CP.data.getChapters({ classId: cid || undefined, subjectId: sid || undefined, publishedOnly: true });
 selChap.innerHTML = '<option value="">All Chapters (' + chaps.length + ')</option>' +
 chaps.map(function (c) { return '<option value="' + esc(c.id) + '">' + esc(pick(c.title)) + '</option>'; }).join('');
 if (prevChap && chaps.some(function (c) { return c.id === prevChap; })) selChap.value = prevChap;

 var chid = selChap.value;
 var prevTopic = selTopic.value;
 var topics = CP.data.getTopics({ classId: cid || undefined, subjectId: sid || undefined, chapterId: chid || undefined });
 selTopic.innerHTML = '<option value="">All Topics (' + topics.length + ')</option>' +
 topics.map(function (t) { return '<option value="' + esc(t.id) + '">' + esc(pick(t.title)) + '</option>'; }).join('');
 if (prevTopic && topics.some(function (t) { return t.id === prevTopic; })) selTopic.value = prevTopic;

 updatePoolHint();
 }

 function populateSetup() {
 var esc = CP.storage.escapeHtml;
 var pick = CP.lang.pick;
 var prevCls = selClass.value;
 selClass.innerHTML = '<option value="">All Classes (1–12)</option>' +
 CP.data.getClasses().map(function (c) { return '<option value="' + esc(c.id) + '">' + esc(pick(c.name)) + '</option>'; }).join('');
 if (prevCls) selClass.value = prevCls;

 var prevEx = selExam.value;
 selExam.innerHTML = '<option value="">General Mock Test (All Exams)</option>' +
 CP.data.getExams('all').map(function (e) { return '<option value="' + esc(e.id) + '">' + esc(pick(e.name)) + '</option>'; }).join('');

 var presetExam = CP.router.getParam('examId', '');
 if (presetExam) selExam.value = presetExam;
 else if (prevEx) selExam.value = prevEx;

 refreshCascadeOptions();
 }

 selClass.addEventListener('change', refreshCascadeOptions);
 selSub.addEventListener('change', refreshCascadeOptions);
 selChap.addEventListener('change', refreshCascadeOptions);
 selTopic.addEventListener('change', updatePoolHint);
 selExam.addEventListener('change', updatePoolHint);
 selDiff.addEventListener('change', updatePoolHint);

 function stopTimer() {
 if (state.timerId) {
 clearInterval(state.timerId);
 state.timerId = null;
 }
 }

 function submitTest(autoTimeout) {
 if (state.submitted) return;
 state.submitted = true;
 stopTimer();

 var taken = state.durationSec - state.remainingSec;
 var result = CP.scoring.calculateResult({
 title: state.title + (autoTimeout ? ' (Auto-Submitted)' : ''),
 examId: selExam.value,
 questions: state.questions,
 answers: state.answers,
 timeTakenSeconds: taken
 });

 // Record individual attempts into activity & mistake notebook
 state.questions.forEach(function (q) {
 if (state.answers[q.id] !== undefined) {
 CP.storage.recordAttempt({
 questionId: q.id,
 topicId: q.topicId,
 chapterId: q.chapterId,
 subjectId: q.subjectId,
 classId: q.classId,
 isCorrect: state.answers[q.id] === q.correctIndex,
 selectedIndex: state.answers[q.id],
 mode: 'mock-test'
 });
 }
 });

 CP.storage.saveMockResult(result);
 CP.router.navigate('pages/test-result.html', { id: result.id });
 }

 function confirmSubmit() {
 if (state.submitted) return;
 var answered = Object.keys(state.answers).length;
 var total = state.questions.length;
 CP.ui.openModal({
 title: 'Confirm Mock Test Submission',
 bodyHtml:
 '<p>You have answered <strong>' + answered + '</strong> out of <strong>' + total + '</strong> questions.</p>' +
 '<p class="card-muted">Once submitted, answers are locked and you will be taken to your Score & Review report.</p>',
 actions: [
 { label: 'Continue Test', cls: 'btn-outline', onClick: CP.ui.closeModal },
 {
 label: 'Submit Test Now',
 cls: 'btn-primary',
 onClick: function () {
 CP.ui.closeModal();
 submitTest(false);
 }
 }
 ]
 });
 }

 function updateTimerEl() {
 var pill = global.document.getElementById('mt-timer');
 if (!pill) return;
 pill.textContent = '⏱ ' + CP.scoring.formatDuration(state.remainingSec);
 pill.classList.toggle('urgent', state.remainingSec <= 60);
 }

 function renderRunner() {
 var q = state.questions[state.index];
 state.visited[q.id] = true;
 var esc = CP.storage.escapeHtml;
 var pick = CP.lang.pick;
 var letters = ['A', 'B', 'C', 'D'];

 var optionsHtml = (q.options || [])
 .map(function (opt, idx) {
 var isSel = state.answers[q.id] === idx;
 return (
 '<button type="button" class="option-btn' + (isSel ? ' selected' : '') + '" data-mt-opt="' + idx + '">' +
 ' <span class="option-key">' + (letters[idx] || idx + 1) + '</span>' +
 ' <span>' + esc(pick(opt)) + '</span>' +
 '</button>'
 );
 })
 .join('');

 var paletteHtml = state.questions
 .map(function (item, i) {
 var hasAns = state.answers[item.id] !== undefined;
 var isMarked = Boolean(state.marked[item.id]);
 var cls = 'palette-btn';
 if (i === state.index) cls += ' current';
 if (hasAns && isMarked) cls += ' answered-marked';
 else if (hasAns) cls += ' answered';
 else if (isMarked) cls += ' marked';
 return '<button type="button" class="' + cls + '" data-pal-idx="' + i + '">' + (i + 1) + '</button>';
 })
 .join('');

 runnerWrap.innerHTML =
 '<div class="test-topbar">' +
 ' <div>' +
 ' <strong>' + esc(state.title) + '</strong>' +
 ' <div style="font-size:0.8rem;opacity:0.82;">Question ' + (state.index + 1) + ' of ' + state.questions.length + '</div>' +
 ' </div>' +
 ' <div style="display:flex;align-items:center;gap:10px;">' +
 ' <span class="timer-pill" id="mt-timer">⏱ ' + CP.scoring.formatDuration(state.remainingSec) + '</span>' +
 ' <button type="button" class="btn btn-gold btn-sm" id="mt-submit-top">' + esc(CP.lang.t('btn.submit')) + '</button>' +
 ' </div>' +
 '</div>' +
 '<div class="test-shell" style="margin-top:16px;">' +
 ' <div class="question-card">' +
 ' <div class="question-meta-row">' +
 ' <div class="question-badges">' +
 ' <span class="badge badge-navy">' + esc(q.id) + '</span>' +
 ' <span class="badge badge-purple">' + esc(CP.questionBank.getTypeLabel(q.questionType)) + '</span>' +
 ' <span class="badge badge-gold">' + esc(q.difficulty) + '</span>' +
 (state.marked[q.id] ? '<span class="badge badge-purple">Marked for Review</span>' : '') +
 ' </div>' +
 ' </div>' +
 (q.context ? '<div class="question-context-box">' + esc(pick(q.context)) + '</div>' : '') +
 ' <div class="question-prompt">' + esc(pick(q.prompt)) + '</div>' +
 ' <div class="options-list">' + optionsHtml + '</div>' +
 ' <div class="question-actions">' +
 ' <div style="display:flex;gap:8px;flex-wrap:wrap;">' +
 ' <button type="button" class="btn btn-outline" id="mt-prev" ' + (state.index === 0 ? 'disabled' : '') + '>← ' + esc(CP.lang.t('btn.previous')) + '</button>' +
 ' <button type="button" class="btn btn-secondary" id="mt-mark">' + (state.marked[q.id] ? 'Unmark Review' : esc(CP.lang.t('btn.markReview'))) + '</button>' +
 ' <button type="button" class="btn btn-ghost" id="mt-clear">' + esc(CP.lang.t('btn.clearResponse')) + '</button>' +
 ' </div>' +
 ' <button type="button" class="btn btn-primary" id="mt-next">' + (state.index < state.questions.length - 1 ? esc(CP.lang.t('btn.next')) + ' →' : 'Review & Submit') + '</button>' +
 ' </div>' +
 ' </div>' +
 ' <aside class="palette-card">' +
 ' <h3 style="font-size:1rem;margin-bottom:4px;">Question Palette</h3>' +
 ' <p class="card-muted" style="font-size:0.8rem;">Tap a number to jump directly.</p>' +
 ' <div class="palette-grid">' + paletteHtml + '</div>' +
 ' <div class="palette-legend">' +
 ' <div><span class="legend-dot" style="background:var(--cp-success)"></span>Answered</div>' +
 ' <div><span class="legend-dot" style="background:var(--cp-purple-600)"></span>Marked</div>' +
 ' <div><span class="legend-dot" style="background:var(--cp-gold-500)"></span>Ans + Marked</div>' +
 ' <div><span class="legend-dot" style="background:var(--cp-border-strong)"></span>Not Answered</div>' +
 ' </div>' +
 ' <button type="button" class="btn btn-primary" id="mt-submit-side" style="width:100%;margin-top:14px;">Submit Mock Test</button>' +
 ' </aside>' +
 '</div>';

 updateTimerEl();

 runnerWrap.querySelectorAll('[data-mt-opt]').forEach(function (btn) {
 btn.addEventListener('click', function () {
 state.answers[q.id] = Number(btn.getAttribute('data-mt-opt'));
 renderRunner();
 });
 });

 runnerWrap.querySelectorAll('[data-pal-idx]').forEach(function (btn) {
 btn.addEventListener('click', function () {
 state.index = Number(btn.getAttribute('data-pal-idx'));
 renderRunner();
 });
 });

 global.document.getElementById('mt-prev').addEventListener('click', function () {
 if (state.index > 0) { state.index--; renderRunner(); }
 });
 global.document.getElementById('mt-next').addEventListener('click', function () {
 if (state.index < state.questions.length - 1) { state.index++; renderRunner(); }
 else confirmSubmit();
 });
 global.document.getElementById('mt-mark').addEventListener('click', function () {
 state.marked[q.id] = !state.marked[q.id];
 renderRunner();
 });
 global.document.getElementById('mt-clear').addEventListener('click', function () {
 delete state.answers[q.id];
 renderRunner();
 });
 global.document.getElementById('mt-submit-top').addEventListener('click', confirmSubmit);
 global.document.getElementById('mt-submit-side').addEventListener('click', confirmSubmit);
 }

 startBtn.addEventListener('click', function () {
 var examObj = selExam.value ? CP.data.findById('exams', selExam.value) : null;
 var pool = computeMatchingPool().slice().sort(function () { return 0.5 - Math.random(); });

 if (pool.length === 0) {
 CP.ui.toast('No questions match those test filters. Try broader criteria.', 'error');
 return;
 }

 var count = Math.min(pool.length, Math.max(1, Number(selCount.value || 10)));
 state.questions = pool.slice(0, count);
 state.index = 0;
 state.answers = {};
 state.marked = {};
 state.visited = {};
 state.submitted = false;
 state.durationSec = Math.max(60, Number(selDuration.value || 10) * 60);
 state.remainingSec = state.durationSec;
 state.title = examObj ? CP.lang.pick(examObj.name) + ' Mock Test' : 'General Demo Mock Test';

 setupCard.style.display = 'none';
 runnerWrap.style.display = 'block';
 renderRunner();

 stopTimer();
 state.timerId = setInterval(function () {
 state.remainingSec--;
 updateTimerEl();
 if (state.remainingSec <= 0) {
 submitTest(true);
 }
 }, 1000);
 });

 function renderMockAnalyzer() {
 var az = global.document.getElementById('mt-ai-analyzer');
 if (!az) return;
 var act = CP.storage.getActivity();
 var results = act.mockResults || [];
 var attempts = act.attempts || [];
 var esc = CP.storage.escapeHtml;
 var pick = CP.lang.pick;
 var buckets = {};
 attempts.forEach(function (a) {
 var k = a.topicId || a.subjectId || 'General';
 if (!buckets[k]) buckets[k] = { k: k, t: 0, c: 0 };
 buckets[k].t += 1;
 if (a.isCorrect) buckets[k].c += 1;
 });
 var weakList = Object.keys(buckets).map(function (k) {
 var b = buckets[k];
 return { k: k, t: b.t, c: b.c, pct: Math.round((b.c / b.t) * 100) };
 }).sort(function (a, b) { return a.pct - b.pct; });

 az.innerHTML =
 '<div class="card-header"><div><span class="badge badge-purple">🤖 AI Mock Test Performance Analyzer</span><h2 class="card-title" style="margin-top:6px;">Real Test &amp; Weak-Area Diagnostics</h2></div><a class="btn btn-sm btn-outline" href="revision.html">Open Revision Queue →</a></div>' +
 (results.length
 ? '<div class="grid-2">' +
 '  <div><strong>Recent Submitted Mock Tests (' + results.length + ')</strong><div style="display:flex;flex-direction:column;gap:8px;margin-top:8px;">' +
 results.slice(0, 4).map(function (r) {
 return '<div class="mini-stat-box" style="justify-content:space-between;"><span><strong>' + esc(r.title || 'Mock Test') + '</strong></span><span><span class="badge badge-success">' + esc(r.accuracyPct || 0) + '%</span> <a href="test-result.html?id=' + encodeURIComponent(r.id) + '">Report →</a></span></div>';
 }).join('') +
 '  </div></div>' +
 '  <div><strong>Topic-Wise Weak Area Identification</strong><div style="display:flex;flex-direction:column;gap:8px;margin-top:8px;">' +
 (weakList.length
 ? weakList.slice(0, 4).map(function (w) {
 var tp = CP.data.findById('topics', w.k);
 var lbl = tp ? pick(tp.title) : w.k;
 return '<div class="mini-stat-box" style="justify-content:space-between;"><span>' + esc(lbl) + '</span><span class="badge ' + (w.pct < 60 ? 'badge-danger' : 'badge-success') + '">' + w.pct + '% (' + w.c + '/' + w.t + ')</span></div>';
 }).join('')
 : '<p class="card-muted">Attempt MCQs to identify weak topics.</p>') +
 '  </div></div>' +
 '</div>'
 : '<div class="empty-state"><h3>No Mock Tests Analyzed Yet</h3><p>Configure and complete a timed test above — real accuracy, weak-area breakdown, and revision recommendations appear here immediately.</p></div>');
 }

 function startCustomMockById(customMockId) {
 if (!customMockId) return false;
 var savedMocks = CP.storage.getItem('cp_custom_exam_mocks_v1', []);
 var customMock = savedMocks.find(function (m) { return m.id === customMockId; });
 if (!customMock) return false;

 var allQuestions = CP.data.getQuestions({ publishedOnly: true });
 var chosen = [];
 if (Array.isArray(customMock.questionIds) && customMock.questionIds.length) {
 chosen = customMock.questionIds
 .map(function (qid) { return allQuestions.find(function (q) { return q.id === qid; }); })
 .filter(Boolean);
 }
 if (!chosen.length && customMock.examId) {
 var ex = CP.data.findById('exams', customMock.examId);
 chosen = allQuestions.filter(function (q) {
 var qExams = q.examIds || (q.examId ? [q.examId] : []);
 return (
 qExams.indexOf(customMock.examId) !== -1 ||
 (ex && (ex.chapterIds || []).indexOf(q.chapterId) !== -1) ||
 (ex && (ex.classIds || []).indexOf(q.classId) !== -1)
 );
 });
 }
 if (!chosen.length) {
 chosen = allQuestions.slice(0, Math.max(1, Number(customMock.questionCount || 5)));
 }
 var count = Math.min(chosen.length, Math.max(1, Number(customMock.questionCount || chosen.length)));
 if (customMock.examId) selExam.value = customMock.examId;
 state.questions = chosen.slice(0, count);
 state.index = 0;
 state.answers = {};
 state.marked = {};
 state.visited = {};
 state.submitted = false;
 state.durationSec = Math.max(60, Number(customMock.durationMinutes || 10) * 60);
 state.remainingSec = state.durationSec;
 state.title = customMock.title || 'Competitive Exam Mock Test';

 setupCard.style.display = 'none';
 runnerWrap.style.display = 'block';
 renderRunner();
 stopTimer();
 state.timerId = setInterval(function () {
 state.remainingSec--;
 updateTimerEl();
 if (state.remainingSec <= 0) submitTest(true);
 }, 1000);
 return true;
 }

 CP.ui && renderMockAnalyzer();
 populateSetup();
 startCustomMockById(CP.router.getParam('customMockId', ''));

 global.addEventListener('cp:language-changed', function () {
 if (setupCard.style.display !== 'none') { populateSetup(); renderMockAnalyzer(); }
 else renderRunner();
 });
 }

 CP.mockTest = {
 initMockTestPage: initMockTestPage
 };
})(window);
