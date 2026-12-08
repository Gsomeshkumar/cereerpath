/* CareerPath AI - Job & Career Preparation Module */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});

  var JOB_ROLES = [
    {
      id: 'role-web-dev',
      title: { en: 'Junior Frontend / Web Developer', te: 'జూనియర్ వెబ్ డెవలపర్' },
      track: 'Software & Web',
      skills: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'Git & GitHub'],
      roadmap: ['Master semantic HTML5 & Flexbox/Grid', 'Build 3 DOM + LocalStorage projects', 'Host portfolio on GitHub & practice JS interviews'],
      internshipTip: 'Start by building clean responsive clones and contributing documentation or bug fixes to open-source repos.'
    },
    {
      id: 'role-py-django',
      title: { en: 'Python / Django Backend Trainee', te: 'పైథాన్ / జాంగో బ్యాకెండ్ ట్రైనీ' },
      track: 'Backend & APIs',
      skills: ['Python', 'Django', 'SQL', 'DBMS', 'REST APIs'],
      roadmap: ['Learn Python fundamentals & OOP', 'Design normalized SQL schemas', 'Build a Django CRUD + Auth project'],
      internshipTip: 'Include clear README setup steps and ER diagrams for every database project.'
    },
    {
      id: 'role-data-analyst',
      title: { en: 'Junior Data & Research Analyst', te: 'జూనియర్ డేటా అనలిస్ట్' },
      track: 'Analytics & Research',
      skills: ['SQL', 'Spreadsheets', 'Statistics (Maths)', 'Python Basics', 'Communication'],
      roadmap: ['Practice SQL JOINs & GROUP BY aggregations', 'Revise probability & statistics basics', 'Present 2 clear insight case studies'],
      internshipTip: 'Explain business insights in plain language rather than only showing raw tables.'
    },
    {
      id: 'role-govt-admin',
      title: { en: 'Civil Services / State Group Officer Aspirant', te: 'సివిల్ సర్వీసెస్ / గ్రూప్ ఆఫీసర్ అభ్యర్థి' },
      track: 'Public Administration',
      skills: ['Polity & Economy', 'Geography & History', 'Answer Writing', 'Ethics & Interview Composure'],
      roadmap: ['Complete Class 6–12 GS & Polity foundations', 'Practice Prelims MCQs & PYQs', 'Prepare DAF-based Personality Test answers'],
      internshipTip: 'Develop balanced, constitutional perspectives on regional and national issues.'
    },
    {
      id: 'role-ai-ml',
      title: { en: 'AI / Machine Learning Engineer', te: 'AI / మెషిన్ లెర్నింగ్ ఇంజనీర్' },
      track: 'Artificial Intelligence',
      skills: ['Python', 'Linear Algebra & Statistics', 'Machine Learning', 'SQL', 'Model Evaluation'],
      roadmap: ['Master Python & NumPy/Pandas workflows', 'Revise probability, matrices & derivatives', 'Build 2 end-to-end prediction or NLP mini-apps'],
      internshipTip: 'Always explain baseline metrics, dataset splits, and failure cases alongside accuracy.'
    },
    {
      id: 'role-cloud-devops',
      title: { en: 'Cloud & DevOps Associate Engineer', te: 'క్లౌడ్ & డెవ్‌ఆప్స్ ఇంజనీర్' },
      track: 'Cloud & Infrastructure',
      skills: ['Linux CLI', 'Networking & DNS', 'Docker Containers', 'CI/CD Pipelines', 'Cloud Hosting'],
      roadmap: ['Become fluent in Linux permissions & bash', 'Containerize a web API with Docker', 'Automate tests & deploy pipelines on Git'],
      internshipTip: 'Practice reading server logs and automating repeatable deployment checklists.'
    },
    {
      id: 'role-mobile-app',
      title: { en: 'Mobile App Developer (Android / Flutter)', te: 'మొబైల్ యాప్ డెవలపర్ (Android / Flutter)' },
      track: 'Mobile Engineering',
      skills: ['Flutter / Dart or Kotlin', 'REST APIs', 'Local Storage (SQLite)', 'Responsive Layouts', 'Git'],
      roadmap: ['Build clean multi-screen mobile navigation', 'Connect apps cleanly to JSON APIs & offline cache', 'Publish a clean demo APK or Play Store build'],
      internshipTip: 'Focus on smooth loading states, offline fallbacks, and clean screen responsiveness.'
    },
    {
      id: 'role-cyber-sec',
      title: { en: 'Cybersecurity & SOC Analyst Trainee', te: 'సైబర్ సెక్యూరిటీ అనలిస్ట్ ట్రైనీ' },
      track: 'Information Security',
      skills: ['TCP/IP Networking', 'OWASP Web Top 10', 'Linux System Auditing', 'Log Analysis', 'Encryption Basics'],
      roadmap: ['Understand HTTP, TLS, DNS & firewall rules', 'Practice identifying XSS, SQLi & auth flaws ethically', 'Document incident triage playbooks'],
      internshipTip: 'Stay strictly ethical and practice only in authorized sandboxes or lab environments.'
    },
    {
      id: 'role-teaching-dsc',
      title: { en: 'School Teacher / Gurukulam PGT / Lecturer', te: 'పాఠశాల ఉపాధ్యాయుడు / గురుకులం / లెక్చరర్' },
      track: 'Teaching & Education',
      skills: ['Bilingual Teaching (EN/TE)', 'Child Pedagogy', 'Class 1–12 Core Content', 'Lesson Planning'],
      roadmap: ['Master SCERT / NCERT textbooks word by word', 'Practice Pedagogy & Educational Psychology MCQs', 'Deliver clear 10-minute bilingual demo classes'],
      internshipTip: 'Use everyday rural & urban examples to simplify tricky science and maths concepts.'
    },
    {
      id: 'role-banking-psc',
      title: { en: 'Banking PO / SSC CGL / Railway Officer', te: 'బ్యాంకింగ్ PO / SSC CGL / రైల్వే ఆఫీసర్' },
      track: 'Banking & Central Govt',
      skills: ['Quantitative Aptitude', 'Puzzles & Reasoning', 'English Grammar', 'RBI Economy & General Science'],
      roadmap: ['Build speed in arithmetic & Data Interpretation', 'Practice daily sectional mock tests under strict timer', 'Track monetary policy & budget fundamentals'],
      internshipTip: 'Accuracy + speed beats guesswork — avoid negative marks on tricky puzzles.'
    }
  ];

  var COMPANY_CHECKS = [
    'Read the company/organization About, Mission, and core products or public services.',
    'Review the exact job description and map 3 of your skills/projects to their needs.',
    'Check recent official press releases or annual reports (never rely on rumors).',
    'Prepare 2 thoughtful questions to ask the interviewer at the end.'
  ];

  function initPage() {
    var root = global.document.getElementById('career-root');
    if (!root) return;

    var activeTab = 'roles';

    function render() {
      var act = CP.storage.getActivity();
      var esc = CP.storage.escapeHtml;
      var pick = CP.lang.pick;
      var resume = act.resumeDraft || { fullName: '', headline: '', skills: '', education: '', projects: '', summary: '' };
      var cover = act.coverLetterDraft || { role: '', company: '', body: '' };
      var apps = act.careerApplications || [];
      var portfolio = act.portfolioItems || [];
      var checks = act.companyChecklist || {};

      var tabs =
        '<div class="tabs">' +
        '  <button type="button" class="tab-btn ' + (activeTab === 'roles' ? 'active' : '') + '" data-cp-tab="roles">Roles &amp; Roadmaps</button>' +
        '  <button type="button" class="tab-btn ' + (activeTab === 'resume' ? 'active' : '') + '" data-cp-tab="resume">Resume &amp; Cover Letter</button>' +
        '  <button type="button" class="tab-btn ' + (activeTab === 'portfolio' ? 'active' : '') + '" data-cp-tab="portfolio">Portfolio &amp; Placement</button>' +
        '  <button type="button" class="tab-btn ' + (activeTab === 'tracker' ? 'active' : '') + '" data-cp-tab="tracker">Job Tracker (' + apps.length + ')</button>' +
        '</div>';

      var body = '';
      if (activeTab === 'roles') {
        body =
          '<div class="grid-2">' +
          JOB_ROLES.map(function (r) {
            return (
              '<article class="card">' +
              '  <div class="card-header"><span class="badge badge-purple">' + esc(r.track) + '</span><a class="btn btn-sm btn-outline" href="' + CP.router.url('pages/mock-interview.html') + '">Interview Prep →</a></div>' +
              '  <h3 class="card-title">' + esc(pick(r.title)) + '</h3>' +
              '  <div style="display:flex;gap:5px;flex-wrap:wrap;margin:10px 0;">' +
              r.skills.map(function (s) { return '<span class="badge badge-navy">' + esc(s) + '</span>'; }).join('') +
              '  </div>' +
              '  <div class="roadmap-list">' +
              r.roadmap.map(function (st, i) { return '<div class="roadmap-step"><span class="roadmap-num">' + (i + 1) + '</span><div>' + esc(st) + '</div></div>'; }).join('') +
              '  </div>' +
              '  <p class="card-muted" style="margin-top:10px;"><strong>Internship Tip:</strong> ' + esc(r.internshipTip) + '</p>' +
              '</article>'
            );
          }).join('') +
          '</div>';
      } else if (activeTab === 'resume') {
        body =
          '<div class="grid-2">' +
          '  <div class="card">' +
          '    <h3 class="card-title" style="margin-bottom:10px;">Resume Builder (Local Draft)</h3>' +
          '    <form id="res-form" class="form-grid">' +
          '      <div class="form-group"><label class="form-label" for="rs-name">Full Name</label><input id="rs-name" class="form-control" value="' + esc(resume.fullName) + '" placeholder="Aarav Reddy"></div>' +
          '      <div class="form-group"><label class="form-label" for="rs-head">Headline</label><input id="rs-head" class="form-control" value="' + esc(resume.headline) + '" placeholder="B.Tech Fresher • Web & Python"></div>' +
          '      <div class="form-group full"><label class="form-label" for="rs-sum">Career Summary</label><textarea id="rs-sum" class="form-control">' + esc(resume.summary) + '</textarea></div>' +
          '      <div class="form-group full"><label class="form-label" for="rs-edu">Education</label><input id="rs-edu" class="form-control" value="' + esc(resume.education) + '" placeholder="B.Sc / B.Tech (Year, College)"></div>' +
          '      <div class="form-group full"><label class="form-label" for="rs-skills">Skills</label><input id="rs-skills" class="form-control" value="' + esc(resume.skills) + '" placeholder="HTML, CSS, JavaScript, Python, SQL"></div>' +
          '      <div class="form-group full"><label class="form-label" for="rs-proj">Key Projects</label><textarea id="rs-proj" class="form-control">' + esc(resume.projects) + '</textarea></div>' +
          '      <div class="form-group full" style="flex-direction:row;gap:8px;"><button type="submit" class="btn btn-primary">Save Resume Draft</button><button type="button" class="btn btn-outline" id="rs-print">Print / Save PDF</button></div>' +
          '    </form>' +
          '  </div>' +
          '  <div class="card">' +
          '    <h3 class="card-title">Live Resume Preview &amp; Cover Letter Builder</h3>' +
          '    <div style="background:var(--cp-bg);padding:14px;border-radius:var(--cp-radius-sm);margin:10px 0;border:1px solid var(--cp-border);">' +
          '      <h4 style="margin:0;">' + esc(resume.fullName || 'Your Name') + '</h4>' +
          '      <div class="card-muted">' + esc(resume.headline || 'Target Role Headline') + '</div>' +
          '      <p style="margin:8px 0 4px;font-size:0.88rem;">' + esc(resume.summary || 'Add your concise 2-line career objective.') + '</p>' +
          '      <div style="font-size:0.84rem;"><strong>Education:</strong> ' + esc(resume.education || '—') + '</div>' +
          '      <div style="font-size:0.84rem;"><strong>Skills:</strong> ' + esc(resume.skills || '—') + '</div>' +
          '      <div style="font-size:0.84rem;"><strong>Projects:</strong> ' + esc(resume.projects || '—') + '</div>' +
          '    </div>' +
          '    <form id="cov-form" class="form-grid">' +
          '      <div class="form-group"><label class="form-label" for="cv-role">Target Role</label><input id="cv-role" class="form-control" value="' + esc(cover.role) + '" placeholder="Junior Developer"></div>' +
          '      <div class="form-group"><label class="form-label" for="cv-comp">Company</label><input id="cv-comp" class="form-control" value="' + esc(cover.company) + '" placeholder="Organization Name"></div>' +
          '      <div class="form-group full"><label class="form-label" for="cv-body">Cover Letter Draft</label><textarea id="cv-body" class="form-control" placeholder="Dear Hiring Team, I am excited to apply...">' + esc(cover.body) + '</textarea></div>' +
          '      <div class="form-group full"><button type="submit" class="btn btn-secondary">Save Cover Letter</button></div>' +
          '    </form>' +
          '  </div>' +
          '</div>';
      } else if (activeTab === 'portfolio') {
        body =
          '<div class="grid-2">' +
          '  <div class="card">' +
          '    <h3 class="card-title">Portfolio Builder</h3>' +
          '    <form id="pf-form" class="form-grid" style="margin-top:10px;">' +
          '      <div class="form-group"><label class="form-label" for="pf-title">Project Title</label><input id="pf-title" class="form-control" required placeholder="e.g. Student Expense Tracker"></div>' +
          '      <div class="form-group"><label class="form-label" for="pf-stack">Tech / Skills Used</label><input id="pf-stack" class="form-control" required placeholder="HTML, CSS, JS"></div>' +
          '      <div class="form-group full"><label class="form-label" for="pf-desc">Impact &amp; Description</label><textarea id="pf-desc" class="form-control" required></textarea></div>' +
          '      <div class="form-group full"><button type="submit" class="btn btn-primary">Add Portfolio Project</button></div>' +
          '    </form>' +
          '    <div style="margin-top:14px;display:flex;flex-direction:column;gap:8px;">' +
          (portfolio.length
            ? portfolio.map(function (p) {
                return '<div class="roadmap-step"><div style="flex:1;"><strong>' + esc(p.title) + '</strong> <span class="badge badge-navy">' + esc(p.stack) + '</span><div class="card-muted">' + esc(p.desc) + '</div></div><button type="button" class="btn btn-sm btn-danger" data-pf-del="' + esc(p.id) + '">Delete</button></div>';
              }).join('')
            : '<p class="card-muted">No portfolio entries added yet.</p>') +
          '    </div>' +
          '  </div>' +
          '  <div class="card">' +
          '    <h3 class="card-title">Company Research &amp; Placement Checklist</h3>' +
          '    <p class="card-muted">Complete these checks before every campus placement or fresher interview.</p>' +
          '    <div style="display:flex;flex-direction:column;gap:10px;margin:12px 0;">' +
          COMPANY_CHECKS.map(function (txt, idx) {
            return '<label style="display:flex;gap:8px;align-items:flex-start;cursor:pointer;"><input type="checkbox" ' + (checks[idx] ? 'checked' : '') + ' data-cc-idx="' + idx + '"> <span>' + esc(txt) + '</span></label>';
          }).join('') +
          '    </div>' +
          '    <a class="btn btn-secondary" href="' + CP.router.url('pages/mock-interview.html') + '">Open Interview Question Bank →</a>' +
          '  </div>' +
          '</div>';
      } else {
        body =
          '<div class="card">' +
          '  <h3 class="card-title" style="margin-bottom:10px;">Job &amp; Internship Application Tracker</h3>' +
          '  <form id="app-form" class="form-grid">' +
          '    <div class="form-group"><label class="form-label" for="ap-comp">Company / Organization</label><input id="ap-comp" class="form-control" required></div>' +
          '    <div class="form-group"><label class="form-label" for="ap-role">Role</label><input id="ap-role" class="form-control" required></div>' +
          '    <div class="form-group"><label class="form-label" for="ap-status">Status</label><select id="ap-status" class="form-control"><option>Planned</option><option>Applied</option><option>Interviewing</option><option>Offer / Selected</option></select></div>' +
          '    <div class="form-group"><label class="form-label" for="ap-date">Applied / Target Date</label><input id="ap-date" type="date" class="form-control" value="' + CP.storage.todayStr() + '"></div>' +
          '    <div class="form-group full"><button type="submit" class="btn btn-primary">Add Application</button></div>' +
          '  </form>' +
          '</div>' +
          '<div class="card"><div class="table-wrap"><table class="data-table"><thead><tr><th>Company</th><th>Role</th><th>Status</th><th>Date</th><th>Action</th></tr></thead><tbody>' +
          (apps.length
            ? apps.map(function (ap) {
                return '<tr><td><strong>' + esc(ap.company) + '</strong></td><td>' + esc(ap.role) + '</td><td><span class="badge badge-purple">' + esc(ap.status) + '</span></td><td>' + esc(ap.date) + '</td><td><button type="button" class="btn btn-sm btn-danger" data-ap-del="' + esc(ap.id) + '">Remove</button></td></tr>';
              }).join('')
            : '<tr><td colspan="5" class="card-muted">No applications tracked yet.</td></tr>') +
          '</tbody></table></div></div>';
      }

      root.innerHTML = tabs + body;

      root.querySelectorAll('[data-cp-tab]').forEach(function (b) {
        b.addEventListener('click', function () { activeTab = b.getAttribute('data-cp-tab'); render(); });
      });

      var resForm = global.document.getElementById('res-form');
      if (resForm) {
        resForm.addEventListener('submit', function (e) {
          e.preventDefault();
          var a = CP.storage.getActivity();
          a.resumeDraft = {
            fullName: global.document.getElementById('rs-name').value.trim(),
            headline: global.document.getElementById('rs-head').value.trim(),
            summary: global.document.getElementById('rs-sum').value.trim(),
            education: global.document.getElementById('rs-edu').value.trim(),
            skills: global.document.getElementById('rs-skills').value.trim(),
            projects: global.document.getElementById('rs-proj').value.trim()
          };
          CP.storage.saveActivity(a);
          CP.storage.logActivity('career', 'Updated Resume Draft');
          CP.ui.toast('Resume draft saved locally.', 'success');
          render();
        });
        global.document.getElementById('rs-print').addEventListener('click', function () { global.print(); });
      }

      var covForm = global.document.getElementById('cov-form');
      if (covForm) {
        covForm.addEventListener('submit', function (e) {
          e.preventDefault();
          var a = CP.storage.getActivity();
          a.coverLetterDraft = {
            role: global.document.getElementById('cv-role').value.trim(),
            company: global.document.getElementById('cv-comp').value.trim(),
            body: global.document.getElementById('cv-body').value.trim()
          };
          CP.storage.saveActivity(a);
          CP.ui.toast('Cover letter saved locally.', 'success');
        });
      }

      var pfForm = global.document.getElementById('pf-form');
      if (pfForm) {
        pfForm.addEventListener('submit', function (e) {
          e.preventDefault();
          var a = CP.storage.getActivity();
          a.portfolioItems.unshift({
            id: 'pf-' + Date.now(),
            title: global.document.getElementById('pf-title').value.trim(),
            stack: global.document.getElementById('pf-stack').value.trim(),
            desc: global.document.getElementById('pf-desc').value.trim()
          });
          CP.storage.saveActivity(a);
          CP.storage.logActivity('career', 'Added portfolio project');
          render();
        });
      }

      root.querySelectorAll('[data-pf-del]').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = b.getAttribute('data-pf-del');
          var a = CP.storage.getActivity();
          a.portfolioItems = a.portfolioItems.filter(function (x) { return x.id !== id; });
          CP.storage.saveActivity(a);
          render();
        });
      });

      root.querySelectorAll('[data-cc-idx]').forEach(function (chk) {
        chk.addEventListener('change', function () {
          var a = CP.storage.getActivity();
          a.companyChecklist[chk.getAttribute('data-cc-idx')] = chk.checked;
          CP.storage.saveActivity(a);
        });
      });

      var appForm = global.document.getElementById('app-form');
      if (appForm) {
        appForm.addEventListener('submit', function (e) {
          e.preventDefault();
          var a = CP.storage.getActivity();
          a.careerApplications.unshift({
            id: 'ap-' + Date.now(),
            company: global.document.getElementById('ap-comp').value.trim(),
            role: global.document.getElementById('ap-role').value.trim(),
            status: global.document.getElementById('ap-status').value,
            date: global.document.getElementById('ap-date').value
          });
          CP.storage.saveActivity(a);
          CP.storage.logActivity('career', 'Tracked job application');
          render();
        });
      }

      root.querySelectorAll('[data-ap-del]').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = b.getAttribute('data-ap-del');
          var a = CP.storage.getActivity();
          a.careerApplications = a.careerApplications.filter(function (x) { return x.id !== id; });
          CP.storage.saveActivity(a);
          render();
        });
      });
    }

    render();
    global.addEventListener('cp:language-changed', render);
  }

  CP.career = {
    JOB_ROLES: JOB_ROLES,
    initPage: initPage
  };
})(window);
