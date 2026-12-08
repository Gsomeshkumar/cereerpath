/* CareerPath AI - 14-Field Multi-Step Decision Wizard */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});

  function initWizard() {
    var root = global.document.getElementById('wn-wizard-root');
    if (!root) return;

    var step = 1;
    var results = null;

    function render() {
      var st = CP.wnStorage.getState();
      var p = st.wizardProfile;
      var esc = CP.storage.escapeHtml;
      var pick = CP.lang.pick;
      var data = CP.wnData.getData();
      var skillsList = (data.skills || []).map(function (s) { return s.name; });

      var stepper =
        '<div class="wn-wizard-stepper">' +
        ['1. Education & Stream', '2. Marks & Skills', '3. Preferences & Budget', '4. Goals & Results'].map(function (lbl, idx) {
          var num = idx + 1;
          var cls = 'wn-step-pill' + (step === num ? ' active' : step > num ? ' done' : '');
          return '<div class="' + cls + '">' + esc(lbl) + '</div>';
        }).join('') +
        '</div>';

      var stepHtml = '';
      if (step === 1) {
        stepHtml =
          '<div class="form-grid">' +
          '  <div class="form-group"><label class="form-label" for="wz-cur">1. Current Education Level</label><select id="wz-cur" class="form-control">' +
          ['School / SSC', 'Intermediate (10+2)', 'Diploma / ITI', 'Undergraduate / Degree', 'Postgraduate', 'PhD', 'Postdoctoral', 'Working / Job Seeker'].map(function (o) {
            return '<option ' + (p.currentLevel === o ? 'selected' : '') + '>' + esc(o) + '</option>';
          }).join('') +
          '  </select></div>' +
          '  <div class="form-group"><label class="form-label" for="wz-comp">2. Completed Qualification</label><input id="wz-comp" class="form-control" value="' + esc(p.completedQual) + '" placeholder="e.g. 10th, Inter MPC, BTech, BSc"></div>' +
          '  <div class="form-group"><label class="form-label" for="wz-stream">3. Stream or Degree</label><input id="wz-stream" class="form-control" value="' + esc(p.stream) + '" placeholder="e.g. MPC, BiPC, BCom, BTech CSE"></div>' +
          '  <div class="form-group"><label class="form-label" for="wz-spec">4. Subject Specialisation</label><input id="wz-spec" class="form-control" value="' + esc(p.specialisation) + '" placeholder="e.g. Mathematics, Biology, Commerce"></div>' +
          '</div>';
      } else if (step === 2) {
        stepHtml =
          '<div class="form-grid">' +
          '  <div class="form-group"><label class="form-label" for="wz-marks">5. Marks or Grade Range</label><select id="wz-marks" class="form-control">' +
          ['Below 55%', '55–70%', '70–85%', '85%+ / Distinction'].map(function (m) {
            return '<option ' + (p.marksRange === m ? 'selected' : '') + '>' + esc(m) + '</option>';
          }).join('') +
          '  </select></div>' +
          '  <div class="form-group"><label class="form-label" for="wz-int">6. Interests (comma-separated)</label><input id="wz-int" class="form-control" value="' + esc((p.interests || []).join(', ')) + '" placeholder="Coding, Governance, Teaching, Finance"></div>' +
          '  <div class="form-group full"><label class="form-label">7. Existing Skills (select all that apply)</label><div class="wn-skill-chips">' +
          skillsList.slice(0, 16).map(function (sk) {
            var checked = (p.existingSkills || []).indexOf(sk) !== -1;
            return '<label class="wn-skill-check"><input type="checkbox" value="' + esc(sk) + '" class="wz-sk-chk" ' + (checked ? 'checked' : '') + '> ' + esc(sk) + '</label>';
          }).join('') +
          '  </div></div>' +
          '</div>';
      } else if (step === 3) {
        stepHtml =
          '<div class="form-grid">' +
          '  <div class="form-group"><label class="form-label" for="wz-field">8. Preferred Career Field</label><select id="wz-field" class="form-control">' +
          ['IT Careers', 'Government Jobs', 'Banking', 'Medical Careers', 'Research', 'Finance', 'Creative Careers', 'Business'].map(function (f) {
            return '<option ' + (p.preferredField === f ? 'selected' : '') + '>' + esc(f) + '</option>';
          }).join('') +
          '  </select></div>' +
          '  <div class="form-group"><label class="form-label" for="wz-sw">9. Higher Studies or Employment?</label><select id="wz-sw" class="form-control"><option value="study" ' + (p.studyOrWork === 'study' ? 'selected' : '') + '>Higher Studies First</option><option value="work" ' + (p.studyOrWork === 'work' ? 'selected' : '') + '>Employment / Job Soon</option><option value="both" ' + (p.studyOrWork === 'both' ? 'selected' : '') + '>Flexible (Either / Both)</option></select></div>' +
          '  <div class="form-group"><label class="form-label" for="wz-sec">10. Government or Private Sector?</label><select id="wz-sec" class="form-control"><option value="either" ' + (p.sector === 'either' ? 'selected' : '') + '>Open to Both</option><option value="govt" ' + (p.sector === 'govt' ? 'selected' : '') + '>Government Sector</option><option value="private" ' + (p.sector === 'private' ? 'selected' : '') + '>Private / Industry Sector</option></select></div>' +
          '  <div class="form-group"><label class="form-label" for="wz-loc">11. Preferred Location</label><input id="wz-loc" class="form-control" value="' + esc(p.location) + '" placeholder="e.g. Andhra Pradesh, Telangana, Anywhere in India"></div>' +
          '  <div class="form-group"><label class="form-label" for="wz-bud">12. Budget Range</label><select id="wz-bud" class="form-control"><option value="low" ' + (p.budget === 'low' ? 'selected' : '') + '>Low / Govt Affordable</option><option value="low-moderate" ' + (p.budget === 'low-moderate' ? 'selected' : '') + '>Moderate</option><option value="flexible" ' + (p.budget === 'flexible' ? 'selected' : '') + '>Flexible</option></select></div>' +
          '  <div class="form-group"><label class="form-label" for="wz-lp">13. Learning Preference</label><select id="wz-lp" class="form-control"><option value="hands-on" ' + (p.learningPref === 'hands-on' ? 'selected' : '') + '>Hands-on Projects &amp; Practice</option><option value="exam" ' + (p.learningPref === 'exam' ? 'selected' : '') + '>Structured Exam Prep</option><option value="research" ' + (p.learningPref === 'research' ? 'selected' : '') + '>Deep Theory &amp; Research</option></select></div>' +
          '</div>';
      } else {
        stepHtml =
          '<div class="form-grid">' +
          '  <div class="form-group full"><label class="form-label" for="wz-goals">14. Short-Term &amp; Long-Term Goals</label><textarea id="wz-goals" class="form-control">' + esc(p.goals) + '</textarea></div>' +
          '</div>';
      }

      var resultsHtml = '';
      if (results && results.length) {
        resultsHtml =
          '<div style="margin-top:18px;display:flex;flex-direction:column;gap:14px;">' +
          '  <div class="notice-banner info" data-i18n="wn.ruleNotice">' + esc(CP.lang.t('wn.ruleNotice')) + '</div>' +
          '  <h3 style="margin:0;">Explainable Recommendations (' + results.length + ' Pathways)</h3>' +
          results.map(function (r) {
            var pw = r.pathway;
            return (
              '<article class="wn-rec-card">' +
              '  <div class="card-header">' +
              '    <div><h4 style="margin:0;">' + esc(pick(pw.title)) + '</h4><div class="card-muted">Duration: ' + esc(pw.duration) + '</div></div>' +
              '    <span class="wn-match-score">' + r.matchPct + '% Rule Match</span>' +
              '  </div>' +
              '  <p><strong>Why It Matches:</strong> ' + esc(r.reasons.join(' • ')) + '</p>' +
              '  <p><strong>Required Qualifications &amp; Eligibility:</strong> ' + esc(pw.qualificationReq) + ' — ' + esc(pw.eligibility) + '</p>' +
              '  <p><strong>Missing Skills to Learn:</strong> ' + (r.missingSkills.length ? r.missingSkills.map(function (s) { return '<span class="badge badge-warning" style="margin:2px;">' + esc(s) + '</span>'; }).join('') : '<span class="badge badge-success">Core skills covered!</span>') + '</p>' +
              '  <p><strong>Entrance Exams &amp; Further Study:</strong> ' + esc(pw.entranceExams) + ' | Further: ' + esc(pw.furtherEducation) + '</p>' +
              '  <p><strong>Career Opportunities &amp; Alternative Routes:</strong> ' + esc(pw.jobOpportunities) + ' (' + esc(pw.flexibility) + ')</p>' +
              '  <div class="explanation-box"><strong>Suggested Next Action:</strong> ' + esc(r.suggestedAction) + '</div>' +
              '  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">' +
              '    <button type="button" class="btn btn-sm btn-outline" data-wz-save="' + esc(pw.id) + '">Save Pathway</button>' +
              '    <a class="btn btn-sm btn-secondary" href="' + CP.router.url('pages/what-next/career-comparison.html') + '">Compare Pathways →</a>' +
              '    <a class="btn btn-sm btn-primary" href="' + CP.router.url('pages/what-next/career-roadmap.html') + '">Add to Roadmap →</a>' +
              '  </div>' +
              '</article>'
            );
          }).join('') +
          '</div>';
      }

      root.innerHTML =
        '<div class="card">' +
        '  <h2 class="card-title" style="margin-bottom:10px;">What Next After Study? — Decision Wizard</h2>' +
        stepper +
        stepHtml +
        '  <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-top:16px;">' +
        '    <button type="button" class="btn btn-outline" id="wz-prev" ' + (step === 1 ? 'disabled' : '') + '>← Back</button>' +
        '    <div style="display:flex;gap:8px;">' +
        (step < 4
          ? '<button type="button" class="btn btn-primary" id="wz-next">Next Step →</button>'
          : '<button type="button" class="btn btn-gold" id="wz-run">Generate Explainable Recommendations</button>') +
        '    </div>' +
        '  </div>' +
        '</div>' +
        resultsHtml;

      function persistCurrentStep() {
        var s = CP.wnStorage.getState();
        var wp = s.wizardProfile;
        if (step === 1) {
          wp.currentLevel = global.document.getElementById('wz-cur').value;
          wp.completedQual = global.document.getElementById('wz-comp').value.trim();
          wp.stream = global.document.getElementById('wz-stream').value.trim();
          wp.specialisation = global.document.getElementById('wz-spec').value.trim();
        } else if (step === 2) {
          wp.marksRange = global.document.getElementById('wz-marks').value;
          wp.interests = global.document.getElementById('wz-int').value.split(',').map(function (x) { return x.trim(); }).filter(Boolean);
          wp.existingSkills = Array.from(root.querySelectorAll('.wz-sk-chk:checked')).map(function (c) { return c.value; });
          s.mySkills = wp.existingSkills.slice();
        } else if (step === 3) {
          wp.preferredField = global.document.getElementById('wz-field').value;
          wp.studyOrWork = global.document.getElementById('wz-sw').value;
          wp.sector = global.document.getElementById('wz-sec').value;
          wp.location = global.document.getElementById('wz-loc').value.trim();
          wp.budget = global.document.getElementById('wz-bud').value;
          wp.learningPref = global.document.getElementById('wz-lp').value;
        } else if (step === 4) {
          wp.goals = global.document.getElementById('wz-goals').value.trim();
        }
        CP.wnStorage.saveState(s);
      }

      var prevB = global.document.getElementById('wz-prev');
      if (prevB) prevB.addEventListener('click', function () { persistCurrentStep(); step--; render(); });
      var nextB = global.document.getElementById('wz-next');
      if (nextB) nextB.addEventListener('click', function () { persistCurrentStep(); step++; render(); });
      var runB = global.document.getElementById('wz-run');
      if (runB) {
        runB.addEventListener('click', function () {
          persistCurrentStep();
          results = CP.wnRecommender.evaluate(CP.wnStorage.getState().wizardProfile);
          CP.storage.logActivity('what-next', 'Ran What Next Decision Wizard');
          render();
        });
      }

      root.querySelectorAll('[data-wz-save]').forEach(function (b) {
        b.addEventListener('click', function () {
          CP.wnStorage.toggleSaved('savedPathways', b.getAttribute('data-wz-save'));
          CP.ui.toast('Pathway saved to your What Next dashboard.', 'success');
        });
      });
    }

    render();
    global.addEventListener('cp:language-changed', render);
  }

  CP.wnWizard = {
    initWizard: initWizard
  };
})(window);
