/* CareerPath AI - Skill-to-Career Pathways (24 Skills) & Skill Gap Analysis */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});

  function initPage() {
    var root = global.document.getElementById('wn-skills-root');
    if (!root) return;

    var tab = 'explorer';
    var selectedSkillId = 'HTML';
    var targetCareerId = 'path-software-dev';
    var search = '';

    function render() {
      var data = CP.wnData.getData();
      var skills = data.skills || [];
      var pathways = (data.careerOptions && data.careerOptions.pathways) || [];
      var st = CP.wnStorage.getState();
      var mySkills = st.mySkills || [];
      var esc = CP.storage.escapeHtml;
      var pick = CP.lang.pick;

      var tabs =
        '<div class="tabs">' +
        '  <button type="button" class="tab-btn ' + (tab === 'explorer' ? 'active' : '') + '" data-sk-tab="explorer">Skill-to-Career (24 Skills)</button>' +
        '  <button type="button" class="tab-btn ' + (tab === 'gap' ? 'active' : '') + '" data-sk-tab="gap">Skill Gap Analysis</button>' +
        '</div>';

      var body = '';
      if (tab === 'explorer') {
        var visible = skills.filter(function (s) {
          return !search || (s.name + ' ' + s.category + ' ' + s.jobs.join(' ')).toLowerCase().indexOf(search.toLowerCase()) !== -1;
        });
        var activeSkill = skills.find(function (s) { return s.id === selectedSkillId; }) || skills[0];

        body =
          '<div class="filter-bar">' +
          '  <div class="form-group"><label class="form-label" for="wn-sk-search">Search 24 Skills</label><input id="wn-sk-search" class="form-control" value="' + esc(search) + '" placeholder="Python, React, SQL, UI/UX, English..."></div>' +
          '</div>' +
          '<div class="wn-qual-pills">' +
          visible.map(function (s) {
            return '<button type="button" class="wn-qual-btn' + (activeSkill && activeSkill.id === s.id ? ' active' : '') + '" data-sk-pick="' + esc(s.id) + '">' + esc(s.name) + '</button>';
          }).join('') +
          '</div>' +
          (activeSkill
            ? '<div class="card">' +
              '  <div class="card-header">' +
              '    <div><span class="badge badge-purple">' + esc(activeSkill.category) + '</span><h2 class="card-title" style="margin-top:6px;">What Next After Learning ' + esc(activeSkill.name) + '?</h2></div>' +
              '    <button type="button" class="btn btn-sm ' + (mySkills.indexOf(activeSkill.name) !== -1 ? 'btn-success' : 'btn-outline') + '" id="wn-sk-toggle">' +
              (mySkills.indexOf(activeSkill.name) !== -1 ? '✅ In My Skills' : '+ Add to My Skills') +
              '    </button>' +
              '  </div>' +
              '  <div class="grid-2" style="margin-top:10px;">' +
              '    <div>' +
              '      <p><strong>Next Learning Level:</strong> ' + esc(activeSkill.nextLevel) + '</p>' +
              '      <p><strong>Advanced Skills:</strong> ' + esc(activeSkill.advancedSkills.join(', ')) + '</p>' +
              '      <p><strong>Practice Exercise:</strong> ' + esc(activeSkill.exercise) + '</p>' +
              '      <p><strong>Mini Project:</strong> ' + esc(activeSkill.miniProject) + '</p>' +
              '    </div>' +
              '    <div>' +
              '      <p><strong>Real-World Project Idea:</strong> ' + esc(activeSkill.realWorldProject) + '</p>' +
              '      <p><strong>Certifications:</strong> ' + esc(activeSkill.certifications.join(', ')) + '</p>' +
              '      <p><strong>Internship &amp; Job Roles:</strong> ' + esc(activeSkill.internships) + ' • ' + esc(activeSkill.jobs.join(', ')) + '</p>' +
              '      <p><strong>Freelancing &amp; Entrepreneurship:</strong> ' + esc(activeSkill.freelance) + ' | Startup: ' + esc(activeSkill.startup) + '</p>' +
              '    </div>' +
              '  </div>' +
              '</div>'
            : '');
      } else {
        var target = pathways.find(function (p) { return p.id === targetCareerId; }) || pathways[0];
        var req = (target && target.requiredSkills) || [];
        var acquired = req.filter(function (r) { return mySkills.indexOf(r) !== -1; });
        var missing = req.filter(function (r) { return mySkills.indexOf(r) === -1; });
        var pct = req.length ? Math.round((acquired.length / req.length) * 100) : 0;

        body =
          '<div class="card">' +
          '  <h3 class="card-title" style="margin-bottom:10px;">1. Select Your Current Skills</h3>' +
          '  <div class="wn-skill-chips">' +
          skills.map(function (s) {
            var chk = mySkills.indexOf(s.name) !== -1;
            return '<label class="wn-skill-check"><input type="checkbox" class="sg-my-sk" value="' + esc(s.name) + '" ' + (chk ? 'checked' : '') + '> ' + esc(s.name) + '</label>';
          }).join('') +
          '  </div>' +
          '</div>' +
          '<div class="card">' +
          '  <div class="form-group" style="max-width:420px;margin-bottom:14px;"><label class="form-label" for="sg-target-car">2. Target Career Pathway</label>' +
          '    <select id="sg-target-car" class="form-control">' +
          pathways.map(function (p) { return '<option value="' + esc(p.id) + '" ' + (target && target.id === p.id ? 'selected' : '') + '>' + esc(pick(p.title)) + '</option>'; }).join('') +
          '    </select></div>' +
          '  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><strong>Skill Readiness Progress</strong><span>' + acquired.length + ' / ' + req.length + ' (' + pct + '%)</span></div>' +
          '  <div class="progress-track" style="margin-bottom:16px;"><div class="progress-fill success" style="width:' + pct + '%"></div></div>' +
          '  <div class="grid-2">' +
          '    <div class="explanation-box"><strong>Already Acquired:</strong><div style="margin-top:6px;">' + (acquired.length ? acquired.map(function (s) { return '<span class="badge badge-success" style="margin:2px;">' + esc(s) + '</span>'; }).join('') : 'None selected yet') + '</div></div>' +
          '    <div class="question-context-box"><strong>Skills to Learn / Improve (Recommended Order):</strong><ol style="margin:6px 0 0 18px;">' + (missing.length ? missing.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') : '<li>All listed core skills covered! Focus on real-world projects.</li>') + '</ol></div>' +
          '  </div>' +
          '</div>';
      }

      root.innerHTML = tabs + body;

      root.querySelectorAll('[data-sk-tab]').forEach(function (b) {
        b.addEventListener('click', function () { tab = b.getAttribute('data-sk-tab'); render(); });
      });

      var sEl = global.document.getElementById('wn-sk-search');
      if (sEl) sEl.addEventListener('input', function () { search = sEl.value; render(); });

      root.querySelectorAll('[data-sk-pick]').forEach(function (b) {
        b.addEventListener('click', function () { selectedSkillId = b.getAttribute('data-sk-pick'); render(); });
      });

      var togBtn = global.document.getElementById('wn-sk-toggle');
      if (togBtn) {
        togBtn.addEventListener('click', function () {
          CP.wnStorage.toggleSaved('mySkills', selectedSkillId);
          render();
        });
      }

      root.querySelectorAll('.sg-my-sk').forEach(function (chk) {
        chk.addEventListener('change', function () {
          var s = CP.wnStorage.getState();
          s.mySkills = Array.from(root.querySelectorAll('.sg-my-sk:checked')).map(function (c) { return c.value; });
          CP.wnStorage.saveState(s);
          render();
        });
      });

      var tcEl = global.document.getElementById('sg-target-car');
      if (tcEl) tcEl.addEventListener('change', function () { targetCareerId = tcEl.value; render(); });
    }

    render();
    global.addEventListener('cp:language-changed', render);
  }

  CP.wnSkills = {
    initPage: initPage
  };
})(window);
