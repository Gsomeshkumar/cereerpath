/* CareerPath AI - Personal Education Journey Visual Timeline Tracker */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});

  var ENTRY_TYPES = [
    'Completed Qualification',
    'Current Education',
    'Planned Course',
    'Entrance Examination',
    'Certification',
    'Skill Learned',
    'Project Completed',
    'Internship',
    'Job Application',
    'Career Goal',
    'Future Study Plan'
  ];

  function initPage() {
    var root = global.document.getElementById('wn-journey-root');
    if (!root) return;

    function render() {
      var st = CP.wnStorage.getState();
      var entries = st.journeyEntries || [];
      var esc = CP.storage.escapeHtml;

      root.innerHTML =
        '<div class="card">' +
        '  <h3 class="card-title" style="margin-bottom:10px;">Add Education &amp; Career Journey Milestone</h3>' +
        '  <form id="jt-form" class="form-grid">' +
        '    <div class="form-group"><label class="form-label" for="jt-type">Category</label><select id="jt-type" class="form-control">' +
        ENTRY_TYPES.map(function (t) { return '<option>' + esc(t) + '</option>'; }).join('') +
        '    </select></div>' +
        '    <div class="form-group"><label class="form-label" for="jt-title">Title / Institution / Role</label><input id="jt-title" class="form-control" required placeholder="e.g. Passed SSC / Completed Python Project"></div>' +
        '    <div class="form-group"><label class="form-label" for="jt-date">Year / Target Date</label><input id="jt-date" class="form-control" required value="' + new Date().getFullYear() + '"></div>' +
        '    <div class="form-group"><label class="form-label" for="jt-notes">Notes / Outcome</label><input id="jt-notes" class="form-control" placeholder="Marks, certification link, or key learning..."></div>' +
        '    <div class="form-group full"><button type="submit" class="btn btn-primary">Add to Visual Timeline</button></div>' +
        '  </form>' +
        '</div>' +

        '<div class="card">' +
        '  <h3 class="card-title" style="margin-bottom:14px;">Visual Education-to-Career Timeline (' + entries.length + ')</h3>' +
        (entries.length
          ? '<div class="wn-timeline">' +
            entries.map(function (en) {
              return (
                '<div class="wn-timeline-item">' +
                '  <span class="wn-timeline-dot"></span>' +
                '  <div class="card-header">' +
                '    <div><span class="badge badge-purple">' + esc(en.type) + '</span> <span class="badge badge-gold">' + esc(en.date) + '</span><h4 style="margin:6px 0 0;">' + esc(en.title) + '</h4></div>' +
                '    <button type="button" class="btn btn-sm btn-danger" data-jt-del="' + esc(en.id) + '">Remove</button>' +
                '  </div>' +
                (en.notes ? '<p class="card-muted" style="margin-top:6px;">' + esc(en.notes) + '</p>' : '') +
                '</div>'
              );
            }).join('') +
            '</div>'
          : '<div class="empty-state"><h3>Your Journey Timeline is Empty</h3><p>Add your completed qualifications, current study, certifications, skills, projects, or goals above.</p></div>') +
        '</div>';

      global.document.getElementById('jt-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var s = CP.wnStorage.getState();
        s.journeyEntries.unshift({
          id: 'jt-' + Date.now(),
          type: global.document.getElementById('jt-type').value,
          title: global.document.getElementById('jt-title').value.trim(),
          date: global.document.getElementById('jt-date').value.trim(),
          notes: global.document.getElementById('jt-notes').value.trim()
        });
        CP.wnStorage.saveState(s);
        CP.storage.logActivity('journey', 'Added journey item');
        render();
      });

      root.querySelectorAll('[data-jt-del]').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = b.getAttribute('data-jt-del');
          var s = CP.wnStorage.getState();
          s.journeyEntries = s.journeyEntries.filter(function (x) { return x.id !== id; });
          CP.wnStorage.saveState(s);
          render();
        });
      });
    }

    render();
  }

  CP.wnJourney = {
    ENTRY_TYPES: ENTRY_TYPES,
    initPage: initPage
  };
})(window);
