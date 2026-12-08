/* CareerPath AI - What Next? LocalStorage Persistence & Theme Manager */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});
  var WN_KEY = 'cp_whatnext_v1';
  var THEME_KEY = 'cp_theme_v1';

  function defaultState() {
    return {
      selectedQualification: '',
      savedPathways: [],
      savedCourses: [],
      completedCourses: [],
      mySkills: ['HTML', 'CSS', 'Communication'],
      compareIds: ['path-software-dev', 'path-data-analyst', 'path-civil-services'],
      wizardProfile: {
        currentLevel: 'ug',
        completedQual: '10+2 MPC',
        stream: 'BTech / BSc',
        specialisation: 'Computer Science / General',
        marksRange: '70-85%',
        interests: ['Technology', 'Problem Solving'],
        existingSkills: ['HTML', 'Python'],
        preferredField: 'IT Careers',
        studyOrWork: 'both',
        sector: 'either',
        location: 'India (Any City)',
        budget: 'low-moderate',
        learningPref: 'hands-on',
        goals: 'Build strong skills and secure a stable career or higher degree.'
      },
      roadmapStages: [
        { stage: 1, title: 'Stage 1: Current Education', tasks: [], done: false },
        { stage: 2, title: 'Stage 2: Next Education Choice', tasks: [], done: false },
        { stage: 3, title: 'Stage 3: Eligibility Verification', tasks: [], done: false },
        { stage: 4, title: 'Stage 4: Entrance Preparation', tasks: [], done: false },
        { stage: 5, title: 'Stage 5: Course Admission', tasks: [], done: false },
        { stage: 6, title: 'Stage 6: Skill Development', tasks: [], done: false },
        { stage: 7, title: 'Stage 7: Practical Projects', tasks: [], done: false },
        { stage: 8, title: 'Stage 8: Internship', tasks: [], done: false },
        { stage: 9, title: 'Stage 9: Resume and Portfolio', tasks: [], done: false },
        { stage: 10, title: 'Stage 10: Interview Preparation', tasks: [], done: false },
        { stage: 11, title: 'Stage 11: Job or Higher Education', tasks: [], done: false },
        { stage: 12, title: 'Stage 12: Long-term Career Growth', tasks: [], done: false }
      ],
      journeyEntries: [],
      examReflections: []
    };
  }

  function getState() {
    var s = CP.storage.getItem(WN_KEY, null);
    var def = defaultState();
    if (!s || typeof s !== 'object') {
      CP.storage.setItem(WN_KEY, def);
      return def;
    }
    Object.keys(def).forEach(function (k) {
      if (s[k] === undefined) s[k] = def[k];
    });
    return s;
  }

  function saveState(state) {
    return CP.storage.setItem(WN_KEY, state);
  }

  function toggleSaved(listKey, id) {
    var st = getState();
    if (!Array.isArray(st[listKey])) st[listKey] = [];
    var idx = st[listKey].indexOf(id);
    var added = false;
    if (idx === -1) {
      st[listKey].push(id);
      added = true;
    } else {
      st[listKey].splice(idx, 1);
    }
    saveState(st);
    CP.storage.logActivity('what-next', (added ? 'Saved ' : 'Removed ') + id);
    return added;
  }

  function getTheme() {
    var t = CP.storage.getItem(THEME_KEY, 'light');
    return t === 'dark' ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    var next = theme === 'dark' ? 'dark' : 'light';
    CP.storage.setItem(THEME_KEY, next);
    if (global.document && global.document.documentElement) {
      global.document.documentElement.setAttribute('data-theme', next);
    }
    return next;
  }

  function toggleTheme() {
    return applyTheme(getTheme() === 'dark' ? 'light' : 'dark');
  }

  CP.wnStorage = {
    KEY: WN_KEY,
    getState: getState,
    saveState: saveState,
    toggleSaved: toggleSaved,
    getTheme: getTheme,
    applyTheme: applyTheme,
    toggleTheme: toggleTheme
  };
})(window);
