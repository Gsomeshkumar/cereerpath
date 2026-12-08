/* CareerPath AI - Frontend Demo Registration, Login & Profile (Non-Production Demo Only) */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});

  function getUsers() {
    return CP.storage.getItem(CP.storage.KEYS.USERS, []);
  }

  function saveUsers(users) {
    return CP.storage.setItem(CP.storage.KEYS.USERS, users);
  }

  function getSession() {
    if (CP.session && CP.session.getActiveSession) {
      return CP.session.getActiveSession();
    }
    return CP.storage.getItem(CP.storage.KEYS.SESSION, null);
  }

  function getCurrentUser() {
    var session = getSession();
    if (!session || !session.userId) return null;
    var users = getUsers();
    for (var i = 0; i < users.length; i++) {
      if (users[i].id === session.userId) return users[i];
    }
    return null;
  }

  function hasEmail(email) {
    var clean = String(email || '').trim().toLowerCase();
    if (!clean) return false;
    return getUsers().some(function (u) { return u.email === clean; });
  }

  // Non-cryptographic demo fingerprint — we NEVER store plaintext passwords in LocalStorage
  function demoCheckToken(password) {
    var str = String(password || '');
    var hash = 0;
    for (var i = 0; i < str.length; i++) {
      hash = (hash << 5) - hash + str.charCodeAt(i);
      hash |= 0;
    }
    return 'demo-tok-' + Math.abs(hash).toString(36);
  }

  function generateSessionId() {
    return 'sess-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6);
  }

  function persistSession(userId, remember) {
    var payload = {
      sessionId: generateSessionId(),
      userId: userId,
      remember: Boolean(remember),
      loginAt: new Date().toISOString()
    };
    if (CP.session && CP.session.saveSession) {
      return CP.session.saveSession(payload, Boolean(remember));
    }
    return CP.storage.setItem(CP.storage.KEYS.SESSION, payload);
  }

  function registerDemoUser(payload, opts) {
    var options = opts || {};
    var autoSignIn = options.autoSignIn === true;
    var email = String(payload.email || '').trim().toLowerCase();

    if (!email || !payload.fullName) {
      return { ok: false, error: 'Full name and email are required.' };
    }
    var users = getUsers();
    if (users.some(function (u) { return u.email === email; })) {
      return { ok: false, error: 'An account with this email already exists. Please login instead.' };
    }

    var user = {
      id: 'usr-' + Date.now(),
      fullName: String(payload.fullName).trim(),
      email: email,
      mobile: String(payload.mobile || '').trim(),
      dob: String(payload.dob || '').trim(),
      gender: String(payload.gender || '').trim(),
      demoToken: demoCheckToken(payload.password || 'demo1234'),
      state: String(payload.state || 'Andhra Pradesh').trim(),
      district: String(payload.district || '').trim(),
      educationLevel: String(payload.educationLevel || 'School Student').trim(),
      currentClass: String(payload.currentClass || 'Class 10').trim(),
      preferredLanguage: payload.preferredLanguage === 'te' ? 'te' : 'en',
      targetExam: String(payload.targetExam || 'General Preparation').trim(),
      interests: Array.isArray(payload.interests) ? payload.interests : [],
      acceptedTermsAt: new Date().toISOString(),
      createdAt: new Date().toISOString(),
      isDemoProfile: true
    };
    users.push(user);
    saveUsers(users);

    if (CP.lang && CP.lang.setLanguage) {
      CP.lang.setLanguage(user.preferredLanguage);
    }

    if (autoSignIn) {
      persistSession(user.id, true);
    }
    return { ok: true, user: user };
  }

  function loginDemoUser(email, password, remember) {
    var cleanEmail = String(email || '').trim().toLowerCase();
    var users = getUsers();
    var match = null;
    for (var i = 0; i < users.length; i++) {
      if (users[i].email === cleanEmail) {
        match = users[i];
        break;
      }
    }
    if (!match) {
      return { ok: false, error: 'No demo account found for this email. Please create an account first.' };
    }
    if (!password || (match.demoToken && match.demoToken !== demoCheckToken(password))) {
      return { ok: false, error: 'Incorrect password for this demo account. Please try again.' };
    }

    persistSession(match.id, Boolean(remember));
    if (match.preferredLanguage && CP.lang && CP.lang.setLanguage) {
      CP.lang.setLanguage(match.preferredLanguage);
    }
    return { ok: true, user: match };
  }

  function updateCurrentUser(updates) {
    var session = getSession();
    if (!session || !session.userId) return { ok: false, error: 'Not signed in.' };
    var users = getUsers();
    for (var i = 0; i < users.length; i++) {
      if (users[i].id === session.userId) {
        Object.assign(users[i], updates);
        saveUsers(users);
        if (updates.preferredLanguage && CP.lang && CP.lang.setLanguage) {
          CP.lang.setLanguage(updates.preferredLanguage);
        }
        return { ok: true, user: users[i] };
      }
    }
    return { ok: false, error: 'Profile not found.' };
  }

  function logout(redirectToLogin) {
    if (CP.session && CP.session.clearSession) {
      CP.session.clearSession();
    } else {
      try { global.localStorage.removeItem(CP.storage.KEYS.SESSION); } catch (e) {}
      try { global.sessionStorage.removeItem(CP.storage.KEYS.SESSION); } catch (e) {}
    }
    if (redirectToLogin !== false && CP.router && CP.router.navigate) {
      CP.router.navigate('auth/login.html', { loggedOut: '1' });
    }
  }

  function createQuickDemoStudent() {
    var email = 'demo.student@careerpath.local';
    var users = getUsers();
    var existing = users.find(function (u) { return u.email === email; });
    if (existing) {
      persistSession(existing.id, true);
      return existing;
    }
    var res = registerDemoUser(
      {
        fullName: 'Aarav Reddy (Demo Student)',
        email: email,
        mobile: '9876543210',
        dob: '2007-05-14',
        gender: 'Prefer not to say',
        password: 'demo-user',
        educationLevel: 'School Student',
        currentClass: 'Class 10',
        state: 'Andhra Pradesh',
        district: 'Visakhapatnam',
        preferredLanguage: CP.lang ? CP.lang.getLanguage() : 'en',
        targetExam: 'UPSC Civil Services (CSE)',
        interests: ['Science', 'Polity', 'Mathematics']
      },
      { autoSignIn: true }
    );
    return res.user;
  }

  function startFreshSession(overrides) {
    var current = getCurrentUser();
    var sess = getSession();
    if (overrides && typeof overrides === 'object' && overrides.educationLevel) {
      var levelSlug = String(overrides.educationLevel).toLowerCase().replace(/[^a-z0-9]+/g, '-');
      var roleEmail = 'demo.' + levelSlug + '@careerpath.local';
      var users = getUsers();
      var roleUser = users.find(function (u) { return u.email === roleEmail; });
      if (roleUser) {
        persistSession(roleUser.id, true);
        return { user: roleUser, session: getSession() };
      }
      var reg = registerDemoUser(
        {
          fullName: overrides.fullName || (overrides.educationLevel + ' (Demo)'),
          email: roleEmail,
          mobile: '9876543210',
          dob: '2005-06-15',
          gender: 'Prefer not to say',
          password: 'demo-user',
          educationLevel: overrides.educationLevel,
          currentClass: overrides.currentClass || '',
          state: 'Andhra Pradesh',
          district: 'Visakhapatnam',
          preferredLanguage: CP.lang ? CP.lang.getLanguage() : 'en',
          targetExam: overrides.targetExam || 'Career Mastery',
          interests: overrides.interests || ['Practice', 'Syllabus']
        },
        { autoSignIn: true, remember: true }
      );
      return { user: reg.user, session: getSession() };
    }
    if (current) {
      var remember = sess && typeof sess.remember === 'boolean' ? sess.remember : true;
      persistSession(current.id, remember);
      return { user: current, session: getSession() };
    }
    var demo = createQuickDemoStudent();
    return { user: demo, session: getSession() };
  }

  function getInitials(name) {
    var clean = String(name || 'Student').trim();
    if (!clean) return 'CP';
    var parts = clean.split(/\s+/).filter(Boolean);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function isSafeAvatarSrc(src) {
    if (typeof src !== 'string') return false;
    var trimmed = src.trim();
    if (!/^data:image\/(png|jpeg|jpg|webp|svg\+xml)(;charset=utf-8)?(;base64)?,/i.test(trimmed)) {
      return false;
    }
    if (/svg\+xml/i.test(trimmed) && /<script/i.test(decodeURIComponent(trimmed))) {
      return false;
    }
    return true;
  }

  function buildAvatarDataUrl(options) {
    var opts = options || {};
    var initials = String(opts.initials || getInitials(opts.name || 'Student')).slice(0, 2).toUpperCase();
    var badge = String(opts.badge || '🎓').slice(0, 4);
    var bgStart = /^#[0-9a-fA-F]{3,8}$/.test(String(opts.bgStart || '')) ? opts.bgStart : '#059669';
    var bgEnd = /^#[0-9a-fA-F]{3,8}$/.test(String(opts.bgEnd || '')) ? opts.bgEnd : '#065f46';
    var safeInitials = initials.replace(/[<>&"']/g, '');
    var safeBadge = badge.replace(/[<>&"']/g, '');
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="' + bgStart + '"/>' +
      '<stop offset="100%" stop-color="' + bgEnd + '"/>' +
      '</linearGradient></defs>' +
      '<rect width="120" height="120" rx="60" fill="url(#g)"/>' +
      '<circle cx="92" cy="28" r="18" fill="rgba(255,255,255,0.14)"/>' +
      '<circle cx="24" cy="96" r="14" fill="rgba(255,255,255,0.10)"/>' +
      '<text x="60" y="64" text-anchor="middle" dominant-baseline="central" font-family="Segoe UI, Arial, sans-serif" font-size="40" font-weight="800" fill="#ffffff">' + safeInitials + '</text>' +
      '<circle cx="94" cy="92" r="18" fill="#ffffff" stroke="' + bgEnd + '" stroke-width="3"/>' +
      '<text x="94" y="94" text-anchor="middle" dominant-baseline="central" font-size="18">' + safeBadge + '</text>' +
      '</svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  function getUserAvatarHtml(user, sizePx) {
    var size = Math.max(18, Math.min(160, Number(sizePx) || 32));
    var fontSize = Math.max(11, Math.round(size * 0.4));
    var name = (user && (user.fullName || user.email)) || 'Student';
    var esc = CP.storage && CP.storage.escapeHtml ? CP.storage.escapeHtml : function (v) { return String(v || ''); };
    var altText = esc(name + ' profile photo');
    if (user && isSafeAvatarSrc(user.profilePhoto)) {
      return '<img src="' + esc(user.profilePhoto.trim()) + '" alt="' + altText + '" width="' + size + '" height="' + size + '" style="width:' + size + 'px;height:' + size + 'px;border-radius:999px;object-fit:cover;display:inline-block;flex-shrink:0;border:2px solid rgba(5,150,105,0.28);background:#ecfdf5;" />';
    }
    var initials = esc(getInitials(name));
    return '<span aria-hidden="true" style="width:' + size + 'px;height:' + size + 'px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;background:linear-gradient(135deg,#059669,#047857);color:#ffffff;font-weight:800;font-size:' + fontSize + 'px;line-height:1;letter-spacing:0.02em;border:2px solid rgba(255,255,255,0.65);box-shadow:0 2px 6px rgba(5,150,105,0.22);">' + initials + '</span>';
  }

  CP.auth = {
    getCurrentUser: getCurrentUser,
    hasEmail: hasEmail,
    registerDemoUser: registerDemoUser,
    loginDemoUser: loginDemoUser,
    updateCurrentUser: updateCurrentUser,
    logout: logout,
    createQuickDemoStudent: createQuickDemoStudent,
    startFreshSession: startFreshSession,
    buildAvatarDataUrl: buildAvatarDataUrl,
    getUserAvatarHtml: getUserAvatarHtml
  };
})(window);
