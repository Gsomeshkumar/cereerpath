/* CareerPath AI - Coding & Technical Skill Development (Safe Static Exercises - No Untrusted Code Execution) */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});

  var TECH_TOPICS = [
    { id: 'html', name: 'HTML5', level: 'Beginner', lesson: 'Semantic elements (<header>, <main>, <article>), accessible forms, labels, and alt attributes.', exercise: 'Write an accessible form snippet with <label for="..."> and required inputs.', project: 'Personal Academic Bio Page' },
    { id: 'css', name: 'CSS3', level: 'Beginner', lesson: 'Box model, CSS variables, Flexbox (1D), CSS Grid (2D), and responsive @media breakpoints.', exercise: 'Create a 3-column card grid that collapses to 1 column below 768px.', project: 'Responsive Study Card Gallery' },
    { id: 'js', name: 'JavaScript', level: 'Beginner–Int.', lesson: 'DOM manipulation, events, arrays/objects, closures, JSON parsing, and LocalStorage persistence.', exercise: 'Trace what [1,2,3].map(x => x * 2) returns and how JSON.parse handles errors.', project: 'Interactive Flashcard Quiz App' },
    { id: 'python', name: 'Python', level: 'Beginner', lesson: 'Lists vs tuples, dictionaries, list comprehensions, functions, file handling, and OOP basics.', exercise: 'Write a Python function on paper that counts frequency of words in a sentence using a dict.', project: 'CLI Quiz Score Calculator' },
    { id: 'java', name: 'Java', level: 'Beginner–Int.', lesson: 'Classes, objects, interfaces, inheritance, collections (ArrayList/HashMap), and exception handling.', exercise: 'Explain the difference between ArrayList and HashMap lookup behavior.', project: 'Student Gradebook Console App' },
    { id: 'sql', name: 'SQL', level: 'Beginner', lesson: 'SELECT, WHERE, ORDER BY, GROUP BY, HAVING, INNER/LEFT JOINs, and aggregate functions.', exercise: 'Write a query to find top 5 students with average score > 80 using GROUP BY and HAVING.', project: 'School Exam Marks Query Pack' },
    { id: 'django', name: 'Django', level: 'Intermediate', lesson: 'MVT architecture, URLconf routing, ORM models, migrations, templates, and built-in auth.', exercise: 'Trace how an HTTP GET request travels from urls.py → views.py → template.', project: 'Study Notes Tracker Web App' },
    { id: 'dbms', name: 'Database Concepts', level: 'Intermediate', lesson: 'Primary/foreign keys, Normalization (1NF–3NF), indexing trade-offs, and ACID transactions.', exercise: 'Identify partial dependencies to normalize a student-course table into 2NF/3NF.', project: 'Normalized Library ER Diagram' },
    { id: 'git', name: 'Git & GitHub', level: 'Beginner', lesson: 'git init, status, add, commit, branch, checkout/switch, merge, pull requests, and .gitignore.', exercise: 'List the exact commands to create a feature branch, commit changes, and push to origin.', project: 'Open-Source README Contribution' },
    { id: 'webdev', name: 'Web Development', level: 'Beginner–Int.', lesson: 'HTTP methods (GET/POST), status codes, client-server separation, CORS, XSS prevention, and deployment.', exercise: 'Explain why user input must be escaped before rendering into DOM HTML.', project: 'Static Portfolio Website' },
    { id: 'ps', name: 'Problem Solving', level: 'Beginner–Int.', lesson: 'Time/space complexity (Big-O), two-pointers, frequency maps, recursion basics, and edge-case testing.', exercise: 'Dry-run binary search on [2, 5, 8, 12, 16] looking for 12.', project: '25 Core Logic Problems Log' }
  ];

  var CODING_MCQS = [
    {
      id: 'CD-1',
      prompt: 'Which SQL clause filters grouped results after GROUP BY?',
      options: ['WHERE', 'HAVING', 'ORDER BY', 'DISTINCT'],
      correctIndex: 1,
      explanation: 'WHERE filters rows before grouping; HAVING filters aggregated groups after GROUP BY.'
    },
    {
      id: 'CD-2',
      prompt: 'Why should untrusted user input never be passed directly to eval() or raw innerHTML?',
      options: ['It slows down CSS animations', 'It creates Cross-Site Scripting (XSS) / code injection vulnerabilities', 'It breaks LocalStorage capacity', 'It disables flexbox'],
      correctIndex: 1,
      explanation: 'Executing or inserting unsanitized input allows attackers to run arbitrary scripts.'
    },
    {
      id: 'CD-3',
      prompt: 'Which Git command creates and switches to a new branch named "feature-quiz"?',
      options: ['git merge feature-quiz', 'git checkout -b feature-quiz', 'git init feature-quiz', 'git clone feature-quiz'],
      correctIndex: 1,
      explanation: 'git checkout -b <branch> (or git switch -c <branch>) creates and switches to the new branch.'
    }
  ];

  var PORTFOLIO_CHECKLIST = [
    'Responsive Portfolio Homepage (HTML5 + CSS3)',
    'Interactive Quiz or Study Tool (Vanilla JS + LocalStorage)',
    'Database Schema + SQL Query Showcase',
    'Python / Django CRUD App with README',
    'GitHub Repository with Clean Commit History'
  ];

  function initPage() {
    var root = global.document.getElementById('coding-root');
    if (!root) return;

    var tab = 'roadmap';
    var selectedTopicId = 'html';
    var quizAns = {};
    var quizDone = false;
    var solutionDraft = '';

    function render() {
      var act = CP.storage.getActivity();
      var completed = act.codingCompleted || [];
      var projDone = act.portfolioProjectsDone || [];
      var esc = CP.storage.escapeHtml;
      var pct = Math.round((completed.length / TECH_TOPICS.length) * 100);

      var tabs =
        '<div class="tabs">' +
        '  <button type="button" class="tab-btn ' + (tab === 'roadmap' ? 'active' : '') + '" data-cd-tab="roadmap">11 Tech Topics &amp; Roadmap</button>' +
        '  <button type="button" class="tab-btn ' + (tab === 'practice' ? 'active' : '') + '" data-cd-tab="practice">Lessons &amp; Safe Exercises</button>' +
        '  <button type="button" class="tab-btn ' + (tab === 'quiz' ? 'active' : '') + '" data-cd-tab="quiz">Coding MCQ Test</button>' +
        '  <button type="button" class="tab-btn ' + (tab === 'projects' ? 'active' : '') + '" data-cd-tab="projects">Mini Projects &amp; Portfolio</button>' +
        '</div>';

      var body = '';
      if (tab === 'roadmap') {
        body =
          '<div class="card">' +
          '  <div class="card-header"><h3 class="card-title">Technical Skill Completion</h3><span class="badge badge-purple">' + completed.length + ' / ' + TECH_TOPICS.length + ' (' + pct + '%)</span></div>' +
          '  <div class="progress-track"><div class="progress-fill success" style="width:' + pct + '%"></div></div>' +
          '</div>' +
          '<div class="grid-3">' +
          TECH_TOPICS.map(function (t) {
            var isDone = completed.indexOf(t.id) !== -1;
            return (
              '<article class="card">' +
              '  <div class="card-header"><span class="badge badge-navy">' + esc(t.level) + '</span>' +
              '    <button type="button" class="btn btn-sm ' + (isDone ? 'btn-success' : 'btn-outline') + '" data-cd-done="' + t.id + '">' + (isDone ? '✅ Done' : 'Mark Done') + '</button></div>' +
              '  <h3 class="card-title">' + esc(t.name) + '</h3>' +
              '  <p class="card-muted" style="margin:6px 0 10px;">' + esc(t.lesson) + '</p>' +
              '  <button type="button" class="btn btn-sm btn-secondary" data-cd-open="' + t.id + '">Open Exercise →</button>' +
              '</article>'
            );
          }).join('') +
          '</div>';
      } else if (tab === 'practice') {
        var tp = TECH_TOPICS.find(function (t) { return t.id === selectedTopicId; }) || TECH_TOPICS[0];
        body =
          '<div class="notice-banner info">Security Policy: Student code solutions are saved as text drafts for self-review and are never executed via eval() in the browser.</div>' +
          '<div class="card">' +
          '  <div class="form-group" style="max-width:320px;margin-bottom:14px;"><label class="form-label" for="cd-topic-sel">Select Topic</label>' +
          '    <select id="cd-topic-sel" class="form-control">' +
          TECH_TOPICS.map(function (t) { return '<option value="' + t.id + '" ' + (t.id === tp.id ? 'selected' : '') + '>' + esc(t.name) + '</option>'; }).join('') +
          '    </select></div>' +
          '  <h3 class="card-title">' + esc(tp.name) + ' — Core Lesson</h3>' +
          '  <p style="margin:8px 0;">' + esc(tp.lesson) + '</p>' +
          '  <div class="question-context-box"><strong>Practice Exercise:</strong> ' + esc(tp.exercise) + '</div>' +
          '  <div class="form-group" style="margin-top:12px;">' +
          '    <label class="form-label" for="cd-draft">Your Solution / Pseudocode Draft</label>' +
          '    <textarea id="cd-draft" class="form-control" style="font-family:var(--cp-font-mono);min-height:130px;" placeholder="Write your pseudocode, SQL query, or explanation here...">' + esc(solutionDraft) + '</textarea>' +
          '  </div>' +
          '  <button type="button" class="btn btn-primary" id="cd-save-draft" style="margin-top:8px;">Save Exercise Practice</button>' +
          '</div>';
      } else if (tab === 'quiz') {
        var score = CODING_MCQS.filter(function (q) { return quizAns[q.id] === q.correctIndex; }).length;
        body =
          '<div style="display:flex;flex-direction:column;gap:14px;">' +
          CODING_MCQS.map(function (q, i) {
            return (
              '<div class="question-card">' +
              '  <div class="question-prompt">Q' + (i + 1) + '. ' + esc(q.prompt) + '</div>' +
              '  <div class="options-list">' +
              q.options.map(function (opt, oi) {
                var cls = 'option-btn';
                if (quizAns[q.id] === oi) cls += ' selected';
                if (quizDone) {
                  if (oi === q.correctIndex) cls += ' correct';
                  else if (quizAns[q.id] === oi) cls += ' incorrect';
                }
                return '<button type="button" class="' + cls + '" data-cdq-id="' + q.id + '" data-cdq-opt="' + oi + '"><span class="option-key">' + ['A','B','C','D'][oi] + '</span><span>' + esc(opt) + '</span></button>';
              }).join('') +
              '  </div>' +
              (quizDone ? '<div class="explanation-box">' + esc(q.explanation) + '</div>' : '') +
              '</div>'
            );
          }).join('') +
          '<div class="card" style="display:flex;justify-content:space-between;align-items:center;">' +
          (quizDone ? '<strong>Score: ' + score + ' / ' + CODING_MCQS.length + '</strong>' : '<span class="card-muted">Select answers and submit.</span>') +
          '  <button type="button" class="btn btn-primary" id="cd-quiz-sub">' + (quizDone ? 'Retry Test' : 'Submit Test') + '</button>' +
          '</div>' +
          '</div>';
      } else {
        body =
          '<div class="grid-2">' +
          '  <div class="card">' +
          '    <h3 class="card-title">Beginner Mini Project Ideas</h3>' +
          '    <ul style="margin:10px 0 0 18px;">' +
          TECH_TOPICS.map(function (t) { return '<li style="margin:5px 0;"><strong>' + esc(t.name) + ':</strong> ' + esc(t.project) + '</li>'; }).join('') +
          '    </ul>' +
          '  </div>' +
          '  <div class="card">' +
          '    <h3 class="card-title">Portfolio Project Checklist</h3>' +
          '    <div style="display:flex;flex-direction:column;gap:10px;margin-top:12px;">' +
          PORTFOLIO_CHECKLIST.map(function (item, idx) {
            var checked = projDone.indexOf(idx) !== -1;
            return '<label style="display:flex;gap:8px;align-items:center;cursor:pointer;"><input type="checkbox" ' + (checked ? 'checked' : '') + ' data-pf-chk="' + idx + '"> <span>' + esc(item) + '</span></label>';
          }).join('') +
          '    </div>' +
          '  </div>' +
          '</div>';
      }

      root.innerHTML = tabs + body;

      root.querySelectorAll('[data-cd-tab]').forEach(function (b) {
        b.addEventListener('click', function () { tab = b.getAttribute('data-cd-tab'); render(); });
      });
      root.querySelectorAll('[data-cd-done]').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = b.getAttribute('data-cd-done');
          var a = CP.storage.getActivity();
          if (!a.codingCompleted) a.codingCompleted = [];
          var idx = a.codingCompleted.indexOf(id);
          if (idx === -1) a.codingCompleted.push(id);
          else a.codingCompleted.splice(idx, 1);
          CP.storage.saveActivity(a);
          CP.storage.logActivity('coding', 'Updated coding skill: ' + id);
          render();
        });
      });
      root.querySelectorAll('[data-cd-open]').forEach(function (b) {
        b.addEventListener('click', function () { selectedTopicId = b.getAttribute('data-cd-open'); tab = 'practice'; render(); });
      });
      var selEl = global.document.getElementById('cd-topic-sel');
      if (selEl) selEl.addEventListener('change', function () { selectedTopicId = selEl.value; render(); });
      var draftEl = global.document.getElementById('cd-draft');
      if (draftEl) draftEl.addEventListener('input', function () { solutionDraft = draftEl.value; });
      var saveDraftBtn = global.document.getElementById('cd-save-draft');
      if (saveDraftBtn) {
        saveDraftBtn.addEventListener('click', function () {
          if (!solutionDraft.trim()) { CP.ui.toast('Write your solution draft first.', 'error'); return; }
          CP.storage.logActivity('coding', 'Practiced ' + selectedTopicId + ' coding exercise');
          CP.ui.toast('Coding exercise logged locally (not executed).', 'success');
        });
      }
      root.querySelectorAll('[data-cdq-id]').forEach(function (b) {
        b.addEventListener('click', function () {
          if (quizDone) return;
          quizAns[b.getAttribute('data-cdq-id')] = Number(b.getAttribute('data-cdq-opt'));
          render();
        });
      });
      var qSub = global.document.getElementById('cd-quiz-sub');
      if (qSub) {
        qSub.addEventListener('click', function () {
          if (quizDone) { quizDone = false; quizAns = {}; render(); return; }
          quizDone = true;
          var sc = CODING_MCQS.filter(function (q) { return quizAns[q.id] === q.correctIndex; }).length;
          var a = CP.storage.getActivity();
          if (!a.codingQuizScores) a.codingQuizScores = [];
          a.codingQuizScores.unshift({ score: sc, total: CODING_MCQS.length, at: new Date().toISOString() });
          CP.storage.saveActivity(a);
          CP.storage.logActivity('coding', 'Coding MCQ Test: ' + sc + '/' + CODING_MCQS.length);
          render();
        });
      }
      root.querySelectorAll('[data-pf-chk]').forEach(function (chk) {
        chk.addEventListener('change', function () {
          var idx = Number(chk.getAttribute('data-pf-chk'));
          var a = CP.storage.getActivity();
          if (!a.portfolioProjectsDone) a.portfolioProjectsDone = [];
          var p = a.portfolioProjectsDone.indexOf(idx);
          if (chk.checked && p === -1) a.portfolioProjectsDone.push(idx);
          if (!chk.checked && p !== -1) a.portfolioProjectsDone.splice(p, 1);
          CP.storage.saveActivity(a);
        });
      });
    }

    render();
  }

  CP.coding = {
    TECH_TOPICS: TECH_TOPICS,
    initPage: initPage
  };
})(window);
