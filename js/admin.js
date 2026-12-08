/* CareerPath AI - Admin Content Management Panel & Complete Coverage Manager */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});

  function initAdminPage() {
    var root = global.document.getElementById('admin-root');
    if (!root) return;

    var activeTab = 'coverage';
    var qSearch = '';

    function saveStore(store) {
      CP.data.saveStore(store);
    }

    function render() {
      var store = CP.data.getStore();
      var cov = CP.coverage.getCoverageSummary();
      var esc = CP.storage.escapeHtml;
      var pick = CP.lang.pick;

      var tabs =
        '<div class="tabs">' +
        '  <button type="button" class="tab-btn ' + (activeTab === 'coverage' ? 'active' : '') + '" data-adm-tab="coverage">Coverage Dashboard</button>' +
        '  <button type="button" class="tab-btn ' + (activeTab === 'hierarchy' ? 'active' : '') + '" data-adm-tab="hierarchy">Manage Chapters & Topics</button>' +
        '  <button type="button" class="tab-btn ' + (activeTab === 'questions' ? 'active' : '') + '" data-adm-tab="questions">Manage Questions (' + store.questions.length + ')</button>' +
        '  <button type="button" class="tab-btn ' + (activeTab === 'translations' ? 'active' : '') + '" data-adm-tab="translations">EN / TE Translations</button>' +
        '  <button type="button" class="tab-btn ' + (activeTab === 'import_export' ? 'active' : '') + '" data-adm-tab="import_export">Import / Export JSON</button>' +
        '</div>';

      var body = '';

      if (activeTab === 'coverage') {
        var missingRows = cov.missingItems.length
          ? cov.missingItems
              .map(function (m) {
                return '<tr><td><span class="badge badge-warning">' + esc(m.type) + '</span></td><td>' + esc(m.id) + '</td><td>' + esc(m.label) + '</td></tr>';
              })
              .join('')
          : '<tr><td colspan="3" class="badge badge-success">All mapped units verified and covered!</td></tr>';

        var topicRows = (store.topics || [])
          .map(function (tp) {
            var rep = CP.coverage.evaluateTopic(tp, store.questions);
            return (
              '<tr>' +
              '  <td><strong>' + esc(pick(tp.title)) + '</strong><div class="card-muted">' + esc(tp.id) + '</div></td>' +
              '  <td>' + (rep.sourceVerified ? '<span class="badge badge-success">Verified</span>' : '<span class="badge badge-danger">Pending Source</span>') + '</td>' +
              '  <td>' + rep.mcqsVerified + ' / ' + rep.requiredMcqs + ' (Total: ' + rep.mcqsCreated + ')</td>' +
              '  <td>' + rep.questionsPending + '</td>' +
              '  <td><div class="progress-track" style="width:110px"><div class="progress-fill ' + (rep.coveragePct === 100 ? 'success' : 'gold') + '" style="width:' + rep.coveragePct + '%"></div></div> ' + rep.coveragePct + '%</td>' +
              '  <td>' + esc(rep.lastUpdated) + '</td>' +
              '</tr>'
            );
          })
          .join('');

        body =
          '<div class="kpi-grid">' +
          '  <div class="kpi-card"><span class="kpi-label">Chapters (Verified / Total)</span><span class="kpi-value">' + cov.verifiedChapters + ' / ' + cov.totalChapters + '</span><span class="kpi-sub">Pending: ' + cov.pendingChapters + '</span></div>' +
          '  <div class="kpi-card"><span class="kpi-label">Topics (Covered / Total)</span><span class="kpi-value">' + cov.coveredTopics + ' / ' + cov.totalTopics + '</span><span class="kpi-sub">Uncovered: ' + cov.uncoveredTopics + '</span></div>' +
          '  <div class="kpi-card"><span class="kpi-label">Overall Verified Coverage</span><span class="kpi-value" style="color:var(--cp-purple-600)">' + cov.overallCoveragePct + '%</span><span class="kpi-sub">Never shows 100% with pending items</span></div>' +
          '  <div class="kpi-card"><span class="kpi-label">Questions Status</span><span class="kpi-value">' + cov.approvedQuestions + ' Approved</span><span class="kpi-sub">Pending: ' + cov.pendingQuestions + ' • Flagged: ' + cov.flaggedQuestions + ' • Dupes: ' + cov.duplicateQuestions + '</span></div>' +
          '</div>' +
          '<div class="card">' +
          '  <h3 class="card-title" style="margin-bottom:10px;">Topic-Level Coverage Audit</h3>' +
          '  <div class="table-wrap"><table class="data-table"><thead><tr><th>Topic</th><th>Source Status</th><th>MCQs Verified / Req</th><th>Pending</th><th>Coverage</th><th>Updated</th></tr></thead><tbody>' + topicRows + '</tbody></table></div>' +
          '</div>' +
          '<div class="card">' +
          '  <h3 class="card-title" style="margin-bottom:10px;">Missing Content & Verification Gaps</h3>' +
          '  <div class="table-wrap"><table class="data-table"><thead><tr><th>Gap Type</th><th>ID</th><th>Content Unit</th></tr></thead><tbody>' + missingRows + '</tbody></table></div>' +
          '</div>';
      } else if (activeTab === 'hierarchy') {
        var classes = store.classes || [];
        var subjects = store.subjects || [];
        var chapters = store.chapters || [];

        body =
          '<div class="card">' +
          '  <h3 class="card-title" style="margin-bottom:12px;">Add New Chapter / Source Unit (Local Demo)</h3>' +
          '  <form id="adm-chap-form" class="form-grid">' +
          '    <div class="form-group"><label class="form-label" for="adm-ch-class">Class</label><select id="adm-ch-class" class="form-control">' +
          classes.map(function (c) { return '<option value="' + esc(c.id) + '">' + esc(pick(c.name)) + '</option>'; }).join('') +
          '    </select></div>' +
          '    <div class="form-group"><label class="form-label" for="adm-ch-sub">Subject</label><select id="adm-ch-sub" class="form-control">' +
          subjects.map(function (s) { return '<option value="' + esc(s.id) + '">' + esc(pick(s.name)) + ' (' + esc(s.classId) + ')</option>'; }).join('') +
          '    </select></div>' +
          '    <div class="form-group"><label class="form-label" for="adm-ch-title-en">Chapter Title (EN)</label><input id="adm-ch-title-en" class="form-control" required placeholder="e.g. Light: Reflection & Refraction"></div>' +
          '    <div class="form-group"><label class="form-label" for="adm-ch-title-te">Chapter Title (TE)</label><input id="adm-ch-title-te" class="form-control" placeholder="కాంతి: పరావర్తనం మరియు వక్రీభవనం"></div>' +
          '    <div class="form-group"><label class="form-label" for="adm-ch-ed">Textbook / Edition</label><input id="adm-ch-ed" class="form-control" value="Sample Demo Unit"></div>' +
          '    <div class="form-group"><label class="form-label" for="adm-ch-ver">Source Verified?</label><select id="adm-ch-ver" class="form-control"><option value="false">Pending Verification</option><option value="true">Verified</option></select></div>' +
          '    <div class="form-group full"><button type="submit" class="btn btn-primary">Add Chapter & Default Topic</button></div>' +
          '  </form>' +
          '</div>' +
          '<div class="card">' +
          '  <h3 class="card-title" style="margin-bottom:10px;">Manage Chapters (' + chapters.length + ')</h3>' +
          '  <div class="table-wrap"><table class="data-table"><thead><tr><th>ID</th><th>Chapter</th><th>Source</th><th>Published</th><th>Actions</th></tr></thead><tbody>' +
          chapters
            .map(function (ch) {
              return (
                '<tr>' +
                '  <td>' + esc(ch.id) + '</td>' +
                '  <td><strong>' + esc(pick(ch.title)) + '</strong><div class="card-muted">' + esc(ch.classId) + ' • ' + esc(ch.edition) + '</div></td>' +
                '  <td><button type="button" class="btn btn-sm ' + (ch.sourceVerified ? 'btn-success' : 'btn-outline') + '" data-toggle-ch-ver="' + esc(ch.id) + '">' + (ch.sourceVerified ? 'Verified' : 'Verify') + '</button></td>' +
                '  <td><button type="button" class="btn btn-sm ' + (ch.published !== false ? 'btn-secondary' : 'btn-outline') + '" data-toggle-ch-pub="' + esc(ch.id) + '">' + (ch.published !== false ? 'Published' : 'Unpublished') + '</button></td>' +
                '  <td><button type="button" class="btn btn-sm btn-danger" data-del-ch="' + esc(ch.id) + '">Delete</button></td>' +
                '</tr>'
              );
            })
            .join('') +
          '  </tbody></table></div>' +
          '</div>';
      } else if (activeTab === 'questions') {
        var qList = (store.questions || []).filter(function (q) {
          if (!qSearch) return true;
          return (q.id + ' ' + pick(q.prompt)).toLowerCase().indexOf(qSearch.toLowerCase()) !== -1;
        });

        body =
          '<div class="card">' +
          '  <h3 class="card-title" style="margin-bottom:12px;">Add Structured Bilingual Question (Duplicate Checked)</h3>' +
          '  <form id="adm-q-form" class="form-grid">' +
          '    <div class="form-group"><label class="form-label" for="aq-id">Question ID</label><input id="aq-id" class="form-control" required value="Q-DEMO-' + (store.questions.length + 1) + '"></div>' +
          '    <div class="form-group"><label class="form-label" for="aq-topic">Topic</label><select id="aq-topic" class="form-control">' +
          (store.topics || []).map(function (t) { return '<option value="' + esc(t.id) + '">' + esc(pick(t.title)) + ' (' + esc(t.classId) + ')</option>'; }).join('') +
          '    </select></div>' +
          '    <div class="form-group"><label class="form-label" for="aq-type">Question Type</label><select id="aq-type" class="form-control">' +
          Object.keys(CP.questionBank.TYPE_LABELS).map(function (k) { return '<option value="' + k + '">' + esc(CP.questionBank.getTypeLabel(k)) + '</option>'; }).join('') +
          '    </select></div>' +
          '    <div class="form-group"><label class="form-label" for="aq-diff">Difficulty</label><select id="aq-diff" class="form-control"><option value="easy">Easy</option><option value="medium" selected>Medium</option><option value="hard">Hard</option></select></div>' +
          '    <div class="form-group"><label class="form-label" for="aq-prompt-en">Question Prompt (EN)</label><textarea id="aq-prompt-en" class="form-control" required></textarea></div>' +
          '    <div class="form-group"><label class="form-label" for="aq-prompt-te">Question Prompt (TE)</label><textarea id="aq-prompt-te" class="form-control"></textarea></div>' +
          '    <div class="form-group"><label class="form-label" for="aq-opt0">Option A (EN)</label><input id="aq-opt0" class="form-control" required></div>' +
          '    <div class="form-group"><label class="form-label" for="aq-opt1">Option B (EN)</label><input id="aq-opt1" class="form-control" required></div>' +
          '    <div class="form-group"><label class="form-label" for="aq-opt2">Option C (EN)</label><input id="aq-opt2" class="form-control" required></div>' +
          '    <div class="form-group"><label class="form-label" for="aq-opt3">Option D (EN)</label><input id="aq-opt3" class="form-control" required></div>' +
          '    <div class="form-group"><label class="form-label" for="aq-correct">Correct Option</label><select id="aq-correct" class="form-control"><option value="0">Option A</option><option value="1">Option B</option><option value="2">Option C</option><option value="3">Option D</option></select></div>' +
          '    <div class="form-group"><label class="form-label" for="aq-ref">Source Paragraph / Ref</label><input id="aq-ref" class="form-control" value="Local Admin Demo Entry"></div>' +
          '    <div class="form-group full"><label class="form-label" for="aq-exp">Explanation (EN)</label><textarea id="aq-exp" class="form-control" required></textarea></div>' +
          '    <div class="form-group full"><button type="submit" class="btn btn-primary">Save Question to Local Demo Bank</button></div>' +
          '  </form>' +
          '</div>' +

          '<div class="card">' +
          '  <div class="card-header"><h3 class="card-title">Question Moderation & Approval</h3><input id="adm-q-search" class="form-control" style="max-width:260px;" value="' + esc(qSearch) + '" placeholder="Search ID or text..."></div>' +
          '  <div class="table-wrap"><table class="data-table"><thead><tr><th>ID & Type</th><th>Prompt</th><th>Status</th><th>Actions</th></tr></thead><tbody>' +
          qList
            .map(function (q) {
              return (
                '<tr>' +
                '  <td><strong>' + esc(q.id) + '</strong><div class="card-muted">' + esc(q.questionType) + ' • ' + esc(q.difficulty) + '</div></td>' +
                '  <td>' + esc(pick(q.prompt).slice(0, 100)) + '</td>' +
                '  <td><span class="badge ' + (q.verificationStatus === 'approved' ? 'badge-success' : q.verificationStatus === 'flagged' ? 'badge-danger' : 'badge-warning') + '">' + esc(q.verificationStatus) + '</span></td>' +
                '  <td><div style="display:flex;gap:5px;flex-wrap:wrap;">' +
                '    <button type="button" class="btn btn-sm btn-success" data-q-approve="' + esc(q.id) + '">Approve</button>' +
                '    <button type="button" class="btn btn-sm btn-outline" data-q-flag="' + esc(q.id) + '">Flag</button>' +
                '    <button type="button" class="btn btn-sm btn-danger" data-q-del="' + esc(q.id) + '">Delete</button>' +
                '  </div></td>' +
                '</tr>'
              );
            })
            .join('') +
          '  </tbody></table></div>' +
          '</div>';
      } else if (activeTab === 'translations') {
        var dict = CP.lang.getDictionary();
        var keys = Object.keys(dict.en);
        body =
          '<div class="card">' +
          '  <h3 class="card-title" style="margin-bottom:8px;">Bilingual Translation Review (English & తెలుగు)</h3>' +
          '  <p class="card-muted">Edit UI labels or Telugu overrides locally without breaking content IDs.</p>' +
          '  <div class="table-wrap"><table class="data-table"><thead><tr><th>Key</th><th>English</th><th>Telugu (తెలుగు)</th><th>Save</th></tr></thead><tbody>' +
          keys.slice(0, 20)
            .map(function (k) {
              var ovTe = (store.translationsOverrides && store.translationsOverrides.te && store.translationsOverrides.te[k]) || dict.te[k] || '';
              return (
                '<tr>' +
                '  <td><code>' + esc(k) + '</code></td>' +
                '  <td>' + esc(dict.en[k]) + '</td>' +
                '  <td><input class="form-control" data-tr-key="' + esc(k) + '" value="' + esc(ovTe) + '"></td>' +
                '  <td><button type="button" class="btn btn-sm btn-primary" data-save-tr="' + esc(k) + '">Save</button></td>' +
                '</tr>'
              );
            })
            .join('') +
          '  </tbody></table></div>' +
          '</div>';
      } else {
        body =
          '<div class="grid-2">' +
          '  <div class="card">' +
          '    <h3 class="card-title">Import Validated Questions JSON</h3>' +
          '    <p class="card-muted">Only validated JSON arrays are accepted. Executable code is rejected and duplicate questions are skipped.</p>' +
          '    <div class="form-group" style="margin:12px 0;">' +
          '      <label class="form-label" for="adm-json-file">Choose .json file</label>' +
          '      <input type="file" id="adm-json-file" accept=".json,application/json" class="form-control">' +
          '    </div>' +
          '    <div class="form-group" style="margin-bottom:12px;">' +
          '      <label class="form-label" for="adm-json-paste">Or paste JSON array directly:</label>' +
          '      <textarea id="adm-json-paste" class="form-control" placeholder=\'[{"id":"Q-NEW-1","prompt":{"en":"...","te":"..."},"options":[{"en":"A"},{"en":"B"}],"correctIndex":0}]\'></textarea>' +
          '    </div>' +
          '    <button type="button" class="btn btn-primary" id="adm-import-btn">Validate & Import Questions</button>' +
          '  </div>' +
          '  <div class="card">' +
          '    <h3 class="card-title">Export Local Demo Content</h3>' +
          '    <p class="card-muted">Download the complete editable hierarchy + question bank as JSON.</p>' +
          '    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px;">' +
          '      <button type="button" class="btn btn-secondary" id="adm-export-questions">Export Questions JSON</button>' +
          '      <button type="button" class="btn btn-outline" id="adm-export-all">Export Full Content Store</button>' +
          '    </div>' +
          '  </div>' +
          '</div>';
      }

      root.innerHTML =
        '<div class="notice-banner">Local Demo Admin Panel: All edits, approvals, and JSON imports are saved to your browser\'s LocalStorage only.</div>' +
        tabs +
        body;

      root.querySelectorAll('[data-adm-tab]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeTab = btn.getAttribute('data-adm-tab');
          render();
        });
      });

      // Hierarchy events
      var chForm = global.document.getElementById('adm-chap-form');
      if (chForm) {
        chForm.addEventListener('submit', function (e) {
          e.preventDefault();
          var clsId = global.document.getElementById('adm-ch-class').value;
          var subId = global.document.getElementById('adm-ch-sub').value;
          var enTitle = global.document.getElementById('adm-ch-title-en').value.trim();
          var teTitle = global.document.getElementById('adm-ch-title-te').value.trim() || enTitle;
          var ver = global.document.getElementById('adm-ch-ver').value === 'true';
          var chId = 'ch-custom-' + Date.now();
          var secId = 'sec-' + chId;
          var paraId = 'para-' + chId;
          store.chapters.push({
            id: chId,
            classId: clsId,
            subjectId: subId,
            textbookId: 'tb-' + subId,
            textbookTitle: { en: 'Local Demo Textbook', te: 'స్థానిక డెమో పాఠ్యపుస్తకం' },
            edition: global.document.getElementById('adm-ch-ed').value.trim() || 'Sample Demo Unit',
            chapterNumber: store.chapters.length + 1,
            title: { en: enTitle, te: teTitle },
            pageRef: 'Pending verified page reference',
            sourceVerified: ver,
            published: true,
            isDemoSample: true,
            sections: [{ id: secId, title: { en: '1.1 Overview Section', te: '1.1 అవలోకన విభాగం' }, paragraphs: [{ id: paraId, label: 'P1.1', summary: { en: enTitle, te: teTitle }, sourceVerified: ver }] }]
          });
          store.topics.push({
            id: 'top-' + chId,
            classId: clsId,
            subjectId: subId,
            chapterId: chId,
            sectionId: secId,
            paragraphId: paraId,
            title: { en: enTitle + ' - Core Topic', te: teTitle + ' - ముఖ్య అంశం' },
            subtopics: [],
            concepts: { en: 'Added via local demo admin.', te: 'స్థానిక అడ్మిన్ ద్వారా చేర్చబడింది.' },
            definitions: [],
            formulas: [],
            diagrams: [],
            sourceAvailable: ver,
            sourceVerified: ver,
            contentReviewed: ver,
            requiredMcqs: 1,
            lastUpdated: CP.storage.todayStr(),
            isDemoSample: true
          });
          saveStore(store);
          CP.ui.toast('Chapter & Topic added to local demo store.', 'success');
          render();
        });
      }

      root.querySelectorAll('[data-toggle-ch-ver]').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = b.getAttribute('data-toggle-ch-ver');
          store.chapters.forEach(function (c) {
            if (c.id === id) c.sourceVerified = !c.sourceVerified;
          });
          saveStore(store);
          render();
        });
      });

      root.querySelectorAll('[data-toggle-ch-pub]').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = b.getAttribute('data-toggle-ch-pub');
          store.chapters.forEach(function (c) {
            if (c.id === id) c.published = c.published === false;
          });
          saveStore(store);
          render();
        });
      });

      root.querySelectorAll('[data-del-ch]').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = b.getAttribute('data-del-ch');
          store.chapters = store.chapters.filter(function (c) { return c.id !== id; });
          store.topics = store.topics.filter(function (t) { return t.chapterId !== id; });
          saveStore(store);
          CP.ui.toast('Chapter removed.', 'info');
          render();
        });
      });

      // Question CRUD events
      var qForm = global.document.getElementById('adm-q-form');
      if (qForm) {
        qForm.addEventListener('submit', function (e) {
          e.preventDefault();
          var topicId = global.document.getElementById('aq-topic').value;
          var tp = CP.data.findById('topics', topicId) || {};
          var candidate = {
            id: global.document.getElementById('aq-id').value.trim(),
            classId: tp.classId || 'class-10',
            subjectId: tp.subjectId || 'sub-10-sci',
            textbookId: 'tb-custom',
            chapterId: tp.chapterId || 'ch-10-sci-1',
            topicId: topicId,
            subtopic: 'Admin Added',
            paragraphId: tp.paragraphId || 'para-custom',
            questionType: global.document.getElementById('aq-type').value,
            difficulty: global.document.getElementById('aq-diff').value,
            prompt: {
              en: global.document.getElementById('aq-prompt-en').value.trim(),
              te: global.document.getElementById('aq-prompt-te').value.trim() || global.document.getElementById('aq-prompt-en').value.trim()
            },
            options: [0, 1, 2, 3].map(function (i) {
              var txt = global.document.getElementById('aq-opt' + i).value.trim();
              return { en: txt, te: txt };
            }),
            correctIndex: Number(global.document.getElementById('aq-correct').value),
            explanation: {
              en: global.document.getElementById('aq-exp').value.trim(),
              te: global.document.getElementById('aq-exp').value.trim()
            },
            incorrectReasons: { en: '', te: '' },
            sourceRef: global.document.getElementById('aq-ref').value.trim(),
            sourceVerified: true,
            verificationStatus: 'approved',
            published: true,
            isDemoSample: true
          };

          if (CP.storage.isDuplicateQuestion(candidate, store.questions)) {
            CP.ui.toast('Duplicate question text detected! Not added.', 'error');
            return;
          }
          store.questions.unshift(candidate);
          saveStore(store);
          CP.ui.toast('Question added cleanly.', 'success');
          render();
        });
      }

      var qsInput = global.document.getElementById('adm-q-search');
      if (qsInput) {
        qsInput.addEventListener('input', function () {
          qSearch = qsInput.value;
          render();
        });
      }

      root.querySelectorAll('[data-q-approve]').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = b.getAttribute('data-q-approve');
          store.questions.forEach(function (q) { if (q.id === id) q.verificationStatus = 'approved'; });
          saveStore(store);
          render();
        });
      });

      root.querySelectorAll('[data-q-flag]').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = b.getAttribute('data-q-flag');
          store.questions.forEach(function (q) { if (q.id === id) q.verificationStatus = 'flagged'; });
          saveStore(store);
          render();
        });
      });

      root.querySelectorAll('[data-q-del]').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = b.getAttribute('data-q-del');
          store.questions = store.questions.filter(function (q) { return q.id !== id; });
          saveStore(store);
          render();
        });
      });

      // Translations save
      root.querySelectorAll('[data-save-tr]').forEach(function (b) {
        b.addEventListener('click', function () {
          var key = b.getAttribute('data-save-tr');
          var input = root.querySelector('[data-tr-key="' + key + '"]');
          if (!store.translationsOverrides) store.translationsOverrides = { en: {}, te: {} };
          store.translationsOverrides.te[key] = input.value;
          saveStore(store);
          CP.lang.applyTranslations();
          CP.ui.toast('Telugu translation override saved.', 'success');
        });
      });

      // Import / Export
      var fileIn = global.document.getElementById('adm-json-file');
      if (fileIn) {
        fileIn.addEventListener('change', function () {
          var f = fileIn.files && fileIn.files[0];
          if (!f) return;
          var reader = new FileReader();
          reader.onload = function () {
            global.document.getElementById('adm-json-paste').value = reader.result;
          };
          reader.readAsText(f);
        });
      }

      var impBtn = global.document.getElementById('adm-import-btn');
      if (impBtn) {
        impBtn.addEventListener('click', function () {
          var raw = global.document.getElementById('adm-json-paste').value.trim();
          if (!raw) {
            CP.ui.toast('Please select or paste a JSON array first.', 'error');
            return;
          }
          var parsed;
          try {
            parsed = JSON.parse(raw);
          } catch (err) {
            CP.ui.toast('Invalid JSON syntax: ' + err.message, 'error');
            return;
          }
          var check = CP.storage.validateImportedQuestions(parsed);
          if (!check.valid) {
            CP.ui.toast('Validation failed: ' + check.error, 'error');
            return;
          }
          var added = 0;
          var dupes = 0;
          check.items.forEach(function (item) {
            if (CP.storage.isDuplicateQuestion(item, store.questions)) {
              dupes++;
            } else {
              store.questions.push(item);
              added++;
            }
          });
          saveStore(store);
          CP.ui.toast('Imported ' + added + ' question(s). Skipped ' + dupes + ' duplicate(s).', 'success');
          render();
        });
      }

      var expQ = global.document.getElementById('adm-export-questions');
      if (expQ) {
        expQ.addEventListener('click', function () {
          var blob = new Blob([JSON.stringify(store.questions, null, 2)], { type: 'application/json' });
          var a = global.document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = 'careerpath-questions-export.json';
          a.click();
        });
      }

      var expAll = global.document.getElementById('adm-export-all');
      if (expAll) {
        expAll.addEventListener('click', function () {
          var blob = new Blob([JSON.stringify(store, null, 2)], { type: 'application/json' });
          var a = global.document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = 'careerpath-content-store.json';
          a.click();
        });
      }
    }

    render();
    global.addEventListener('cp:language-changed', render);
  }

  CP.admin = {
    initAdminPage: initAdminPage
  };
})(window);
