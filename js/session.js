/* CareerPath AI - Demo Session Guard, Persistence & First-Entry Redirects */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});
  var SESSION_KEY = (CP.storage && CP.storage.KEYS && CP.storage.KEYS.SESSION) || 'cp_session_v1';

  function readStorageSession(storeObj) {
    try {
      var raw = storeObj.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function getActiveSession() {
    var localSess = readStorageSession(global.localStorage);
    if (localSess && localSess.userId) return localSess;
    var tabSess = readStorageSession(global.sessionStorage);
    if (tabSess && tabSess.userId) return tabSess;
    return null;
  }

  function saveSession(sessionObj, remember) {
    clearSession();
    try {
      var serialized = JSON.stringify(sessionObj);
      if (remember) {
        global.localStorage.setItem(SESSION_KEY, serialized);
      } else {
        global.sessionStorage.setItem(SESSION_KEY, serialized);
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  function clearSession() {
    try { global.localStorage.removeItem(SESSION_KEY); } catch (e) {}
    try { global.sessionStorage.removeItem(SESSION_KEY); } catch (e) {}
  }

  function isValidAuthenticatedSession() {
    var sess = getActiveSession();
    if (!sess || !sess.userId) return false;
    var users = CP.storage ? CP.storage.getItem(CP.storage.KEYS.USERS, []) : [];
    return users.some(function (u) { return u.id === sess.userId; });
  }

  function isAuthRoute() {
    var path = (global.location.pathname || '').replace(/\\/g, '/').toLowerCase();
    return (
      path.indexOf('/auth/login.html') !== -1 ||
      path.indexOf('/auth/register.html') !== -1 ||
      path.indexOf('/auth/forgot-password.html') !== -1 ||
      path.indexOf('/pages/login.html') !== -1 ||
      path.indexOf('/pages/register.html') !== -1
    );
  }

  function getAuthPageUrl(pageName, params) {
    if (CP.router && CP.router.url) {
      return CP.router.url('auth/' + pageName, params);
    }
    return 'auth/' + pageName;
  }

  function getHomeUrl() {
    if (CP.router && CP.router.url) {
      return CP.router.url('index.html');
    }
    return 'index.html';
  }

  function enforceFirstEntry() {
    var path = (global.location.pathname || '').replace(/\\/g, '/').toLowerCase();
    var isLoginOrRegister =
      path.indexOf('/auth/login.html') !== -1 ||
      path.indexOf('/auth/register.html') !== -1;

    var authed = isValidAuthenticatedSession();

    if (isLoginOrRegister) {
      if (authed) {
        global.location.replace(getHomeUrl());
      }
      return;
    }

    if (isAuthRoute()) {
      return;
    }

    if (!authed) {
      if (global.document && global.document.documentElement) {
        global.document.documentElement.style.visibility = 'hidden';
      }
      global.location.replace(getAuthPageUrl('login.html'));
    }
  }

  CP.session = {
    getActiveSession: getActiveSession,
    saveSession: saveSession,
    clearSession: clearSession,
    isAuthenticated: isValidAuthenticatedSession,
    isAuthRoute: isAuthRoute,
    enforceFirstEntry: enforceFirstEntry
  };

  // Run route guard immediately before UI mounts on every page load
  enforceFirstEntry();
})(window);
