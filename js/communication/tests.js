/* Communication Academy - 8 Assessment Categories (Grammar, Vocab, Reading, Listening, Sentence, Spoken, Interview, Knowledge) */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});
  var CM = (CP.commAcademy = CP.commAcademy || {});

  var EXTRA_SUITES = {
    'Vocabulary Test': [
      { q: 'Which word means "able to express ideas clearly and fluently"?', options: ['Ambiguous', 'Articulate', 'Fragile', 'Reluctant'], ans: 'Articulate', exp: 'Articulate describes clear, effective expression.' },
      { q: 'What does the idiom "Break the ice" mean?', options: ['End a conversation abruptly', 'Ease tension and start friendly talk', 'Memorise a speech', 'Speak without pauses'], ans: 'Ease tension and start friendly talk', exp: 'Breaking the ice helps groups relax before collaborating.' },
      { q: 'Choose the correct usage of Affect vs Effect:', options: ['Daily reading will effect your vocabulary.', 'Daily reading has a positive affect on confidence.', 'Daily practice will positively affect fluency.', 'Both words are identical nouns.'], ans: 'Daily practice will positively affect fluency.', exp: 'Affect is usually the verb (to influence); effect is the noun (result).' }
    ],
    'Sentence Formation Test': [
      { q: 'Choose the grammatically natural English translation of "ఆమె ఉదయం నుండి చదువుతోంది":', options: ['She is studying since morning.', 'She has been studying since morning.', 'She studied from morning.', 'She studies since morning.'], ans: 'She has been studying since morning.', exp: 'Present Perfect Continuous ("has been studying since morning") fits actions continuing from a past point.' },
      { q: 'Which question formation is grammatically correct?', options: ['Where you went yesterday?', 'Where did you go yesterday?', 'Where did you went yesterday?', 'Where gone you yesterday?'], ans: 'Where did you go yesterday?', exp: 'Past tense inversion uses "did + base verb (go)".' }
    ],
    'Spoken English Self-Assessment': [
      { q: 'In a phone conversation, what is best practice when a name or ID might be misheard?', options: ['Speak faster', 'Spell or pronounce digits clearly and confirm politely', 'Hang up', 'Skip confirmation'], ans: 'Spell or pronounce digits clearly and confirm politely', exp: 'Over phone audio without visual cues, clear enunciation and confirmation prevent errors.' },
      { q: 'What makes a fresher self-introduction memorable in 60 seconds?', options: ['Reading birth date and full postal address', 'Present background → Key skills/project → Future role contribution', 'Listing 12 unrelated hobbies', 'Speaking silently'], ans: 'Present background → Key skills/project → Future role contribution', exp: 'Present-Past-Future keeps introductions structured and relevant.' }
    ],
    'Interview Practice Test': [
      { q: 'Which method helps structure behavioral answers ("Tell me about a challenge")?', options: ['STAR (Situation, Task, Action, Result)', 'Guess and improvise', 'Blame teammates', 'Say "No challenges ever"'], ans: 'STAR (Situation, Task, Action, Result)', exp: 'STAR turns stories into clear, measurable evidence.' },
      { q: 'Which email subject line is strongest for an internship application?', options: ['Hi check attachment', 'Urgent job', 'Application for Web Developer Intern — Priya Sharma', 'Resume'], ans: 'Application for Web Developer Intern — Priya Sharma', exp: 'Recruiters scan subject lines — include role and full name.' }
    ],
    'Communication Knowledge Test': [
      { q: 'In a Group Discussion, how should you disagree politely?', options: ['Raise your voice', 'Acknowledge the speaker\'s view, then present data or an example', 'Interrupt after 2 words', 'Stay silent'], ans: 'Acknowledge the speaker\'s view, then present data or an example', exp: 'Respectful disagreement + evidence demonstrates leadership.' },
      { q: 'How does active recall compare with passive re-reading?', options: ['Passive highlighting builds slower fluency', 'Summarising concepts aloud without looking strengthens retrieval', 'Re-reading 5 times beats explaining', 'Both are equal'], ans: 'Summarising concepts aloud without looking strengthens retrieval', exp: 'Explaining without looking reinforces retrieval pathways.' }
    ]
  };

  CM.initTestsPage = function () {
    var root = global.document.getElementById('cm-tests-root');
    if (!root) return;

    var SUITES = [
      'Grammar Test',
      'Vocabulary Test',
      'Reading Comprehension Test',
      'Listening Comprehension Test',
      'Sentence Formation Test',
      'Spoken English Self-Assessment',
      'Interview Practice Test',
      'Communication Knowledge Test'
    ];

    var activeSuite = SUITES[0];
    var answers = {};
    var submitted = false;

    function getQuestionsForSuite(name) {
      var d = CM.storage.getData();
      if (name === 'Grammar Test') {
        return d.grammar.slice(0, 6).map(function (g) {
          return { q: g.mcq.question, options: g.mcq.options, ans: g.mcq.correctAnswer, exp: g.mcq.explanation };
        });
      }
      if (name === 'Reading Comprehension Test') {
        return d.lessons.readingPassages.map(function (p) {
          return {
            passage: p.passage,
            q: p.title.en + ': ' + p.qa[0].q,
            options: p.qa[0].options,
            ans: p.qa[0].ans,
            exp: p.qa[0].exp
          };
        });
      }
      if (name === 'Listening Comprehension Test') {
        return d.conversations.slice(0, 5).map(function (c) {
          return {
            ttsText: c.lines.map(function (l) { return l.en; }).join('. '),
            q: c.title.en + ': ' + c.listeningQuiz.question,
            options: c.listeningQuiz.options,
            ans: c.listeningQuiz.correctAnswer,
            exp: 'Audio source: Browser SpeechSynthesis demonstration.'
          };
        });
      }
      return EXTRA_SUITES[name] || [];
    }

    function render() {
      var st = CM.storage.getState();
      var qs = getQuestionsForSuite(activeSuite);
      var correctCount = 0;
      if (submitted) {
        qs.forEach(function (q, i) { if (answers[i] === q.ans) correctCount += 1; });
      }

      root.innerHTML =
        '<section class="card">' +
        '  <h2 class="card-title">8 Communication Assessment Categories</h2>' +
        '  <div class="nc-subject-chips" style="margin-top:10px;">' +
        SUITES.map(function (s) {
          return '<button type="button" class="cm-pill' + (activeSuite === s ? ' active' : '') + '" data-suite="' + CM.esc(s) + '">' + CM.esc(s) + '</button>';
        }).join('') +
        '  </div>' +
        '</section>' +

        '<section class="card">' +
        '  <div class="card-header"><h2 class="card-title">' + CM.esc(activeSuite) + ' (' + qs.length + ' Questions)</h2>' +
        (submitted ? '<span class="badge badge-gold">Score: ' + correctCount + ' / ' + qs.length + ' (' + Math.round((correctCount / Math.max(1, qs.length)) * 100) + '%)</span>' : '') +
        '  </div>' +
        '  <div style="display:flex;flex-direction:column;gap:14px;margin-top:10px;">' +
        qs.map(function (q, idx) {
          var picked = answers[idx];
          return (
            '<div class="nc-topic-box">' +
            (q.passage ? '<p class="card-muted" style="font-size:0.84rem;background:var(--cp-white);padding:10px;border-radius:8px;margin-bottom:8px;">' + CM.esc(q.passage) + '</p>' : '') +
            (q.ttsText ? '<div style="margin-bottom:8px;"><button type="button" class="btn btn-sm btn-outline ct-tts" data-tts="' + CM.esc(q.ttsText) + '">🔊 Play Generated Speech Audio</button> <span class="card-muted" style="font-size:0.75rem;">(Browser TTS Demo)</span></div>' : '') +
            '  <strong>Q' + (idx + 1) + ': ' + CM.esc(q.q) + '</strong>' +
            '  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px;margin-top:8px;">' +
            q.options.map(function (opt) {
              var cls = 'nc-opt-btn';
              if (submitted) {
                if (opt === q.ans) cls += ' correct';
                else if (opt === picked) cls += ' wrong';
              } else if (opt === picked) cls += ' selected';
              return '<button type="button" class="' + cls + ' ct-opt" data-idx="' + idx + '" data-opt="' + CM.esc(opt) + '">' + CM.esc(opt) + '</button>';
            }).join('') +
            '  </div>' +
            (submitted ? '<div class="notice-banner ' + (picked === q.ans ? 'success' : 'info') + '" style="margin-top:8px;"><strong>Answer: ' + CM.esc(q.ans) + '</strong> — ' + CM.esc(q.exp) + '</div>' : '') +
            '</div>'
          );
        }).join('') +
        '  </div>' +
        '  <div style="display:flex;gap:8px;margin-top:14px;">' +
        '    <button type="button" id="ct-submit" class="btn btn-secondary">Submit Test &amp; Save Score</button>' +
        '    <button type="button" id="ct-reset" class="btn btn-outline">Reset</button>' +
        '  </div>' +
        '</section>' +

        '<section class="card">' +
        '  <h2 class="card-title">Saved Test History</h2>' +
        (st.testScores.length
          ? '<div class="table-wrap" style="margin-top:8px;"><table class="data-table"><thead><tr><th>Assessment</th><th>Score</th><th>Date</th></tr></thead><tbody>' +
            st.testScores.slice(0, 8).map(function (t) {
              return '<tr><td>' + CM.esc(t.suite) + '</td><td><strong>' + t.score + '/' + t.total + ' (' + t.pct + '%)</strong></td><td>' + CM.esc(t.date.slice(0, 10)) + '</td></tr>';
            }).join('') +
            '</tbody></table></div>'
          : '<p class="card-muted">No completed communication tests yet.</p>') +
        '</section>';

      root.querySelectorAll('[data-suite]').forEach(function (b) {
        b.addEventListener('click', function () { activeSuite = b.getAttribute('data-suite'); answers = {}; submitted = false; render(); });
      });
      root.querySelectorAll('.ct-tts').forEach(function (b) {
        b.addEventListener('click', function () { CM.speechTools.speak(b.getAttribute('data-tts')); });
      });
      root.querySelectorAll('.ct-opt').forEach(function (b) {
        b.addEventListener('click', function () {
          if (submitted) return;
          answers[Number(b.getAttribute('data-idx'))] = b.getAttribute('data-opt');
          render();
        });
      });
      global.document.getElementById('ct-submit').addEventListener('click', function () {
        submitted = true;
        var ok = 0;
        qs.forEach(function (q, i) { if (answers[i] === q.ans) ok += 1; });
        var pct = Math.round((ok / Math.max(1, qs.length)) * 100);
        CM.storage.recordTestScore({ suite: activeSuite, score: ok, total: qs.length, pct: pct, date: new Date().toISOString() });
        render();
      });
      global.document.getElementById('ct-reset').addEventListener('click', function () {
        answers = {}; submitted = false; render();
      });
    }

    render();
  };
})(window);
