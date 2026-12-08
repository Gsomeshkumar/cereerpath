/* CareerPath AI - Side-by-Side Comparison of Up to 4 Career/Education Pathways */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});

  function initPage() {
    var root = global.document.getElementById('wn-compare-root');
    if (!root) return;

    function render() {
      var data = CP.wnData.getData();
      var allItems = []
        .concat((data.careerOptions && data.careerOptions.pathways) || [])
        .concat((data.courses || []).map(function (c) {
          return Object.assign({}, c, { title: c.name, advantages: c.advantages, challenges: c.challenges });
        }));

      var st = CP.wnStorage.getState();
      var ids = (st.compareIds || []).slice(0, 4);
      while (ids.length < 2 && allItems.length >= 2) {
        ids.push(allItems[ids.length].id);
      }

      var esc = CP.storage.escapeHtml;
      var pick = CP.lang.pick;
      var selected = ids.map(function (id) {
        return allItems.find(function (x) { return x.id === id; }) || allItems[0];
      }).filter(Boolean);

      var rows = [
        ['Qualification Requirements', function (x) { return x.qualificationReq || '—'; }],
        ['Eligibility', function (x) { return x.eligibility || 'Verify current official notice'; }],
        ['Course / Prep Duration', function (x) { return x.duration || '—'; }],
        ['Approximate Cost (Estimated)', function (x) { return x.estimatedCost || 'Varies by institution'; }],
        ['Required Skills', function (x) { return (x.requiredSkills || []).join(', '); }],
        ['Entrance Examinations', function (x) { return x.entranceExams || '—'; }],
        ['Further Education', function (x) { return x.furtherEducation || '—'; }],
        ['Job Opportunities', function (x) { return x.jobOpportunities || '—'; }],
        ['Career Flexibility', function (x) { return x.flexibility || '—'; }],
        ['Advantages', function (x) { return x.advantages || '—'; }],
        ['Challenges', function (x) { return x.challenges || '—'; }]
      ];

      root.innerHTML =
        '<div class="notice-banner info">Estimated Comparison Data: Costs, durations, and flexibility notes are general guidance estimates. Verify exact eligibility and fee notices with official institutions.</div>' +
        '<div class="card">' +
        '  <div class="card-header"><h3 class="card-title">Select Up to 4 Pathways or Courses to Compare</h3>' +
        '    <div style="display:flex;gap:8px;">' +
        (ids.length < 4 ? '<button type="button" class="btn btn-sm btn-primary" id="cmp-add-slot">+ Add 4th / Slot</button>' : '') +
        (ids.length > 2 ? '<button type="button" class="btn btn-sm btn-outline" id="cmp-rem-slot">- Remove Last</button>' : '') +
        '    </div></div>' +
        '  <div class="wn-compare-slots">' +
        ids.map(function (curId, idx) {
          return '<div class="form-group"><label class="form-label" for="cmp-sel-' + idx + '">Option ' + (idx + 1) + '</label>' +
            '<select id="cmp-sel-' + idx + '" class="form-control cmp-slot-sel" data-slot="' + idx + '">' +
            allItems.map(function (it) {
              return '<option value="' + esc(it.id) + '" ' + (it.id === curId ? 'selected' : '') + '>' + esc(pick(it.title)) + '</option>';
            }).join('') +
            '</select></div>';
        }).join('') +
        '  </div>' +
        '</div>' +
        '<div class="table-wrap"><table class="data-table wn-compare-table">' +
        '  <thead><tr><th>Criteria</th>' + selected.map(function (s) { return '<th>' + esc(pick(s.title)) + '</th>'; }).join('') + '</tr></thead>' +
        '  <tbody>' +
        rows.map(function (r) {
          return '<tr><td>' + esc(r[0]) + '</td>' + selected.map(function (s) { return '<td>' + esc(r[1](s)) + '</td>'; }).join('') + '</tr>';
        }).join('') +
        '  </tbody>' +
        '</table></div>';

      root.querySelectorAll('.cmp-slot-sel').forEach(function (sel) {
        sel.addEventListener('change', function () {
          var s = CP.wnStorage.getState();
          var slot = Number(sel.getAttribute('data-slot'));
          s.compareIds[slot] = sel.value;
          CP.wnStorage.saveState(s);
          render();
        });
      });

      var addBtn = global.document.getElementById('cmp-add-slot');
      if (addBtn) {
        addBtn.addEventListener('click', function () {
          var s = CP.wnStorage.getState();
          if (s.compareIds.length < 4 && allItems.length) {
            s.compareIds.push(allItems[s.compareIds.length % allItems.length].id);
            CP.wnStorage.saveState(s);
            render();
          }
        });
      }

      var remBtn = global.document.getElementById('cmp-rem-slot');
      if (remBtn) {
        remBtn.addEventListener('click', function () {
          var s = CP.wnStorage.getState();
          if (s.compareIds.length > 2) {
            s.compareIds.pop();
            CP.wnStorage.saveState(s);
            render();
          }
        });
      }
    }

    render();
    global.addEventListener('cp:language-changed', render);
  }

  CP.wnCompare = {
    initPage: initPage
  };
})(window);
