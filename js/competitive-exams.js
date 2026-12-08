/* CareerPath AI - Competitive Exams, Exam Details & Current Affairs Demo */
(function (global) {
 'use strict';

 var CP = (global.CP = global.CP || {});

 var CATEGORIES = [
 { id: 'all', label: { en: 'All Categories', te: 'అన్ని విభాగాలు' } },
 { id: 'central', label: { en: 'Central Government', te: 'కేంద్ర ప్రభుత్వ పరీక్షలు' } },
 { id: 'state', label: { en: 'State Government', te: 'రాష్ట్ర ప్రభుత్వ పరీక్షలు' } },
 { id: 'entrance', label: { en: 'Entrance & Eligibility', te: 'ప్రవేశ & అర్హత పరీక్షలు' } },
 { id: 'defence', label: { en: 'Defence', te: 'రక్షణ రంగ పరీక్షలు' } }
 ];

 function initExamsPage() {
 var root = global.document.getElementById('exams-root');
 if (!root) return;

 var activeCat = CP.router.getParam('cat', 'all');
 var activeView = CP.router.getParam('mode', 'browse');
 var selectedExamId = CP.router.getParam('examId', '');
 var MOCK_STORE_KEY = 'cp_custom_exam_mocks_v1';

 function getSavedCustomMocks() {
 return CP.storage.getItem(MOCK_STORE_KEY, []);
 }

 function saveCustomMocks(list) {
 CP.storage.setItem(MOCK_STORE_KEY, list || []);
 }

 function getQuestionsForExam(examId) {
 var allQ = CP.data.getQuestions({ publishedOnly: true });
 var exam = examId ? CP.data.findById('exams', examId) : null;
 if (!exam) return allQ;
 var matched = allQ.filter(function (q) {
 var qExams = q.examIds || (q.examId ? [q.examId] : []);
 return (
 qExams.indexOf(exam.id) !== -1 ||
 (exam.chapterIds || []).indexOf(q.chapterId) !== -1 ||
 (exam.classIds || []).indexOf(q.classId) !== -1
 );
 });
 matched.sort(function (a, b) {
 return (b.customExamQuestion ? 1 : 0) - (a.customExamQuestion ? 1 : 0);
 });
 return matched;
 }

 function render() {
 var esc = CP.storage.escapeHtml;
 var pick = CP.lang.pick;
 var exams = CP.data.getExams(activeCat);
 var allExams = CP.data.getExams('all');
 if (!selectedExamId && allExams.length) selectedExamId = allExams[0].id;
 var customMocks = getSavedCustomMocks();

 var modeBar =
 '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">' +
 ' <div class="tabs" style="margin:0;">' +
 ' <button type="button" class="tab-btn ' + (activeView === 'browse' ? 'active' : '') + '" data-exam-view="browse">🏛️ Browse Exams (' + allExams.length + ')</button>' +
 ' <button type="button" class="tab-btn ' + (activeView === 'create-mock' ? 'active' : '') + '" data-exam-view="create-mock">📝 Create Exam Mock Test (' + customMocks.length + ')</button>' +
 ' </div>' +
 ' <a class="btn btn-sm btn-outline" href="' + CP.router.url('pages/mock-test.html') + '">Open Mock Test Engine →</a>' +
 '</div>';

 var bodyHtml = '';

 if (activeView === 'create-mock') {
 var pool = getQuestionsForExam(selectedExamId);
 var targetExamObj = CP.data.findById('exams', selectedExamId);
 var defaultTitle = targetExamObj ? pick(targetExamObj.name) + ' Custom Mock Test' : 'Competitive Exam Mock Test';

 bodyHtml =
 '<div class="grid-2">' +
 ' <section class="card">' +
 ' <div class="card-header"><div><span class="badge badge-purple">Custom Exam Mock Builder</span><h2 class="card-title" style="margin-top:6px;">Create Competitive Exam Mock Test</h2></div></div>' +
 ' <form id="ce-mock-form" style="display:flex;flex-direction:column;gap:12px;">' +
 ' <div class="form-group">' +
 ' <label for="ce-mock-exam">Target Competitive Exam</label>' +
 ' <select id="ce-mock-exam" class="form-control">' +
 allExams.map(function (ex) {
 return '<option value="' + esc(ex.id) + '"' + (ex.id === selectedExamId ? ' selected' : '') + '>' + esc(pick(ex.name)) + '</option>';
 }).join('') +
 ' </select>' +
 ' </div>' +
 ' <div class="form-group">' +
 ' <label for="ce-mock-title">Mock Test Title</label>' +
 ' <input id="ce-mock-title" type="text" class="form-control" placeholder="' + esc(defaultTitle) + '" value="' + esc(defaultTitle) + '">' +
 ' </div>' +
 ' <div class="grid-2">' +
 ' <div class="form-group">' +
 ' <label for="ce-mock-count">Questions Count</label>' +
 ' <select id="ce-mock-count" class="form-control">' +
 ' <option value="5">5 Questions</option>' +
 ' <option value="10" selected>10 Questions</option>' +
 ' <option value="15">15 Questions</option>' +
 ' <option value="20">20 Questions</option>' +
 ' <option value="50">Up to 50 Questions</option>' +
 ' </select>' +
 ' </div>' +
 ' <div class="form-group">' +
 ' <label for="ce-mock-duration">Duration (Minutes)</label>' +
 ' <select id="ce-mock-duration" class="form-control">' +
 ' <option value="5">5 Minutes</option>' +
 ' <option value="10" selected>10 Minutes</option>' +
 ' <option value="15">15 Minutes</option>' +
 ' <option value="30">30 Minutes</option>' +
 ' <option value="60">60 Minutes</option>' +
 ' </select>' +
 ' </div>' +
 ' </div>' +
 ' <div class="form-group">' +
 ' <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">' +
 ' <label style="margin:0;">Select Questions for Mock Test (' + pool.length + ' available)</label>' +
 ' <div style="display:flex;gap:6px;">' +
 ' <button type="button" class="btn btn-sm btn-ghost" id="ce-q-select-all">Select All</button>' +
 ' <button type="button" class="btn btn-sm btn-ghost" id="ce-q-clear-all">Clear</button>' +
 ' </div>' +
 ' </div>' +
 ' <div id="ce-mock-qlist" style="max-height:240px;overflow-y:auto;border:1px solid var(--cp-border);border-radius:10px;padding:8px;display:flex;flex-direction:column;gap:6px;">' +
 (pool.length
 ? pool.map(function (q, i) {
 return (
 '<label style="display:flex;align-items:flex-start;gap:8px;font-size:0.84rem;padding:6px;border-radius:8px;background:rgba(108,71,255,0.03);cursor:pointer;">' +
 ' <input type="checkbox" class="ce-mock-qcb" value="' + esc(q.id) + '"' + (i < 10 ? ' checked' : '') + '>' +
 ' <span><strong>' + esc(q.id) + '</strong> ' + (q.customExamQuestion ? '<span class="badge badge-purple">Custom</span> ' : '') + esc(pick(q.prompt)) + '</span>' +
 '</label>'
 );
 }).join('')
 : '<p class="card-muted" style="margin:6px;">No mapped questions found yet. Save to use general questions.</p>') +
 ' </div>' +
 ' </div>' +
 ' <div style="display:flex;gap:8px;flex-wrap:wrap;">' +
 ' <button type="submit" class="btn btn-primary" data-launch="0">Save Mock Test</button>' +
 ' <button type="button" class="btn btn-secondary" id="ce-save-launch">Save &amp; Start Mock Test →</button>' +
 ' </div>' +
 ' </form>' +
 ' </section>' +
 ' <section class="card">' +
 ' <div class="card-header"><div><span class="badge badge-gold">Saved in Session</span><h2 class="card-title" style="margin-top:6px;">Created Exam Mock Tests (' + customMocks.length + ')</h2></div></div>' +
 (customMocks.length
 ? '<div style="display:flex;flex-direction:column;gap:10px;">' +
 customMocks.map(function (m) {
 var ex = CP.data.findById('exams', m.examId);
 return (
 '<div class="mini-stat-box" style="justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
 ' <div>' +
 ' <strong style="display:block;">' + esc(m.title) + '</strong>' +
 ' <span class="card-muted" style="font-size:0.78rem;">' + esc(ex ? pick(ex.name) : 'General') + ' • ' + esc(m.questionCount) + ' Qs • ' + esc(m.durationMinutes) + ' min</span>' +
 ' </div>' +
 ' <div style="display:flex;gap:6px;">' +
 ' <a class="btn btn-sm btn-primary" href="' + CP.router.url('pages/mock-test.html', { customMockId: m.id }) + '">Start Test →</a>' +
 ' <button type="button" class="btn btn-sm btn-ghost ce-del-mock" data-mock-id="' + esc(m.id) + '">Delete</button>' +
 ' </div>' +
 '</div>'
 );
 }).join('') +
 '</div>'
 : '<div class="empty-state"><h3>No Custom Exam Mocks Created Yet</h3><p>Use the form on the left to pick an exam, select questions, and save or start your timed mock test.</p></div>') +
 ' </section>' +
 '</div>';
 } else {
 var tabs =
 '<div class="tabs">' +
 CATEGORIES.map(function (c) {
 return '<button type="button" class="tab-btn ' + (activeCat === c.id ? 'active' : '') + '" data-exam-cat="' + c.id + '">' + esc(pick(c.label)) + '</button>';
 }).join('') +
 '</div>';

 var cards = exams
 .map(function (ex) {
 var classBadges = (ex.classIds || [])
 .map(function (cid) { return '<span class="badge badge-navy">' + esc(cid.replace('class-', 'Class ')) + '</span>'; })
 .join('');
 return (
 '<article class="exam-card card-hover">' +
 ' <div class="exam-card-top">' +
 ' <span class="badge badge-purple">' + esc(ex.category.toUpperCase()) + '</span>' +
 ' <span class="badge badge-gold">Verified: ' + esc(ex.lastVerifiedDate) + '</span>' +
 ' </div>' +
 ' <h3 class="card-title">' + esc(pick(ex.name)) + '</h3>' +
 ' <p class="card-muted" style="flex:1">' + esc(pick(ex.intro)) + '</p>' +
 ' <div style="display:flex;gap:5px;flex-wrap:wrap;">' + classBadges + '</div>' +
 ' <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">' +
 ' <a class="btn btn-sm btn-primary" href="' + CP.router.url('pages/exam-details.html', { id: ex.id }) + '">Roadmap &amp; Syllabus</a>' +
 ' <a class="btn btn-sm btn-outline" href="' + CP.router.url('pages/mock-test.html', { examId: ex.id }) + '">Mock Test</a>' +
 ' <button type="button" class="btn btn-sm btn-secondary ce-card-create" data-ex="' + esc(ex.id) + '">📝 Create Mock</button>' +
 ' </div>' +
 '</article>'
 );
 })
 .join('');

 bodyHtml =
 '<div class="notice-banner info">Note: Eligibility, age limits, vacancies, and exam dates are never fabricated. Each exam links to its official portal and last verification date.</div>' +
 tabs +
 '<div class="exam-category-grid">' + cards + '</div>';
 }

 root.innerHTML = modeBar + bodyHtml;

 root.querySelectorAll('[data-exam-view]').forEach(function (btn) {
 btn.addEventListener('click', function () {
 activeView = btn.getAttribute('data-exam-view');
 render();
 });
 });

 root.querySelectorAll('[data-exam-cat]').forEach(function (btn) {
 btn.addEventListener('click', function () {
 activeCat = btn.getAttribute('data-exam-cat');
 render();
 });
 });

 root.querySelectorAll('.ce-card-create').forEach(function (btn) {
 btn.addEventListener('click', function () {
 selectedExamId = btn.getAttribute('data-ex');
 activeView = 'create-mock';
 render();
 });
 });

 if (activeView === 'create-mock') {
 var examSel = global.document.getElementById('ce-mock-exam');
 if (examSel) {
 examSel.addEventListener('change', function () {
 selectedExamId = examSel.value;
 render();
 });
 }

 var selAllBtn = global.document.getElementById('ce-q-select-all');
 var clrAllBtn = global.document.getElementById('ce-q-clear-all');
 if (selAllBtn) {
 selAllBtn.addEventListener('click', function () {
 root.querySelectorAll('.ce-mock-qcb').forEach(function (cb) { cb.checked = true; });
 });
 }
 if (clrAllBtn) {
 clrAllBtn.addEventListener('click', function () {
 root.querySelectorAll('.ce-mock-qcb').forEach(function (cb) { cb.checked = false; });
 });
 }

 function handleSaveMock(launchAfter) {
 var examIdVal = global.document.getElementById('ce-mock-exam').value;
 var titleInp = global.document.getElementById('ce-mock-title').value.trim();
 var countVal = Number(global.document.getElementById('ce-mock-count').value || 10);
 var durationVal = Number(global.document.getElementById('ce-mock-duration').value || 10);
 var checkedIds = [];
 root.querySelectorAll('.ce-mock-qcb:checked').forEach(function (cb) {
 checkedIds.push(cb.value);
 });

 var exObj = CP.data.findById('exams', examIdVal);
 var mockObj = {
 id: 'cmock-' + Date.now().toString(36),
 examId: examIdVal,
 title: titleInp || ((exObj ? pick(exObj.name) : 'Competitive Exam') + ' Mock Test'),
 questionCount: checkedIds.length ? checkedIds.length : countVal,
 durationMinutes: durationVal,
 questionIds: checkedIds,
 createdAt: new Date().toISOString()
 };

 var list = getSavedCustomMocks();
 list.unshift(mockObj);
 saveCustomMocks(list);
 if (CP.storage && CP.storage.logActivity) {
 CP.storage.logActivity('mock-create', 'Created Mock Test: ' + mockObj.title);
 }
 if (launchAfter) {
 CP.router.navigate('pages/mock-test.html', { customMockId: mockObj.id });
 return;
 }
 if (CP.ui && CP.ui.toast) CP.ui.toast('Mock test saved! Ready to launch anytime.', 'success');
 render();
 }

 var mockForm = global.document.getElementById('ce-mock-form');
 if (mockForm) {
 mockForm.addEventListener('submit', function (e) {
 e.preventDefault();
 handleSaveMock(false);
 });
 }
 var launchBtn = global.document.getElementById('ce-save-launch');
 if (launchBtn) {
 launchBtn.addEventListener('click', function () { handleSaveMock(true); });
 }
 root.querySelectorAll('.ce-del-mock').forEach(function (btn) {
 btn.addEventListener('click', function () {
 var id = btn.getAttribute('data-mock-id');
 saveCustomMocks(getSavedCustomMocks().filter(function (m) { return m.id !== id; }));
 if (CP.ui && CP.ui.toast) CP.ui.toast('Deleted mock test.', 'info');
 render();
 });
 });
 }
 }

 render();
 global.addEventListener('cp:language-changed', render);
 }

 function initExamDetailsPage() {
 var root = global.document.getElementById('exam-details-root');
 if (!root) return;

 var examId = CP.router.getParam('id', 'exam-upsc-cse');
 var exam = CP.data.findById('exams', examId) || CP.data.getExams('all')[0];

 function render() {
 if (!exam) return;
 var esc = CP.storage.escapeHtml;
 var pick = CP.lang.pick;
 var mappedChapters = (exam.chapterIds || [])
 .map(function (cid) { return CP.data.findById('chapters', cid); })
 .filter(Boolean);

 var roadmapHtml = (exam.roadmap || [])
 .map(function (step, idx) {
 return (
 '<div class="roadmap-step">' +
 ' <span class="roadmap-num">' + (idx + 1) + '</span>' +
 ' <div>' + esc(pick(step)) + '</div>' +
 '</div>'
 );
 })
 .join('');

 var chaptersHtml = mappedChapters
 .map(function (ch) {
 return (
 '<tr>' +
 ' <td>' + esc(ch.classId.replace('class-', 'Class ')) + '</td>' +
 ' <td><strong>' + esc(pick(ch.title)) + '</strong></td>' +
 ' <td><a class="btn btn-sm btn-outline" href="' + CP.router.url('pages/practice.html', { chapterId: ch.id }) + '">Practice Chapter</a></td>' +
 '</tr>'
 );
 })
 .join('');

 root.innerHTML =
 '<div class="card">' +
 ' <div class="card-header">' +
 ' <div>' +
 ' <span class="badge badge-purple">' + esc(exam.category.toUpperCase()) + '</span>' +
 ' <h2 style="margin-top:6px;">' + esc(pick(exam.name)) + '</h2>' +
 ' </div>' +
 ' <div style="display:flex;gap:8px;flex-wrap:wrap;">' +
 ' <a class="btn btn-primary" href="' + CP.router.url('pages/mock-test.html', { examId: exam.id }) + '">Start Exam Mock Test</a>' +
 ' <a class="btn btn-outline" href="' + CP.router.url('pages/competitive-exams.html') + '">All Exams</a>' +
 ' </div>' +
 ' </div>' +
 ' <p>' + esc(pick(exam.intro)) + '</p>' +
 ' <div class="notice-banner" style="margin-top:12px;">' +
 ' <div><strong>Official Source:</strong> ' + esc(exam.officialSource) + ' • <strong>Last Verified:</strong> ' + esc(exam.lastVerifiedDate) +
 ' <div style="margin-top:4px;">' + esc(pick(exam.notice)) + '</div></div>' +
 ' </div>' +
 '</div>' +

 '<div class="grid-2">' +
 ' <div class="card">' +
 ' <h3 class="card-title">Subjects & Syllabus Categories</h3>' +
 ' <div style="display:flex;gap:6px;flex-wrap:wrap;margin:10px 0;">' +
 (exam.subjects || []).map(function (s) { return '<span class="badge badge-navy">' + esc(s) + '</span>'; }).join('') +
 ' </div>' +
 ' <ul style="padding-left:18px;margin:0;">' +
 (exam.syllabusCategories || []).map(function (sc) { return '<li>' + esc(sc) + '</li>'; }).join('') +
 ' </ul>' +
 ' </div>' +
 ' <div class="card">' +
 ' <h3 class="card-title">Preparation Roadmap</h3>' +
 ' <div class="roadmap-list" style="margin-top:10px;">' + roadmapHtml + '</div>' +
 ' </div>' +
 '</div>' +

 '<div class="card">' +
 ' <h3 class="card-title" style="margin-bottom:10px;">Mapped Foundation Units</h3>' +
 ' <div class="table-wrap"><table class="data-table"><thead><tr><th>Level</th><th>Unit / Chapter</th><th>Action</th></tr></thead><tbody>' + chaptersHtml + '</tbody></table></div>' +
 '</div>';
 }

 render();
 global.addEventListener('cp:language-changed', render);
 }

 function initCurrentAffairsPage() {
 var root = global.document.getElementById('ca-root');
 if (!root) return;

 var caCat = 'all';
 var caSelections = {};

 function render() {
 var esc = CP.storage.escapeHtml;
 var pick = CP.lang.pick;
 var list = CP.data.getCurrentAffairs();
 var cats = ['all'];
 list.forEach(function (i) { if (cats.indexOf(i.category) === -1) cats.push(i.category); });
 var filtered = caCat === 'all' ? list : list.filter(function (i) { return i.category === caCat; });

 var caQuestions = CP.data.getQuestions({ publishedOnly: true }).filter(function (q) {
 return q.id && q.id.indexOf('Q-CA-') === 0;
 });

 root.innerHTML =
 '<div class="notice-banner info">Sample Conceptual Demo Entries: No live news API or fabricated official dates are used. Explore curated bilingual Current Affairs briefs and practice GS/Current Affairs MCQs below.</div>' +
 '<div class="tabs">' +
 cats.map(function (c) {
 return '<button type="button" class="tab-btn ' + (caCat === c ? 'active' : '') + '" data-ca-cat="' + esc(c) + '">' + esc(c === 'all' ? 'All Categories (' + list.length + ')' : c) + '</button>';
 }).join('') +
 '</div>' +
 '<div class="grid-3">' +
 filtered
 .map(function (item) {
 return (
 '<article class="card">' +
 ' <div class="card-header"><span class="badge badge-purple">' + esc(item.category) + '</span><span class="badge badge-gold">Sample Demo</span></div>' +
 ' <h3 class="card-title">' + esc(pick(item.title)) + '</h3>' +
 ' <p class="card-muted" style="margin:8px 0 12px;">' + esc(pick(item.summary)) + '</p>' +
 ' <a class="btn btn-sm btn-outline" href="' + CP.router.url('pages/practice.html', { chapterId: item.linkedChapterId }) + '">Practice Linked Unit →</a>' +
 '</article>'
 );
 })
 .join('') +
 '</div>' +
 '<section class="card">' +
 ' <div class="card-header"><div><h2 class="card-title">🌐 Current Affairs &amp; GS Bilingual Practice Questions (' + caQuestions.length + ')</h2><p class="card-muted" style="margin:0;">Practice bilingual Current Affairs MCQs or launch a full timed Mock Test.</p></div><a class="btn btn-sm btn-secondary" href="' + CP.router.url('pages/mock-test.html') + '">Launch Mock Test →</a></div>' +
 ' <div id="ca-mcq-list" style="display:flex;flex-direction:column;gap:12px;"></div>' +
 '</section>';

 root.querySelectorAll('[data-ca-cat]').forEach(function (b) {
 b.addEventListener('click', function () { caCat = b.getAttribute('data-ca-cat'); render(); });
 });

 var mcqHost = global.document.getElementById('ca-mcq-list');
 if (mcqHost && CP.questionBank) {
 caQuestions.forEach(function (q) {
 var cardWrap = global.document.createElement('div');
 var sel = caSelections[q.id];
 cardWrap.innerHTML = CP.questionBank.renderQuestionCard(q, {
 selectedIndex: sel,
 showFeedback: sel !== undefined && sel !== null
 });
 CP.questionBank.bindCardActions(cardWrap, q, {
 selectedIndex: sel,
 onSelect: function (qu, idx) {
 caSelections[qu.id] = idx;
 CP.storage.recordAttempt({
 questionId: qu.id, topicId: qu.topicId, chapterId: qu.chapterId,
 subjectId: qu.subjectId, classId: qu.classId,
 isCorrect: idx === qu.correctIndex, selectedIndex: idx, mode: 'current-affairs'
 });
 }
 }, render);
 mcqHost.appendChild(cardWrap);
 });
 }
 }

 render();
 global.addEventListener('cp:language-changed', render);
 }

 CP.exams = {
 initExamsPage: initExamsPage,
 initExamDetailsPage: initExamDetailsPage,
 initCurrentAffairsPage: initCurrentAffairsPage
 };
})(window);
