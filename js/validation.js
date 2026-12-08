/* CareerPath AI - Frontend Auth Form Validation & Password Strength Helpers */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});

  function trim(v) {
    return String(v || '').trim();
  }

  function isEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trim(email));
  }

  function normalizeMobile(mobile) {
    return String(mobile || '').replace(/[^\d]/g, '');
  }

  function isMobile(mobile) {
    var digits = normalizeMobile(mobile);
    if (digits.length === 12 && digits.indexOf('91') === 0) {
      digits = digits.slice(2);
    }
    return /^[6-9]\d{9}$/.test(digits) || (digits.length >= 10 && digits.length <= 13);
  }

  function passwordStrength(pw) {
    var s = String(pw || '');
    if (!s) {
      return { score: 0, label: 'Enter password', pct: 0, color: '#94A3B8' };
    }
    var pts = 0;
    if (s.length >= 6) pts += 1;
    if (s.length >= 8) pts += 1;
    if (/[a-z]/.test(s) && /[A-Z]/.test(s)) pts += 1;
    if (/\d/.test(s)) pts += 1;
    if (/[^A-Za-z0-9]/.test(s)) pts += 1;

    if (pts <= 1) return { score: 1, label: 'Weak — add 8+ chars & numbers', pct: 25, color: '#EF4444' };
    if (pts === 2) return { score: 2, label: 'Fair — add uppercase or symbol', pct: 50, color: '#F59E0B' };
    if (pts === 3 || pts === 4) return { score: 3, label: 'Good demo password', pct: 78, color: '#3B82F6' };
    return { score: 4, label: 'Strong demo password', pct: 100, color: '#10B981' };
  }

  function validateLogin(data) {
    var errors = {};
    var email = trim(data.email);
    var password = String(data.password || '');

    if (!email) {
      errors.email = 'Email address is required.';
    } else if (!isEmail(email)) {
      errors.email = 'Please enter a valid email address.';
    }

    if (!password) {
      errors.password = 'Password is required.';
    } else if (password.length < 4) {
      errors.password = 'Password must be at least 4 characters.';
    }

    return {
      ok: Object.keys(errors).length === 0,
      errors: errors
    };
  }

  function validateRegistration(data, existingUsers) {
    var errors = {};
    var fullName = trim(data.fullName);
    var email = trim(data.email).toLowerCase();
    var mobile = trim(data.mobile);
    var dob = trim(data.dob);
    var state = trim(data.state);
    var district = trim(data.district);
    var educationLevel = trim(data.educationLevel);
    var currentClass = trim(data.currentClass);
    var password = String(data.password || '');
    var confirmPassword = String(data.confirmPassword || '');

    if (fullName.length < 2) {
      errors.fullName = 'Full name must be at least 2 characters.';
    }

    if (!email) {
      errors.email = 'Email address is required.';
    } else if (!isEmail(email)) {
      errors.email = 'Enter a valid email address (e.g. name@example.com).';
    } else if (Array.isArray(existingUsers) && existingUsers.some(function (u) { return u.email === email; })) {
      errors.email = 'An account with this email already exists. Please login instead.';
    }

    if (!mobile) {
      errors.mobile = 'Mobile number is required.';
    } else if (!isMobile(mobile)) {
      errors.mobile = 'Enter a valid 10-digit mobile number.';
    }

    if (!dob) {
      errors.dob = 'Date of birth is required.';
    } else {
      var parsed = new Date(dob);
      var today = new Date();
      if (isNaN(parsed.getTime()) || parsed > today || parsed.getFullYear() < 1940) {
        errors.dob = 'Enter a valid past date of birth.';
      }
    }

    if (!state) {
      errors.state = 'State is required.';
    }
    if (!district) {
      errors.district = 'District is required.';
    }
    if (!educationLevel) {
      errors.educationLevel = 'Please select your education level.';
    }
    if (!currentClass) {
      errors.currentClass = 'Current class or qualification is required.';
    }

    if (!password) {
      errors.password = 'Create a demo password.';
    } else if (password.length < 6) {
      errors.password = 'Password must be at least 6 characters long.';
    }

    if (!confirmPassword) {
      errors.confirmPassword = 'Please confirm your password.';
    } else if (password !== confirmPassword) {
      errors.confirmPassword = 'Passwords do not match.';
    }

    if (!data.acceptTerms) {
      errors.acceptTerms = 'Please accept the Demo Terms & Privacy Notice to continue.';
    }

    return {
      ok: Object.keys(errors).length === 0,
      errors: errors
    };
  }

  CP.validation = {
    isEmail: isEmail,
    isMobile: isMobile,
    normalizeMobile: normalizeMobile,
    passwordStrength: passwordStrength,
    validateLogin: validateLogin,
    validateRegistration: validateRegistration
  };
})(window);
