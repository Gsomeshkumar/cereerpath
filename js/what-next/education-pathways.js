/* CareerPath AI - Education Level Selection, Branching Flowcharts & Stage Pathways */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});

  function renderFlowchart(rootLabel, nodes, onSelectId) {
    var esc = CP.storage.escapeHtml;
    var pick = CP.lang.pick;
    return (
      '<div class="wn-flowchart">' +
      '  <div class="wn-flow-root">🎓 ' + esc(rootLabel) + '</div>' +
      '  <div class="wn-flow-connector"></div>' +
      '  <div class="wn-flow-branches">' +
      nodes.map(function (n) {
        return (
          '<div class="wn-flow-node" data-flow-id="' + esc(n.id) + '" tabindex="0" role="button">' +
          '  <span class="badge badge-purple" style="align-self:flex-start;">' + esc(n.category || 'Pathway') + '</span>' +
          '  <strong style="color:var(--cp-navy-800);">' + esc(pick(n.title)) + '</strong>' +
          '  <div class="card-muted" style="font-size:0.8rem;">⏱ ' + esc(n.duration) + '</div>' +
          '  <div style="font-size:0.8rem;color:var(--cp-text-700);">→ ' + esc(n.careers) + '</div>' +
          '</div>'
        );
      }).join('') +
      '  </div>' +
      '</div>'
    );
  }

  function renderStagePage(stageKey, config) {
    var root = global.document.getElementById('wn-stage-root');
    if (!root) return;

    var filterCat = '';
    var search = '';
    var extraFilterVal = '';

    function render() {
      var data = CP.wnData.getData();
      var list = (data.pathwaysData && data.pathwaysData.stagePathways && data.pathwaysData.stagePathways[stageKey]) || [];
      var st = CP.wnStorage.getState();
      var esc = CP.storage.escapeHtml;
      var pick = CP.lang.pick;

      var cats = [];
      list.forEach(function (p) { if (p.category && cats.indexOf(p.category) === -1) cats.push(p.category); });

      var filtered = list.filter(function (p) {
        if (filterCat && p.category !== filterCat) return false;
        if (search) {
          var hay = (pick(p.title) + ' ' + p.subjects + ' ' + p.futureStudy + ' ' + p.careers).toLowerCase();
          if (hay.indexOf(search.toLowerCase()) === -1) return false;
        }
        return true;
      });

      var extraSelectorHtml = '';
      if (config && config.extraOptions) {
        extraSelectorHtml =
          '<div class="form-group"><label class="form-label" for="wn-extra-sel">' + esc(config.extraLabel) + '</label>' +
          '<select id="wn-extra-sel" class="form-control">' +
          config.extraOptions.map(function (o) {
            return '<option value="' + esc(o) + '" ' + (extraFilterVal === o ? 'selected' : '') + '>' + esc(o) + '</option>';
          }).join('') +
          '</select></div>';
      }

      var cardsHtml = filtered.map(function (p) {
        var saved = st.savedPathways.indexOf(p.id) !== -1;
        var completed = st.completedCourses.indexOf(p.id) !== -1;
        return (
          '<article class="card wn-expandable open" id="card-' + esc(p.id) + '">' +
          '  <div class="card-header">' +
          '    <div>' +
          '      <span class="badge badge-navy">' + esc(p.category.toUpperCase()) + '</span> ' +
          '      <span class="badge badge-gold">Duration: ' + esc(p.duration) + '</span>' +
          '      <h3 class="card-title" style="margin-top:6px;">' + esc(pick(p.title)) + '</h3>' +
          '    </div>' +
          '    <div style="display:flex;gap:6px;flex-wrap:wrap;">' +
          '      <button type="button" class="btn btn-sm ' + (saved ? 'btn-gold' : 'btn-outline') + '" data-wn-save="' + esc(p.id) + '">' + (saved ? '🔖 Saved' : 'Save') + '</button>' +
          '      <button type="button" class="btn btn-sm ' + (completed ? 'btn-success' : 'btn-outline') + '" data-wn-done="' + esc(p.id) + '">' + (completed ? '✅ Completed' : 'Mark Done') + '</button>' +
          '    </div>' +
          '  </div>' +
          '  <div class="wn-expand-body" style="display:block;">' +
          '    <p><strong>Subjects / Focus:</strong> ' + esc(p.subjects) + '</p>' +
          '    <p><strong>Eligibility &amp; Verification:</strong> ' + esc(p.eligibility) + '</p>' +
          '    <p><strong>Further Study Options:</strong> ' + esc(p.futureStudy) + '</p>' +
          '    <p><strong>Career Possibilities:</strong> ' + esc(p.careers) + '</p>' +
          (extraFilterVal ? '<p class="badge badge-purple">Selected Focus: ' + esc(extraFilterVal) + '</p>' : '') +
          '  </div>' +
          '</article>'
        );
      }).join('');

      root.innerHTML =
        (config && config.extraNote ? '<div class="notice-banner info">' + esc(config.extraNote) + '</div>' : '') +
        renderFlowchart(config ? config.rootLabel : stageKey, filtered.length ? filtered : list) +
        '<div class="filter-bar">' +
        extraSelectorHtml +
        '  <div class="form-group"><label class="form-label" for="wn-st-cat">Filter Pathway Category</label><select id="wn-st-cat" class="form-control"><option value="">All Pathways</option>' +
        cats.map(function (c) { return '<option value="' + esc(c) + '" ' + (filterCat === c ? 'selected' : '') + '>' + esc(c.toUpperCase()) + '</option>'; }).join('') +
        '  </select></div>' +
        '  <div class="form-group"><label class="form-label" for="wn-st-search">Search Options</label><input id="wn-st-search" class="form-control" value="' + esc(search) + '" placeholder="Filter courses, exams, roles..."></div>' +
        '</div>' +
        '<div class="grid-2">' + (cardsHtml || '<div class="empty-state" style="grid-column:1/-1"><h3>No Matching Pathways</h3></div>') + '</div>';

      var exEl = global.document.getElementById('wn-extra-sel');
      if (exEl) exEl.addEventListener('change', function () { extraFilterVal = exEl.value; render(); });
      global.document.getElementById('wn-st-cat').addEventListener('change', function (e) { filterCat = e.target.value; render(); });
      global.document.getElementById('wn-st-search').addEventListener('input', function (e) { search = e.target.value; render(); });

      root.querySelectorAll('[data-flow-id]').forEach(function (node) {
        node.addEventListener('click', function () {
          var target = global.document.getElementById('card-' + node.getAttribute('data-flow-id'));
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
      });

      root.querySelectorAll('[data-wn-save]').forEach(function (b) {
        b.addEventListener('click', function () {
          CP.wnStorage.toggleSaved('savedPathways', b.getAttribute('data-wn-save'));
          render();
        });
      });

      root.querySelectorAll('[data-wn-done]').forEach(function (b) {
        b.addEventListener('click', function () {
          CP.wnStorage.toggleSaved('completedCourses', b.getAttribute('data-wn-done'));
          render();
        });
      });
    }

    render();
    global.addEventListener('cp:language-changed', render);
  }

  function renderEducationSelection() {
    var root = global.document.getElementById('wn-edu-select-root');
    if (!root) return;

    function render() {
      var data = CP.wnData.getData();
      var groups = (data.pathwaysData && data.pathwaysData.qualificationGroups) || [];
      var st = CP.wnStorage.getState();
      var esc = CP.storage.escapeHtml;
      var pick = CP.lang.pick;

      root.innerHTML = groups.map(function (g) {
        return (
          '<section class="wn-qual-group">' +
          '  <h3 class="card-title">' + esc(pick(g.title)) + '</h3>' +
          '  <div class="wn-qual-pills">' +
          g.items.map(function (it) {
            var active = st.selectedQualification === it.id;
            return '<button type="button" class="wn-qual-btn' + (active ? ' active' : '') + '" data-qual-id="' + esc(it.id) + '" data-next-page="' + esc(it.nextPage) + '">' + esc(pick(it.label)) + '</button>';
          }).join('') +
          '  </div>' +
          '</section>'
        );
      }).join('');

      root.querySelectorAll('[data-qual-id]').forEach(function (b) {
        b.addEventListener('click', function () {
          var qid = b.getAttribute('data-qual-id');
          var next = b.getAttribute('data-next-page');
          var s = CP.wnStorage.getState();
          s.selectedQualification = qid;
          CP.wnStorage.saveState(s);
          CP.ui.toast('Qualification selected. Opening next pathways...', 'success');
          CP.router.navigate('pages/what-next/' + next, { qual: qid });
        });
      });
    }

    render();
    global.addEventListener('cp:language-changed', render);
  }

  CP.wnPathways = {
    renderFlowchart: renderFlowchart,
    renderStagePage: renderStagePage,
    renderEducationSelection: renderEducationSelection
  };
})(window);
