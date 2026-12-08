/* CareerPath AI - Communication & Personality Development Module */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});

  var MODULES = [
    { id: 'spoken', title: { en: 'Spoken English Basics', te: 'స్పోకెన్ ఇంగ్లీష్ ప్రాథమికాలు' }, tip: 'Practice speaking 5 everyday sentences aloud daily using clear pauses.', sample: 'Example: "Good morning! Today I am revising Class 10 Science and practicing mock questions."' },
    { id: 'grammar', title: { en: 'English Grammar Essentials', te: 'ఇంగ్లీష్ వ్యాకరణ ముఖ్య అంశాలు' }, tip: 'Master subject-verb agreement, articles (a/an/the), and prepositions (in/on/at).', sample: 'Correct: "She has been studying since morning." (Avoid: "since two hours").' },
    { id: 'vocab', title: { en: 'Daily Vocabulary Builder', te: 'రోజువారీ పదజాలం' }, tip: 'Learn 5 high-utility academic & workplace words with one sentence each.', sample: 'Articulate (adj/verb): Able to express ideas clearly and effectively.' },
    { id: 'te2en', title: { en: 'Telugu-to-English Practice', te: 'తెలుగు నుండి ఇంగ్లీష్ అనువాద సాధన' }, tip: 'Focus on natural English word order (Subject + Verb + Object) instead of literal translation.', sample: 'నేను రోజూ ప్రాక్టీస్ చేస్తున్నాను → "I practice every day."' },
    { id: 'sentence', title: { en: 'Sentence Construction', te: 'వాక్య నిర్మాణం' }, tip: 'Combine short clauses cleanly using connectors like "because", "although", and "however".', sample: 'Although the topic was tough, consistent practice made it clear.' },
    { id: 'pronunciation', title: { en: 'Pronunciation Practice', te: 'ఉచ్చారణ సాధన' }, tip: 'Listen to standard pronunciation via browser speech synthesis and repeat slowly.', sample: 'Practice words: "Schedule", "Analysis", "Constitution", "Entrepreneur".' },
    { id: 'speaking', title: { en: 'Public Speaking Topics', te: 'బహిరంగ ప్రసంగ అంశాలు' }, tip: 'Use Hook → 3 Key Points → Closing Call-to-Action in 2 minutes.', sample: 'Topic: "Why Strong Foundational Learning Matters for Every Career."' },
    { id: 'gd', title: { en: 'Group Discussion Practice', te: 'గ్రూప్ డిస్కషన్ సాధన' }, tip: 'Enter politely ("Building on my colleague\'s point..."), present facts, and summarize.', sample: 'Always support viewpoints with an example rather than raising volume.' },
    { id: 'presentation', title: { en: 'Presentation Preparation', te: 'ప్రెజెంటేషన్ తయారీ' }, tip: 'Keep slides visual with <= 6 bullet words per line and maintain eye contact.', sample: 'Structure: Problem → Approach → Demo/Data → Takeaways.' },
    { id: 'email', title: { en: 'Professional Email Writing', te: 'వృత్తిపరమైన ఈమెయిల్ రచన' }, tip: 'Use a specific Subject line, polite greeting, concise request, and clear sign-off.', sample: 'Subject: Application for Summer Web Development Internship — [Your Name]' },
    { id: 'interview', title: { en: 'Interview Communication', te: 'ఇంటర్వ్యూ కమ్యూనికేషన్' }, tip: 'Pause 2 seconds before answering; use STAR stories for behavioral questions.', sample: 'Speak clearly at a steady pace and keep answers within 60–90 seconds.' },
    { id: 'confidence', title: { en: 'Confidence-Building Exercises', te: 'ఆత్మవిశ్వాస పెంపుదల వ్యాయామాలు' }, tip: 'Record 1-minute self-introductions, practice deep breathing, and focus on preparation.', sample: 'Daily habit: Summarize one study concept aloud in simple English.' }
  ];

  var COMM_QUIZ = [
    {
      id: 'CQ-1',
      prompt: { en: 'Choose the grammatically correct Telugu-to-English translation for "ఆమె ఉదయం నుండి చదువుతోంది":', te: '"ఆమె ఉదయం నుండి చదువుతోంది" కు సరైన ఇంగ్లీష్ అనువాదం ఏది?' },
      options: ['She is studying since morning.', 'She has been studying since morning.', 'She studied from morning.', 'She studies since morning.'],
      correctIndex: 1,
      explanation: 'Actions that started in the past and continue in the present use Present Perfect Continuous ("has been studying since morning").'
    },
    {
      id: 'CQ-2',
      prompt: { en: 'Which subject line is best for a professional internship application email?', te: 'ఇంటర్న్‌షిప్ దరఖాస్తు ఈమెయిల్ కోసం ఉత్తమమైన Subject line ఏది?' },
      options: ['Hi please check my resume', 'Internship', 'Application for Python Developer Intern — Kavya Reddy', 'Urgent job needed'],
      correctIndex: 2,
      explanation: 'A clear subject line states the exact role and applicant name.'
    },
    {
      id: 'CQ-3',
      prompt: { en: 'In a Group Discussion, what is the best way to disagree with another participant?', te: 'గ్రూప్ డిస్కషన్‌లో మరొకరితో విభేదించడానికి ఉత్తమ మార్గం ఏది?' },
      options: ['Interrupt immediately and speak louder', 'Say "You are completely wrong"', 'Acknowledge their point politely and present your reasoning with an example', 'Stay silent for the entire round'],
      correctIndex: 2,
      explanation: 'Constructive, respectful disagreement demonstrates maturity and leadership.'
    }
  ];

  function initPage() {
    var root = global.document.getElementById('comm-root');
    if (!root) return;

    var tab = 'modules';
    var quizAnswers = {};
    var quizSubmitted = false;
    var sentenceInput = '';

    function speakText(txt) {
      if (!global.speechSynthesis) {
        CP.ui.toast('Browser speech synthesis is unavailable here.', 'info');
        return;
      }
      global.speechSynthesis.cancel();
      var u = new global.SpeechSynthesisUtterance(txt);
      u.lang = 'en-IN';
      global.speechSynthesis.speak(u);
    }

    function render() {
      var act = CP.storage.getActivity();
      var completed = act.commCompleted || [];
      var esc = CP.storage.escapeHtml;
      var pick = CP.lang.pick;
      var pct = Math.round((completed.length / MODULES.length) * 100);

      var tabs =
        '<div class="tabs">' +
        '  <button type="button" class="tab-btn ' + (tab === 'modules' ? 'active' : '') + '" data-cm-tab="modules">12 Skill Modules</button>' +
        '  <button type="button" class="tab-btn ' + (tab === 'practice' ? 'active' : '') + '" data-cm-tab="practice">Exercises &amp; Pronunciation</button>' +
        '  <button type="button" class="tab-btn ' + (tab === 'quiz' ? 'active' : '') + '" data-cm-tab="quiz">Communication Quiz</button>' +
        '</div>';

      var body = '';
      if (tab === 'modules') {
        body =
          '<div class="card">' +
          '  <div class="card-header"><h3 class="card-title">Communication &amp; Personality Progress</h3><span class="badge badge-purple">' + completed.length + ' / ' + MODULES.length + ' (' + pct + '%)</span></div>' +
          '  <div class="progress-track"><div class="progress-fill success" style="width:' + pct + '%"></div></div>' +
          '</div>' +
          '<div class="grid-3">' +
          MODULES.map(function (m) {
            var done = completed.indexOf(m.id) !== -1;
            return (
              '<article class="card">' +
              '  <div class="card-header"><h3 class="card-title">' + esc(pick(m.title)) + '</h3>' +
              '    <button type="button" class="btn btn-sm ' + (done ? 'btn-success' : 'btn-outline') + '" data-cm-done="' + m.id + '">' + (done ? '✅ Done' : 'Mark Done') + '</button></div>' +
              '  <p class="card-muted">' + esc(m.tip) + '</p>' +
              '  <div class="explanation-box" style="margin-top:8px;">' + esc(m.sample) + '</div>' +
              '</article>'
            );
          }).join('') +
          '</div>';
      } else if (tab === 'practice') {
        body =
          '<div class="grid-2">' +
          '  <div class="card">' +
          '    <h3 class="card-title">Pronunciation Practice (Browser Speech)</h3>' +
          '    <p class="card-muted">Click a word or sentence to hear it spoken via your browser\'s built-in SpeechSynthesis.</p>' +
          '    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">' +
          ['Schedule', 'Constitution', 'Analysis', 'Entrepreneur', 'Collaboration', 'I practice English and Telugu every day.'].map(function (w) {
            return '<button type="button" class="btn btn-sm btn-outline" data-cm-speak="' + esc(w) + '">🔊 ' + esc(w) + '</button>';
          }).join('') +
          '    </div>' +
          '  </div>' +
          '  <div class="card">' +
          '    <h3 class="card-title">Telugu-to-English &amp; Email Draft Exercise</h3>' +
          '    <p class="card-muted">Prompt: Write a 2-sentence self-introduction or email opener in English.</p>' +
          '    <textarea id="cm-ex-input" class="form-control" style="margin:10px 0;" placeholder="Example: Good morning, I am a final-year student passionate about software development...">' + esc(sentenceInput) + '</textarea>' +
          '    <button type="button" class="btn btn-primary" id="cm-ex-check">Check Word Count &amp; Save Practice</button>' +
          '  </div>' +
          '</div>';
      } else {
        var score = COMM_QUIZ.filter(function (q) { return quizAnswers[q.id] === q.correctIndex; }).length;
        body =
          '<div style="display:flex;flex-direction:column;gap:14px;">' +
          COMM_QUIZ.map(function (q, idx) {
            return (
              '<div class="question-card">' +
              '  <div class="question-prompt">Q' + (idx + 1) + '. ' + esc(pick(q.prompt)) + '</div>' +
              '  <div class="options-list">' +
              q.options.map(function (opt, oi) {
                var cls = 'option-btn';
                if (quizAnswers[q.id] === oi) cls += ' selected';
                if (quizSubmitted) {
                  if (oi === q.correctIndex) cls += ' correct';
                  else if (quizAnswers[q.id] === oi) cls += ' incorrect';
                }
                return '<button type="button" class="' + cls + '" data-cq-id="' + q.id + '" data-cq-opt="' + oi + '"><span class="option-key">' + ['A','B','C','D'][oi] + '</span><span>' + esc(opt) + '</span></button>';
              }).join('') +
              '  </div>' +
              (quizSubmitted ? '<div class="explanation-box">' + esc(q.explanation) + '</div>' : '') +
              '</div>'
            );
          }).join('') +
          '<div class="card" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">' +
          (quizSubmitted ? '<strong>Quiz Score: ' + score + ' / ' + COMM_QUIZ.length + '</strong>' : '<span class="card-muted">Select your answers above and submit.</span>') +
          '  <button type="button" class="btn btn-primary" id="cm-quiz-submit">' + (quizSubmitted ? 'Retake Quiz' : 'Submit Quiz') + '</button>' +
          '</div>' +
          '</div>';
      }

      root.innerHTML = tabs + body;

      root.querySelectorAll('[data-cm-tab]').forEach(function (b) {
        b.addEventListener('click', function () { tab = b.getAttribute('data-cm-tab'); render(); });
      });

      root.querySelectorAll('[data-cm-done]').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = b.getAttribute('data-cm-done');
          var a = CP.storage.getActivity();
          if (!a.commCompleted) a.commCompleted = [];
          var idx = a.commCompleted.indexOf(id);
          if (idx === -1) a.commCompleted.push(id);
          else a.commCompleted.splice(idx, 1);
          CP.storage.saveActivity(a);
          CP.storage.logActivity('communication', 'Updated communication module: ' + id);
          render();
        });
      });

      root.querySelectorAll('[data-cm-speak]').forEach(function (b) {
        b.addEventListener('click', function () { speakText(b.getAttribute('data-cm-speak')); });
      });

      var exIn = global.document.getElementById('cm-ex-input');
      if (exIn) exIn.addEventListener('input', function () { sentenceInput = exIn.value; });
      var exBtn = global.document.getElementById('cm-ex-check');
      if (exBtn) {
        exBtn.addEventListener('click', function () {
          var words = sentenceInput.trim() ? sentenceInput.trim().split(/\s+/).length : 0;
          if (words < 5) { CP.ui.toast('Write at least 5 words to log this exercise.', 'error'); return; }
          CP.storage.logActivity('communication', 'Completed writing exercise (' + words + ' words)');
          CP.ui.toast('Great! Logged ' + words + '-word communication exercise.', 'success');
        });
      }

      root.querySelectorAll('[data-cq-id]').forEach(function (b) {
        b.addEventListener('click', function () {
          if (quizSubmitted) return;
          quizAnswers[b.getAttribute('data-cq-id')] = Number(b.getAttribute('data-cq-opt'));
          render();
        });
      });

      var qSub = global.document.getElementById('cm-quiz-submit');
      if (qSub) {
        qSub.addEventListener('click', function () {
          if (quizSubmitted) {
            quizSubmitted = false;
            quizAnswers = {};
            render();
            return;
          }
          quizSubmitted = true;
          var sc = COMM_QUIZ.filter(function (q) { return quizAnswers[q.id] === q.correctIndex; }).length;
          var a = CP.storage.getActivity();
          if (!a.commQuizScores) a.commQuizScores = [];
          a.commQuizScores.unshift({ score: sc, total: COMM_QUIZ.length, at: new Date().toISOString() });
          CP.storage.saveActivity(a);
          CP.storage.logActivity('communication', 'Communication Quiz: ' + sc + '/' + COMM_QUIZ.length);
          render();
        });
      }
    }

    render();
    global.addEventListener('cp:language-changed', render);
  }

  CP.communication = {
    MODULES: MODULES,
    initPage: initPage
  };
})(window);
