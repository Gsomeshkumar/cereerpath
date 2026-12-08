/* Communication Academy - Voice Studio (SpeechSynthesis, MediaRecorder, SpeechRecognition) & Public Speaking Timer */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});
  var CM = (CP.commAcademy = CP.commAcademy || {});

  var recordings = [];

  function speak(text, rate) {
    if (!global.speechSynthesis) {
      if (CP.ui && CP.ui.toast) CP.ui.toast('Browser Text-to-Speech (SpeechSynthesis) is not supported here.', 'info');
      return;
    }
    global.speechSynthesis.cancel();
    var u = new global.SpeechSynthesisUtterance(text);
    u.lang = 'en-IN';
    u.rate = rate || 0.95;
    global.speechSynthesis.speak(u);
  }

  function renderVoiceStudio(containerId, samplePrompt) {
    var box = global.document.getElementById(containerId);
    if (!box) return;

    var hasTTS = Boolean(global.speechSynthesis);
    var hasMic = Boolean(global.navigator && global.navigator.mediaDevices && global.navigator.mediaDevices.getUserMedia && global.MediaRecorder);
    var RecAPI = global.SpeechRecognition || global.webkitSpeechRecognition || null;

    var mediaRecorder = null;
    var activeStream = null;
    var chunks = [];
    var isRecording = false;
    var recognition = null;
    var isTranscribing = false;
    var transcriptText = '';

    function draw() {
      var targetSample = (global.document.getElementById(containerId + '-target') && global.document.getElementById(containerId + '-target').value) || samplePrompt;
      var overlapNote = '';
      if (transcriptText.trim()) {
        var norm = function (s) { return s.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(Boolean); };
        var expWords = norm(targetSample);
        var gotWords = norm(transcriptText);
        var hits = expWords.filter(function (w) { return gotWords.indexOf(w) !== -1; }).length;
        overlapNote = '<div class="notice-banner info"><strong>Word Overlap Comparison (Text Match Only):</strong> Matched <strong>' + hits + '</strong> of ' + expWords.length + ' sample words. Use manual self-check to judge clarity and pacing.</div>';
      }

      box.innerHTML =
        '<div class="cm-voice-studio">' +
        '  <div class="section-head" style="margin-bottom:0;">' +
        '    <h3 class="card-title">🎙️ Voice, Pronunciation &amp; Speaking Practice Studio</h3>' +
        '    <span class="badge badge-info">Browser API Tools</span>' +
        '  </div>' +
        '  <p class="card-muted" style="font-size:0.82rem;margin:0;"><strong>Honest Compatibility Note:</strong> SpeechSynthesis (' + (hasTTS ? 'Available' : 'Unavailable') + '), MediaRecorder Mic (' + (hasMic ? 'Available' : 'Unavailable') + '), SpeechRecognition (' + (RecAPI ? 'Available' : 'Unavailable in this browser — use text comparison below') + '). Browser tools play back audio and compare captured text only — they do not automatically grade pronunciation quality.</p>' +
        '  <div>' +
        '    <label class="form-label" for="' + containerId + '-target">Sample Practice Sentence / Paragraph</label>' +
        '    <textarea id="' + containerId + '-target" rows="2" class="form-control">' + CM.esc(targetSample) + '</textarea>' +
        '  </div>' +
        '  <div style="display:flex;gap:8px;flex-wrap:wrap;">' +
        '    <button type="button" id="' + containerId + '-listen" class="btn btn-sm btn-secondary">🔊 Listen to Sample (TTS)</button>' +
        '    <button type="button" id="' + containerId + '-rec" class="btn btn-sm ' + (isRecording ? 'btn-danger' : 'btn-outline') + '">' + (isRecording ? '⏹ Stop Mic Recording' : '🎙️ Record Your Voice') + '</button>' +
        '    <button type="button" id="' + containerId + '-stt" class="btn btn-sm btn-outline">' + (isTranscribing ? '⏹ Stop Live Transcript' : '📝 Live Speech-to-Text') + '</button>' +
        '  </div>' +
        '  <div>' +
        '    <label class="form-label" for="' + containerId + '-transcript">Spoken Transcript / Manual Text Comparison Fallback</label>' +
        '    <textarea id="' + containerId + '-transcript" rows="2" class="form-control" placeholder="SpeechRecognition captures your words here, or type what you practised for comparison...">' + CM.esc(transcriptText) + '</textarea>' +
        '  </div>' +
        overlapNote +
        '  <div>' +
        '    <strong style="font-size:0.84rem;display:block;margin-bottom:6px;">Your Session Recordings (' + recordings.length + ')</strong>' +
        (recordings.length
          ? '<div style="display:flex;flex-direction:column;gap:8px;">' + recordings.map(function (r, idx) {
              return (
                '<div class="cm-rec-item">' +
                '  <span>Recording #' + (idx + 1) + ' (' + CM.esc(r.time) + ')</span>' +
                '  <audio controls src="' + r.url + '" style="height:34px;"></audio>' +
                '  <button type="button" class="btn btn-sm btn-outline cm-del-rec" data-ridx="' + idx + '">Delete</button>' +
                '</div>'
              );
            }).join('') + '</div>'
          : '<span class="card-muted" style="font-size:0.8rem;">No recordings yet. Allow browser microphone permission when prompted, or use Text Comparison fallback.</span>') +
        '  </div>' +
        '</div>';

      global.document.getElementById(containerId + '-listen').addEventListener('click', function () {
        var val = global.document.getElementById(containerId + '-target').value;
        speak(val, 0.92);
      });

      global.document.getElementById(containerId + '-transcript').addEventListener('input', function (e) {
        transcriptText = e.target.value;
      });

      global.document.getElementById(containerId + '-rec').addEventListener('click', function () {
        if (!hasMic) {
          CP.ui.toast('MediaRecorder microphone API is unavailable in this browser.', 'error');
          return;
        }
        if (isRecording && mediaRecorder) {
          mediaRecorder.stop();
          isRecording = false;
          draw();
          return;
        }
        global.navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
          activeStream = stream;
          chunks = [];
          mediaRecorder = new global.MediaRecorder(stream);
          mediaRecorder.ondataavailable = function (ev) { if (ev.data.size > 0) chunks.push(ev.data); };
          mediaRecorder.onstop = function () {
            var blob = new global.Blob(chunks, { type: 'audio/webm' });
            var url = global.URL.createObjectURL(blob);
            recordings.unshift({ url: url, time: new Date().toLocaleTimeString() });
            if (activeStream) activeStream.getTracks().forEach(function (t) { t.stop(); });
            isRecording = false;
            draw();
          };
          mediaRecorder.start();
          isRecording = true;
          draw();
        }).catch(function () {
          CP.ui.toast('Microphone permission denied or unavailable. Use text comparison fallback below.', 'error');
        });
      });

      global.document.getElementById(containerId + '-stt').addEventListener('click', function () {
        if (!RecAPI) {
          CP.ui.toast('Web SpeechRecognition is unavailable in this browser. You can type your spoken text manually below.', 'info');
          return;
        }
        if (isTranscribing && recognition) {
          recognition.stop();
          isTranscribing = false;
          draw();
          return;
        }
        recognition = new RecAPI();
        recognition.lang = 'en-IN';
        recognition.interimResults = true;
        recognition.onresult = function (ev) {
          var res = '';
          for (var i = 0; i < ev.results.length; i++) res += ev.results[i][0].transcript + ' ';
          transcriptText = res.trim();
          var inp = global.document.getElementById(containerId + '-transcript');
          if (inp) inp.value = transcriptText;
        };
        recognition.onend = function () {
          isTranscribing = false;
          draw();
        };
        recognition.start();
        isTranscribing = true;
        draw();
      });

      box.querySelectorAll('.cm-del-rec').forEach(function (b) {
        b.addEventListener('click', function () {
          var i = Number(b.getAttribute('data-ridx'));
          recordings.splice(i, 1);
          draw();
        });
      });
    }

    draw();
  }

  CM.initPublicSpeakingPage = function () {
    var root = global.document.getElementById('cm-ps-root');
    if (!root) return;

    var secLeft = 60;
    var timerId = null;
    var running = false;

    function fmt(s) {
      return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
    }

    function render() {
      var d = CM.storage.getData();
      root.innerHTML =
        '<section class="card">' +
        '  <div class="section-head">' +
        '    <div><h2 class="card-title">⏱️ Speech Practice Timer</h2><p class="card-muted" style="margin:0;">Rehearse 1-min impromptu, 90-sec debate, or 2-min structured presentations.</p></div>' +
        '    <div id="ps-clock" class="cm-timer-clock">' + fmt(secLeft) + '</div>' +
        '  </div>' +
        '  <div style="display:flex;gap:8px;flex-wrap:wrap;">' +
        '    <button type="button" id="ps-start" class="btn btn-sm btn-secondary">' + (running ? '⏸ Pause' : '▶ Start Timer') + '</button>' +
        '    <button type="button" class="btn btn-sm btn-outline ps-set" data-sec="60">1 Min Impromptu</button>' +
        '    <button type="button" class="btn btn-sm btn-outline ps-set" data-sec="90">90 Sec Debate</button>' +
        '    <button type="button" class="btn btn-sm btn-outline ps-set" data-sec="120">2 Min Presentation</button>' +
        '  </div>' +
        '</section>' +
        '<div id="ps-voice-studio"></div>' +
        '<section class="grid-2">' +
        d.speakingTopics.map(function (t) {
          var done = CM.storage.isComplete('speaking', t.id);
          return (
            '<article class="card">' +
            '  <div class="card-header"><span class="badge badge-purple">' + t.durationSec + 's Target</span><span class="badge ' + (done ? 'badge-success' : 'badge-gold') + '">' + (done ? 'Practised ✓' : 'Public Speaking') + '</span></div>' +
            '  <h3 class="card-title">' + CM.esc(t.title.en) + '</h3>' +
            '  <div class="card-muted" style="font-size:0.82rem;margin-bottom:6px;">' + CM.esc(t.title.te) + '</div>' +
            '  <p style="font-size:0.88rem;">' + CM.esc(t.prompt) + '</p>' +
            '  <div class="cm-bilingual-box" style="margin-bottom:10px;"><strong>Sample Topic:</strong> ' + CM.esc(t.topicIdea) + '<br><strong>Structure:</strong> ' + CM.esc(t.outline.join(' → ')) + '</div>' +
            '  <div style="display:flex;gap:8px;flex-wrap:wrap;">' +
            '    <button type="button" class="btn btn-sm btn-outline ps-load" data-sec="' + t.durationSec + '" data-topic="' + CM.esc(t.topicIdea) + '">Load Timer &amp; Studio</button>' +
            '    <button type="button" class="btn btn-sm ' + (done ? 'btn-outline' : 'btn-secondary') + ' ps-done" data-id="' + CM.esc(t.id) + '">' + (done ? 'Completed ✓' : 'Mark Practised') + '</button>' +
            '  </div>' +
            '</article>'
          );
        }).join('') +
        '</section>';

      renderVoiceStudio('ps-voice-studio', 'Good morning everyone. Today I want to speak about how consistent daily practice builds lasting speaking confidence.');

      global.document.getElementById('ps-start').addEventListener('click', function () {
        if (running) {
          clearInterval(timerId); timerId = null; running = false; render(); return;
        }
        running = true;
        timerId = setInterval(function () {
          secLeft -= 1;
          var c = global.document.getElementById('ps-clock');
          if (c) c.textContent = fmt(Math.max(0, secLeft));
          if (secLeft <= 0) {
            clearInterval(timerId); timerId = null; running = false;
            CP.ui.toast('Speech timer finished!', 'success');
            render();
          }
        }, 1000);
        render();
      });

      root.querySelectorAll('.ps-set').forEach(function (b) {
        b.addEventListener('click', function () {
          if (timerId) { clearInterval(timerId); timerId = null; }
          running = false;
          secLeft = Number(b.getAttribute('data-sec'));
          render();
        });
      });
      root.querySelectorAll('.ps-load').forEach(function (b) {
        b.addEventListener('click', function () {
          if (timerId) { clearInterval(timerId); timerId = null; }
          running = false;
          secLeft = Number(b.getAttribute('data-sec'));
          render();
          var tInp = global.document.getElementById('ps-voice-studio-target');
          if (tInp) tInp.value = 'Topic: ' + b.getAttribute('data-topic') + ' — Good morning everyone, let me share three clear points...';
        });
      });
      root.querySelectorAll('.ps-done').forEach(function (b) {
        b.addEventListener('click', function () {
          CM.storage.toggleComplete('speaking', b.getAttribute('data-id'));
          render();
        });
      });
    }

    render();
  };

  CM.speechTools = {
    speak: speak,
    renderVoiceStudio: renderVoiceStudio
  };
})(window);
