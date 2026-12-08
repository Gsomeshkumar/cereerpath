/* CareerPath AI - Redesigned Study Planner Controller (100% Vanilla JS + LocalStorage) */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});

  function getWeekDates() {
    var out = [];
    var now = new Date();
    var day = now.getDay();
    var mondayOffset = day === 0 ? -6 : 1 - day;
    var start = new Date(now);
    start.setDate(now.getDate() + mondayOffset);
    for (var i = 0; i < 7; i++) {
      var d = new Date(start);
      d.setDate(start.getDate() + i);
      var iso =
        d.getFullYear() +
        '-' +
        String(d.getMonth() + 1).padStart(2, '0') +
        '-' +
        String(d.getDate()).padStart(2, '0');
      out.push({
        iso: iso,
        shortDay: d.toLocaleDateString(undefined, { weekday: 'short' }),
        label: d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })
      });
    }
    return out;
  }

  function addDays(isoDate, offset) {
    var d = new Date(isoDate + 'T00:00:00');
    d.setDate(d.getDate() + offset);
    return (
      d.getFullYear() +
      '-' +
      String(d.getMonth() + 1).padStart(2, '0') +
      '-' +
      String(d.getDate()).padStart(2, '0')
    );
  }

  function initPlannerPage() {
    var root = global.document.getElementById('planner-root');
    if (!root) return;

    var editingId = null;
    var activeFilter = 'all'; // all | today | pending | completed
    var selectedDateFilter = '';

    var pomo = {
      mode: 'focus', // focus (25m) | break (5m)
      totalSec: 25 * 60,
      secondsLeft: 25 * 60,
      running: false,
      timerId: null
    };

    function formatClock(sec) {
      sec = Math.max(0, Math.floor(sec));
      var m = Math.floor(sec / 60);
      var s = sec % 60;
      return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
    }

    function stopPomo() {
      if (pomo.timerId) {
        clearInterval(pomo.timerId);
        pomo.timerId = null;
      }
      pomo.running = false;
    }

    function updatePomoVisual() {
      var clockEl = global.document.getElementById('sp-pomo-clock');
      var ringEl = global.document.getElementById('sp-pomo-ring');
      if (clockEl) clockEl.textContent = formatClock(pomo.secondsLeft);
      if (ringEl) {
        var pct = pomo.totalSec > 0 ? Math.round((pomo.secondsLeft / pomo.totalSec) * 100) : 0;
        ringEl.style.setProperty('--pomo-pct', pct);
      }
    }

    function render() {
      var act = CP.storage.getActivity();
      var tasks = act.plannerTasks || [];
      var classes = CP.data.getClasses();
      var subjects = CP.data.getSubjects();
      var chapters = CP.data.getChapters();
      var topics = CP.data.getTopics();
      var today = CP.storage.todayStr();
      var week = getWeekDates();
      var esc = CP.storage.escapeHtml;
      var pick = CP.lang.pick;

      // Daily & Weekly stats
      var todayTasks = tasks.filter(function (t) { return t.date === today; });
      var todayDone = todayTasks.filter(function (t) { return t.completed; }).length;
      var pendingTasks = tasks.filter(function (t) { return !t.completed; });
      var completedTasks = tasks.filter(function (t) { return t.completed; });

      var weekIsos = week.map(function (w) { return w.iso; });
      var weekTasks = tasks.filter(function (t) { return weekIsos.indexOf(t.date) !== -1; });
      var weekDone = weekTasks.filter(function (t) { return t.completed; }).length;

      var dailyGoalTasks = Math.max(1, Number(act.dailyTaskGoal || 4));
      var weeklyGoalTasks = Math.max(1, Number(act.weeklyTaskGoal || 20));
      var dailyGoalPct = Math.min(100, Math.round((todayDone / dailyGoalTasks) * 100));
      var weeklyGoalPct = Math.min(100, Math.round((weekDone / weeklyGoalTasks) * 100));
      var overallPct = tasks.length ? Math.round((completedTasks.length / tasks.length) * 100) : 0;

      var streak = CP.storage.computeStreak(act.activeDates);
      var pomoCount = act.pomodoroSessions || 0;
      var focusMins = act.focusMinutes || 0;

      // Filtering task list
      var visibleTasks = tasks.filter(function (t) {
        if (selectedDateFilter && t.date !== selectedDateFilter) return false;
        if (activeFilter === 'today') return t.date === today;
        if (activeFilter === 'pending') return !t.completed;
        if (activeFilter === 'completed') return Boolean(t.completed);
        return true;
      });

      // Sort: incomplete first, then High->Medium->Low, then date ascending
      var prioRank = { High: 1, Medium: 2, Low: 3 };
      visibleTasks = visibleTasks.slice().sort(function (a, b) {
        if (Boolean(a.completed) !== Boolean(b.completed)) return a.completed ? 1 : -1;
        var pa = prioRank[a.priority || 'Medium'] || 2;
        var pb = prioRank[b.priority || 'Medium'] || 2;
        if (pa !== pb) return pa - pb;
        return String(a.date || '').localeCompare(String(b.date || ''));
      });

      // Revision Schedule & Upcoming Reminders
      var revisionTasks = tasks.filter(function (t) { return t.isRevision; });
      var next3Limit = addDays(today, 3);
      var upcomingReminders = pendingTasks
        .filter(function (t) { return t.date <= next3Limit; })
        .sort(function (a, b) { return String(a.date).localeCompare(String(b.date)); })
        .slice(0, 5);

      var editingTask = editingId ? tasks.find(function (t) { return t.id === editingId; }) : null;
      var formClassId = editingTask ? editingTask.classId || (classes[0] && classes[0].id) || 'class-10' : (classes[4] && classes[4].id) || 'class-10';
      var formSubs = subjects.filter(function (s) { return s.classId === formClassId; });
      var formSubId = editingTask && editingTask.subjectId ? editingTask.subjectId : (formSubs[0] && formSubs[0].id) || '';
      var formChaps = chapters.filter(function (c) { return c.subjectId === formSubId; });
      if (!formChaps.length) formChaps = chapters.filter(function (c) { return c.classId === formClassId; });
      var formChapId = editingTask && editingTask.chapterId ? editingTask.chapterId : (formChaps[0] && formChaps[0].id) || '';
      var formTopics = topics.filter(function (t) { return t.chapterId === formChapId; });
      var formTopicId = editingTask && editingTask.topicId ? editingTask.topicId : (formTopics[0] && formTopics[0].id) || '';

      var pomoPct = pomo.totalSec > 0 ? Math.round((pomo.secondsLeft / pomo.totalSec) * 100) : 100;

      // Weekly 7-Day Bar Chart HTML
      var weekBarsHtml = week.map(function (wd) {
        var dTasks = tasks.filter(function (t) { return t.date === wd.iso; });
        var dDone = dTasks.filter(function (t) { return t.completed; }).length;
        var hPct = dTasks.length ? Math.max(14, Math.round((dDone / dTasks.length) * 100)) : 6;
        return (
          '<div class="sp-bar-col">' +
          '  <span class="sp-bar-count">' + dDone + '/' + dTasks.length + '</span>' +
          '  <div class="sp-bar-track" title="' + esc(wd.label) + ': ' + dDone + ' of ' + dTasks.length + ' done">' +
          '    <div class="sp-bar-fill" style="height:' + hPct + '%"></div>' +
          '  </div>' +
          '  <span class="sp-bar-day">' + esc(wd.shortDay) + '</span>' +
          '</div>'
        );
      }).join('');

      // 7-day Streak Strip
      var activeSet = new Set(act.activeDates || []);
      var streakStripHtml = week.map(function (wd) {
        var active = activeSet.has(wd.iso);
        return '<div class="streak-day' + (active ? ' active' : '') + '">' + esc(wd.shortDay) + (active ? ' 🔥' : '') + '</div>';
      }).join('');

      root.innerHTML =
        // Hero Header
        '<section class="sp-hero">' +
        '  <div>' +
        '    <span class="hero-eyebrow">📅 CareerPath AI • Personal Study Planner</span>' +
        '    <h1 data-i18n="nav.planner">Smart Study Planner &amp; Focus Hub</h1>' +
        '    <p class="sp-hero-sub">Organize your syllabus chapters, set daily &amp; weekly goals, run 25-minute Pomodoro sprints, and track revisions.</p>' +
        '  </div>' +
        '  <div class="sp-hero-pills">' +
        '    <div class="sp-hero-stat"><strong>' + streak + ' 🔥</strong><span>Day Streak</span></div>' +
        '    <div class="sp-hero-stat"><strong>' + todayDone + '/' + todayTasks.length + '</strong><span>Today\'s Tasks</span></div>' +
        '    <div class="sp-hero-stat"><strong>' + pomoCount + '</strong><span>Pomodoros (' + focusMins + 'm)</span></div>' +
        '  </div>' +
        '</section>' +

        // Top KPI & Study Progress Bar Row
        '<div class="card">' +
        '  <div class="card-header">' +
        '    <div>' +
        '      <h2 class="card-title">📊 Study Progress &amp; Goals</h2>' +
        '      <p class="card-muted" style="margin:2px 0 0;">Overall completion: <strong>' + completedTasks.length + ' / ' + tasks.length + '</strong> tasks (' + overallPct + '%)</p>' +
        '    </div>' +
        '    <form id="sp-goals-form" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">' +
        '      <label style="font-size:0.8rem;font-weight:600;">Daily Goal: <input id="sp-daily-goal" type="number" min="1" max="30" class="form-control" style="width:68px;display:inline-block;min-height:34px;padding:4px 8px;" value="' + dailyGoalTasks + '"></label>' +
        '      <label style="font-size:0.8rem;font-weight:600;">Weekly Goal: <input id="sp-weekly-goal" type="number" min="1" max="150" class="form-control" style="width:74px;display:inline-block;min-height:34px;padding:4px 8px;" value="' + weeklyGoalTasks + '"></label>' +
        '      <button type="submit" class="btn btn-sm btn-secondary">Save Goals</button>' +
        '    </form>' +
        '  </div>' +
        '  <div class="progress-track" style="height:12px;"><div class="progress-fill success" style="width:' + overallPct + '%"></div></div>' +
        '  <div class="sp-goal-row">' +
        '    <div class="sp-goal-box">' +
        '      <div style="display:flex;justify-content:space-between;font-size:0.86rem;margin-bottom:6px;"><strong>Daily Study Goal</strong><span>' + todayDone + ' / ' + dailyGoalTasks + ' (' + dailyGoalPct + '%)</span></div>' +
        '      <div class="progress-track"><div class="progress-fill gold" style="width:' + dailyGoalPct + '%"></div></div>' +
        '    </div>' +
        '    <div class="sp-goal-box">' +
        '      <div style="display:flex;justify-content:space-between;font-size:0.86rem;margin-bottom:6px;"><strong>Weekly Study Goal</strong><span>' + weekDone + ' / ' + weeklyGoalTasks + ' (' + weeklyGoalPct + '%)</span></div>' +
        '      <div class="progress-track"><div class="progress-fill" style="width:' + weeklyGoalPct + '%"></div></div>' +
        '    </div>' +
        '  </div>' +
        '</div>' +

        // Main 2-Column Workspace + AI Study Schedule Generator
        '<section class="card" style="border-left:4px solid #6D3DF5;">' +
        '  <div class="card-header"><div><span class="badge badge-purple">🤖 AI Study Planner Generator</span><h2 class="card-title" style="margin-top:6px;">Generate Weekly Study &amp; Revision Timetable</h2></div><span class="card-muted" style="font-size:0.8rem;">Uses your real weak topics</span></div>' +
        '  <form id="sp-ai-plan-form" class="grid-4" style="margin-top:8px;">' +
        '    <div class="form-group"><label class="form-label" for="sp-ai-exam">Target Exam Date</label><input id="sp-ai-exam" type="date" class="form-control" value="' + esc(today) + '"></div>' +
        '    <div class="form-group"><label class="form-label" for="sp-ai-hrs">Daily Study Hours</label><select id="sp-ai-hrs" class="form-control"><option value="2">2 Hours/Day</option><option value="4" selected>4 Hours/Day</option><option value="6">6 Hours/Day</option></select></div>' +
        '    <div class="form-group"><label class="form-label" for="sp-ai-sub">Focus Subject</label><input id="sp-ai-sub" type="text" class="form-control" value="Science, Maths &amp; Polity"></div>' +
        '    <div class="form-group" style="justify-content:flex-end;"><button type="submit" class="btn btn-secondary">✨ Generate 5-Day Schedule</button></div>' +
        '  </form>' +
        '</section>' +

        // Main 2-Column Workspace
        '<div class="sp-layout">' +

        // LEFT COLUMN: Add/Edit Form + Daily/Completed/Pending Tasks List
        '  <div class="sp-col">' +
        '    <section class="card">' +
        '      <div class="card-header">' +
        '        <h2 class="card-title">' + (editingTask ? '✏️ Edit Study Task' : '➕ Add Study Task') + '</h2>' +
        (editingTask ? '<button type="button" class="btn btn-sm btn-outline" id="sp-cancel-edit">Cancel Edit</button>' : '') +
        '      </div>' +
        '      <form id="sp-task-form" class="form-grid">' +
        '        <div class="form-group full">' +
        '          <label class="form-label" for="sp-title">Study Task Title *</label>' +
        '          <input id="sp-title" class="form-control" required value="' + esc(editingTask ? editingTask.title : '') + '" placeholder="e.g. Revise Ohm\'s Law & solve 10 MCQs">' +
        '        </div>' +
        '        <div class="form-group">' +
        '          <label class="form-label" for="sp-class">Class (6–12)</label>' +
        '          <select id="sp-class" class="form-control">' +
        classes.map(function (c) {
          return '<option value="' + esc(c.id) + '" ' + (formClassId === c.id ? 'selected' : '') + '>' + esc(pick(c.name)) + '</option>';
        }).join('') +
        '          </select>' +
        '        </div>' +
        '        <div class="form-group">' +
        '          <label class="form-label" for="sp-subject">Subject</label>' +
        '          <select id="sp-subject" class="form-control">' +
        (formSubs.length
          ? formSubs.map(function (s) { return '<option value="' + esc(s.id) + '" ' + (formSubId === s.id ? 'selected' : '') + '>' + esc(pick(s.name)) + '</option>'; }).join('')
          : '<option value="">General Subject</option>') +
        '          </select>' +
        '        </div>' +
        '        <div class="form-group">' +
        '          <label class="form-label" for="sp-chapter">Chapter</label>' +
        '          <select id="sp-chapter" class="form-control">' +
        (formChaps.length
          ? formChaps.map(function (c) { return '<option value="' + esc(c.id) + '" ' + (formChapId === c.id ? 'selected' : '') + '>' + esc(pick(c.title)) + '</option>'; }).join('')
          : '<option value="">General Chapter</option>') +
        '          </select>' +
        '        </div>' +
        '        <div class="form-group">' +
        '          <label class="form-label" for="sp-topic">Topic</label>' +
        '          <select id="sp-topic" class="form-control">' +
        (formTopics.length
          ? formTopics.map(function (t) { return '<option value="' + esc(t.id) + '" ' + (formTopicId === t.id ? 'selected' : '') + '>' + esc(pick(t.title)) + '</option>'; }).join('')
          : '<option value="">General Topic</option>') +
        '          </select>' +
        '        </div>' +
        '        <div class="form-group">' +
        '          <label class="form-label" for="sp-date">Study Date *</label>' +
        '          <input id="sp-date" type="date" class="form-control" required value="' + esc(editingTask ? editingTask.date : today) + '">' +
        '        </div>' +
        '        <div class="form-group">' +
        '          <label class="form-label" for="sp-priority">Priority</label>' +
        '          <select id="sp-priority" class="form-control">' +
        ['High', 'Medium', 'Low'].map(function (pr) {
          var cur = editingTask ? editingTask.priority || 'Medium' : 'Medium';
          return '<option value="' + pr + '" ' + (cur === pr ? 'selected' : '') + '>' + pr + ' Priority</option>';
        }).join('') +
        '          </select>' +
        '        </div>' +
        '        <div class="form-group">' +
        '          <label class="form-label" for="sp-dur">Duration (mins)</label>' +
        '          <input id="sp-dur" type="number" min="10" max="240" class="form-control" value="' + esc(editingTask ? editingTask.durationMins || 30 : 30) + '">' +
        '        </div>' +
        '        <div class="form-group" style="justify-content:center;">' +
        '          <label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-size:0.88rem;font-weight:600;margin-top:18px;">' +
        '            <input type="checkbox" id="sp-is-rev" ' + (editingTask && editingTask.isRevision ? 'checked' : '') + '> Include in Revision Schedule' +
        '          </label>' +
        '        </div>' +
        '        <div class="form-group full">' +
        '          <button type="submit" class="btn btn-primary">' + (editingTask ? 'Update Study Task' : '+ Add Task to Planner') + '</button>' +
        '        </div>' +
        '      </form>' +
        '    </section>' +

        // Daily / Pending / Completed Tasks List
        '    <section class="card">' +
        '      <div class="card-header">' +
        '        <div>' +
        '          <h2 class="card-title">📋 Daily &amp; Scheduled Tasks</h2>' +
        '          <p class="card-muted" style="margin:2px 0 0;">Pending: ' + pendingTasks.length + ' • Completed: ' + completedTasks.length + '</p>' +
        '        </div>' +
        '        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">' +
        '          <input type="date" id="sp-filter-date" class="form-control" style="min-height:34px;padding:4px 8px;width:auto;" value="' + esc(selectedDateFilter) + '" aria-label="Filter by date">' +
        (selectedDateFilter ? '<button type="button" class="btn btn-sm btn-ghost" id="sp-clear-date">Clear Date</button>' : '') +
        '        </div>' +
        '      </div>' +
        '      <div class="tabs" style="margin-bottom:14px;">' +
        '        <button type="button" class="tab-btn ' + (activeFilter === 'all' ? 'active' : '') + '" data-sp-filt="all">All (' + tasks.length + ')</button>' +
        '        <button type="button" class="tab-btn ' + (activeFilter === 'today' ? 'active' : '') + '" data-sp-filt="today">Today (' + todayTasks.length + ')</button>' +
        '        <button type="button" class="tab-btn ' + (activeFilter === 'pending' ? 'active' : '') + '" data-sp-filt="pending">Pending (' + pendingTasks.length + ')</button>' +
        '        <button type="button" class="tab-btn ' + (activeFilter === 'completed' ? 'active' : '') + '" data-sp-filt="completed">Completed (' + completedTasks.length + ')</button>' +
        '      </div>' +
        '      <div class="sp-task-list">' +
        (visibleTasks.length
          ? visibleTasks.map(function (t) {
              var pr = t.priority || 'Medium';
              var prClass = pr === 'High' ? 'priority-high' : pr === 'Low' ? 'priority-low' : 'priority-medium';
              var prBadge = pr === 'High' ? 'badge-danger' : pr === 'Low' ? 'badge-info' : 'badge-warning';
              var isOverdue = !t.completed && t.date < today;
              return (
                '<article class="sp-task-item ' + prClass + (t.completed ? ' completed' : '') + '">' +
                '  <div class="sp-task-left">' +
                '    <input type="checkbox" class="sp-task-check" ' + (t.completed ? 'checked' : '') + ' data-sp-toggle="' + esc(t.id) + '" aria-label="Mark task completed">' +
                '    <div style="min-width:0;">' +
                '      <div class="sp-task-title">' + esc(t.title) + '</div>' +
                '      <div class="sp-task-meta">' +
                '        <span class="badge ' + prBadge + '">' + esc(pr) + '</span>' +
                (t.isRevision ? '<span class="badge badge-purple">Revision</span>' : '') +
                (isOverdue ? '<span class="badge badge-danger">Overdue</span>' : '') +
                '        <span>📅 ' + esc(t.date) + '</span>' +
                '        <span>⏱ ' + esc(t.durationMins || 30) + 'm</span>' +
                (t.classLabel ? '<span>🎓 ' + esc(t.classLabel) + '</span>' : '') +
                (t.subjectLabel ? '<span>📘 ' + esc(t.subjectLabel) + '</span>' : '') +
                (t.chapterLabel ? '<span>📖 ' + esc(t.chapterLabel) + '</span>' : '') +
                (t.topicLabel ? '<span>📌 ' + esc(t.topicLabel) + '</span>' : '') +
                '      </div>' +
                '    </div>' +
                '  </div>' +
                '  <div class="sp-task-actions">' +
                '    <button type="button" class="btn btn-sm btn-outline" data-sp-edit="' + esc(t.id) + '">Edit</button>' +
                '    <button type="button" class="btn btn-sm btn-danger" data-sp-del="' + esc(t.id) + '">Delete</button>' +
                '  </div>' +
                '</article>'
              );
            }).join('')
          : '<div class="empty-state"><h3>No Tasks in This View</h3><p>Use the Add Study Task form above to schedule your study session.</p></div>') +
        '      </div>' +
        '    </section>' +
        '  </div>' +

        // RIGHT COLUMN: Pomodoro Timer + Streak + Weekly Stats + Revision Schedule + Reminders
        '  <div class="sp-col">' +

        // 25-Minute Pomodoro Timer
        '    <section class="sp-pomodoro-card">' +
        '      <h3>⏱️ 25-Minute Pomodoro Timer</h3>' +
        '      <p style="font-size:0.8rem;opacity:0.84;margin:0;">Stay focused for 25 minutes, then take a 5-minute break.</p>' +
        '      <div class="sp-pomo-ring" id="sp-pomo-ring" style="--pomo-pct:' + pomoPct + '">' +
        '        <div class="sp-pomo-inner">' +
        '          <div class="sp-pomo-clock" id="sp-pomo-clock">' + formatClock(pomo.secondsLeft) + '</div>' +
        '          <div class="sp-pomo-mode">' + (pomo.mode === 'break' ? '5m Break' : '25m Focus') + '</div>' +
        '        </div>' +
        '      </div>' +
        '      <div class="sp-pomo-controls">' +
        '        <button type="button" class="btn btn-sm btn-gold" id="sp-pomo-toggle">' + (pomo.running ? '⏸ Pause' : '▶ Start') + '</button>' +
        '        <button type="button" class="btn btn-sm btn-outline" style="background:rgba(255,255,255,0.12);color:#fff;border-color:rgba(255,255,255,0.3);" id="sp-pomo-reset">↺ Reset</button>' +
        '        <button type="button" class="btn btn-sm btn-outline" style="background:rgba(255,255,255,0.12);color:#fff;border-color:rgba(255,255,255,0.3);" id="sp-pomo-switch">' + (pomo.mode === 'focus' ? '5m Break' : '25m Focus') + '</button>' +
        '        <button type="button" class="btn btn-sm btn-secondary" id="sp-pomo-complete">✓ Log Session</button>' +
        '      </div>' +
        '    </section>' +

        // Study Streak Counter
        '    <section class="card">' +
        '      <div class="card-header"><h3 class="card-title">🔥 Study Streak Counter</h3><span class="badge badge-gold">' + streak + ' Day(s)</span></div>' +
        '      <p class="card-muted" style="margin-bottom:10px;">Active days this week (updated automatically when you complete tasks or Pomodoro sessions).</p>' +
        '      <div class="streak-strip">' + streakStripHtml + '</div>' +
        '    </section>' +

        // Weekly Study Statistics
        '    <section class="card">' +
        '      <div class="card-header"><h3 class="card-title">📈 Weekly Study Statistics</h3><span class="badge badge-purple">' + weekDone + '/' + weekTasks.length + ' Done</span></div>' +
        '      <div class="sp-week-bars">' + weekBarsHtml + '</div>' +
        '      <div style="display:flex;justify-content:space-between;font-size:0.8rem;color:var(--cp-text-500);margin-top:10px;padding-top:8px;border-top:1px solid var(--cp-border);">' +
        '        <span>Focus Sessions: <strong>' + pomoCount + '</strong></span>' +
        '        <span>Total Focus: <strong>' + focusMins + ' mins</strong></span>' +
        '      </div>' +
        '    </section>' +

        // Upcoming Study Reminders
        '    <section class="card">' +
        '      <div class="card-header"><h3 class="card-title">🔔 Upcoming Study Reminders</h3><span class="badge badge-navy">' + upcomingReminders.length + ' Due</span></div>' +
        '      <div class="sp-mini-list">' +
        (upcomingReminders.length
          ? upcomingReminders.map(function (r) {
              var badge = r.date < today ? 'badge-danger' : r.date === today ? 'badge-gold' : 'badge-info';
              var lbl = r.date < today ? 'Overdue' : r.date === today ? 'Today' : r.date.slice(5);
              return '<div class="sp-mini-row"><span style="font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + esc(r.title) + '</span><span class="badge ' + badge + '">' + esc(lbl) + '</span></div>';
            }).join('')
          : '<p class="card-muted" style="margin:0;">No upcoming reminders for the next 3 days.</p>') +
        '      </div>' +
        '      <p class="card-muted" style="font-size:0.75rem;margin:8px 0 0;">In-app reminders only while CareerPath AI is open.</p>' +
        '    </section>' +

        // Revision Schedule
        '    <section class="card">' +
        '      <div class="card-header"><h3 class="card-title">🧠 Revision Schedule</h3><span class="badge badge-purple">' + revisionTasks.length + ' Slots</span></div>' +
        '      <div class="sp-mini-list">' +
        (revisionTasks.length
          ? revisionTasks.slice(0, 4).map(function (rv) {
              return (
                '<div class="sp-mini-row">' +
                '  <div><strong>' + esc(rv.title) + '</strong><div class="card-muted" style="font-size:0.75rem;">' + esc(rv.date) + ' • ' + (rv.completed ? 'Completed' : 'Pending') + '</div></div>' +
                '  <button type="button" class="btn btn-sm ' + (rv.completed ? 'btn-success' : 'btn-outline') + '" data-sp-toggle="' + esc(rv.id) + '">' + (rv.completed ? '✓' : 'Done') + '</button>' +
                '</div>'
              );
            }).join('')
          : '<p class="card-muted" style="margin:0;">Check "Include in Revision Schedule" when adding a task, or schedule a quick revision below.</p>') +
        '      </div>' +
        '      <button type="button" class="btn btn-sm btn-secondary" id="sp-quick-rev-btn" style="margin-top:10px;width:100%;">+ Quick Schedule Today\'s Revision</button>' +
        '    </section>' +

        '  </div>' +
        '</div>';

      // Cascading Class -> Subject -> Chapter -> Topic dropdown listeners
      var clsSel = global.document.getElementById('sp-class');
      var subSel = global.document.getElementById('sp-subject');
      var chSel = global.document.getElementById('sp-chapter');
      var tpSel = global.document.getElementById('sp-topic');

      function refreshSubjects() {
        var cid = clsSel.value;
        var list = subjects.filter(function (s) { return s.classId === cid; });
        subSel.innerHTML = list.length
          ? list.map(function (s) { return '<option value="' + esc(s.id) + '">' + esc(pick(s.name)) + '</option>'; }).join('')
          : '<option value="">General Subject</option>';
        refreshChapters();
      }

      function refreshChapters() {
        var sid = subSel.value;
        var cid = clsSel.value;
        var list = chapters.filter(function (c) { return c.subjectId === sid; });
        if (!list.length) list = chapters.filter(function (c) { return c.classId === cid; });
        chSel.innerHTML = list.length
          ? list.map(function (c) { return '<option value="' + esc(c.id) + '">' + esc(pick(c.title)) + '</option>'; }).join('')
          : '<option value="">General Chapter</option>';
        refreshTopics();
      }

      function refreshTopics() {
        var chid = chSel.value;
        var list = topics.filter(function (t) { return t.chapterId === chid; });
        tpSel.innerHTML = list.length
          ? list.map(function (t) { return '<option value="' + esc(t.id) + '">' + esc(pick(t.title)) + '</option>'; }).join('')
          : '<option value="">General Topic</option>';
      }

      clsSel.addEventListener('change', refreshSubjects);
      subSel.addEventListener('change', refreshChapters);
      chSel.addEventListener('change', refreshTopics);

      // Goals Form
      global.document.getElementById('sp-goals-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var a = CP.storage.getActivity();
        a.dailyTaskGoal = Math.max(1, Number(global.document.getElementById('sp-daily-goal').value || 4));
        a.weeklyTaskGoal = Math.max(1, Number(global.document.getElementById('sp-weekly-goal').value || 20));
        CP.storage.saveActivity(a);
        CP.ui.toast('Daily & Weekly study goals updated!', 'success');
        render();
      });

      // Add / Edit Task Form
      global.document.getElementById('sp-task-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var title = global.document.getElementById('sp-title').value.trim();
        if (!title) return;

        var cid = clsSel.value;
        var sid = subSel.value;
        var chid = chSel.value;
        var tid = tpSel.value;

        var clsObj = classes.find(function (c) { return c.id === cid; });
        var subObj = subjects.find(function (s) { return s.id === sid; });
        var chObj = chapters.find(function (c) { return c.id === chid; });
        var tpObj = topics.find(function (t) { return t.id === tid; });

        var payload = {
          id: editingId || 'task-' + Date.now(),
          title: title,
          classId: cid,
          classLabel: clsObj ? pick(clsObj.name) : cid,
          subjectId: sid,
          subjectLabel: subObj ? pick(subObj.name) : '',
          chapterId: chid,
          chapterLabel: chObj ? pick(chObj.title) : '',
          topicId: tid,
          topicLabel: tpObj ? pick(tpObj.title) : '',
          date: global.document.getElementById('sp-date').value || today,
          priority: global.document.getElementById('sp-priority').value,
          durationMins: Number(global.document.getElementById('sp-dur').value || 30),
          isRevision: global.document.getElementById('sp-is-rev').checked,
          completed: editingTask ? Boolean(editingTask.completed) : false
        };

        var a = CP.storage.getActivity();
        if (editingId) {
          a.plannerTasks = a.plannerTasks.map(function (t) { return t.id === editingId ? payload : t; });
          editingId = null;
          CP.ui.toast('Study task updated.', 'success');
        } else {
          a.plannerTasks.unshift(payload);
          CP.ui.toast('Study task added!', 'success');
        }
        CP.storage.saveActivity(a);
        CP.storage.logActivity('planner', 'Study Planner: ' + payload.title);
        render();
      });

      var cancelEditBtn = global.document.getElementById('sp-cancel-edit');
      if (cancelEditBtn) {
        cancelEditBtn.addEventListener('click', function () { editingId = null; render(); });
      }

      // Filter tabs & date filter
      root.querySelectorAll('[data-sp-filt]').forEach(function (b) {
        b.addEventListener('click', function () { activeFilter = b.getAttribute('data-sp-filt'); render(); });
      });

      global.document.getElementById('sp-filter-date').addEventListener('change', function (e) {
        selectedDateFilter = e.target.value;
        render();
      });

      var clrDateBtn = global.document.getElementById('sp-clear-date');
      if (clrDateBtn) clrDateBtn.addEventListener('click', function () { selectedDateFilter = ''; render(); });

      // Task toggle / edit / delete
      root.querySelectorAll('[data-sp-toggle]').forEach(function (el) {
        var handler = function () {
          var id = el.getAttribute('data-sp-toggle');
          var a = CP.storage.getActivity();
          var becameDone = false;
          a.plannerTasks = a.plannerTasks.map(function (t) {
            if (t.id === id) {
              t.completed = el.type === 'checkbox' ? el.checked : !t.completed;
              becameDone = t.completed;
            }
            return t;
          });
          CP.storage.saveActivity(a);
          if (becameDone) CP.storage.logActivity('planner', 'Completed scheduled study task');
          render();
        };
        el.addEventListener(el.type === 'checkbox' ? 'change' : 'click', handler);
      });

      root.querySelectorAll('[data-sp-edit]').forEach(function (b) {
        b.addEventListener('click', function () {
          editingId = b.getAttribute('data-sp-edit');
          render();
          global.scrollTo({ top: 0, behavior: 'smooth' });
        });
      });

      root.querySelectorAll('[data-sp-del]').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = b.getAttribute('data-sp-del');
          var a = CP.storage.getActivity();
          a.plannerTasks = a.plannerTasks.filter(function (t) { return t.id !== id; });
          if (editingId === id) editingId = null;
          CP.storage.saveActivity(a);
          CP.ui.toast('Task deleted.', 'info');
          render();
        });
      });

      // Pomodoro Timer Bindings
      global.document.getElementById('sp-pomo-toggle').addEventListener('click', function () {
        if (pomo.running) {
          stopPomo();
          render();
          return;
        }
        pomo.running = true;
        pomo.timerId = setInterval(function () {
          pomo.secondsLeft--;
          updatePomoVisual();
          if (pomo.secondsLeft <= 0) {
            stopPomo();
            if (pomo.mode === 'focus') {
              var a = CP.storage.getActivity();
              a.pomodoroSessions = (a.pomodoroSessions || 0) + 1;
              a.focusMinutes = (a.focusMinutes || 0) + 25;
              CP.storage.saveActivity(a);
              CP.storage.logActivity('focus', 'Completed 25m Pomodoro session');
              CP.ui.toast('25-minute Pomodoro completed! Logged to your stats.', 'success');
            } else {
              CP.ui.toast('5-minute break complete! Ready to focus.', 'info');
            }
            pomo.secondsLeft = pomo.totalSec;
            render();
          }
        }, 1000);
        render();
      });

      global.document.getElementById('sp-pomo-reset').addEventListener('click', function () {
        stopPomo();
        pomo.secondsLeft = pomo.totalSec;
        render();
      });

      global.document.getElementById('sp-pomo-switch').addEventListener('click', function () {
        stopPomo();
        pomo.mode = pomo.mode === 'focus' ? 'break' : 'focus';
        pomo.totalSec = pomo.mode === 'focus' ? 25 * 60 : 5 * 60;
        pomo.secondsLeft = pomo.totalSec;
        render();
      });

      global.document.getElementById('sp-pomo-complete').addEventListener('click', function () {
        stopPomo();
        var a = CP.storage.getActivity();
        a.pomodoroSessions = (a.pomodoroSessions || 0) + 1;
        a.focusMinutes = (a.focusMinutes || 0) + 25;
        CP.storage.saveActivity(a);
        CP.storage.logActivity('focus', 'Logged 25m Pomodoro focus session');
        CP.ui.toast('Logged +25m Pomodoro focus session!', 'success');
        pomo.secondsLeft = pomo.totalSec;
        render();
      });

      var aiPlanForm = global.document.getElementById('sp-ai-plan-form');
      if (aiPlanForm) {
        aiPlanForm.addEventListener('submit', function (e) {
          e.preventDefault();
          var hrs = Number(global.document.getElementById('sp-ai-hrs').value || 4);
          var subj = global.document.getElementById('sp-ai-sub').value.trim() || 'Core Syllabus';
          var a = CP.storage.getActivity();
          var minsPerTask = Math.min(90, Math.round((hrs * 60) / 2));
          for (var d = 0; d < 5; d++) {
            var dt = new Date(Date.now() + d * 86400000).toISOString().slice(0, 10);
            a.plannerTasks.unshift({
              id: 'task-ai-' + Date.now() + '-' + d,
              title: (d % 2 === 0 ? 'AI Plan Deep Study: ' : 'AI Weak-Topic Revision: ') + subj,
              classId: 'class-10',
              classLabel: 'AI Plan',
              subjectId: '',
              subjectLabel: subj,
              chapterId: '',
              chapterLabel: '',
              topicId: '',
              topicLabel: '',
              date: dt,
              priority: d < 2 ? 'High' : 'Medium',
              durationMins: minsPerTask,
              isRevision: d % 2 !== 0,
              completed: false
            });
          }
          CP.storage.saveActivity(a);
          CP.storage.logActivity('planner', 'Generated 5-day AI study plan for ' + subj);
          CP.ui.toast('Added 5 structured study & revision sessions to your Planner!', 'success');
          render();
        });
      }

      // Quick Schedule Revision Button
      global.document.getElementById('sp-quick-rev-btn').addEventListener('click', function () {
        var weak = CP.data.getTopics()[0];
        var a = CP.storage.getActivity();
        a.plannerTasks.unshift({
          id: 'task-rev-' + Date.now(),
          title: 'Revision: ' + (weak ? pick(weak.title) : 'Core Key Concepts'),
          classId: weak ? weak.classId : 'class-10',
          classLabel: weak ? weak.classId.replace('class-', 'Class ') : 'Class 10',
          subjectId: weak ? weak.subjectId : '',
          subjectLabel: 'Revision',
          chapterId: weak ? weak.chapterId : '',
          chapterLabel: '',
          topicId: weak ? weak.id : '',
          topicLabel: weak ? pick(weak.title) : '',
          date: today,
          priority: 'High',
          durationMins: 25,
          isRevision: true,
          completed: false
        });
        CP.storage.saveActivity(a);
        CP.storage.logActivity('planner', 'Scheduled quick revision session');
        CP.ui.toast('Revision session added for today!', 'success');
        render();
      });
    }

    render();
    global.addEventListener('cp:language-changed', render);
  }

  CP.planner = {
    initPlannerPage: initPlannerPage
  };
})(window);
