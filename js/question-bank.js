/* CareerPath AI - 14-Type Bilingual MCQ Question Bank Controller */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});

  var TYPE_LABELS = {
    standard: { en: 'Standard MCQ', te: 'సాధారణ MCQ' },
    conceptual: { en: 'Conceptual MCQ', te: 'భావనాత్మక MCQ' },
    factual: { en: 'Direct Factual MCQ', te: 'వాస్తవ ఆధారిత MCQ' },
    definition: { en: 'Definition-Based', te: 'నిర్వచన ఆధారిత' },
    formula: { en: 'Formula-Based', te: 'సూత్ర ఆధారిత' },
    numerical: { en: 'Numerical MCQ', te: 'గణాంక / న్యూమరికల్' },
    statement: { en: 'Statement-Based', te: 'ప్రకటన ఆధారిత' },
    assertion_reason: { en: 'Assertion & Reason', te: 'ప్రకటన & కారణం' },
    match_following: { en: 'Match the Following', te: 'జతపరచండి' },
    case_based: { en: 'Case-Based MCQ', te: 'సందర్భ ఆధారిత' },
    diagram_based: { en: 'Diagram-Based', te: 'రేఖాచిత్ర ఆధారిత' },
    map_based: { en: 'Map-Based', te: 'మ్యాప్ ఆధారిత' },
    true_false: { en: 'True or False', te: 'సత్యం / అసత్యం' },
    fill_blank: { en: 'Fill in the Blanks', te: 'ఖాళీలను పూరించండి' }
  };

  function getTypeLabel(type) {
    return CP.lang.pick(TYPE_LABELS[type] || { en: type, te: type });
  }

  function renderQuestionCard(q, opts) {
    opts = opts || {};
    var esc = CP.storage.escapeHtml;
    var pick = CP.lang.pick;
    var selectedIdx = opts.selectedIndex;
    var showFeedback = Boolean(opts.showFeedback);
    var bookmarked = CP.storage.isBookmarked(q.id);
    var letters = ['A', 'B', 'C', 'D'];

    var contextHtml = '';
    if (q.context && (q.context.en || q.context.te)) {
      var cls = q.questionType === 'diagram_based' || q.questionType === 'map_based' ? 'diagram-placeholder' : 'question-context-box';
      contextHtml = '<div class="' + cls + '">' + esc(pick(q.context)) + '</div>';
    }

    var optionsHtml = (q.options || [])
      .map(function (opt, idx) {
        var classes = ['option-btn'];
        if (selectedIdx === idx) classes.push('selected');
        if (showFeedback) {
          if (idx === q.correctIndex) classes.push('correct');
          else if (selectedIdx === idx && idx !== q.correctIndex) classes.push('incorrect');
        }
        return (
          '<button type="button" class="' + classes.join(' ') + '" data-opt-index="' + idx + '">' +
          '  <span class="option-key">' + (letters[idx] || idx + 1) + '</span>' +
          '  <span>' + esc(pick(opt)) + '</span>' +
          '</button>'
        );
      })
      .join('');

    var statusBadge =
      q.verificationStatus === 'approved'
        ? '<span class="badge badge-success">' + esc(CP.lang.t('label.verified')) + '</span>'
        : q.verificationStatus === 'flagged'
          ? '<span class="badge badge-danger">Flagged</span>'
          : '<span class="badge badge-warning">' + esc(CP.lang.t('label.pending')) + '</span>';

    var expHtml = '';
    if (showFeedback) {
      expHtml =
        '<div class="explanation-box">' +
        '  <strong>' + (CP.lang.getLanguage() === 'te' ? 'వివరణ:' : 'Explanation:') + '</strong> ' +
        esc(pick(q.explanation)) +
        (q.incorrectReasons && pick(q.incorrectReasons)
          ? '<div style="margin-top:6px;color:var(--cp-text-500);font-size:0.84rem;"><strong>' +
            (CP.lang.getLanguage() === 'te' ? 'ఇతర ఎంపికలు ఎందుకు తప్పు:' : 'Why other options are incorrect:') +
            '</strong> ' +
            esc(pick(q.incorrectReasons)) +
            '</div>'
          : '') +
        '  <div style="margin-top:6px;font-size:0.78rem;color:var(--cp-text-500);">Ref: ' + esc(q.sourceRef || 'Demo Sample') + '</div>' +
        '</div>';
    }

    return (
      '<article class="question-card" data-qid="' + esc(q.id) + '">' +
      '  <div class="question-meta-row">' +
      '    <div class="question-badges">' +
      '      <span class="badge badge-navy">' + esc(q.id) + '</span>' +
      '      <span class="badge badge-purple">' + esc(getTypeLabel(q.questionType)) + '</span>' +
      '      <span class="badge badge-gold">' + esc(q.difficulty || 'medium') + '</span>' +
      statusBadge +
      '      <span class="badge badge-info">Sample Demo</span>' +
      '    </div>' +
      '    <div style="display:flex;gap:6px;">' +
      '      <button type="button" class="btn btn-sm ' + (bookmarked ? 'btn-gold' : 'btn-outline') + '" data-action="bookmark">' +
      (bookmarked ? '🔖 Saved' : '🔖 ' + esc(CP.lang.t('btn.bookmark'))) +
      '      </button>' +
      '      <button type="button" class="btn btn-sm btn-ghost" data-action="report">🚩 ' + esc(CP.lang.t('btn.report')) + '</button>' +
      '    </div>' +
      '  </div>' +
      contextHtml +
      '  <div class="question-prompt">' + esc(pick(q.prompt)) + '</div>' +
      '  <div class="options-list">' + optionsHtml + '</div>' +
      expHtml +
      '</article>'
    );
  }

  function bindCardActions(container, q, state, onRedraw) {
    container.querySelectorAll('[data-opt-index]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = Number(btn.getAttribute('data-opt-index'));
        state.selectedIndex = idx;
        if (state.onSelect) state.onSelect(q, idx);
        onRedraw();
      });
    });

    var bmBtn = container.querySelector('[data-action="bookmark"]');
    if (bmBtn) {
      bmBtn.addEventListener('click', function () {
        var added = CP.storage.toggleBookmark(q.id);
        CP.ui.toast(added ? 'Question saved to Bookmarks' : 'Removed from Bookmarks', 'info');
        onRedraw();
      });
    }

    var repBtn = container.querySelector('[data-action="report"]');
    if (repBtn) {
      repBtn.addEventListener('click', function () {
        CP.ui.openModal({
          title: 'Report Question Issue (' + q.id + ')',
          bodyHtml:
            '<div class="form-group">' +
            '  <label class="form-label" for="cp-flag-reason">Describe the issue (e.g. translation, option, or source mismatch):</label>' +
            '  <textarea id="cp-flag-reason" class="form-control" placeholder="Enter issue details..."></textarea>' +
            '</div>',
          actions: [
            { label: 'Cancel', cls: 'btn-outline', onClick: CP.ui.closeModal },
            {
              label: 'Submit Flag',
              cls: 'btn-danger',
              onClick: function () {
                var reason = global.document.getElementById('cp-flag-reason').value.trim();
                CP.storage.flagQuestion(q.id, reason || 'Flagged by student for review');
                CP.ui.closeModal();
                CP.ui.toast('Issue logged locally for Admin review.', 'success');
              }
            }
          ]
        });
      });
    }
  }

  function initPage() {
    var root = global.document.getElementById('qb-root');
    if (!root) return;

    var state = {
      filters: {
        classId: CP.router.getParam('classId', ''),
        subjectId: CP.router.getParam('subjectId', ''),
        chapterId: CP.router.getParam('chapterId', ''),
        topicId: CP.router.getParam('topicId', ''),
        difficulty: '',
        questionType: '',
        verificationStatus: '',
        search: CP.router.getParam('q', ''),
        publishedOnly: true
      },
      index: 0,
      selectedIndex: null,
      showExplanation: false
    };

    var classes = CP.data.getClasses();
    var subjects = CP.data.getSubjects();
    var chapters = CP.data.getChapters({ publishedOnly: true });
    var topics = CP.data.getTopics();

    var fClass = global.document.getElementById('qb-filter-class');
    var fSubject = global.document.getElementById('qb-filter-subject');
    var fChapter = global.document.getElementById('qb-filter-chapter');
    var fTopic = global.document.getElementById('qb-filter-topic');
    var fDiff = global.document.getElementById('qb-filter-difficulty');
    var fType = global.document.getElementById('qb-filter-type');
    var fStatus = global.document.getElementById('qb-filter-status');
    var fSearch = global.document.getElementById('qb-filter-search');

    function populateFilters() {
      var esc = CP.storage.escapeHtml;
      var pick = CP.lang.pick;
      fClass.innerHTML = '<option value="">All Classes</option>' +
        classes.map(function (c) { return '<option value="' + esc(c.id) + '">' + esc(pick(c.name)) + '</option>'; }).join('');
      fClass.value = state.filters.classId;

      var availSubs = state.filters.classId ? subjects.filter(function (s) { return s.classId === state.filters.classId; }) : subjects;
      fSubject.innerHTML = '<option value="">All Subjects</option>' +
        availSubs.map(function (s) { return '<option value="' + esc(s.id) + '">' + esc(pick(s.name)) + ' (' + esc(s.classId.replace('class-', 'C')) + ')</option>'; }).join('');
      fSubject.value = state.filters.subjectId;

      fChapter.innerHTML = '<option value="">All Chapters</option>' +
        chapters.map(function (c) { return '<option value="' + esc(c.id) + '">' + esc(pick(c.title)) + '</option>'; }).join('');
      fChapter.value = state.filters.chapterId;

      fTopic.innerHTML = '<option value="">All Topics</option>' +
        topics.map(function (t) { return '<option value="' + esc(t.id) + '">' + esc(pick(t.title)) + '</option>'; }).join('');
      fTopic.value = state.filters.topicId;

      fType.innerHTML = '<option value="">All 14 Types</option>' +
        Object.keys(TYPE_LABELS).map(function (k) { return '<option value="' + k + '">' + esc(getTypeLabel(k)) + '</option>'; }).join('');
      fType.value = state.filters.questionType;

      fDiff.value = state.filters.difficulty;
      fStatus.value = state.filters.verificationStatus;
      fSearch.value = state.filters.search;
    }

    function render() {
      var list = CP.data.getQuestions(state.filters);
      var countEl = global.document.getElementById('qb-count');
      if (countEl) {
        countEl.textContent = list.length + ' matching question(s)';
      }

      if (list.length === 0) {
        root.innerHTML =
          '<div class="empty-state">' +
          '  <h3>No Questions Match Your Filters</h3>' +
          '  <p>Try clearing one or more filters or adding questions via Admin & Coverage Manager.</p>' +
          '  <button type="button" class="btn btn-outline" id="qb-clear-btn">Clear All Filters</button>' +
          '</div>';
        var clr = global.document.getElementById('qb-clear-btn');
        if (clr) {
          clr.addEventListener('click', function () {
            Object.keys(state.filters).forEach(function (k) { if (k !== 'publishedOnly') state.filters[k] = ''; });
            state.index = 0;
            state.selectedIndex = null;
            state.showExplanation = false;
            populateFilters();
            render();
          });
        }
        return;
      }

      if (state.index >= list.length) state.index = 0;
      var q = list[state.index];

      var cardWrap = global.document.createElement('div');
      cardWrap.innerHTML = renderQuestionCard(q, {
        selectedIndex: state.selectedIndex,
        showFeedback: state.showExplanation
      });

      var controls = global.document.createElement('div');
      controls.className = 'card';
      controls.style.marginTop = '12px';
      controls.innerHTML =
        '<div class="question-actions" style="border-top:none;padding-top:0;">' +
        '  <div style="display:flex;gap:8px;flex-wrap:wrap;">' +
        '    <button type="button" class="btn btn-outline" id="qb-prev" ' + (state.index === 0 ? 'disabled' : '') + '>← ' + CP.storage.escapeHtml(CP.lang.t('btn.previous')) + '</button>' +
        '    <button type="button" class="btn btn-outline" id="qb-next" ' + (state.index >= list.length - 1 ? 'disabled' : '') + '>' + CP.storage.escapeHtml(CP.lang.t('btn.next')) + ' →</button>' +
        '    <span class="badge badge-navy" style="align-self:center;">Question ' + (state.index + 1) + ' of ' + list.length + '</span>' +
        '  </div>' +
        '  <div style="display:flex;gap:8px;flex-wrap:wrap;">' +
        '    <button type="button" class="btn btn-secondary" id="qb-toggle-exp">' +
        CP.storage.escapeHtml(state.showExplanation ? 'Hide Explanation' : CP.lang.t('btn.showExplanation')) +
        '    </button>' +
        '    <button type="button" class="btn btn-ghost" id="qb-again">' + CP.storage.escapeHtml(CP.lang.t('btn.practiceAgain')) + '</button>' +
        '  </div>' +
        '</div>';

      root.innerHTML = '';
      root.appendChild(cardWrap);
      root.appendChild(controls);

      bindCardActions(
        cardWrap,
        q,
        {
          selectedIndex: state.selectedIndex,
          onSelect: function (question, idx) {
            state.selectedIndex = idx;
            state.showExplanation = true;
            CP.storage.recordAttempt({
              questionId: question.id,
              topicId: question.topicId,
              chapterId: question.chapterId,
              subjectId: question.subjectId,
              classId: question.classId,
              isCorrect: idx === question.correctIndex,
              selectedIndex: idx,
              mode: 'question-bank'
            });
          }
        },
        render
      );

      global.document.getElementById('qb-prev').addEventListener('click', function () {
        if (state.index > 0) {
          state.index--;
          state.selectedIndex = null;
          state.showExplanation = false;
          render();
        }
      });
      global.document.getElementById('qb-next').addEventListener('click', function () {
        if (state.index < list.length - 1) {
          state.index++;
          state.selectedIndex = null;
          state.showExplanation = false;
          render();
        }
      });
      global.document.getElementById('qb-toggle-exp').addEventListener('click', function () {
        state.showExplanation = !state.showExplanation;
        render();
      });
      global.document.getElementById('qb-again').addEventListener('click', function () {
        state.selectedIndex = null;
        state.showExplanation = false;
        render();
      });
    }

    [
      [fClass, 'classId'],
      [fSubject, 'subjectId'],
      [fChapter, 'chapterId'],
      [fTopic, 'topicId'],
      [fDiff, 'difficulty'],
      [fType, 'questionType'],
      [fStatus, 'verificationStatus']
    ].forEach(function (pair) {
      pair[0].addEventListener('change', function () {
        state.filters[pair[1]] = pair[0].value;
        if (pair[1] === 'classId') {
          state.filters.subjectId = '';
          populateFilters();
        }
        state.index = 0;
        state.selectedIndex = null;
        state.showExplanation = false;
        render();
      });
    });

    fSearch.addEventListener('input', function () {
      state.filters.search = fSearch.value;
      state.index = 0;
      state.selectedIndex = null;
      state.showExplanation = false;
      render();
    });

    populateFilters();
    render();

    // Preserve active question & selection on live language switch
    global.addEventListener('cp:language-changed', function () {
      populateFilters();
      render();
    });
  }

  CP.questionBank = {
    TYPE_LABELS: TYPE_LABELS,
    getTypeLabel: getTypeLabel,
    renderQuestionCard: renderQuestionCard,
    bindCardActions: bindCardActions,
    initPage: initPage
  };
})(window);
