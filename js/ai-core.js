/* CareerPath AI - Core AI Integration Layer (Backend API Contract + Transparent Demo Mode + Floating AI Drawer) */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});
  var doc = global.document;

  var CFG_KEY = 'cp_ai_config_v1';
  var CHAT_KEY = 'cp_ai_chats_v1';
  var BM_KEY = 'cp_ai_bookmarks_v1';

  var knowledgeCache = null;
  var knowledgePromise = null;

  function getBasePath() {
    if (CP.router && CP.router.getBasePath) return CP.router.getBasePath();
    var path = (global.location.pathname || '').replace(/\\/g, '/');
    if (path.indexOf('/pages/what-next/') !== -1) return '../../';
    if (/\/(auth|ai|communication|nextgen|syllabus|pages)\//.test(path)) return '../';
    return '';
  }

  function getConfig() {
    return CP.storage.getItem(CFG_KEY, {
      mode: 'demo',
      backendEndpoint: ''
    });
  }

  function saveConfig(cfg) {
    var clean = {
      mode: cfg && cfg.mode === 'backend' ? 'backend' : 'demo',
      backendEndpoint: String((cfg && cfg.backendEndpoint) || '').trim()
    };
    CP.storage.setItem(CFG_KEY, clean);
    return clean;
  }

  function getChatHistory() {
    return CP.storage.getItem(CHAT_KEY, []);
  }

  function saveChatHistory(list) {
    CP.storage.setItem(CHAT_KEY, (list || []).slice(0, 40));
  }

  function getBookmarkedAnswers() {
    return CP.storage.getItem(BM_KEY, []);
  }

  function toggleBookmarkAnswer(entry) {
    var list = getBookmarkedAnswers();
    var exists = list.some(function (x) { return x.id === entry.id; });
    if (exists) {
      list = list.filter(function (x) { return x.id !== entry.id; });
    } else {
      list.unshift(entry);
    }
    CP.storage.setItem(BM_KEY, list.slice(0, 50));
    return !exists;
  }

  function loadKnowledge() {
    if (knowledgeCache) return Promise.resolve(knowledgeCache);
    if (knowledgePromise) return knowledgePromise;
    var base = getBasePath();
    knowledgePromise = fetch(base + 'data/ai-knowledge.json')
      .then(function (r) { return r.ok ? r.json() : {}; })
      .catch(function () { return {}; })
      .then(function (data) {
        knowledgeCache = data || {};
        return knowledgeCache;
      });
    return knowledgePromise;
  }

  function buildDemoStudyReply(promptText, opts) {
    var q = String(promptText || '').trim();
    var qLow = q.toLowerCase();
    var lang = (opts && opts.lang) || (CP.lang && CP.lang.getLanguage ? CP.lang.getLanguage() : 'en');
    var style = (opts && opts.style) || 'explain';
    var kb = knowledgeCache || {};
    var topics = kb.studyTopics || [];

    var bestTopic = null;
    var bestScore = 0;
    topics.forEach(function (t) {
      var sc = 0;
      (t.keywords || []).forEach(function (kw) {
        if (qLow.indexOf(kw) !== -1) sc += 2;
      });
      if (sc > bestScore) {
        bestScore = sc;
        bestTopic = t;
      }
    });

    // Check internal CP.data curriculum topics & questions as fallback enrichment
    var cpTopics = CP.data && CP.data.getTopics ? CP.data.getTopics() : [];
    var matchedCp = cpTopics.find(function (tp) {
      var title = (tp.title && tp.title.en || '').toLowerCase();
      var cons = (tp.concepts && tp.concepts.en || '').toLowerCase();
      return qLow.split(/\s+/).some(function (w) { return w.length > 3 && (title.indexOf(w) !== -1 || cons.indexOf(w) !== -1); });
    });

    if (bestTopic) {
      var summaryTxt = lang === 'te' ? bestTopic.simpleTe : bestTopic.simpleEn;
      var lines = [];
      if (style === 'summary') {
        lines.push('📘 Chapter / Topic Summary — ' + (lang === 'te' ? bestTopic.title.te : bestTopic.title.en));
        lines.push(summaryTxt);
        lines.push('Key Points:\n• ' + bestTopic.points.join('\n• '));
      } else if (style === 'simple') {
        lines.push('💡 Simple Concept Explanation — ' + (lang === 'te' ? bestTopic.title.te : bestTopic.title.en));
        lines.push(summaryTxt);
        lines.push(bestTopic.example);
      } else {
        lines.push('✨ Concept Guide — ' + (lang === 'te' ? bestTopic.title.te : bestTopic.title.en));
        lines.push(summaryTxt);
        lines.push('Important Points:\n• ' + bestTopic.points.join('\n• '));
        lines.push(bestTopic.example);
        lines.push('Practice Check: ' + bestTopic.practiceQ);
      }
      return {
        isDemo: true,
        sourceLabel: 'Demo Mode (Knowledge Base + Syllabus Engine)',
        text: lines.join('\n\n'),
        title: bestTopic.title.en,
        followUps: bestTopic.followUps || ['Give 3 practice MCQs', 'Summarize key points', 'Switch EN/Telugu explanation']
      };
    }

    if (matchedCp) {
      var pick = CP.lang && CP.lang.pick ? CP.lang.pick : function (o) { return (o && o.en) || ''; };
      return {
        isDemo: true,
        sourceLabel: 'Demo Mode (CareerPath Verified Concept Bank)',
        title: pick(matchedCp.title),
        text:
          '📌 ' + pick(matchedCp.title) + '\n\n' +
          pick(matchedCp.concepts) + '\n\n' +
          (matchedCp.formulas && matchedCp.formulas.length ? 'Formulas: ' + matchedCp.formulas.map(pick).join(' | ') + '\n\n' : '') +
          'Tip: Open Question Bank or Syllabus Explorer to practice bilingual MCQs on this unit.',
        followUps: ['Give practice questions for this topic', 'Show revision key points']
      };
    }

    // Generic structured guidance without inventing facts
    var act = CP.storage.getActivity();
    var atts = (act.attempts || []).length;
    var cor = (act.attempts || []).filter(function (a) { return a.isCorrect; }).length;
    var acc = atts ? Math.round((cor / atts) * 100) : 0;

    return {
      isDemo: true,
      sourceLabel: 'Demo Mode (Offline Assistant Fallback)',
      title: 'Study Guidance',
      text:
        (lang === 'te'
          ? 'మీరు అడిగిన "' + q + '" ప్రశ్నకు డెమో జ్ఞాన నిధిలో ఖచ్చితమైన పాఠ్య సరిపోలిక లభించలేదు. '
          : 'No exact pre-loaded topic matched "' + q + '" in Offline Demo Mode. ') +
        '\n\nTry asking about: Ohm\'s Law & Electricity, Quadratic Equations, Article 32 / Polity, DNA & Genetics, SQL & DBMS Normalization, or English Grammar / STAR Interviews.' +
        '\n\nYour Current Real Study Activity: ' + atts + ' MCQ attempts (' + acc + '% accuracy). For open-ended live AI explanations across any textbook topic, connect your secure backend endpoint in AI Settings.',
      followUps: ["Explain Ohm's Law simply", 'Summarize Quadratic Equations', 'Give SQL & DBMS key points', 'How to connect Backend AI?']
    };
  }

  function ask(promptText, opts) {
    var cfg = getConfig();
    var options = opts || {};

    return loadKnowledge().then(function () {
      if (cfg.mode === 'backend' && cfg.backendEndpoint && (/^https?:\/\//i.test(cfg.backendEndpoint) || cfg.backendEndpoint.indexOf('/api/') === 0)) {
        return fetch(cfg.backendEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prompt: promptText,
            task: options.task || 'study-assistant',
            language: options.lang || (CP.lang ? CP.lang.getLanguage() : 'en'),
            context: options.context || {}
          })
        })
          .then(function (resp) {
            if (!resp.ok) throw new Error('Backend HTTP ' + resp.status);
            return resp.json();
          })
          .then(function (json) {
            var answerText = json.reply || json.answer || json.text || JSON.stringify(json);
            return {
              isDemo: false,
              sourceLabel: 'Live Backend AI Endpoint',
              title: options.title || 'AI Response',
              text: answerText,
              followUps: Array.isArray(json.followUps) ? json.followUps : ['Ask a follow-up question', 'Summarize in bullet points']
            };
          })
          .catch(function (err) {
            var demo = buildDemoStudyReply(promptText, options);
            demo.sourceLabel = 'Demo Fallback (Backend unreachable: ' + err.message + ')';
            return demo;
          });
      }

      return new Promise(function (resolve) {
        setTimeout(function () {
          resolve(buildDemoStudyReply(promptText, options));
        }, 280);
      });
    });
  }

  function mountFloatingAssistant() {
    if (!doc || !doc.body) return;
    var path = (global.location.pathname || '').replace(/\\/g, '/').toLowerCase();
    if (path.indexOf('/auth/') !== -1) return;
    if (doc.getElementById('cp-ai-fab')) return;

    var base = getBasePath();
    var fab = doc.createElement('button');
    fab.id = 'cp-ai-fab';
    fab.type = 'button';
    fab.className = 'ai-fab-orb no-print';
    fab.setAttribute('aria-label', 'Open CareerPath AI Assistant');
    fab.innerHTML = '<span>✨</span><span>Ask AI</span>';

    var drawer = doc.createElement('aside');
    drawer.id = 'cp-ai-drawer';
    drawer.className = 'ai-drawer no-print';
    drawer.setAttribute('aria-label', 'CareerPath AI Quick Assistant');

    var cfg = getConfig();
    var modeBadge = cfg.mode === 'backend' && cfg.backendEndpoint
      ? '<span class="ai-status-pill"><span class="ai-status-dot live"></span>Backend Live</span>'
      : '<span class="ai-status-pill"><span class="ai-status-dot"></span>Demo Mode</span>';

    drawer.innerHTML =
      '<div class="ai-drawer-head">' +
      '  <div><strong style="display:block;font-size:0.94rem;">🤖 CareerPath AI Assistant</strong><span style="font-size:0.72rem;opacity:0.9;">Instant bilingual study &amp; career helper</span></div>' +
      '  <div style="display:flex;align-items:center;gap:6px;">' + modeBadge + '<button type="button" id="cp-ai-drawer-close" class="btn btn-sm btn-ghost" style="color:#fff;padding:2px 8px;">✕</button></div>' +
      '</div>' +
      '<div id="cp-ai-drawer-msgs" class="ai-drawer-body">' +
      '  <div class="ai-msg assistant" style="max-width:100%;">' +
      '    <div class="ai-msg-meta"><span>CareerPath AI</span><span class="badge badge-gold">Demo Engine</span></div>' +
      '    <div>Ask any concept (e.g. Ohm\'s Law, Quadratics, Article 32, DNA, SQL, Grammar) or launch a tool below!</div>' +
      '    <div class="ai-followup-row">' +
      '      <button type="button" class="ai-followup-chip cp-ai-qchip" data-q="Explain Ohm\'s Law simply">Ohm\'s Law</button>' +
      '      <button type="button" class="ai-followup-chip cp-ai-qchip" data-q="Summarize Quadratic Equations">Quadratics</button>' +
      '      <button type="button" class="ai-followup-chip cp-ai-qchip" data-q="Explain Article 32 Polity">Article 32</button>' +
      '    </div>' +
      '  </div>' +
      '</div>' +
      '<div style="padding:8px 12px;border-top:1px solid #E2E8F0;display:flex;gap:6px;flex-wrap:wrap;background:#F8FAFC;">' +
      '  <a class="btn btn-sm btn-outline" href="' + base + 'ai/study-assistant.html">Full Study Chat</a>' +
      '  <a class="btn btn-sm btn-outline" href="' + base + 'ai/career-advisor.html">Career AI</a>' +
      '  <a class="btn btn-sm btn-outline" href="' + base + 'ai/resume-builder.html">Resume AI</a>' +
      '</div>' +
      '<form id="cp-ai-drawer-form" class="ai-chat-composer">' +
      '  <input id="cp-ai-drawer-inp" type="text" class="form-control" style="flex:1;min-width:0;" placeholder="Ask CareerPath AI..." required>' +
      '  <button type="submit" class="btn btn-sm btn-secondary">Send</button>' +
      '</form>';

    doc.body.appendChild(fab);
    doc.body.appendChild(drawer);

    var msgs = doc.getElementById('cp-ai-drawer-msgs');
    var inp = doc.getElementById('cp-ai-drawer-inp');

    function sendQuery(q) {
      var esc = CP.storage.escapeHtml;
      msgs.insertAdjacentHTML('beforeend', '<div class="ai-msg user">' + esc(q) + '</div>');
      var loadId = 'aiload-' + Date.now();
      msgs.insertAdjacentHTML('beforeend', '<div id="' + loadId + '" class="ai-msg assistant"><div class="ai-typing-dots"><span></span><span></span><span></span></div></div>');
      msgs.scrollTop = msgs.scrollHeight;

      ask(q, { task: 'quick-drawer' }).then(function (res) {
        var ld = doc.getElementById(loadId);
        if (ld) ld.remove();
        var item = { id: 'ai-' + Date.now(), question: q, answer: res.text, sourceLabel: res.sourceLabel, at: new Date().toISOString() };
        var hist = getChatHistory();
        hist.unshift(item);
        saveChatHistory(hist);

        var html =
          '<div class="ai-msg assistant" style="max-width:100%;">' +
          '  <div class="ai-msg-meta"><span>CareerPath AI</span><span class="badge ' + (res.isDemo ? 'badge-gold' : 'badge-success') + '">' + esc(res.sourceLabel) + '</span></div>' +
          '  <div style="white-space:pre-line;">' + esc(res.text) + '</div>' +
          '</div>';
        msgs.insertAdjacentHTML('beforeend', html);
        msgs.scrollTop = msgs.scrollHeight;
      });
    }

    fab.addEventListener('click', function () {
      var open = drawer.classList.toggle('open');
      if (open) setTimeout(function () { inp.focus(); }, 30);
    });
    doc.getElementById('cp-ai-drawer-close').addEventListener('click', function () {
      drawer.classList.remove('open');
    });
    drawer.querySelectorAll('.cp-ai-qchip').forEach(function (btn) {
      btn.addEventListener('click', function () {
        sendQuery(btn.getAttribute('data-q'));
      });
    });
    doc.getElementById('cp-ai-drawer-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var q = inp.value.trim();
      if (!q) return;
      inp.value = '';
      sendQuery(q);
    });
  }

  CP.ai = {
    getConfig: getConfig,
    saveConfig: saveConfig,
    loadKnowledge: loadKnowledge,
    ask: ask,
    getChatHistory: getChatHistory,
    saveChatHistory: saveChatHistory,
    getBookmarkedAnswers: getBookmarkedAnswers,
    toggleBookmarkAnswer: toggleBookmarkAnswer,
    mountFloatingAssistant: mountFloatingAssistant
  };
})(window);
