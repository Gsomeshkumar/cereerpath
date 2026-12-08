/* CareerPath AI - Smart Revision, Mistake Notebook, Bilingual Notes, Flashcards & Quick Revision */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});

  var NOTE_CATEGORIES = [
    { id: 'personal', label: { en: 'Personal Note', te: 'వ్యక్తిగత నోట్' } },
    { id: 'subject', label: { en: 'Subject Note', te: 'సబ్జెక్ట్ నోట్' } },
    { id: 'chapter', label: { en: 'Chapter Note', te: 'అధ్యాయ నోట్' } },
    { id: 'topic', label: { en: 'Topic Note', te: 'అంశ నోట్' } },
    { id: 'important_q', label: { en: 'Important Question', te: 'ముఖ్యమైన ప్రశ్న' } },
    { id: 'formula', label: { en: 'Formula Notebook', te: 'సూత్రాల నోట్‌బుక్' } },
    { id: 'definition', label: { en: 'Definition Notebook', te: 'నిర్వచనాల నోట్‌బుక్' } },
    { id: 'vocabulary', label: { en: 'Vocabulary Notebook', te: 'పదజాల నోట్‌బుక్' } }
  ];

  function getRecommendedQuestions(act) {
    var allQ = CP.data.getQuestions({ publishedOnly: true });
    var topics = CP.data.getTopics();
    var attemptsByQ = {};
    var topicAcc = {};

    (act.attempts || []).forEach(function (a) {
      if (!attemptsByQ[a.questionId]) attemptsByQ[a.questionId] = { count: 0, lastAt: '' };
      attemptsByQ[a.questionId].count++;
      attemptsByQ[a.questionId].lastAt = a.at;

      if (a.topicId) {
        if (!topicAcc[a.topicId]) topicAcc[a.topicId] = { total: 0, correct: 0 };
        topicAcc[a.topicId].total++;
        if (a.isCorrect) topicAcc[a.topicId].correct++;
      }
    });

    var scored = allQ.map(function (q) {
      var score = 0;
      var mistake = act.mistakes[q.id];
      if (mistake && !mistake.resolved) score += 50;

      var tStat = topicAcc[q.topicId];
      if (tStat && tStat.total > 0) {
        var acc = (tStat.correct / tStat.total) * 100;
        if (acc < 70) score += 35;
      } else {
        score += 15;
      }

      if (act.completedTopics.indexOf(q.topicId) === -1) score += 25;

      var qStat = attemptsByQ[q.id];
      if (qStat) score -= Math.min(30, qStat.count * 10);

      var tp = topics.find(function (t) { return t.id === q.topicId; });
      return {
        question: q,
        topicTitle: tp ? CP.lang.pick(tp.title) : q.topicId,
        priority: score,
        reason: mistake && !mistake.resolved
          ? 'Incorrect previously'
          : act.completedTopics.indexOf(q.topicId) === -1
            ? 'Uncompleted topic'
            : 'Periodic reinforcement'
      };
    });

    scored.sort(function (a, b) { return b.priority - a.priority; });
    return scored.slice(0, 6);
  }

  function initRevisionPage() {
    var root = global.document.getElementById('revision-root');
    if (!root) return;

    var activeTab = CP.router.getParam('tab', 'smart');
    var noteFilterCat = '';
    var noteSearch = '';
    var editingNoteId = null;
    var flashIdx = 0;
    var flashFlipped = false;
    var quickIdx = 0;

    function render() {
      var act = CP.storage.getActivity();
      var esc = CP.storage.escapeHtml;
      var pick = CP.lang.pick;
      var recs = getRecommendedQuestions(act);
      var weakTopics = CP.dashboard.getWeakTopics(act);

      var mistakeIds = Object.keys(act.mistakes || {});
      var unresolvedCount = mistakeIds.filter(function (id) { return !act.mistakes[id].resolved; }).length;
      var notesList = act.notes || [];
      var flashcards = act.flashcards || [];

      var tabBar =
        '<div class="tabs">' +
        '  <button type="button" class="tab-btn ' + (activeTab === 'smart' ? 'active' : '') + '" data-rev-tab="smart">Smart Revision</button>' +
        '  <button type="button" class="tab-btn ' + (activeTab === 'mistakes' ? 'active' : '') + '" data-rev-tab="mistakes">Mistake Notebook (' + unresolvedCount + ')</button>' +
        '  <button type="button" class="tab-btn ' + (activeTab === 'notebook' ? 'active' : '') + '" data-rev-tab="notebook">Notes &amp; Notebooks (' + notesList.length + ')</button>' +
        '  <button type="button" class="tab-btn ' + (activeTab === 'flashcards' ? 'active' : '') + '" data-rev-tab="flashcards">Digital Flashcards (' + flashcards.length + ')</button>' +
        '  <button type="button" class="tab-btn ' + (activeTab === 'checklist' ? 'active' : '') + '" data-rev-tab="checklist">Checklist &amp; Quick Mode</button>' +
        '</div>';

      var bodyHtml = '';
      if (activeTab === 'smart') {
        var streak = CP.storage.computeStreak(act.activeDates);
        var weekAgo = Date.now() - 7 * 86400000;
        var weeklyAttempts = act.attempts.filter(function (a) { return new Date(a.at).getTime() >= weekAgo; });
        var weeklyCorrect = weeklyAttempts.filter(function (a) { return a.isCorrect; }).length;

        bodyHtml =
          '<div class="notice-banner info"><span data-i18n="notice.ruleBased">' + esc(CP.lang.t('notice.ruleBased')) + '</span></div>' +
          '<div class="kpi-grid">' +
          '  <div class="kpi-card"><span class="kpi-label">Daily Target</span><span class="kpi-value">' + (act.dailyGoal || 15) + ' MCQs</span>' +
          '    <div style="display:flex;gap:6px;"><input type="number" id="rev-goal-input" class="form-control" min="5" max="100" value="' + (act.dailyGoal || 15) + '" style="width:90px;min-height:34px"><button type="button" class="btn btn-sm btn-outline" id="rev-goal-save">Set</button></div>' +
          '  </div>' +
          '  <div class="kpi-card"><span class="kpi-label">Active Streak</span><span class="kpi-value">' + streak + ' day(s)</span></div>' +
          '  <div class="kpi-card"><span class="kpi-label">7-Day Progress</span><span class="kpi-value">' + weeklyCorrect + ' / ' + weeklyAttempts.length + '</span><span class="kpi-sub">Correct / Attempts this week</span></div>' +
          '</div>' +
          '<div class="card">' +
          '  <h3 style="margin-bottom:10px;">Recommended Revision Queue</h3>' +
          '  <div class="table-wrap"><table class="data-table"><thead><tr><th>Question</th><th>Topic</th><th>Rule Reason</th><th>Action</th></tr></thead><tbody>' +
          recs.map(function (r) {
            return '<tr><td><strong>' + esc(r.question.id) + '</strong><div class="card-muted">' + esc(pick(r.question.prompt).slice(0, 95)) + '...</div></td>' +
              '<td>' + esc(r.topicTitle) + '</td><td><span class="badge badge-purple">' + esc(r.reason) + '</span></td>' +
              '<td><a class="btn btn-sm btn-primary" href="' + CP.router.url('pages/practice.html', { topicId: r.question.topicId }) + '">Practice</a></td></tr>';
          }).join('') +
          '  </tbody></table></div>' +
          '</div>' +
          '<div class="card">' +
          '  <h3 style="margin-bottom:8px;">Low-Accuracy Topics &amp; Chapter Recommendations</h3>' +
          (weakTopics.length
            ? weakTopics.map(function (w) {
                return '<div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--cp-border);"><span>' + esc(w.title) + ' (' + w.accuracy + '%)</span><a class="btn btn-sm btn-outline" href="' + CP.router.url('pages/practice.html', { topicId: w.topicId }) + '">Revise Topic</a></div>';
              }).join('')
            : '<p class="card-muted">No low-accuracy topics right now. Keep practicing across chapters!</p>') +
          '</div>';
      } else if (activeTab === 'mistakes') {
        var rows = mistakeIds.map(function (qid) {
          var q = CP.data.findById('questions', qid);
          if (!q) return '';
          var meta = act.mistakes[qid];
          return '<div class="card" style="margin-bottom:12px;">' +
            '<div class="card-header"><div><strong>' + esc(q.id) + '</strong> • Mistakes: ' + meta.count + '</div>' +
            (meta.resolved ? '<span class="badge badge-success">Resolved</span>' : '<span class="badge badge-danger">Needs Retry</span>') + '</div>' +
            '<p style="font-weight:600;">' + esc(pick(q.prompt)) + '</p>' +
            '<p class="badge badge-success">Correct Answer: ' + esc(pick(q.options[q.correctIndex])) + '</p>' +
            '<div class="explanation-box" style="margin-top:10px;"><strong>Explanation:</strong> ' + esc(pick(q.explanation)) + '</div></div>';
        }).join('');
        bodyHtml =
          '<div class="card"><div class="card-header"><div><h3 class="card-title">Mistake Notebook</h3><p class="card-muted">Automatically captures incorrect answers from practice and mock tests.</p></div>' +
          (unresolvedCount > 0 ? '<a class="btn btn-primary" href="' + CP.router.url('pages/practice.html', { mode: 'mistakes' }) + '">Retry Unresolved Mistakes</a>' : '') +
          '</div></div>' +
          (rows || '<div class="empty-state"><h3>No Mistakes Logged Yet</h3><p>Incorrect answers during quizzes and mock tests appear here automatically.</p></div>');
      } else if (activeTab === 'notebook') {
        var chapters = CP.data.getChapters();
        var subjects = CP.data.getSubjects();
        var topics = CP.data.getTopics();
        var editObj = editingNoteId ? notesList.find(function (n) { return n.id === editingNoteId; }) : null;

        var filteredNotes = notesList.filter(function (n) {
          if (noteFilterCat === 'bookmarked' && !n.bookmarked) return false;
          else if (noteFilterCat && noteFilterCat !== 'bookmarked' && (n.category || 'personal') !== noteFilterCat) return false;
          if (noteSearch) {
            var hay = (n.title + ' ' + (n.bodyEn || '') + ' ' + (n.bodyTe || '')).toLowerCase();
            if (hay.indexOf(noteSearch.toLowerCase()) === -1) return false;
          }
          return true;
        });

        var notesHtml = filteredNotes.map(function (n) {
          var catObj = NOTE_CATEGORIES.find(function (c) { return c.id === (n.category || 'personal'); });
          return '<div class="card">' +
            '<div class="card-header">' +
            '  <div><h4 style="margin:0">' + esc(n.title) + '</h4>' +
            '    <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:4px;">' +
            '      <span class="badge badge-purple">' + esc(catObj ? pick(catObj.label) : 'Note') + '</span>' +
            '      <span class="badge badge-navy">' + esc(n.chapterLabel || 'General') + '</span>' +
            '    </div></div>' +
            '  <div style="display:flex;gap:5px;">' +
            '    <button type="button" class="btn btn-sm ' + (n.bookmarked ? 'btn-gold' : 'btn-outline') + '" data-bm-note="' + esc(n.id) + '">' + (n.bookmarked ? '🔖' : '☆') + '</button>' +
            '    <button type="button" class="btn btn-sm btn-outline" data-edit-note="' + esc(n.id) + '">Edit</button>' +
            '    <button type="button" class="btn btn-sm btn-danger" data-del-note="' + esc(n.id) + '">Delete</button>' +
            '  </div>' +
            '</div>' +
            (n.bodyEn ? '<p style="margin-top:8px;"><strong>EN:</strong> ' + esc(n.bodyEn) + '</p>' : '') +
            (n.bodyTe ? '<p><strong>TE:</strong> ' + esc(n.bodyTe) + '</p>' : '') +
            '</div>';
        }).join('');

        bodyHtml =
          '<div class="card">' +
          '  <h3 style="margin-bottom:12px;">' + (editObj ? 'Edit Note' : 'Create Bilingual Note (Personal / Formula / Definition / Vocabulary / Important Q)') + '</h3>' +
          '  <form id="note-form" class="form-grid">' +
          '    <div class="form-group"><label class="form-label" for="nt-cat">Notebook Type</label><select id="nt-cat" class="form-control">' +
          NOTE_CATEGORIES.map(function (c) { return '<option value="' + c.id + '" ' + (editObj && editObj.category === c.id ? 'selected' : '') + '>' + esc(pick(c.label)) + '</option>'; }).join('') +
          '    </select></div>' +
          '    <div class="form-group"><label class="form-label" for="nt-title">Title / Term / Question</label><input id="nt-title" class="form-control" required value="' + esc(editObj ? editObj.title : '') + '" placeholder="e.g. Ohm\'s Law or Vocabulary Word"></div>' +
          '    <div class="form-group"><label class="form-label" for="nt-sub">Subject</label><select id="nt-sub" class="form-control"><option value="">General</option>' +
          subjects.map(function (s) { return '<option value="' + esc(s.id) + '" ' + (editObj && editObj.subjectId === s.id ? 'selected' : '') + '>' + esc(pick(s.name)) + ' (' + esc(s.classId) + ')</option>'; }).join('') +
          '    </select></div>' +
          '    <div class="form-group"><label class="form-label" for="nt-chap">Chapter / Topic</label><select id="nt-chap" class="form-control"><option value="">General</option>' +
          chapters.map(function (c) { return '<option value="' + esc(c.id) + '" ' + (editObj && editObj.chapterId === c.id ? 'selected' : '') + '>' + esc(pick(c.title)) + '</option>'; }).join('') +
          topics.map(function (t) { return '<option value="' + esc(t.id) + '" ' + (editObj && editObj.chapterId === t.id ? 'selected' : '') + '>Topic: ' + esc(pick(t.title)) + '</option>'; }).join('') +
          '    </select></div>' +
          '    <div class="form-group"><label class="form-label" for="nt-en">English Content</label><textarea id="nt-en" class="form-control" placeholder="Formula, definition, meaning, or key points...">' + esc(editObj ? editObj.bodyEn : '') + '</textarea></div>' +
          '    <div class="form-group"><label class="form-label" for="nt-te">Telugu Content (తెలుగు)</label><textarea id="nt-te" class="form-control" placeholder="తెలుగులో వివరణ లేదా సూత్రం...">' + esc(editObj ? editObj.bodyTe : '') + '</textarea></div>' +
          '    <div class="form-group full" style="flex-direction:row;gap:8px;">' +
          '      <button type="submit" class="btn btn-primary">' + (editObj ? 'Update Note' : 'Save Note') + '</button>' +
          (editObj ? '<button type="button" class="btn btn-outline" id="nt-cancel-edit">Cancel</button>' : '') +
          '    </div>' +
          '  </form>' +
          '</div>' +
          '<div class="filter-bar">' +
          '  <div class="form-group"><label class="form-label" for="nt-filter-cat">Filter Notebook</label><select id="nt-filter-cat" class="form-control"><option value="">All Notebooks</option><option value="bookmarked" ' + (noteFilterCat === 'bookmarked' ? 'selected' : '') + '>Bookmarked Only</option>' +
          NOTE_CATEGORIES.map(function (c) { return '<option value="' + c.id + '" ' + (noteFilterCat === c.id ? 'selected' : '') + '>' + esc(pick(c.label)) + '</option>'; }).join('') +
          '  </select></div>' +
          '  <div class="form-group"><label class="form-label" for="nt-search">Search Notes</label><input id="nt-search" class="form-control" value="' + esc(noteSearch) + '" placeholder="Search title or text..."></div>' +
          '</div>' +
          '<div class="grid-2">' + (notesHtml || '<div class="empty-state" style="grid-column:1/-1"><h3>No Notes Found</h3><p>Create notes above for formulas, definitions, vocabulary, or chapter summaries.</p></div>') + '</div>';
      } else if (activeTab === 'flashcards') {
        var sampleCards = flashcards.length ? flashcards : [
          { id: 'fc-demo-1', front: { en: 'What is Ohm\'s Law formula?', te: 'ఓమ్ నియమ సూత్రం ఏమిటి?' }, back: { en: 'V = I × R (Voltage = Current × Resistance)', te: 'V = I × R (వోల్టేజ్ = కరెంట్ × నిరోధం)' }, mastered: false },
          { id: 'fc-demo-2', front: { en: 'Article 32 of Indian Constitution', te: 'భారత రాజ్యాంగ ఆర్టికల్ 32' }, back: { en: 'Right to Constitutional Remedies — Supreme Court writs.', te: 'రాజ్యాంగ పరిహారపు హక్కు — సుప్రీంకోర్టు రిట్లు.' }, mastered: false }
        ];
        if (flashIdx >= sampleCards.length) flashIdx = 0;
        var card = sampleCards[flashIdx];

        bodyHtml =
          '<div class="grid-2">' +
          '  <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;min-height:240px;">' +
          '    <div class="card-header"><span class="badge badge-purple">Flashcard ' + (flashIdx + 1) + ' / ' + sampleCards.length + '</span><span class="badge ' + (card.mastered ? 'badge-success' : 'badge-gold') + '">' + (card.mastered ? 'Mastered' : 'Reviewing') + '</span></div>' +
          '    <div style="padding:20px;background:var(--cp-bg);border-radius:var(--cp-radius-md);text-align:center;font-size:1.1rem;font-weight:700;cursor:pointer;" id="fc-flip-area">' +
          (flashFlipped ? '<span style="color:var(--cp-success);">Answer: ' + esc(pick(card.back)) + '</span>' : esc(pick(card.front)) + '<div class="card-muted" style="font-size:0.78rem;margin-top:8px;">(Click to flip)</div>') +
          '    </div>' +
          '    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">' +
          '      <button type="button" class="btn btn-sm btn-outline" id="fc-prev">← Prev</button>' +
          '      <button type="button" class="btn btn-sm btn-secondary" id="fc-flip-btn">Flip Card</button>' +
          '      <button type="button" class="btn btn-sm btn-outline" id="fc-next">Next →</button>' +
          '    </div>' +
          '  </div>' +
          '  <div class="card">' +
          '    <h3 class="card-title" style="margin-bottom:10px;">Add Custom Flashcard</h3>' +
          '    <form id="fc-form" class="form-grid">' +
          '      <div class="form-group full"><label class="form-label" for="fc-front">Front (Prompt / Term)</label><input id="fc-front" class="form-control" required placeholder="e.g. GNP formula"></div>' +
          '      <div class="form-group full"><label class="form-label" for="fc-back">Back (Answer / Meaning)</label><textarea id="fc-back" class="form-control" required placeholder="GNP = GDP + NFIA"></textarea></div>' +
          '      <div class="form-group full"><button type="submit" class="btn btn-primary">Add Flashcard</button></div>' +
          '    </form>' +
          '  </div>' +
          '</div>';
      } else {
        var checklist = act.revisionChecklist || [];
        var quickPool = CP.data.getTopics();
        if (quickIdx >= quickPool.length) quickIdx = 0;
        var qTopic = quickPool[quickIdx];

        bodyHtml =
          '<div class="grid-2">' +
          '  <div class="card">' +
          '    <h3 class="card-title">Revision Checklist</h3>' +
          '    <form id="rc-form" style="display:flex;gap:8px;margin:10px 0;">' +
          '      <input id="rc-input" class="form-control" required placeholder="Add revision item (e.g. Class 10 pH table)">' +
          '      <button type="submit" class="btn btn-primary">Add</button>' +
          '    </form>' +
          (checklist.length
            ? checklist.map(function (it) {
                return '<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--cp-border);">' +
                  '<label style="display:flex;align-items:center;gap:8px;cursor:pointer;"><input type="checkbox" ' + (it.done ? 'checked' : '') + ' data-rc-toggle="' + esc(it.id) + '"> <span style="' + (it.done ? 'text-decoration:line-through;opacity:0.65;' : '') + '">' + esc(it.text) + '</span></label>' +
                  '<button type="button" class="btn btn-sm btn-ghost" data-rc-del="' + esc(it.id) + '">✕</button></div>';
              }).join('')
            : '<p class="card-muted">No checklist items yet.</p>') +
          '  </div>' +
          '  <div class="card">' +
          '    <div class="card-header"><h3 class="card-title">Quick Revision Mode</h3><span class="badge badge-purple">' + (quickIdx + 1) + ' / ' + quickPool.length + '</span></div>' +
          (qTopic
            ? '<div><h4 style="margin-bottom:6px;">' + esc(pick(qTopic.title)) + '</h4><p>' + esc(pick(qTopic.concepts)) + '</p>' +
              (qTopic.formulas && qTopic.formulas.length ? '<div class="explanation-box"><strong>Formula:</strong> ' + esc(pick(qTopic.formulas[0])) + '</div>' : '') +
              '<div style="display:flex;gap:8px;margin-top:12px;"><button type="button" class="btn btn-sm btn-outline" id="qr-prev">← Previous</button><button type="button" class="btn btn-sm btn-primary" id="qr-next">Next Concept →</button></div></div>'
            : '') +
          '  </div>' +
          '</div>';
      }

      root.innerHTML = tabBar + bodyHtml;

      root.querySelectorAll('[data-rev-tab]').forEach(function (btn) {
        btn.addEventListener('click', function () { activeTab = btn.getAttribute('data-rev-tab'); render(); });
      });

      var goalBtn = global.document.getElementById('rev-goal-save');
      if (goalBtn) {
        goalBtn.addEventListener('click', function () {
          var v = Math.max(5, Math.min(100, Number(global.document.getElementById('rev-goal-input').value || 15)));
          var a = CP.storage.getActivity();
          a.dailyGoal = v;
          CP.storage.saveActivity(a);
          CP.ui.toast('Daily study target updated to ' + v + ' MCQs.', 'success');
          render();
        });
      }

      var noteForm = global.document.getElementById('note-form');
      if (noteForm) {
        noteForm.addEventListener('submit', function (e) {
          e.preventDefault();
          var chapId = global.document.getElementById('nt-chap').value;
          var chapObj = CP.data.findById('chapters', chapId) || CP.data.findById('topics', chapId);
          var a = CP.storage.getActivity();
          var payload = {
            id: editingNoteId || 'note-' + Date.now(),
            category: global.document.getElementById('nt-cat').value,
            title: global.document.getElementById('nt-title').value.trim(),
            subjectId: global.document.getElementById('nt-sub').value,
            chapterId: chapId,
            chapterLabel: chapObj ? CP.lang.pick(chapObj.title) : 'General',
            bodyEn: global.document.getElementById('nt-en').value.trim(),
            bodyTe: global.document.getElementById('nt-te').value.trim(),
            bookmarked: editObj ? Boolean(editObj.bookmarked) : false,
            updatedAt: new Date().toISOString()
          };
          if (editingNoteId) {
            a.notes = a.notes.map(function (n) { return n.id === editingNoteId ? payload : n; });
            editingNoteId = null;
          } else {
            a.notes.unshift(payload);
          }
          CP.storage.saveActivity(a);
          CP.storage.logActivity('note', 'Saved note: ' + payload.title);
          CP.ui.toast('Note saved.', 'success');
          render();
        });
      }

      var ntCancel = global.document.getElementById('nt-cancel-edit');
      if (ntCancel) ntCancel.addEventListener('click', function () { editingNoteId = null; render(); });

      var ntFilter = global.document.getElementById('nt-filter-cat');
      if (ntFilter) ntFilter.addEventListener('change', function () { noteFilterCat = ntFilter.value; render(); });
      var ntSearch = global.document.getElementById('nt-search');
      if (ntSearch) ntSearch.addEventListener('input', function () { noteSearch = ntSearch.value; render(); });

      root.querySelectorAll('[data-bm-note]').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = b.getAttribute('data-bm-note');
          var a = CP.storage.getActivity();
          a.notes = a.notes.map(function (n) { if (n.id === id) n.bookmarked = !n.bookmarked; return n; });
          CP.storage.saveActivity(a);
          render();
        });
      });

      root.querySelectorAll('[data-edit-note]').forEach(function (b) {
        b.addEventListener('click', function () { editingNoteId = b.getAttribute('data-edit-note'); render(); });
      });

      root.querySelectorAll('[data-del-note]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-del-note');
          var a = CP.storage.getActivity();
          a.notes = a.notes.filter(function (n) { return n.id !== id; });
          CP.storage.saveActivity(a);
          render();
        });
      });

      // Flashcards
      var flipArea = global.document.getElementById('fc-flip-area');
      var flipBtn = global.document.getElementById('fc-flip-btn');
      if (flipArea) flipArea.addEventListener('click', function () { flashFlipped = !flashFlipped; render(); });
      if (flipBtn) flipBtn.addEventListener('click', function () { flashFlipped = !flashFlipped; render(); });
      var fcPrev = global.document.getElementById('fc-prev');
      if (fcPrev) fcPrev.addEventListener('click', function () { flashIdx = Math.max(0, flashIdx - 1); flashFlipped = false; render(); });
      var fcNext = global.document.getElementById('fc-next');
      if (fcNext) fcNext.addEventListener('click', function () { flashIdx++; flashFlipped = false; render(); });

      var fcForm = global.document.getElementById('fc-form');
      if (fcForm) {
        fcForm.addEventListener('submit', function (e) {
          e.preventDefault();
          var f = global.document.getElementById('fc-front').value.trim();
          var bk = global.document.getElementById('fc-back').value.trim();
          var a = CP.storage.getActivity();
          if (!a.flashcards) a.flashcards = [];
          a.flashcards.unshift({ id: 'fc-' + Date.now(), front: { en: f, te: f }, back: { en: bk, te: bk }, mastered: false });
          CP.storage.saveActivity(a);
          CP.ui.toast('Flashcard added!', 'success');
          flashIdx = 0;
          flashFlipped = false;
          render();
        });
      }

      // Checklist & Quick Mode
      var rcForm = global.document.getElementById('rc-form');
      if (rcForm) {
        rcForm.addEventListener('submit', function (e) {
          e.preventDefault();
          var txt = global.document.getElementById('rc-input').value.trim();
          if (!txt) return;
          var a = CP.storage.getActivity();
          a.revisionChecklist.unshift({ id: 'rc-' + Date.now(), text: txt, done: false });
          CP.storage.saveActivity(a);
          render();
        });
      }
      root.querySelectorAll('[data-rc-toggle]').forEach(function (chk) {
        chk.addEventListener('change', function () {
          var id = chk.getAttribute('data-rc-toggle');
          var a = CP.storage.getActivity();
          a.revisionChecklist = a.revisionChecklist.map(function (it) { if (it.id === id) it.done = chk.checked; return it; });
          CP.storage.saveActivity(a);
          render();
        });
      });
      root.querySelectorAll('[data-rc-del]').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = b.getAttribute('data-rc-del');
          var a = CP.storage.getActivity();
          a.revisionChecklist = a.revisionChecklist.filter(function (it) { return it.id !== id; });
          CP.storage.saveActivity(a);
          render();
        });
      });
      var qrPrev = global.document.getElementById('qr-prev');
      if (qrPrev) qrPrev.addEventListener('click', function () { quickIdx = Math.max(0, quickIdx - 1); render(); });
      var qrNext = global.document.getElementById('qr-next');
      if (qrNext) qrNext.addEventListener('click', function () { quickIdx++; render(); });
    }

    render();
    global.addEventListener('cp:language-changed', render);
  }

  CP.revision = {
    getRecommendedQuestions: getRecommendedQuestions,
    initRevisionPage: initRevisionPage
  };
})(window);
