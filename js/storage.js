/* CareerPath AI - Centralized LocalStorage, Sanitization & Activity Persistence */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});

  var KEYS = {
    LANG: 'cp_lang_v1',
    CONTENT: 'cp_content_v1',
    USERS: 'cp_users_v1',
    SESSION: 'cp_session_v1',
    ACTIVITY: 'cp_activity_v1',
    LAST_RESULT: 'cp_last_result_v1'
  };

  var GLOBAL_KEYS = {
    cp_lang_v1: true,
    cp_content_v1: true,
    cp_users_v1: true,
    cp_session_v1: true,
    cp_theme_v1: true,
    cp_ai_config_v1: true
  };

  function safeParse(raw, fallback) {
    if (!raw) return fallback;
    try {
      return JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function getActiveSession() {
    var raw = null;
    try {
      raw = global.localStorage.getItem(KEYS.SESSION);
    } catch (e) {
      raw = null;
    }
    if (!raw) {
      try {
        if (global.sessionStorage) {
          raw = global.sessionStorage.getItem(KEYS.SESSION);
        }
      } catch (e2) {
        raw = null;
      }
    }
    var sess = safeParse(raw, null);
    return sess && typeof sess === 'object' ? sess : null;
  }

  function getActiveSessionScope() {
    var sess = getActiveSession();
    if (!sess) return 'guest';
    return String(sess.sessionId || sess.userId || 'guest');
  }

  function scopedKey(key) {
    if (!key || GLOBAL_KEYS[key]) return key;
    var scope = getActiveSessionScope();
    if (!scope) return key;
    var suffix = '__' + scope;
    return key.slice(-suffix.length) === suffix ? key : key + suffix;
  }

  function getItem(key, fallback) {
    var targetKey = scopedKey(key);
    try {
      return safeParse(global.localStorage.getItem(targetKey), fallback);
    } catch (e) {
      return fallback;
    }
  }

  function setItem(key, value) {
    var targetKey = scopedKey(key);
    try {
      global.localStorage.setItem(targetKey, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeText(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function isDuplicateQuestion(candidate, list) {
    if (!candidate || !Array.isArray(list)) return false;
    var candText = normalizeText(
      typeof candidate.prompt === 'object' ? candidate.prompt.en || candidate.prompt.te : candidate.prompt
    );
    if (!candText) return false;
    return list.some(function (q) {
      if (q.id === candidate.id) return false;
      var qText = normalizeText(typeof q.prompt === 'object' ? q.prompt.en || q.prompt.te : q.prompt);
      if (qText === candText) return true;
      return false;
    });
  }

  function validateImportedQuestions(arr) {
    if (!Array.isArray(arr)) {
      return { valid: false, error: 'Root JSON must be an array of question objects.' };
    }
    var forbidden = ['__proto__', 'constructor', 'prototype'];
    var sanitized = [];
    for (var i = 0; i < arr.length; i++) {
      var item = arr[i];
      if (!item || typeof item !== 'object' || Array.isArray(item)) {
        return { valid: false, error: 'Item at index ' + i + ' is not a valid object.' };
      }
      for (var k = 0; k < forbidden.length; k++) {
        if (Object.prototype.hasOwnProperty.call(item, forbidden[k])) {
          return { valid: false, error: 'Forbidden property detected at index ' + i };
        }
      }
      var promptEn = typeof item.prompt === 'object' ? item.prompt.en : item.prompt;
      if (!promptEn || typeof promptEn !== 'string') {
        return { valid: false, error: 'Missing prompt text at index ' + i };
      }
      if (!Array.isArray(item.options) || item.options.length < 2) {
        return { valid: false, error: 'Question at index ' + i + ' must have at least 2 options.' };
      }
      if (typeof item.correctIndex !== 'number' || item.correctIndex < 0 || item.correctIndex >= item.options.length) {
        return { valid: false, error: 'Invalid correctIndex at index ' + i };
      }
      sanitized.push({
        id: String(item.id || 'Q-IMP-' + Date.now() + '-' + i).slice(0, 64),
        classId: String(item.classId || 'class-10'),
        subjectId: String(item.subjectId || 'sub-10-sci'),
        textbookId: String(item.textbookId || 'tb-10-sci'),
        chapterId: String(item.chapterId || 'ch-10-sci-1'),
        topicId: String(item.topicId || 'top-10-sci-ohm'),
        subtopic: String(item.subtopic || 'Imported Topic'),
        paragraphId: String(item.paragraphId || 'para-imported'),
        questionType: String(item.questionType || 'standard'),
        difficulty: ['easy', 'medium', 'hard'].indexOf(item.difficulty) >= 0 ? item.difficulty : 'medium',
        prompt: {
          en: String(promptEn).trim(),
          te: String((typeof item.prompt === 'object' && item.prompt.te) || promptEn).trim()
        },
        context: item.context
          ? {
              en: String(typeof item.context === 'object' ? item.context.en || '' : item.context),
              te: String(typeof item.context === 'object' ? item.context.te || item.context.en || '' : item.context)
            }
          : undefined,
        options: item.options.map(function (opt) {
          if (typeof opt === 'object' && opt !== null) {
            return { en: String(opt.en || ''), te: String(opt.te || opt.en || '') };
          }
          return { en: String(opt), te: String(opt) };
        }),
        correctIndex: item.correctIndex,
        explanation: {
          en: String((item.explanation && (item.explanation.en || item.explanation)) || 'Imported demo explanation.'),
          te: String((item.explanation && (item.explanation.te || item.explanation.en || item.explanation)) || 'దిగుమతి చేసిన నమూనా వివరణ.')
        },
        incorrectReasons: {
          en: String((item.incorrectReasons && (item.incorrectReasons.en || item.incorrectReasons)) || ''),
          te: String((item.incorrectReasons && (item.incorrectReasons.te || item.incorrectReasons.en || item.incorrectReasons)) || '')
        },
        sourceRef: String(item.sourceRef || 'Imported JSON (Local Demo)'),
        sourceVerified: Boolean(item.sourceVerified),
        verificationStatus: item.verificationStatus === 'approved' ? 'approved' : 'pending',
        published: item.published !== false,
        isDemoSample: true
      });
    }
    return { valid: true, items: sanitized };
  }

  function todayStr() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  }

  function defaultActivity() {
    return {
      attempts: [],
      mockResults: [],
      bookmarks: [],
      mistakes: {},
      notes: [],
      plannerTasks: [],
      dailyGoal: 15,
      weeklyGoal: 75,
      monthlyGoal: 300,
      examCountdown: { title: 'Target Exam', date: '' },
      pomodoroSessions: 0,
      focusMinutes: 0,
      flashcards: [],
      revisionChecklist: [],
      interviews: [],
      savedInterviewQuestions: [],
      careerApplications: [],
      resumeDraft: null,
      coverLetterDraft: null,
      portfolioItems: [],
      companyChecklist: {},
      commCompleted: [],
      commQuizScores: [],
      codingCompleted: [],
      codingQuizScores: [],
      portfolioProjectsDone: [],
      doubtHistory: [],
      studyGroups: null,
      savedScholarships: [],
      savedColleges: [],
      savedNews: [],
      revisedNews: [],
      newsQuizScores: [],
      savedJobs: [],
      completedSyllabusTopics: [],
      savedSyllabusTopics: [],
      recentViewedExams: [],
      activeDates: [],
      completedTopics: [],
      flaggedQuestions: [],
      recentLog: []
    };
  }

  function getActivity() {
    var act = getItem(KEYS.ACTIVITY, null);
    if (!act || typeof act !== 'object') {
      act = defaultActivity();
      setItem(KEYS.ACTIVITY, act);
    }
    var def = defaultActivity();
    Object.keys(def).forEach(function (k) {
      if (act[k] === undefined) act[k] = def[k];
    });
    return act;
  }

  function saveActivity(act) {
    return setItem(KEYS.ACTIVITY, act);
  }

  function pushRecentLog(act, type, label) {
    act.recentLog.unshift({
      id: 'log-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      type: type,
      label: label,
      at: new Date().toISOString()
    });
    if (act.recentLog.length > 40) act.recentLog = act.recentLog.slice(0, 40);
  }

  function touchActiveDate(act) {
    var t = todayStr();
    if (act.activeDates.indexOf(t) === -1) act.activeDates.push(t);
  }

  function recordAttempt(entry) {
    var act = getActivity();
    touchActiveDate(act);
    act.attempts.push({
      questionId: entry.questionId,
      topicId: entry.topicId || '',
      chapterId: entry.chapterId || '',
      subjectId: entry.subjectId || '',
      classId: entry.classId || '',
      isCorrect: Boolean(entry.isCorrect),
      selectedIndex: entry.selectedIndex,
      mode: entry.mode || 'practice',
      at: new Date().toISOString()
    });
    if (!entry.isCorrect) {
      var prev = act.mistakes[entry.questionId] || { count: 0, resolved: false };
      act.mistakes[entry.questionId] = {
        count: prev.count + 1,
        lastWrongAt: new Date().toISOString(),
        resolved: false
      };
    } else if (act.mistakes[entry.questionId]) {
      act.mistakes[entry.questionId].resolved = true;
      act.mistakes[entry.questionId].resolvedAt = new Date().toISOString();
    }
    pushRecentLog(act, 'attempt', (entry.isCorrect ? 'Correct: ' : 'Needs Review: ') + entry.questionId);
    saveActivity(act);
    return act;
  }

  function toggleBookmark(questionId) {
    var act = getActivity();
    var idx = act.bookmarks.indexOf(questionId);
    var added = false;
    if (idx === -1) {
      act.bookmarks.push(questionId);
      added = true;
      pushRecentLog(act, 'bookmark', 'Bookmarked ' + questionId);
    } else {
      act.bookmarks.splice(idx, 1);
    }
    saveActivity(act);
    return added;
  }

  function isBookmarked(questionId) {
    return getActivity().bookmarks.indexOf(questionId) !== -1;
  }

  function flagQuestion(questionId, reason) {
    var act = getActivity();
    act.flaggedQuestions.push({
      questionId: questionId,
      reason: String(reason || 'Reported for review').slice(0, 240),
      at: new Date().toISOString()
    });
    pushRecentLog(act, 'flag', 'Flagged ' + questionId);
    saveActivity(act);
  }

  function saveMockResult(result) {
    var act = getActivity();
    touchActiveDate(act);
    act.mockResults.unshift(result);
    pushRecentLog(act, 'mock', 'Mock Test: ' + result.title + ' (' + result.accuracy + '%)');
    saveActivity(act);
    setItem(KEYS.LAST_RESULT, result);
  }

  function toggleTopicCompleted(topicId) {
    var act = getActivity();
    touchActiveDate(act);
    var idx = act.completedTopics.indexOf(topicId);
    var done = false;
    if (idx === -1) {
      act.completedTopics.push(topicId);
      done = true;
      pushRecentLog(act, 'topic', 'Completed topic ' + topicId);
    } else {
      act.completedTopics.splice(idx, 1);
    }
    saveActivity(act);
    return done;
  }

  function computeStreak(activeDates) {
    if (!Array.isArray(activeDates) || activeDates.length === 0) return 0;
    var set = new Set(activeDates);
    var streak = 0;
    var d = new Date();
    for (var i = 0; i < 365; i++) {
      var iso =
        d.getFullYear() +
        '-' +
        String(d.getMonth() + 1).padStart(2, '0') +
        '-' +
        String(d.getDate()).padStart(2, '0');
      if (set.has(iso)) {
        streak++;
        d.setDate(d.getDate() - 1);
      } else if (i === 0) {
        // If not active yet today, check yesterday
        d.setDate(d.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  }

  function logActivity(type, label) {
    var act = getActivity();
    touchActiveDate(act);
    pushRecentLog(act, type, label);
    saveActivity(act);
    return act;
  }

  function resetCurrentSessionStorage() {
    var scope = getActiveSessionScope();
    var suffix = '__' + scope;
    try {
      var toRemove = [];
      for (var i = 0; i < global.localStorage.length; i++) {
        var k = global.localStorage.key(i);
        if (k && k.slice(-suffix.length) === suffix) {
          toRemove.push(k);
        }
      }
      toRemove.forEach(function (k) {
        global.localStorage.removeItem(k);
      });
    } catch (e) {
      // ignore
    }
  }

  function resetAllDemoData() {
    resetCurrentSessionStorage();
    Object.keys(KEYS).forEach(function (k) {
      if (GLOBAL_KEYS[KEYS[k]]) return;
      try {
        global.localStorage.removeItem(KEYS[k]);
        global.localStorage.removeItem(scopedKey(KEYS[k]));
      } catch (e) {
        // ignore
      }
    });
  }

  CP.storage = {
    KEYS: KEYS,
    getActiveSession: getActiveSession,
    getActiveSessionScope: getActiveSessionScope,
    scopedKey: scopedKey,
    resetCurrentSessionStorage: resetCurrentSessionStorage,
    getItem: getItem,
    setItem: setItem,
    escapeHtml: escapeHtml,
    normalizeText: normalizeText,
    isDuplicateQuestion: isDuplicateQuestion,
    validateImportedQuestions: validateImportedQuestions,
    todayStr: todayStr,
    getActivity: getActivity,
    saveActivity: saveActivity,
    recordAttempt: recordAttempt,
    toggleBookmark: toggleBookmark,
    isBookmarked: isBookmarked,
    flagQuestion: flagQuestion,
    saveMockResult: saveMockResult,
    toggleTopicCompleted: toggleTopicCompleted,
    logActivity: logActivity,
    computeStreak: computeStreak,
    resetAllDemoData: resetAllDemoData
  };
})(window);
