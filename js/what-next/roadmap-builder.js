/* CareerPath AI - 12-Stage Flexible Personal Education & Career Roadmap Builder */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});

  function initPage() {
    var root = global.document.getElementById('wn-roadmap-root');
    if (!root) return;

    function render() {
      var st = CP.wnStorage.getState();
      var stages = st.roadmapStages || [];
      var esc = CP.storage.escapeHtml;
      var doneCount = stages.filter(function (s) { return s.done; }).length;
      var totalMilestones = stages.reduce(function (sum, s) { return sum + (s.tasks || []).length; }, 0);
      var pct = stages.length ? Math.round((doneCount / stages.length) * 100) : 0;

      root.innerHTML =
        '<div class="notice-banner info no-print">Flexible 12-Stage Roadmap: You do NOT have to follow every stage — mark relevant stages done, add custom milestones with target dates, print, or export JSON.</div>' +
        '<div class="card">' +
        '  <div class="card-header">' +
        '    <div><h3 class="card-title">Roadmap Progress</h3><p class="card-muted">' + doneCount + ' of ' + stages.length + ' stages completed • ' + totalMilestones + ' custom milestone(s)</p></div>' +
        '    <div class="no-print" style="display:flex;gap:8px;flex-wrap:wrap;">' +
        '      <button type="button" class="btn btn-sm btn-outline" id="rm-print">Print Roadmap</button>' +
        '      <button type="button" class="btn btn-sm btn-secondary" id="rm-export">Export JSON</button>' +
        '    </div>' +
        '  </div>' +
        '  <div class="progress-track"><div class="progress-fill success" style="width:' + pct + '%"></div></div>' +
        '</div>' +

        '<div class="card no-print">' +
        '  <h3 class="card-title" style="margin-bottom:10px;">Add Milestone to Any Stage</h3>' +
        '  <form id="rm-add-form" class="form-grid">' +
        '    <div class="form-group"><label class="form-label" for="rm-stage-sel">Stage</label><select id="rm-stage-sel" class="form-control">' +
        stages.map(function (s) { return '<option value="' + s.stage + '">' + esc(s.title) + '</option>'; }).join('') +
        '    </select></div>' +
        '    <div class="form-group"><label class="form-label" for="rm-ms-text">Milestone / Action</label><input id="rm-ms-text" class="form-control" required placeholder="e.g. Verify JEE / State ECET notification"></div>' +
        '    <div class="form-group"><label class="form-label" for="rm-ms-date">Target Date</label><input id="rm-ms-date" type="date" class="form-control" value="' + CP.storage.todayStr() + '"></div>' +
        '    <div class="form-group" style="justify-content:flex-end;"><button type="submit" class="btn btn-primary">Add Milestone</button></div>' +
        '  </form>' +
        '</div>' +

        '<div class="wn-stage-grid">' +
        stages.map(function (s) {
          var msHtml = (s.tasks || []).map(function (tk) {
            return '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;padding:4px 0;font-size:0.82rem;">' +
              '<label style="display:flex;gap:6px;align-items:center;cursor:pointer;"><input type="checkbox" ' + (tk.done ? 'checked' : '') + ' data-rm-tk="' + s.stage + '|' + esc(tk.id) + '"> <span style="' + (tk.done ? 'text-decoration:line-through;opacity:0.6;' : '') + '">' + esc(tk.text) + ' (' + esc(tk.date) + ')</span></label>' +
              '<button type="button" class="btn btn-sm btn-ghost no-print" data-rm-del="' + s.stage + '|' + esc(tk.id) + '">✕</button>' +
              '</div>';
          }).join('');
          return (
            '<article class="wn-stage-card' + (s.done ? ' done' : '') + '">' +
            '  <div class="card-header"><strong style="font-size:0.95rem;">' + esc(s.title) + '</strong>' +
            '    <input type="checkbox" ' + (s.done ? 'checked' : '') + ' data-rm-st="' + s.stage + '" aria-label="Mark stage complete"></div>' +
            (msHtml || '<p class="card-muted" style="font-size:0.8rem;">Optional stage — add milestones if applicable to your path.</p>') +
            '</article>'
          );
        }).join('') +
        '</div>';

      global.document.getElementById('rm-add-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var stNum = Number(global.document.getElementById('rm-stage-sel').value);
        var txt = global.document.getElementById('rm-ms-text').value.trim();
        var dt = global.document.getElementById('rm-ms-date').value;
        var s = CP.wnStorage.getState();
        s.roadmapStages.forEach(function (stObj) {
          if (stObj.stage === stNum) {
            stObj.tasks.push({ id: 'ms-' + Date.now(), text: txt, date: dt, done: false });
          }
        });
        CP.wnStorage.saveState(s);
        CP.storage.logActivity('roadmap', 'Added roadmap milestone: ' + txt);
        render();
      });

      root.querySelectorAll('[data-rm-st]').forEach(function (chk) {
        chk.addEventListener('change', function () {
          var num = Number(chk.getAttribute('data-rm-st'));
          var s = CP.wnStorage.getState();
          s.roadmapStages.forEach(function (stObj) { if (stObj.stage === num) stObj.done = chk.checked; });
          CP.wnStorage.saveState(s);
          render();
        });
      });

      root.querySelectorAll('[data-rm-tk]').forEach(function (chk) {
        chk.addEventListener('change', function () {
          var parts = chk.getAttribute('data-rm-tk').split('|');
          var num = Number(parts[0]);
          var tid = parts[1];
          var s = CP.wnStorage.getState();
          s.roadmapStages.forEach(function (stObj) {
            if (stObj.stage === num) stObj.tasks.forEach(function (t) { if (t.id === tid) t.done = chk.checked; });
          });
          CP.wnStorage.saveState(s);
          render();
        });
      });

      root.querySelectorAll('[data-rm-del]').forEach(function (b) {
        b.addEventListener('click', function () {
          var parts = b.getAttribute('data-rm-del').split('|');
          var num = Number(parts[0]);
          var tid = parts[1];
          var s = CP.wnStorage.getState();
          s.roadmapStages.forEach(function (stObj) {
            if (stObj.stage === num) stObj.tasks = stObj.tasks.filter(function (t) { return t.id !== tid; });
          });
          CP.wnStorage.saveState(s);
          render();
        });
      });

      global.document.getElementById('rm-print').addEventListener('click', function () { global.print(); });
      global.document.getElementById('rm-export').addEventListener('click', function () {
        var blob = new Blob([JSON.stringify(CP.wnStorage.getState().roadmapStages, null, 2)], { type: 'application/json' });
        var a = global.document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'careerpath-roadmap.json';
        a.click();
      });
    }

    render();
  }

  CP.wnRoadmap = {
    initPage: initPage
  };
})(window);
