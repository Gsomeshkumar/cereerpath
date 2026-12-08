/* CareerPath AI - Complete Student Development Dashboard (100% Real Recorded Demo Activity) */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});

  function getWeakTopics(act) {
    var topics = CP.data.getTopics();
    var stats = {};
    (act.attempts || []).forEach(function (a) {
      if (!a.topicId) return;
      if (!stats[a.topicId]) stats[a.topicId] = { total: 0, correct: 0 };
      stats[a.topicId].total++;
      if (a.isCorrect) stats[a.topicId].correct++;
    });

    var weak = [];
    Object.keys(stats).forEach(function (tid) {
      var st = stats[tid];
      var acc = Math.round((st.correct / st.total) * 100);
      if (acc < 70) {
        var tp = topics.find(function (t) { return t.id === tid; });
        weak.push({
          topicId: tid,
          title: tp ? CP.lang.pick(tp.title) : tid,
          accuracy: acc,
          attempts: st.total
        });
      }
    });
    weak.sort(function (a, b) { return a.accuracy - b.accuracy; });
    return weak;
  }

  var TRACK_PRESETS = {
    'School Student': {
      title: 'School Education (Classes 1-12) Track',
      subtitle: 'NCERT & State SCERT Chapter Books, Concept Practice, & Study Habits',
      badge: 'School Focus',
      cards: [
        { icon: '📚', title: 'Classes 1-12 Textbooks', desc: 'Browse official NCERT, AP SCERT & TS SCERT chapter books.', href: 'syllabus/index.html#sy-books-section', btn: 'Open Books' },
        { icon: '🎯', title: 'Chapter Practice MCQs', desc: 'Build fundamentals subject by subject in English & Telugu.', href: 'pages/practice.html', btn: 'Start Practice' },
        { icon: '📅', title: 'Daily Study Planner', desc: 'Track school homework, revision blocks & focus minutes.', href: 'pages/study-planner.html', btn: 'Open Planner' }
      ]
    },
    'Intermediate Student': {
      title: 'Intermediate (MPC / BiPC / CEC) Track',
      subtitle: 'Board Exams + JEE / NEET / EAMCET Foundation Practice',
      badge: 'Intermediate Focus',
      cards: [
        { icon: '🗂️', title: 'EAMCET / JEE / NEET Bank', desc: 'Drill Physics, Chemistry, Maths & Biology conceptual questions.', href: 'pages/question-bank.html', btn: 'Open Bank' },
        { icon: '📚', title: 'All India Class 11-12 Books', desc: 'Complete chapter viewer for Higher Secondary subjects.', href: 'syllabus/index.html#sy-books-section', btn: 'Browse Books' },
        { icon: '⏱️', title: 'Timed Mock Tests', desc: 'Benchmark accuracy and speed under real exam timers.', href: 'pages/mock-test.html', btn: 'Take Mock' }
      ]
    },
    'Diploma Student': {
      title: 'Diploma & Polytechnic Technical Track',
      subtitle: 'Core Engineering Trades, Quantitative Aptitude & Placements',
      badge: 'Diploma Track',
      cards: [
        { icon: '🧭', title: 'All India Technical Syllabus', desc: 'Explore Diploma & ITI trade-aligned curriculum units.', href: 'syllabus/diploma.html', btn: 'View Syllabus' },
        { icon: '💻', title: 'Coding & Tech Skills Lab', desc: 'Practice algorithmic logic, JS/Python basics & projects.', href: 'pages/coding-skills.html', btn: 'Open Lab' },
        { icon: '🎙️', title: 'Mock Interviews', desc: 'Prepare technical and HR interview rubric answers.', href: 'pages/mock-interview.html', btn: 'Practice Interview' }
      ]
    },
    'ITI Student': {
      title: 'ITI Skilled Trades & Employability Track',
      subtitle: 'Trade Theory, Workshop Calculations & Apprenticeship Prep',
      badge: 'ITI Focus',
      cards: [
        { icon: '🧭', title: 'All India ITI Syllabus', desc: 'Inspect verified ITI & Vocational education tracks.', href: 'syllabus/diploma.html', btn: 'Open Syllabus' },
        { icon: '🎯', title: 'Trade & Aptitude Practice', desc: 'Test technical reasoning and numeracy concepts.', href: 'pages/practice.html', btn: 'Practice Now' },
        { icon: '📢', title: 'Apprenticeship & Job Alerts', desc: 'Check PSU, Railway and technical trade openings.', href: 'pages/job-notifications.html', btn: 'View Alerts' }
      ]
    },
    'Degree Student': {
      title: 'Undergraduate Degree & Career Readiness Track',
      subtitle: 'Core Subjects, Coding Lab, English Communication & Placements',
      badge: 'Degree UG Track',
      cards: [
        { icon: '💻', title: 'Coding & Tech Skills Lab', desc: 'Complete DSA & problem-solving challenges.', href: 'pages/coding-skills.html', btn: 'Open Coding Lab' },
        { icon: '📄', title: 'AI Resume & Career Hub', desc: 'Tailor your placement resume & portfolio drafts.', href: 'ai/resume-builder.html', btn: 'Build Resume' },
        { icon: '🎙️', title: 'Mock Interviews & Comm', desc: 'Sharpen spoken English & structured interview responses.', href: 'pages/mock-interview.html', btn: 'Start Mock' }
      ]
    },
    'Postgraduate Student': {
      title: 'Postgraduate & Higher Entrance Track',
      subtitle: 'GATE / NET / SET Syllabus, Deep Revision & AI Research Aid',
      badge: 'PG Focus',
      cards: [
        { icon: '🤖', title: 'AI Study & Syllabus Assistant', desc: 'Synthesize complex papers & clear subject doubts.', href: 'ai/study-assistant.html', btn: 'Ask AI Tutor' },
        { icon: '📑', title: 'Exam-wise Syllabus Hub', desc: 'Track GATE, NET, SET and PG entrance milestones.', href: 'pages/exam-syllabus.html', btn: 'Open Syllabus' },
        { icon: '🔁', title: 'Smart Mistake Revision', desc: 'Resolve tricky concepts from prior mock attempts.', href: 'pages/revision.html', btn: 'Revise Now' }
      ]
    },
    'PhD / Research Student': {
      title: 'Doctoral & Academic Research Track',
      subtitle: 'Research Methodology, Literature Synthesis & Teaching Prep',
      badge: 'Research Track',
      cards: [
        { icon: '🤖', title: 'AI Study & Research Companion', desc: 'Brainstorm hypotheses, outlines, and concept summaries.', href: 'ai/study-assistant.html', btn: 'Open AI Chat' },
        { icon: '🧭', title: 'PhD & Higher Research Syllabus', desc: 'Inspect UGC-NET & Doctoral methodology categories.', href: 'syllabus/research.html', btn: 'View Track' },
        { icon: '📝', title: 'AI Question Generator', desc: 'Generate custom seminar and viva quiz questions.', href: 'ai/question-generator.html', btn: 'Generate Quiz' }
      ]
    },
    'Competitive Exam Aspirant': {
      title: 'Competitive Examinations Mission Track',
      subtitle: 'UPSC / APPSC / TSPSC / SSC / Banking Current Affairs & Mocks',
      badge: 'Exam Aspirant',
      cards: [
        { icon: '🗞️', title: 'Daily Current Affairs', desc: 'Stay sharp on national, state & economy headlines.', href: 'pages/daily-newspaper.html', btn: 'Read Today' },
        { icon: '⏱️', title: 'Full-Length Mock Exams', desc: 'Simulate timed Prelims & Tier-I/II exam conditions.', href: 'pages/mock-test.html', btn: 'Start Test' },
        { icon: '📑', title: 'Exam Syllabus Tracker', desc: 'Track topic completion for your target civil/SSC exam.', href: 'pages/exam-syllabus.html', btn: 'Track Progress' }
      ]
    }
  };

  function getSessionTrackConfig(user) {
    var level = user && user.educationLevel ? user.educationLevel : 'Other';
    if (TRACK_PRESETS[level]) return TRACK_PRESETS[level];
    return {
      title: 'All India Unified Learning Track',
      subtitle: 'Explore Textbooks, Practice Sets, AI Tutor & Career Roadmaps',
      badge: 'General Track',
      cards: [
        { icon: '🧭', title: 'All India Syllabus Library', desc: 'Browse School, Intermediate, Degree & Exam syllabi.', href: 'syllabus/index.html', btn: 'Explore Library' },
        { icon: '🗂️', title: 'Bilingual Question Bank', desc: 'Practice across 54 subjects in English & Telugu.', href: 'pages/question-bank.html', btn: 'Open Bank' },
        { icon: '🧠', title: 'AI Career & What Next?', desc: 'Map out your next academic or career milestone.', href: 'ai/career-advisor.html', btn: 'Explore Paths' }
      ]
    };
  }

  function initDashboard() {
    var root = global.document.getElementById('dashboard-root');
    if (!root) return;
    var activeTab = 'overview';
    var dashSylClass = 'class-10';
    var dashSylSub = '';
    var ROLE_SWITCH_PRESETS = [
      { label: 'School (1-12)', educationLevel: 'School Student', currentClass: 'Class 10', targetExam: 'CBSE & State SCERT Boards', fullName: 'Riya Sharma (School)' },
      { label: 'Intermediate', educationLevel: 'Intermediate Student', currentClass: 'Class 12 MPC', targetExam: 'EAMCET / JEE / NEET', fullName: 'Karthik Rao (Inter)' },
      { label: 'Degree & Jobs', educationLevel: 'Degree Student', currentClass: 'B.Tech Final Year', targetExam: 'Software & Placements', fullName: 'Ananya Verma (Degree)' },
      { label: 'Competitive Exams', educationLevel: 'Competitive Exam Aspirant', currentClass: 'Graduate Aspirant', targetExam: 'UPSC / APPSC / SSC', fullName: 'Vikram Nair (Aspirant)' }
    ];

    function render() {
      var user = CP.auth.getCurrentUser();
      var sess = CP.storage.getActiveSession ? CP.storage.getActiveSession() : null;
      var sessScope = CP.storage.getActiveSessionScope ? CP.storage.getActiveSessionScope() : 'guest';
      var track = getSessionTrackConfig(user);
      var act = CP.storage.getActivity();
      var esc = CP.storage.escapeHtml;
      var pick = CP.lang.pick;
      var cov = CP.coverage.getCoverageSummary();

      var totalAttempts = act.attempts.length;
      var correctAttempts = act.attempts.filter(function (a) { return a.isCorrect; }).length;
      var incorrectAttempts = totalAttempts - correctAttempts;
      var accuracy = totalAttempts > 0 ? Math.round((correctAttempts / totalAttempts) * 100) : 0;
      var streak = CP.storage.computeStreak(act.activeDates);

      var todayStr = CP.storage.todayStr();
      var todayAttempts = act.attempts.filter(function (a) { return (a.at || '').slice(0, 10) === todayStr; }).length;
      var goal = act.dailyGoal || 15;
      var goalPct = Math.min(100, Math.round((todayAttempts / goal) * 100));

      // Holistic Student Development Metrics (all from real recorded activity)
      var syllabusPct = cov.totalTopics ? Math.round((act.completedTopics.length / cov.totalTopics) * 100) : 0;
      var mockAvg = act.mockResults.length
        ? Math.round(act.mockResults.reduce(function (s, m) { return s + m.accuracy; }, 0) / act.mockResults.length)
        : 0;
      var examMocks = act.mockResults.filter(function (m) { return Boolean(m.examId); }).length;

      var interviews = act.interviews || [];
      var interviewAvg = interviews.length
        ? Math.round(interviews.reduce(function (s, i) { return s + i.scorePct; }, 0) / interviews.length)
        : 0;

      var commDone = (act.commCompleted || []).length;
      var commPct = Math.round((commDone / 12) * 100);
      var codingDone = (act.codingCompleted || []).length;
      var codingPct = Math.round((codingDone / 11) * 100);

      var tasks = act.plannerTasks || [];
      var tasksDone = tasks.filter(function (t) { return t.completed; }).length;
      var timetablePct = tasks.length ? Math.round((tasksDone / tasks.length) * 100) : 0;

      var mistakesTotal = Object.keys(act.mistakes || {}).length;
      var mistakesResolved = Object.keys(act.mistakes || {}).filter(function (id) { return act.mistakes[id].resolved; }).length;
      var revisionPct = mistakesTotal ? Math.round((mistakesResolved / mistakesTotal) * 100) : 0;

      var notesCount = (act.notes || []).length + (act.flashcards || []).length;
      var careerScoreParts = (act.resumeDraft ? 1 : 0) + (act.portfolioItems || []).length + (act.careerApplications || []).length;

      var newsData = CP.newspaper ? CP.newspaper.getCachedData() : { articles: [] };
      var newsTotal = (newsData.articles || []).length;
      var savedNewsCount = (act.savedNews || []).length;

      var jobsData = CP.jobs ? CP.jobs.getCachedData() : { jobs: [] };
      var jobsTotal = (jobsData.jobs || []).length;
      var openJobsCount = (jobsData.jobs || []).filter(function (j) { return j.status === 'Open'; }).length;
      var savedJobsCount = (act.savedJobs || []).length;

      var sylProgress = CP.syllabus ? CP.syllabus.getOverallProgress() : { total: 0, completed: 0, pct: 0 };
      var recentExams = (act.recentViewedExams || []).slice(0, 3);
      var recentSylBm = (act.savedSyllabusTopics || []).slice(-3);

      var subjects = CP.data.getSubjects();
      var subjectRows = '';
      var subGroups = {};
      act.attempts.forEach(function (a) {
        if (!a.subjectId) return;
        if (!subGroups[a.subjectId]) subGroups[a.subjectId] = { total: 0, correct: 0 };
        subGroups[a.subjectId].total++;
        if (a.isCorrect) subGroups[a.subjectId].correct++;
      });

      Object.keys(subGroups).slice(0, 6).forEach(function (sid) {
        var sub = subjects.find(function (s) { return s.id === sid; });
        var st = subGroups[sid];
        var pct = Math.round((st.correct / st.total) * 100);
        subjectRows +=
          '<div class="bar-row">' +
          '  <span class="bar-row-label">' + esc(sub ? pick(sub.name) + ' (' + sub.classId.replace('class-', 'C') + ')' : sid) + '</span>' +
          '  <div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
          '  <span class="bar-row-val">' + pct + '%</span>' +
          '</div>';
      });

      var weakTopics = getWeakTopics(act);
      var weakHtml = weakTopics.length
        ? weakTopics.slice(0, 5).map(function (w) {
            return (
              '<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--cp-border);">' +
              '  <div><strong>' + esc(w.title) + '</strong><div class="card-muted">' + w.attempts + ' attempt(s)</div></div>' +
              '  <div style="display:flex;gap:8px;align-items:center;">' +
              '    <span class="badge badge-danger">' + w.accuracy + '%</span>' +
              '    <a class="btn btn-sm btn-outline" href="' + CP.router.url('pages/practice.html', { topicId: w.topicId }) + '">Revise</a>' +
              '  </div>' +
              '</div>'
            );
          }).join('')
        : '<p class="card-muted">No weak topics recorded yet. Practice MCQs to generate real accuracy insights.</p>';

      var mockHtml = act.mockResults.length
        ? act.mockResults.slice(0, 4).map(function (m) {
            return (
              '<tr>' +
              '  <td>' + esc(m.title) + '</td>' +
              '  <td>' + m.score + '/' + m.maxScore + '</td>' +
              '  <td><span class="badge badge-purple">' + m.accuracy + '%</span></td>' +
              '  <td><a class="btn btn-sm btn-ghost" href="' + CP.router.url('pages/test-result.html', { id: m.id }) + '">Review</a></td>' +
              '</tr>'
            );
          }).join('')
        : '<tr><td colspan="4" class="card-muted">No mock tests completed yet.</td></tr>';

      var recentHtml = act.recentLog.length
        ? act.recentLog.slice(0, 7).map(function (item) {
            return (
              '<li class="activity-item">' +
              '  <span class="activity-dot"></span>' +
              '  <div>' +
              '    <div style="font-size:0.88rem;font-weight:600;">' + esc(item.label) + '</div>' +
              '    <div class="card-muted" style="font-size:0.76rem;">' + esc(new Date(item.at).toLocaleString()) + '</div>' +
              '  </div>' +
              '</li>'
            );
          }).join('')
        : '<li class="card-muted">No activity yet. Start practicing, scheduling, or building your career profile!</li>';

      var trackCardsHtml = track.cards.map(function (c) {
        return (
          '<div class="card" style="display:flex;flex-direction:column;justify-content:space-between;gap:10px;border-top:3px solid var(--cp-purple-600);">' +
          '  <div>' +
          '    <div style="font-size:1.35rem;margin-bottom:4px;">' + c.icon + '</div>' +
          '    <h4 style="margin:0 0 4px;font-size:0.98rem;">' + esc(c.title) + '</h4>' +
          '    <p class="card-muted" style="margin:0;font-size:0.84rem;">' + esc(c.desc) + '</p>' +
          '  </div>' +
          '  <div><a class="btn btn-sm btn-outline" href="' + CP.router.url(c.href) + '">' + esc(c.btn) + ' →</a></div>' +
          '</div>'
        );
      }).join('');

      var sessTypeLabel = sess ? (sess.remember ? 'Remembered (LocalStorage)' : 'Tab Session (SessionStorage)') : 'Guest Mode';
      var sessLoginTime = sess && sess.loginAt ? new Date(sess.loginAt).toLocaleString() : 'Active Guest';

      var tabButtons = [
        { id: 'overview', label: '🎯 Session Focus & KPIs' },
        { id: 'performance', label: '📊 Performance & Mocks' },
        { id: 'updates', label: '🗞️ Daily News, AI & Log' }
      ].map(function (t) {
        var active = activeTab === t.id;
        return '<button type="button" class="btn btn-sm ' + (active ? 'btn-primary' : 'btn-outline') + '" data-dash-tab="' + t.id + '">' + t.label + '</button>';
      }).join('');

      var allClasses = CP.data && CP.data.getClasses ? CP.data.getClasses() : [];
      if (allClasses.length && !allClasses.some(function (c) { return c.id === dashSylClass; })) {
        dashSylClass = allClasses[0].id;
      }
      var clsSubjects = CP.data && CP.data.getSubjects ? CP.data.getSubjects(dashSylClass) : [];
      if (!dashSylSub || !clsSubjects.some(function (s) { return s.id === dashSylSub; })) {
        dashSylSub = clsSubjects.length ? clsSubjects[0].id : '';
      }
      var subTopics = CP.data && CP.data.getTopics && dashSylSub
        ? CP.data.getTopics({ classId: dashSylClass, subjectId: dashSylSub })
        : [];
      var allQs = CP.data && CP.data.getQuestions ? CP.data.getQuestions({ publishedOnly: true }) : [];

      var dashSyllabusHtml =
        '<div class="card">' +
        '  <div class="card-header" style="flex-wrap:wrap;gap:10px;">' +
        '    <div>' +
        '      <h3 class="card-title">📑 All India Syllabus Explorer (Classes 1–12 &amp; Higher Education)</h3>' +
        '      <p class="card-muted" style="margin:2px 0 0;font-size:0.84rem;">Pick any Class &amp; Subject below to view topics, mark units complete, or launch bilingual practice MCQs.</p>' +
        '    </div>' +
        '    <a class="btn btn-sm btn-primary" href="' + CP.router.url('syllabus/index.html') + '">Open Full All India Syllabus →</a>' +
        '  </div>' +
        '  <div style="display:flex;gap:6px;flex-wrap:wrap;margin:10px 0;">' +
        [
          { lbl: 'Classes 1–12 Books', href: 'syllabus/index.html#sy-books-section' },
          { lbl: 'Intermediate', href: 'syllabus/intermediate.html' },
          { lbl: 'Diploma & ITI', href: 'syllabus/diploma.html' },
          { lbl: 'Degree', href: 'syllabus/degree.html' },
          { lbl: 'Professional', href: 'syllabus/professional.html' },
          { lbl: 'Postgraduate', href: 'syllabus/postgraduate.html' },
          { lbl: 'PhD Research', href: 'syllabus/research.html' },
          { lbl: 'Competitive Exams', href: 'syllabus/competitive-exams.html' }
        ].map(function (st) {
          return '<a class="btn btn-sm btn-outline" href="' + CP.router.url(st.href) + '">' + esc(st.lbl) + '</a>';
        }).join('') +
        '  </div>' +
        '  <div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0;">' +
        allClasses.map(function (c) {
          return '<button type="button" class="btn btn-sm ' + (c.id === dashSylClass ? 'btn-primary' : 'btn-outline') + '" data-dsyl-cls="' + esc(c.id) + '">' + esc(pick(c.name)) + '</button>';
        }).join('') +
        '  </div>' +
        '  <div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 12px;">' +
        clsSubjects.map(function (s) {
          return '<button type="button" class="btn btn-sm ' + (s.id === dashSylSub ? 'btn-secondary' : 'btn-ghost') + '" data-dsyl-sub="' + esc(s.id) + '">' + esc(pick(s.name)) + '</button>';
        }).join('') +
        '  </div>' +
        (subTopics.length
          ? '<div class="grid-2">' +
            subTopics.map(function (tp) {
              var isDone = (act.completedTopics || []).indexOf(tp.id) !== -1;
              var qCount = allQs.filter(function (q) { return q.topicId === tp.id; }).length;
              return (
                '<div class="mini-stat-box" style="flex-direction:column;align-items:flex-start;gap:8px;">' +
                '  <div style="display:flex;justify-content:space-between;align-items:center;width:100%;gap:8px;">' +
                '    <strong>' + esc(pick(tp.title)) + '</strong>' +
                '    <span class="badge ' + (isDone ? 'badge-success' : 'badge-info') + '">' + (isDone ? '✓ Done' : qCount + ' MCQs') + '</span>' +
                '  </div>' +
                '  <p class="card-muted" style="margin:0;font-size:0.82rem;">' + esc(pick(tp.concepts)) + '</p>' +
                '  <div style="display:flex;gap:8px;flex-wrap:wrap;">' +
                '    <a class="btn btn-sm btn-primary" href="' + CP.router.url('pages/practice.html') + '?topicId=' + encodeURIComponent(tp.id) + '">Practice (' + qCount + ' MCQs) →</a>' +
                '    <button type="button" class="btn btn-sm ' + (isDone ? 'btn-outline' : 'btn-secondary') + '" data-dsyl-done="' + esc(tp.id) + '">' + (isDone ? 'Completed ✓' : 'Mark Complete') + '</button>' +
                '  </div>' +
                '</div>'
              );
            }).join('') +
            '</div>'
          : '<p class="card-muted">Select a Class and Subject above to browse syllabus topics.</p>') +
        '</div>';

      var overviewHtml =
        '<div class="kpi-grid">' +
        '  <div class="kpi-card"><span class="kpi-label">Syllabus Progress</span><span class="kpi-value">' + act.completedTopics.length + ' / ' + cov.totalTopics + '</span><div class="progress-track"><div class="progress-fill" style="width:' + syllabusPct + '%"></div></div><span class="kpi-sub">Curriculum Verified: ' + cov.overallCoveragePct + '%</span></div>' +
        '  <div class="kpi-card"><span class="kpi-label">MCQ Performance</span><span class="kpi-value">' + accuracy + '%</span><span class="kpi-sub">' + correctAttempts + '/' + totalAttempts + ' correct (Wrong: ' + incorrectAttempts + ')</span></div>' +
        '  <div class="kpi-card"><span class="kpi-label">Mock Test &amp; Exam Prep</span><span class="kpi-value">' + mockAvg + '% avg</span><span class="kpi-sub">' + act.mockResults.length + ' test(s) • ' + examMocks + ' exam-mapped</span></div>' +
        '  <div class="kpi-card"><span class="kpi-label">Study Streak &amp; Goal</span><span class="kpi-value">' + streak + ' day(s)</span><div class="progress-track"><div class="progress-fill gold" style="width:' + goalPct + '%"></div></div><span class="kpi-sub">Today: ' + todayAttempts + '/' + goal + ' MCQs</span></div>' +
        '</div>' +
        '<div class="card">' +
        '  <div class="card-header"><div><h3 class="card-title">' + esc(track.title) + '</h3><p class="card-muted" style="margin:2px 0 0;font-size:0.84rem;">' + esc(track.subtitle) + '</p></div><span class="badge badge-purple">' + esc(track.badge) + '</span></div>' +
        '  <div class="grid-3" style="margin-top:8px;">' + trackCardsHtml + '</div>' +
        '</div>' +
        dashSyllabusHtml;

      var performanceHtml =
        '<div class="kpi-grid">' +
        '  <div class="kpi-card"><span class="kpi-label">Interview Practice</span><span class="kpi-value">' + interviews.length + '</span><span class="kpi-sub">Avg rubric: ' + interviewAvg + '% • <a href="' + CP.router.url('pages/mock-interview.html') + '">Practice</a></span></div>' +
        '  <div class="kpi-card"><span class="kpi-label">Communication Skills</span><span class="kpi-value">' + commDone + ' / 12</span><div class="progress-track"><div class="progress-fill success" style="width:' + commPct + '%"></div></div><span class="kpi-sub"><a href="' + CP.router.url('pages/communication.html') + '">Open Module</a></span></div>' +
        '  <div class="kpi-card"><span class="kpi-label">Coding &amp; Tech Skills</span><span class="kpi-value">' + codingDone + ' / 11</span><div class="progress-track"><div class="progress-fill" style="width:' + codingPct + '%"></div></div><span class="kpi-sub"><a href="' + CP.router.url('pages/coding-skills.html') + '">Open Module</a></span></div>' +
        '  <div class="kpi-card"><span class="kpi-label">Timetable &amp; Focus</span><span class="kpi-value">' + tasksDone + ' / ' + tasks.length + '</span><div class="progress-track"><div class="progress-fill gold" style="width:' + timetablePct + '%"></div></div><span class="kpi-sub">Focus: ' + (act.focusMinutes || 0) + ' min • <a href="' + CP.router.url('pages/study-planner.html') + '">Planner</a></span></div>' +
        '  <div class="kpi-card"><span class="kpi-label">Revision &amp; Saved Notes</span><span class="kpi-value">' + notesCount + ' notes</span><span class="kpi-sub">Mistakes resolved: ' + mistakesResolved + '/' + mistakesTotal + ' (' + revisionPct + '%)</span></div>' +
        '  <div class="kpi-card"><span class="kpi-label">Career &amp; Job Prep</span><span class="kpi-value">' + (act.careerApplications || []).length + ' apps</span><span class="kpi-sub">Artifacts &amp; drafts: ' + careerScoreParts + ' • <a href="' + CP.router.url('pages/career-prep.html') + '">Career Hub</a></span></div>' +
        '</div>' +
        '<div class="grid-2">' +
        '  <div class="card">' +
        '    <div class="card-header"><h3 class="card-title">Subject-Wise Accuracy</h3><a class="btn btn-sm btn-ghost" href="' + CP.router.url('pages/progress.html') + '">Full Analytics →</a></div>' +
        '    <div class="css-bar-chart">' + (subjectRows || '<p class="card-muted">Attempt questions across subjects to populate your subject chart.</p>') + '</div>' +
        '  </div>' +
        '  <div class="card">' +
        '    <div class="card-header"><h3 class="card-title">Weak Topics (Rule-Based)</h3><a class="btn btn-sm btn-ghost" href="' + CP.router.url('pages/revision.html') + '">Smart Revision →</a></div>' +
        weakHtml +
        '  </div>' +
        '</div>' +
        '<div class="card">' +
        '  <div class="card-header"><h3 class="card-title">Mock Test History</h3><a class="btn btn-sm btn-primary" href="' + CP.router.url('pages/mock-test.html') + '">Take Mock</a></div>' +
        '  <div class="table-wrap"><table class="data-table"><thead><tr><th>Test</th><th>Score</th><th>Accuracy</th><th>Action</th></tr></thead><tbody>' + mockHtml + '</tbody></table></div>' +
        '</div>';

      var updatesHtml =
        '<div class="grid-3">' +
        '  <div class="card">' +
        '    <div class="card-header"><h3 class="card-title">🗞️ Daily Newspaper</h3><span class="badge badge-gold">Sample Demo</span></div>' +
        '    <p class="card-muted">Today\'s News &amp; Current Affairs</p>' +
        '    <div style="font-size:0.9rem;margin:8px 0;">News Briefs: <strong>' + newsTotal + '</strong> • Saved News: <strong>' + savedNewsCount + '</strong></div>' +
        '    <a class="btn btn-sm btn-primary" href="' + CP.router.url('pages/daily-newspaper.html') + '">Read Today\'s Edition →</a>' +
        '  </div>' +
        '  <div class="card">' +
        '    <div class="card-header"><h3 class="card-title">📢 Latest Job Notifications</h3><span class="badge badge-success">' + openJobsCount + ' Open</span></div>' +
        '    <p class="card-muted">New Government &amp; Private Jobs (Sample)</p>' +
        '    <div style="font-size:0.9rem;margin:8px 0;">Total Notices: <strong>' + jobsTotal + '</strong> • Saved Jobs: <strong>' + savedJobsCount + '</strong></div>' +
        '    <a class="btn btn-sm btn-secondary" href="' + CP.router.url('pages/job-notifications.html') + '">View Job Alerts →</a>' +
        '  </div>' +
        '  <div class="card">' +
        '    <div class="card-header"><h3 class="card-title">📑 Competitive Exam Syllabus</h3><span class="badge badge-purple">' + sylProgress.pct + '% Done</span></div>' +
        '    <p class="card-muted">Complete Exam Preparation</p>' +
        '    <div class="progress-track" style="margin:6px 0;"><div class="progress-fill success" style="width:' + sylProgress.pct + '%"></div></div>' +
        '    <div style="font-size:0.78rem;color:var(--cp-text-500);margin-bottom:8px;">Recent Exams: ' + esc(recentExams.join(', ') || 'None yet') + ' • Bookmarked Topics: ' + (act.savedSyllabusTopics || []).length + (recentSylBm.length ? ' (' + esc(recentSylBm[0]) + ')' : '') + '</div>' +
        '    <a class="btn btn-sm btn-outline" href="' + CP.router.url('pages/exam-syllabus.html') + '">Open Syllabus Library →</a>' +
        '  </div>' +
        '</div>' +
        '<div class="grid-2">' +
        '  <div class="card">' +
        '    <div class="card-header"><h3 class="card-title">🤖 CareerPath AI Quick Assistant</h3><a class="btn btn-sm btn-secondary" href="' + CP.router.url('ai/study-assistant.html') + '">Open AI Chat →</a></div>' +
        '    <p class="card-muted" style="font-size:0.84rem;margin:0 0 10px;">Ask any study question or explore weak topics (' + esc(weakTopics.length ? weakTopics.map(function (w) { return w.topic ? pick(w.topic.title) : (w.title || ''); }).filter(Boolean).join(', ') : 'none recorded yet') + ').</p>' +
        '    <div style="display:flex;gap:8px;flex-wrap:wrap;">' +
        '      <a class="btn btn-sm btn-outline" href="' + CP.router.url('ai/career-advisor.html') + '">Career AI</a>' +
        '      <a class="btn btn-sm btn-outline" href="' + CP.router.url('ai/question-generator.html') + '">Question Gen</a>' +
        '      <a class="btn btn-sm btn-outline" href="' + CP.router.url('ai/resume-builder.html') + '">Resume Builder</a>' +
        '    </div>' +
        '  </div>' +
        '  <div class="card">' +
        '    <div class="card-header"><h3 class="card-title">💬 Saved AI Conversations</h3><a class="btn btn-sm btn-outline" href="' + CP.router.url('ai/study-assistant.html') + '">View All</a></div>' +
        (function () {
          var chats = (CP.ai && CP.ai.getChatHistory ? CP.ai.getChatHistory() : CP.storage.getItem('cp_ai_chats_v1', []));
          return chats.length
            ? '<ul class="activity-list">' + chats.slice(0, 4).map(function (c) { return '<li><strong>' + esc(c.question.slice(0, 56)) + '</strong></li>'; }).join('') + '</ul>'
            : '<p class="card-muted" style="font-size:0.84rem;">No AI conversations saved yet. Click <strong>Ask AI</strong> at the bottom right anytime.</p>';
        })() +
        '  </div>' +
        '</div>' +
        '<div class="card">' +
        '  <div class="card-header"><h3 class="card-title">Unified Activity Feed</h3><span class="badge badge-gold">Saved Questions: ' + act.bookmarks.length + '</span></div>' +
        '  <ul class="activity-list">' + recentHtml + '</ul>' +
        '</div>';

      var activeBodyHtml = activeTab === 'performance' ? performanceHtml : (activeTab === 'updates' ? updatesHtml : overviewHtml);

      var dashAvatar = (CP.auth && CP.auth.getUserAvatarHtml) ? CP.auth.getUserAvatarHtml(user, 56) : '';

      root.innerHTML =
        '<div class="card" style="background:linear-gradient(135deg,var(--cp-navy-800),var(--cp-purple-700));color:#fff;">' +
        '  <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px;">' +
        '    <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">' +
        dashAvatar +
        '      <div>' +
        '        <h2 style="color:#fff;margin-bottom:4px;">Welcome, ' + esc(user ? user.fullName : 'Guest Learner') + '</h2>' +
        '        <p style="margin:0;opacity:0.88;">' +
        (user
          ? esc(user.educationLevel) + ' • Target: ' + esc(user.targetExam) + ' • Lang: ' + (CP.lang.getLanguage() === 'te' ? 'తెలుగు' : 'English')
          : 'Complete Student Development Dashboard — every number below comes strictly from this session\'s isolated LocalStorage activity.') +
        '        </p>' +
        '      </div>' +
        '    </div>' +
        '    <div style="display:flex;gap:8px;flex-wrap:wrap;">' +
        (!user ? '<button type="button" class="btn btn-gold" id="dash-quick-demo">Use Quick Demo Profile</button>' : '') +
        '      <button type="button" class="btn btn-outline" id="dash-new-session" style="background:rgba(255,255,255,0.14);color:#fff;border-color:rgba(255,255,255,0.35);">✨ Start Fresh Session</button>' +
        '      <a class="btn btn-outline" style="background:rgba(255,255,255,0.12);color:#fff;border-color:rgba(255,255,255,0.3);" href="' + CP.router.url('pages/practice.html') + '">Practice Now</a>' +
        '    </div>' +
        '  </div>' +
        '</div>' +

        '<div class="card" style="border-left:4px solid var(--cp-purple-600);background:linear-gradient(90deg,rgba(108,71,255,0.05),rgba(108,71,255,0.01));">' +
        '  <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">' +
        '    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;font-size:0.84rem;">' +
        '      <span class="badge badge-purple">Isolated Session Dashboard</span>' +
        '      <span><strong>Session ID:</strong> <code style="background:rgba(108,71,255,0.12);padding:2px 6px;border-radius:6px;font-size:0.78rem;">' + esc(sessScope) + '</code></span>' +
        '      <span style="color:var(--cp-text-500);">• Mode: <strong>' + esc(sessTypeLabel) + '</strong></span>' +
        '      <span style="color:var(--cp-text-500);">• Started: <strong>' + esc(sessLoginTime) + '</strong></span>' +
        '    </div>' +
        '    <div style="display:flex;gap:6px;flex-wrap:wrap;">' +
        ROLE_SWITCH_PRESETS.map(function (p, i) {
          var isCur = user && user.educationLevel === p.educationLevel;
          return '<button type="button" class="btn btn-sm ' + (isCur ? 'btn-primary' : 'btn-outline') + '" data-dash-role="' + i + '">' + esc(p.label) + '</button>';
        }).join('') +
        '      <button type="button" class="btn btn-sm btn-ghost" id="dash-reset-session" title="Clear only this session\'s recorded activity">Reset This Session</button>' +
        '    </div>' +
        '  </div>' +
        '</div>' +

        '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">' + tabButtons + '</div>' +
        activeBodyHtml;

      root.querySelectorAll('[data-dash-tab]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeTab = btn.getAttribute('data-dash-tab');
          render();
        });
      });

      root.querySelectorAll('[data-dsyl-cls]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          dashSylClass = btn.getAttribute('data-dsyl-cls');
          dashSylSub = '';
          render();
        });
      });
      root.querySelectorAll('[data-dsyl-sub]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          dashSylSub = btn.getAttribute('data-dsyl-sub');
          render();
        });
      });
      root.querySelectorAll('[data-dsyl-done]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var tid = btn.getAttribute('data-dsyl-done');
          if (CP.storage && CP.storage.toggleTopicCompleted) {
            CP.storage.toggleTopicCompleted(tid);
          }
          render();
        });
      });

      root.querySelectorAll('[data-dash-role]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var preset = ROLE_SWITCH_PRESETS[Number(btn.getAttribute('data-dash-role'))];
          if (!preset || !CP.auth || !CP.auth.startFreshSession) return;
          CP.auth.startFreshSession(preset);
          activeTab = 'overview';
          if (CP.ui && CP.ui.renderTopbar) CP.ui.renderTopbar();
          if (CP.ui && CP.ui.toast) CP.ui.toast('Switched to isolated ' + preset.label + ' session.', 'success');
          render();
        });
      });

      var qd = global.document.getElementById('dash-quick-demo');
      if (qd) {
        qd.addEventListener('click', function () {
          CP.auth.createQuickDemoStudent();
          CP.ui.renderTopbar();
          CP.ui.toast('Signed into Quick Demo Student profile.', 'success');
          render();
        });
      }

      var newSessBtn = global.document.getElementById('dash-new-session');
      if (newSessBtn) {
        newSessBtn.addEventListener('click', function () {
          if (CP.auth && CP.auth.startFreshSession) {
            CP.auth.startFreshSession();
          }
          if (CP.ui && CP.ui.renderTopbar) CP.ui.renderTopbar();
          if (CP.ui && CP.ui.toast) CP.ui.toast('Started a fresh isolated session dashboard.', 'success');
          render();
        });
      }

      var resetSessBtn = global.document.getElementById('dash-reset-session');
      if (resetSessBtn) {
        resetSessBtn.addEventListener('click', function () {
          if (CP.storage && CP.storage.resetCurrentSessionStorage) {
            CP.storage.resetCurrentSessionStorage();
          }
          if (CP.ui && CP.ui.toast) CP.ui.toast('Cleared activity for this session only.', 'info');
          render();
        });
      }
    }

    Promise.all([
      CP.newspaper ? CP.newspaper.loadData() : Promise.resolve(),
      CP.jobs ? CP.jobs.loadData() : Promise.resolve(),
      CP.syllabus ? CP.syllabus.loadData() : Promise.resolve()
    ]).then(function () {
      render();
    });
    global.addEventListener('cp:language-changed', render);
  }

  CP.dashboard = {
    initDashboard: initDashboard,
    getWeakTopics: getWeakTopics
  };
})(window);
