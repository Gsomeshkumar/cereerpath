/* CareerPath AI - Path Resolution, Navigation Helpers & Breadcrumbs */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});

  function isPagesDir() {
    var path = global.location.pathname.replace(/\\/g, '/');
    return path.indexOf('/pages/') !== -1;
  }

  function getBasePath() {
    var path = global.location.pathname.replace(/\\/g, '/');
    if (path.indexOf('/pages/what-next/') !== -1) return '../../';
    if (path.indexOf('/auth/') !== -1 || path.indexOf('/ai/') !== -1 || path.indexOf('/communication/') !== -1 || path.indexOf('/nextgen/') !== -1 || path.indexOf('/syllabus/') !== -1) return '../';
    return isPagesDir() ? '../' : '';
  }

  function url(relativeFromRoot, params) {
    var target = getBasePath() + relativeFromRoot.replace(/^\/+/, '');
    if (params && typeof params === 'object') {
      var qs = Object.keys(params)
        .filter(function (k) {
          return params[k] !== undefined && params[k] !== null && params[k] !== '';
        })
        .map(function (k) {
          return encodeURIComponent(k) + '=' + encodeURIComponent(params[k]);
        })
        .join('&');
      if (qs) target += (target.indexOf('?') === -1 ? '?' : '&') + qs;
    }
    return target;
  }

  function navigate(relativeFromRoot, params) {
    global.location.href = url(relativeFromRoot, params);
  }

  function getParam(key, fallback) {
    var sp = new URLSearchParams(global.location.search);
    return sp.has(key) ? sp.get(key) : fallback;
  }

  function getCurrentPage() {
    var path = global.location.pathname.replace(/\\/g, '/');
    var file = path.split('/').pop() || 'index.html';
    return file;
  }

  function renderBreadcrumbs(containerId, items) {
    var el = global.document.getElementById(containerId);
    if (!el || !Array.isArray(items)) return;
    el.innerHTML = items
      .map(function (item, idx) {
        var label = CP.storage.escapeHtml(item.label);
        if (item.href && idx < items.length - 1) {
          return '<a href="' + CP.storage.escapeHtml(item.href) + '">' + label + '</a> <span>›</span>';
        }
        return '<span><strong>' + label + '</strong></span>';
      })
      .join(' ');
  }

  CP.router = {
    isPagesDir: isPagesDir,
    getBasePath: getBasePath,
    url: url,
    navigate: navigate,
    getParam: getParam,
    getCurrentPage: getCurrentPage,
    renderBreadcrumbs: renderBreadcrumbs
  };
})(window);
