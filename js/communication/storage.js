/* Communication & Personality Development Academy - Data & LocalStorage Manager */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});
  var CM = (CP.commAcademy = CP.commAcademy || {});
  var STATE_KEY = 'cp_comm_academy_v1';

  var DEFAULT_STATE = {
    completed: {
      english: [],
      spoken: [],
      listening: [],
      reading: [],
      writing: [],
      grammar: [],
      vocabulary: [],
      speaking: [],
      gd: [],
      interview: [],
      softSkills: []
    },
    dailyLog: {},
    vocabBookmarks: [],
    writingDrafts: {},
    testScores: [],
    weeklyGoals: {
      lessonsTarget: 10,
      wordsTarget: 20,
      speakingTarget: 5
    },
    gdSelfChecks: {}
  };

  var dataCache = null;
  var loadPromise = null;

  function fetchJson(file) {
    var base = CP.router ? CP.router.getBasePath() : '../';
    return fetch(base + 'data/communication/' + file).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status + ' for ' + file);
      return r.json();
    });
  }

  function loadAllData() {
    if (loadPromise) return loadPromise;
    loadPromise = Promise.all([
      fetchJson('lessons.json'),
      fetchJson('grammar.json'),
      fetchJson('vocabulary.json'),
      fetchJson('conversations.json'),
      fetchJson('speaking-topics.json'),
      fetchJson('gd-topics.json'),
      fetchJson('interview-questions.json'),
      fetchJson('challenges.json'),
      fetchJson('translations.json')
    ]).then(function (res) {
      dataCache = {
        lessons: res[0],
        grammar: res[1],
        vocabulary: res[2],
        conversations: res[3],
        speakingTopics: res[4],
        gd: res[5],
        interviewQuestions: res[6],
        challenges: res[7],
        translations: res[8]
      };
      return dataCache;
    });
    return loadPromise;
  }

  function getState() {
    var raw = CP.storage.getItem(STATE_KEY, {});
    var st = Object.assign({}, DEFAULT_STATE, raw);
    st.completed = Object.assign({}, DEFAULT_STATE.completed, raw.completed || {});
    st.weeklyGoals = Object.assign({}, DEFAULT_STATE.weeklyGoals, raw.weeklyGoals || {});
    return st;
  }

  function saveState(st) {
    CP.storage.setItem(STATE_KEY, st);
  }

  function toggleComplete(bucket, id) {
    var st = getState();
    var arr = st.completed[bucket] || [];
    var idx = arr.indexOf(id);
    if (idx === -1) arr.push(id);
    else arr.splice(idx, 1);
    st.completed[bucket] = arr;
    saveState(st);
    return idx === -1;
  }

  function markComplete(bucket, id) {
    var st = getState();
    var arr = st.completed[bucket] || [];
    if (arr.indexOf(id) === -1) {
      arr.push(id);
      st.completed[bucket] = arr;
      saveState(st);
    }
  }

  function isComplete(bucket, id) {
    var st = getState();
    return (st.completed[bucket] || []).indexOf(id) !== -1;
  }

  function toggleDailyChallenge(id) {
    var st = getState();
    var today = CP.storage.todayStr();
    var dayArr = st.dailyLog[today] || [];
    var idx = dayArr.indexOf(id);
    if (idx === -1) dayArr.push(id);
    else dayArr.splice(idx, 1);
    st.dailyLog[today] = dayArr;
    saveState(st);
    return idx === -1;
  }

  function getTodayChallenges() {
    var st = getState();
    var today = CP.storage.todayStr();
    return st.dailyLog[today] || [];
  }

  function toggleVocabBookmark(id) {
    var st = getState();
    var idx = st.vocabBookmarks.indexOf(id);
    if (idx === -1) st.vocabBookmarks.push(id);
    else st.vocabBookmarks.splice(idx, 1);
    saveState(st);
    return idx === -1;
  }

  function saveDraft(key, text) {
    var st = getState();
    st.writingDrafts[key] = text;
    saveState(st);
  }

  function recordTestScore(entry) {
    var st = getState();
    st.testScores.unshift(entry);
    st.testScores = st.testScores.slice(0, 30);
    saveState(st);
  }

  function scheduleInPlanner(title, mins) {
    var act = CP.storage.getActivity();
    act.plannerTasks = act.plannerTasks || [];
    act.plannerTasks.unshift({
      id: 'comm-task-' + Date.now(),
      title: 'Communication: ' + title,
      classLabel: 'Communication',
      subjectName: 'Communication Academy',
      chapterTitle: title,
      topicTitle: 'Practice Session',
      date: CP.storage.todayStr(),
      startTime: '18:00',
      durationMins: Number(mins || 20),
      priority: 'Medium',
      completed: false,
      createdAt: new Date().toISOString()
    });
    CP.storage.setItem('cp_activity_v1', act);
    if (CP.ui && CP.ui.toast) CP.ui.toast('Added "' + title + '" to Study Planner!', 'success');
  }

  CM.storage = {
    loadAllData: loadAllData,
    getData: function () { return dataCache; },
    getState: getState,
    saveState: saveState,
    toggleComplete: toggleComplete,
    markComplete: markComplete,
    isComplete: isComplete,
    toggleDailyChallenge: toggleDailyChallenge,
    getTodayChallenges: getTodayChallenges,
    toggleVocabBookmark: toggleVocabBookmark,
    saveDraft: saveDraft,
    recordTestScore: recordTestScore,
    scheduleInPlanner: scheduleInPlanner
  };
})(window);
