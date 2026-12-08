/* CareerPath AI - Local Demo Study Groups & Learning Community */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});

  var SEED_GROUPS = [
    {
      id: 'grp-upsc-polity',
      type: 'exam',
      name: 'UPSC & State PSC Polity Circle (Demo)',
      category: 'UPSC / APPSC / TSPSC',
      description: 'Collaborative Class 9–12 Polity & Economy revision group.',
      goal: 'Complete 20 Polity MCQs & 2 revision notes per week',
      joined: true,
      progressPct: 45,
      members: [
        { name: 'You (Demo Learner)', points: 0, isSelf: true },
        { name: 'Ananya K. (Sample Member)', points: 140 },
        { name: 'Vikram S. (Sample Member)', points: 115 }
      ],
      sharedNotes: [
        { author: 'Ananya K.', text: 'Sample Note: Article 32 is the Heart & Soul of Fundamental Rights (Class 11 Polity).' }
      ],
      discussions: [
        { author: 'Vikram S.', text: 'Welcome! Try the Fundamental Rights Statement-based MCQ in Question Bank.', at: 'Demo' }
      ],
      quizTopicId: 'top-11-pol-rights'
    },
    {
      id: 'grp-class10-stem',
      type: 'subject',
      name: 'Class 10 Science & Maths Mastery (Demo)',
      category: 'Science & Mathematics',
      description: 'Peer practice group for Ohm\'s Law, Acids-Bases, and Quadratic Equations.',
      goal: 'Solve 15 numerical & conceptual MCQs weekly',
      joined: false,
      progressPct: 35,
      members: [
        { name: 'Rohan M. (Sample Member)', points: 95 },
        { name: 'Divya P. (Sample Member)', points: 80 }
      ],
      sharedNotes: [
        { author: 'Divya P.', text: 'Sample Note: Parallel resistors reduce total equivalent resistance (1/Req = 1/R1 + 1/R2).' }
      ],
      discussions: [
        { author: 'Rohan M.', text: 'Let\'s review the discriminant conditions D > 0, D = 0, D < 0 today.', at: 'Demo' }
      ],
      quizTopicId: 'top-10-sci-ohm'
    }
  ];

  function initPage() {
    var root = global.document.getElementById('groups-root');
    if (!root) return;

    var selectedGroupId = '';
    var filterType = 'all';

    function getGroups(act) {
      if (!Array.isArray(act.studyGroups) || act.studyGroups.length === 0) {
        act.studyGroups = JSON.parse(JSON.stringify(SEED_GROUPS));
        CP.storage.saveActivity(act);
      }
      return act.studyGroups;
    }

    function render() {
      var act = CP.storage.getActivity();
      var groups = getGroups(act);
      var esc = CP.storage.escapeHtml;
      var myPoints = (act.attempts || []).filter(function (a) { return a.isCorrect; }).length * 10;

      var visible = filterType === 'all' ? groups : groups.filter(function (g) { return g.type === filterType; });
      if (!selectedGroupId && visible.length) selectedGroupId = visible[0].id;
      var activeGroup = groups.find(function (g) { return g.id === selectedGroupId; }) || groups[0];

      var groupCards = visible.map(function (g) {
        return (
          '<article class="card ' + (activeGroup && activeGroup.id === g.id ? 'card-hover' : '') + '" style="' + (activeGroup && activeGroup.id === g.id ? 'border-color:var(--cp-purple-600);' : '') + '">' +
          '  <div class="card-header"><span class="badge badge-purple">' + esc(g.type === 'exam' ? 'Exam Group' : 'Subject Group') + '</span><span class="badge badge-navy">' + esc(g.category) + '</span></div>' +
          '  <h3 class="card-title">' + esc(g.name) + '</h3>' +
          '  <p class="card-muted" style="margin:6px 0 10px;">' + esc(g.description) + '</p>' +
          '  <div style="font-size:0.82rem;margin-bottom:8px;">Goal: <strong>' + esc(g.goal) + '</strong></div>' +
          '  <div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '    <button type="button" class="btn btn-sm btn-primary" data-sg-open="' + esc(g.id) + '">Open Group</button>' +
          '    <button type="button" class="btn btn-sm ' + (g.joined ? 'btn-success' : 'btn-outline') + '" data-sg-join="' + esc(g.id) + '">' + (g.joined ? '✓ Joined' : 'Join Group') + '</button>' +
          '  </div>' +
          '</article>'
        );
      }).join('');

      var detailHtml = '';
      if (activeGroup) {
        var leaderboard = activeGroup.members.map(function (m) {
          return { name: m.name, points: m.isSelf ? myPoints : m.points };
        }).sort(function (a, b) { return b.points - a.points; });

        detailHtml =
          '<div class="card">' +
          '  <div class="card-header">' +
          '    <div><h2 class="card-title">' + esc(activeGroup.name) + '</h2><p class="card-muted">' + esc(activeGroup.description) + '</p></div>' +
          '    <a class="btn btn-primary btn-sm" href="' + CP.router.url('pages/practice.html', { topicId: activeGroup.quizTopicId || '' }) + '">Start Group Quiz →</a>' +
          '  </div>' +
          '  <div style="margin:10px 0;">Group Goal Progress: <strong>' + activeGroup.progressPct + '%</strong><div class="progress-track" style="margin-top:4px;"><div class="progress-fill" style="width:' + activeGroup.progressPct + '%"></div></div></div>' +
          '  <div class="grid-2" style="margin-top:14px;">' +
          '    <div>' +
          '      <h4>Member List &amp; Leaderboard (Local Demo)</h4>' +
          '      <div class="table-wrap" style="margin-top:8px;"><table class="data-table"><thead><tr><th>Rank</th><th>Member</th><th>Points</th></tr></thead><tbody>' +
          leaderboard.map(function (m, i) {
            return '<tr><td>#' + (i + 1) + '</td><td>' + esc(m.name) + '</td><td><strong>' + m.points + '</strong></td></tr>';
          }).join('') +
          '      </tbody></table></div>' +
          '    </div>' +
          '    <div>' +
          '      <h4>Shared Notes Demo</h4>' +
          (activeGroup.sharedNotes || []).map(function (n) {
            return '<div class="explanation-box" style="margin-top:8px;"><strong>' + esc(n.author) + ':</strong> ' + esc(n.text) + '</div>';
          }).join('') +
          '      <form id="sg-note-form" style="display:flex;gap:8px;margin-top:10px;">' +
          '        <input id="sg-note-in" class="form-control" required placeholder="Share a revision note locally...">' +
          '        <button type="submit" class="btn btn-sm btn-secondary">Share</button>' +
          '      </form>' +
          '    </div>' +
          '  </div>' +
          '  <div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--cp-border);">' +
          '    <h4>Discussion Board (Local Demo)</h4>' +
          '    <div style="display:flex;flex-direction:column;gap:8px;margin:8px 0;">' +
          (activeGroup.discussions || []).map(function (d) {
            return '<div class="roadmap-step"><div><strong>' + esc(d.author) + '</strong> <span class="card-muted" style="font-size:0.75rem;">(' + esc(d.at) + ')</span><div>' + esc(d.text) + '</div></div></div>';
          }).join('') +
          '    </div>' +
          '    <form id="sg-disc-form" style="display:flex;gap:8px;">' +
          '      <input id="sg-disc-in" class="form-control" required placeholder="Post a message to this local demo group...">' +
          '      <button type="submit" class="btn btn-primary">Post</button>' +
          '    </form>' +
          '  </div>' +
          '</div>';
      }

      root.innerHTML =
        '<div class="notice-banner">LocalStorage Demo Groups: Groups, discussions, shared notes, and leaderboards are stored locally in your browser. Real-time multi-user collaboration requires a backend server.</div>' +
        '<div class="card">' +
        '  <h3 class="card-title" style="margin-bottom:10px;">Create a Study Group (Local Demo)</h3>' +
        '  <form id="sg-create-form" class="form-grid">' +
        '    <div class="form-group"><label class="form-label" for="sg-name">Group Name</label><input id="sg-name" class="form-control" required placeholder="e.g. APPSC Group 2 Revision"></div>' +
        '    <div class="form-group"><label class="form-label" for="sg-type">Group Type</label><select id="sg-type" class="form-control"><option value="subject">Subject-Based</option><option value="exam">Exam-Based</option></select></div>' +
        '    <div class="form-group"><label class="form-label" for="sg-cat">Subject / Exam Focus</label><input id="sg-cat" class="form-control" required placeholder="e.g. Class 12 Biology / NEET"></div>' +
        '    <div class="form-group"><label class="form-label" for="sg-goal">Study Goal</label><input id="sg-goal" class="form-control" required placeholder="e.g. 25 MCQs daily"></div>' +
        '    <div class="form-group full"><label class="form-label" for="sg-desc">Description</label><input id="sg-desc" class="form-control" required placeholder="Short description..."></div>' +
        '    <div class="form-group full"><button type="submit" class="btn btn-primary">Create Group</button></div>' +
        '  </form>' +
        '</div>' +
        '<div class="tabs">' +
        '  <button type="button" class="tab-btn ' + (filterType === 'all' ? 'active' : '') + '" data-sg-filt="all">All Groups</button>' +
        '  <button type="button" class="tab-btn ' + (filterType === 'subject' ? 'active' : '') + '" data-sg-filt="subject">Subject-Based</button>' +
        '  <button type="button" class="tab-btn ' + (filterType === 'exam' ? 'active' : '') + '" data-sg-filt="exam">Exam-Based</button>' +
        '</div>' +
        '<div class="grid-2">' + groupCards + '</div>' +
        detailHtml;

      root.querySelectorAll('[data-sg-filt]').forEach(function (b) {
        b.addEventListener('click', function () { filterType = b.getAttribute('data-sg-filt'); render(); });
      });
      root.querySelectorAll('[data-sg-open]').forEach(function (b) {
        b.addEventListener('click', function () { selectedGroupId = b.getAttribute('data-sg-open'); render(); });
      });
      root.querySelectorAll('[data-sg-join]').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = b.getAttribute('data-sg-join');
          var a = CP.storage.getActivity();
          getGroups(a).forEach(function (g) {
            if (g.id === id) {
              g.joined = !g.joined;
              if (g.joined && !g.members.some(function (m) { return m.isSelf; })) {
                g.members.unshift({ name: 'You (Demo Learner)', points: myPoints, isSelf: true });
              }
            }
          });
          CP.storage.saveActivity(a);
          render();
        });
      });

      global.document.getElementById('sg-create-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var a = CP.storage.getActivity();
        var list = getGroups(a);
        var newG = {
          id: 'grp-' + Date.now(),
          type: global.document.getElementById('sg-type').value,
          name: global.document.getElementById('sg-name').value.trim(),
          category: global.document.getElementById('sg-cat').value.trim(),
          description: global.document.getElementById('sg-desc').value.trim(),
          goal: global.document.getElementById('sg-goal').value.trim(),
          joined: true,
          progressPct: 10,
          members: [{ name: 'You (Demo Learner)', points: myPoints, isSelf: true }],
          sharedNotes: [],
          discussions: [],
          quizTopicId: ''
        };
        list.unshift(newG);
        selectedGroupId = newG.id;
        CP.storage.saveActivity(a);
        CP.storage.logActivity('community', 'Created demo study group: ' + newG.name);
        render();
      });

      var nf = global.document.getElementById('sg-note-form');
      if (nf && activeGroup) {
        nf.addEventListener('submit', function (e) {
          e.preventDefault();
          var txt = global.document.getElementById('sg-note-in').value.trim();
          var a = CP.storage.getActivity();
          getGroups(a).forEach(function (g) {
            if (g.id === activeGroup.id) g.sharedNotes.unshift({ author: 'You', text: txt });
          });
          CP.storage.saveActivity(a);
          render();
        });
      }

      var df = global.document.getElementById('sg-disc-form');
      if (df && activeGroup) {
        df.addEventListener('submit', function (e) {
          e.preventDefault();
          var txt = global.document.getElementById('sg-disc-in').value.trim();
          var a = CP.storage.getActivity();
          getGroups(a).forEach(function (g) {
            if (g.id === activeGroup.id) g.discussions.push({ author: 'You', text: txt, at: new Date().toLocaleTimeString() });
          });
          CP.storage.saveActivity(a);
          render();
        });
      }
    }

    render();
  }

  CP.studyGroups = {
    initPage: initPage
  };
})(window);
