/* CareerPath AI - 3D Education-Themed Animated Background & Section Scenes */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});
  var doc = global.document;
  var svgUid = 0;

  function uid(prefix) {
    svgUid += 1;
    return 'cp3d_' + prefix + '_' + svgUid;
  }

  var SVG_OBJECTS = {
    gradCap: function (w) {
      var gTop = uid('capT');
      var gGold = uid('capG');
      return (
        '<svg viewBox="0 0 120 96" width="' + w + '" aria-hidden="true">' +
        '  <defs>' +
        '    <linearGradient id="' + gTop + '" x1="0" y1="0" x2="1" y2="1">' +
        '      <stop offset="0%" stop-color="#8B68F2"/><stop offset="55%" stop-color="#7046E8"/><stop offset="100%" stop-color="#17213A"/>' +
        '    </linearGradient>' +
        '    <linearGradient id="' + gGold + '" x1="0" y1="0" x2="1" y2="1">' +
        '      <stop offset="0%" stop-color="#F6DC8C"/><stop offset="100%" stop-color="#D6AD55"/>' +
        '    </linearGradient>' +
        '  </defs>' +
        '  <path d="M28 46 L28 65 C28 74 44 80 60 80 C76 80 92 74 92 65 L92 46 Z" fill="#17213A" opacity="0.92"/>' +
        '  <path d="M28 46 C44 54 76 54 92 46 L92 53 C76 61 44 61 28 53 Z" fill="#7046E8" opacity="0.5"/>' +
        '  <polygon points="60,12 114,36 60,58 6,36" fill="url(#' + gTop + ')" stroke="#EDE8FF" stroke-width="1.5"/>' +
        '  <polygon points="60,58 114,36 114,40 60,62 6,40 6,36" fill="#17213A" opacity="0.45"/>' +
        '  <circle cx="60" cy="35" r="4.5" fill="url(#' + gGold + ')"/>' +
        '  <path d="M60 35 Q84 40 94 56 L94 74" fill="none" stroke="url(#' + gGold + ')" stroke-width="2.6" stroke-linecap="round"/>' +
        '  <path d="M89 72 L99 72 L101 86 C97 88 91 88 87 86 Z" fill="url(#' + gGold + ')" class="cp-gold-shimmer"/>' +
        '</svg>'
      );
    },

    openBook: function (w) {
      var gCov = uid('bkC');
      var gPgL = uid('bkL');
      var gPgR = uid('bkR');
      return (
        '<svg viewBox="0 0 128 96" width="' + w + '" aria-hidden="true">' +
        '  <defs>' +
        '    <linearGradient id="' + gCov + '" x1="0" y1="0" x2="1" y2="1">' +
        '      <stop offset="0%" stop-color="#8A64F6"/><stop offset="100%" stop-color="#7046E8"/>' +
        '    </linearGradient>' +
        '    <linearGradient id="' + gPgL + '" x1="0" y1="0" x2="1" y2="0">' +
        '      <stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#EDE8FF"/>' +
        '    </linearGradient>' +
        '    <linearGradient id="' + gPgR + '" x1="0" y1="0" x2="1" y2="0">' +
        '      <stop offset="0%" stop-color="#E5EEFF"/><stop offset="100%" stop-color="#FFFFFF"/>' +
        '    </linearGradient>' +
        '  </defs>' +
        '  <path d="M10 26 L64 36 L118 26 L122 76 L64 86 L6 76 Z" fill="url(#' + gCov + ')"/>' +
        '  <path d="M14 21 Q40 16 64 29 L64 78 Q40 66 12 71 Z" fill="url(#' + gPgL + ')" stroke="#D7CEFB" stroke-width="1"/>' +
        '  <path d="M114 21 Q88 16 64 29 L64 78 Q88 66 116 71 Z" fill="url(#' + gPgR + ')" stroke="#D5E3FF" stroke-width="1"/>' +
        '  <line x1="64" y1="29" x2="64" y2="79" stroke="#7046E8" stroke-width="2" opacity="0.5"/>' +
        '  <path d="M24 35 Q42 33 56 39 M24 46 Q42 44 56 50 M24 57 Q42 55 56 61" stroke="#7046E8" stroke-width="2" stroke-linecap="round" opacity="0.32" fill="none"/>' +
        '  <path d="M72 39 Q86 33 104 35 M72 50 Q86 44 104 46 M72 61 Q86 55 104 57" stroke="#7046E8" stroke-width="2" stroke-linecap="round" opacity="0.32" fill="none"/>' +
        '  <path d="M84 23 L92 22 L92 48 L88 43 L84 48 Z" fill="#D6AD55" class="cp-gold-shimmer"/>' +
        '</svg>'
      );
    },

    bookStack: function (w) {
      return (
        '<svg viewBox="0 0 124 108" width="' + w + '" aria-hidden="true">' +
        '  <rect x="14" y="68" width="94" height="22" rx="5" fill="#7046E8"/>' +
        '  <rect x="20" y="72" width="82" height="12" rx="3" fill="#FFFFFF"/>' +
        '  <rect x="14" y="68" width="12" height="22" rx="4" fill="#542DC7"/>' +
        '  <rect x="22" y="44" width="88" height="21" rx="5" fill="#D6AD55" class="cp-gold-shimmer"/>' +
        '  <rect x="28" y="48" width="76" height="11" rx="3" fill="#FFFDF7"/>' +
        '  <rect x="22" y="44" width="12" height="21" rx="4" fill="#B58C35"/>' +
        '  <g transform="rotate(-6 62 30)">' +
        '    <rect x="24" y="20" width="80" height="20" rx="5" fill="#5E85E6"/>' +
        '    <rect x="30" y="24" width="68" height="10" rx="3" fill="#E5EEFF"/>' +
        '    <rect x="24" y="20" width="11" height="20" rx="4" fill="#17213A"/>' +
        '  </g>' +
        '</svg>'
      );
    },

    trophy: function (w) {
      var gTr = uid('trG');
      return (
        '<svg viewBox="0 0 104 114" width="' + w + '" aria-hidden="true">' +
        '  <defs>' +
        '    <linearGradient id="' + gTr + '" x1="0" y1="0" x2="1" y2="1">' +
        '      <stop offset="0%" stop-color="#FCE59B"/><stop offset="48%" stop-color="#D6AD55"/><stop offset="100%" stop-color="#9F7826"/>' +
        '    </linearGradient>' +
        '  </defs>' +
        '  <path d="M26 24 C10 24 10 52 28 54" fill="none" stroke="url(#' + gTr + ')" stroke-width="5.5" stroke-linecap="round"/>' +
        '  <path d="M78 24 C94 24 94 52 76 54" fill="none" stroke="url(#' + gTr + ')" stroke-width="5.5" stroke-linecap="round"/>' +
        '  <path d="M26 16 L78 16 L73 52 C70 67 61 73 52 73 C43 73 34 67 31 52 Z" fill="url(#' + gTr + ')" class="cp-gold-shimmer"/>' +
        '  <path d="M35 22 L43 22 L40 58 C37 54 35 45 35 22 Z" fill="#FFFFFF" opacity="0.38"/>' +
        '  <rect x="46" y="72" width="12" height="16" rx="3" fill="url(#' + gTr + ')"/>' +
        '  <rect x="30" y="88" width="44" height="10" rx="4" fill="#17213A"/>' +
        '  <rect x="24" y="96" width="56" height="8" rx="4" fill="#7046E8"/>' +
        '  <polygon points="52,29 55,36 62,36 56,40 58,47 52,43 46,47 48,40 42,36 49,36" fill="#FFFFFF" opacity="0.88"/>' +
        '</svg>'
      );
    },

    medal: function (w) {
      return (
        '<svg viewBox="0 0 92 110" width="' + w + '" aria-hidden="true">' +
        '  <polygon points="26,8 44,8 52,44 34,44" fill="#7046E8"/>' +
        '  <polygon points="66,8 48,8 40,44 58,44" fill="#552ED1"/>' +
        '  <circle cx="46" cy="68" r="28" fill="#D6AD55" stroke="#FCE7A2" stroke-width="3" class="cp-gold-shimmer"/>' +
        '  <circle cx="46" cy="68" r="20" fill="#B88E34" opacity="0.3"/>' +
        '  <polygon points="46,52 50,62 61,62 52,69 55,79 46,73 37,79 40,69 31,62 42,62" fill="#FFFFFF"/>' +
        '</svg>'
      );
    },

    pencilNotebook: function (w) {
      return (
        '<svg viewBox="0 0 120 112" width="' + w + '" aria-hidden="true">' +
        '  <rect x="22" y="16" width="66" height="82" rx="10" fill="#FFFFFF" stroke="#D9D3FA" stroke-width="2"/>' +
        '  <rect x="22" y="16" width="14" height="82" rx="6" fill="#EDE8FF"/>' +
        '  <g fill="#7046E8">' +
        '    <rect x="16" y="26" width="12" height="5" rx="2.5"/><rect x="16" y="40" width="12" height="5" rx="2.5"/>' +
        '    <rect x="16" y="54" width="12" height="5" rx="2.5"/><rect x="16" y="68" width="12" height="5" rx="2.5"/>' +
        '    <rect x="16" y="82" width="12" height="5" rx="2.5"/>' +
        '  </g>' +
        '  <line x1="44" y1="34" x2="76" y2="34" stroke="#E5EEFF" stroke-width="3" stroke-linecap="round"/>' +
        '  <line x1="44" y1="47" x2="76" y2="47" stroke="#EDE8FF" stroke-width="3" stroke-linecap="round"/>' +
        '  <line x1="44" y1="60" x2="70" y2="60" stroke="#E5EEFF" stroke-width="3" stroke-linecap="round"/>' +
        '  <g transform="translate(88 18) rotate(28)">' +
        '    <rect x="0" y="10" width="12" height="54" rx="2" fill="#D6AD55"/>' +
        '    <rect x="0" y="2" width="12" height="8" rx="3" fill="#F29CB8"/>' +
        '    <rect x="0" y="8" width="12" height="4" fill="#E5EEFF"/>' +
        '    <polygon points="0,64 12,64 6,78" fill="#FBE6C2"/>' +
        '    <polygon points="4,73 8,73 6,78" fill="#17213A"/>' +
        '  </g>' +
        '</svg>'
      );
    },

    certificate: function (w) {
      return (
        '<svg viewBox="0 0 128 96" width="' + w + '" aria-hidden="true">' +
        '  <rect x="10" y="14" width="108" height="68" rx="10" fill="#FFFFFF" stroke="#D6AD55" stroke-width="2.5"/>' +
        '  <rect x="18" y="22" width="92" height="52" rx="6" fill="#F7F8FC" stroke="#EDE8FF" stroke-width="1.5"/>' +
        '  <line x1="30" y1="35" x2="78" y2="35" stroke="#7046E8" stroke-width="3.5" stroke-linecap="round"/>' +
        '  <line x1="30" y1="47" x2="70" y2="47" stroke="#CBD5E1" stroke-width="3" stroke-linecap="round"/>' +
        '  <line x1="30" y1="58" x2="62" y2="58" stroke="#E5EEFF" stroke-width="3" stroke-linecap="round"/>' +
        '  <polygon points="88,60 95,60 95,86 91.5,80 88,86" fill="#7046E8"/>' +
        '  <polygon points="96,60 103,60 103,86 99.5,80 96,86" fill="#522CC4"/>' +
        '  <circle cx="95.5" cy="54" r="12" fill="#D6AD55" stroke="#FFF4D2" stroke-width="2" class="cp-gold-shimmer"/>' +
        '</svg>'
      );
    },

    laptop: function (w) {
      return (
        '<svg viewBox="0 0 132 96" width="' + w + '" aria-hidden="true">' +
        '  <rect x="22" y="12" width="88" height="56" rx="8" fill="#17213A" stroke="#7046E8" stroke-width="2"/>' +
        '  <rect x="28" y="18" width="76" height="44" rx="4" fill="#E5EEFF"/>' +
        '  <rect x="34" y="24" width="28" height="16" rx="3" fill="#FFFFFF"/>' +
        '  <rect x="66" y="24" width="32" height="7" rx="3" fill="#7046E8" opacity="0.8"/>' +
        '  <rect x="66" y="34" width="24" height="6" rx="3" fill="#D6AD55"/>' +
        '  <rect x="34" y="45" width="64" height="11" rx="3" fill="#FFFFFF"/>' +
        '  <polygon points="18,68 114,68 124,84 8,84" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
        '  <rect x="52" y="74" width="28" height="4" rx="2" fill="#EDE8FF"/>' +
        '</svg>'
      );
    },

    tablet: function (w) {
      return (
        '<svg viewBox="0 0 96 112" width="' + w + '" aria-hidden="true">' +
        '  <rect x="16" y="10" width="64" height="90" rx="12" fill="#17213A" stroke="#EDE8FF" stroke-width="2"/>' +
        '  <rect x="22" y="18" width="52" height="72" rx="6" fill="#FFFFFF"/>' +
        '  <rect x="27" y="24" width="42" height="18" rx="4" fill="#EDE8FF"/>' +
        '  <circle cx="36" cy="33" r="4" fill="#7046E8"/>' +
        '  <rect x="44" y="30" width="20" height="5" rx="2.5" fill="#7046E8" opacity="0.65"/>' +
        '  <rect x="27" y="48" width="42" height="8" rx="3" fill="#E5EEFF"/>' +
        '  <rect x="27" y="61" width="30" height="8" rx="3" fill="#D6AD55" opacity="0.65"/>' +
        '  <circle cx="48" cy="94" r="2.6" fill="#94A3B8"/>' +
        '</svg>'
      );
    },

    lightbulb: function (w) {
      var gBulb = uid('blb');
      return (
        '<svg viewBox="0 0 96 116" width="' + w + '" aria-hidden="true">' +
        '  <defs>' +
        '    <radialGradient id="' + gBulb + '" cx="50%" cy="42%" r="55%">' +
        '      <stop offset="0%" stop-color="#FFFFFF"/><stop offset="55%" stop-color="#FCE59B"/><stop offset="100%" stop-color="#D6AD55"/>' +
        '    </radialGradient>' +
        '  </defs>' +
        '  <g stroke="#D6AD55" stroke-width="3" stroke-linecap="round" opacity="0.72">' +
        '    <line x1="48" y1="4" x2="48" y2="14"/><line x1="18" y1="18" x2="25" y2="25"/>' +
        '    <line x1="78" y1="18" x2="71" y2="25"/><line x1="8" y1="46" x2="17" y2="46"/>' +
        '    <line x1="88" y1="46" x2="79" y2="46"/>' +
        '  </g>' +
        '  <path d="M48 20 C31 20 20 33 20 48 C20 59 27 67 34 74 C36 77 37 80 37 84 L59 84 C59 80 60 77 62 74 C69 67 76 59 76 48 C76 33 65 20 48 20 Z" fill="url(#' + gBulb + ')" stroke="#D6AD55" stroke-width="2"/>' +
        '  <path d="M41 54 Q48 42 55 54" fill="none" stroke="#7046E8" stroke-width="2.5" stroke-linecap="round"/>' +
        '  <rect x="37" y="84" width="22" height="7" rx="3" fill="#CBD5E1"/>' +
        '  <rect x="39" y="92" width="18" height="6" rx="3" fill="#94A3B8"/>' +
        '  <path d="M42 99 L54 99 L51 105 L45 105 Z" fill="#17213A"/>' +
        '</svg>'
      );
    },

    careerArrow: function (w) {
      var gArr = uid('arr');
      return (
        '<svg viewBox="0 0 124 104" width="' + w + '" aria-hidden="true">' +
        '  <defs>' +
        '    <linearGradient id="' + gArr + '" x1="0" y1="1" x2="1" y2="0">' +
        '      <stop offset="0%" stop-color="#7046E8"/><stop offset="100%" stop-color="#D6AD55"/>' +
        '    </linearGradient>' +
        '  </defs>' +
        '  <rect x="16" y="68" width="20" height="22" rx="5" fill="#E5EEFF" stroke="#CBD5E1"/>' +
        '  <rect x="44" y="52" width="20" height="38" rx="5" fill="#EDE8FF" stroke="#C4B5FD"/>' +
        '  <rect x="72" y="34" width="20" height="56" rx="5" fill="#7046E8" opacity="0.88"/>' +
        '  <path d="M18 58 Q56 42 96 14" fill="none" stroke="url(#' + gArr + ')" stroke-width="6" stroke-linecap="round"/>' +
        '  <polygon points="104,8 84,12 97,27" fill="#D6AD55" class="cp-gold-shimmer"/>' +
        '</svg>'
      );
    },

    calendarClock: function (w) {
      return (
        '<svg viewBox="0 0 126 106" width="' + w + '" aria-hidden="true">' +
        '  <rect x="12" y="20" width="74" height="68" rx="10" fill="#FFFFFF" stroke="#D9D3FA" stroke-width="2"/>' +
        '  <path d="M12 30 C12 24 16 20 22 20 L76 20 C82 20 86 24 86 30 L86 38 L12 38 Z" fill="#7046E8"/>' +
        '  <rect x="26" y="13" width="6" height="13" rx="3" fill="#D6AD55"/>' +
        '  <rect x="66" y="13" width="6" height="13" rx="3" fill="#D6AD55"/>' +
        '  <g fill="#E5EEFF">' +
        '    <rect x="22" y="46" width="12" height="10" rx="3"/><rect x="39" y="46" width="12" height="10" rx="3"/><rect x="56" y="46" width="12" height="10" rx="3"/>' +
        '    <rect x="22" y="62" width="12" height="10" rx="3"/><rect x="39" y="62" width="12" height="10" rx="3" fill="#EDE8FF"/>' +
        '  </g>' +
        '  <circle cx="88" cy="68" r="24" fill="#FFFFFF" stroke="#D6AD55" stroke-width="4"/>' +
        '  <line x1="88" y1="68" x2="88" y2="54" stroke="#17213A" stroke-width="3" stroke-linecap="round"/>' +
        '  <line x1="88" y1="68" x2="98" y2="73" stroke="#7046E8" stroke-width="3" stroke-linecap="round"/>' +
        '  <circle cx="88" cy="68" r="3" fill="#D6AD55"/>' +
        '</svg>'
      );
    },

    questionPaper: function (w) {
      return (
        '<svg viewBox="0 0 108 112" width="' + w + '" aria-hidden="true">' +
        '  <rect x="22" y="10" width="68" height="86" rx="9" fill="#E5EEFF" transform="rotate(6 56 53)"/>' +
        '  <rect x="16" y="14" width="68" height="86" rx="9" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>' +
        '  <rect x="26" y="24" width="32" height="6" rx="3" fill="#7046E8"/>' +
        '  <circle cx="30" cy="44" r="4" fill="#EDE8FF" stroke="#7046E8" stroke-width="1.5"/>' +
        '  <line x1="40" y1="44" x2="72" y2="44" stroke="#CBD5E1" stroke-width="3" stroke-linecap="round"/>' +
        '  <circle cx="30" cy="59" r="4" fill="#7046E8"/>' +
        '  <line x1="40" y1="59" x2="70" y2="59" stroke="#CBD5E1" stroke-width="3" stroke-linecap="round"/>' +
        '  <circle cx="30" cy="74" r="4" fill="#EDE8FF" stroke="#7046E8" stroke-width="1.5"/>' +
        '  <line x1="40" y1="74" x2="64" y2="74" stroke="#CBD5E1" stroke-width="3" stroke-linecap="round"/>' +
        '  <circle cx="72" cy="80" r="10" fill="#D6AD55" class="cp-gold-shimmer"/>' +
        '  <path d="M68 80 L71 83 L77 77" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>' +
        '</svg>'
      );
    }
  };

  function getPageCategory() {
    var path = (global.location.pathname || '').replace(/\\/g, '/').toLowerCase();
    var file = path.split('/').pop() || 'index.html';
    if (file === 'index.html' || file === '') return 'home';
    if (/(competitive-exams|exam-details|exam-syllabus|question-bank|mcq-practice|practice|mock-test|exam-result|testing-centre|challenge-arena)\.html$/.test(file)) return 'exams';
    if (/(dashboard|progress|profile|smart-learning)\.html$/.test(file)) return 'achievement';
    if (path.indexOf('/syllabus/') !== -1 || /(resource-library|playground)\.html$/.test(file)) return 'syllabus';
    if (path.indexOf('/what-next/') !== -1 || /(career-prep|job-notifications)\.html$/.test(file)) return 'roadmap';
    if (/(study-planner|revision|workspace)\.html$/.test(file)) return 'planner';
    return 'learning';
  }

  function createFloatingNode(cfg) {
    var node = doc.createElement('div');
    node.className = 'cp-edu3d-node';
    if (cfg.priority) node.setAttribute('data-priority', cfg.priority);
    node.style.top = cfg.top || 'auto';
    node.style.left = cfg.left || 'auto';
    node.style.right = cfg.right || 'auto';
    node.style.bottom = cfg.bottom || 'auto';
    node.style.width = (cfg.width || 88) + 'px';
    node.style.setProperty('--depth', cfg.depth !== undefined ? String(cfg.depth) : '1');
    node.style.setProperty('--scroll-depth', cfg.scrollDepth !== undefined ? String(cfg.scrollDepth) : '0.06');
    node.style.setProperty('--node-opacity', cfg.opacity !== undefined ? String(cfg.opacity) : '0.78');

    var floater = doc.createElement('div');
    floater.className = 'cp-edu3d-float ' + (cfg.animClass || '');
    floater.style.setProperty('--dur', (cfg.dur || 8.5) + 's');
    floater.style.setProperty('--delay', (cfg.delay || 0) + 's');

    if (cfg.aura) {
      var aura = doc.createElement('div');
      aura.className = 'cp-edu3d-aura ' + cfg.aura;
      floater.appendChild(aura);
    }

    if (cfg.formula) {
      var chip = doc.createElement('div');
      chip.className = 'cp-edu3d-formula-chip' + (cfg.gold ? ' is-gold' : '');
      chip.textContent = cfg.formula;
      floater.appendChild(chip);
    } else if (SVG_OBJECTS[cfg.type]) {
      floater.insertAdjacentHTML('beforeend', SVG_OBJECTS[cfg.type](cfg.width || 88));
    }

    if (cfg.shadow !== false && !cfg.formula) {
      var sh = doc.createElement('div');
      sh.className = 'cp-edu3d-shadow';
      sh.style.setProperty('--dur', (cfg.dur || 8.5) + 's');
      sh.style.setProperty('--delay', (cfg.delay || 0) + 's');
      floater.appendChild(sh);
    }

    node.appendChild(floater);
    return node;
  }

  function buildStageNodes(category) {
    var commonParticles = [
      { left: '8%', top: '18%', size: 8, cls: 'is-gold', dur: 8, delay: 0 },
      { left: '24%', top: '76%', size: 6, cls: 'is-purple', dur: 10, delay: 1.5 },
      { left: '42%', top: '16%', size: 7, cls: 'is-gold', dur: 9, delay: 2.2 },
      { left: '63%', top: '82%', size: 9, cls: 'is-purple', dur: 11, delay: 0.8 },
      { left: '84%', top: '26%', size: 7, cls: 'is-gold', dur: 8.5, delay: 3 },
      { left: '92%', top: '64%', size: 6, cls: 'is-purple', dur: 10.5, delay: 1.2 },
      { left: '16%', top: '46%', size: 5, cls: 'is-gold', dur: 9.5, delay: 2.8 },
      { left: '74%', top: '48%', size: 6, cls: 'is-gold', dur: 7.8, delay: 0.4 }
    ];

    var presets = {
      home: [
        { type: 'gradCap', top: '9%', left: '1.5%', width: 92, animClass: 'edu-anim-cap', dur: 9.5, depth: 0.9, opacity: 0.72, priority: 'primary' },
        { type: 'openBook', top: '38%', right: '1.2%', width: 98, animClass: 'edu-anim-book', dur: 8.8, delay: 0.7, depth: 1.2, aura: 'lavender', opacity: 0.74, priority: 'primary' },
        { type: 'lightbulb', top: '14%', right: '1.8%', width: 68, animClass: 'edu-anim-bulb', dur: 7.5, delay: 1.1, depth: 1.1, aura: 'gold', opacity: 0.76, priority: 'medium' },
        { type: 'trophy', bottom: '10%', right: '1.5%', width: 78, animClass: 'edu-anim-trophy', dur: 9, delay: 1.6, depth: 1, opacity: 0.72, priority: 'medium' },
        { type: 'pencilNotebook', bottom: '18%', left: '1.2%', width: 82, animClass: 'edu-anim-device', dur: 10, delay: 0.9, depth: 0.85, opacity: 0.68, priority: 'secondary' },
        { formula: 'E = mc²', top: '66%', left: '2%', width: 88, animClass: 'edu-anim-formula', dur: 10.2, depth: 0.7, opacity: 0.7, priority: 'secondary' },
        { formula: '∑ f(x) · π', bottom: '7%', left: '2.5%', width: 108, animClass: 'edu-anim-formula', dur: 11, delay: 1.8, gold: true, depth: 0.8, opacity: 0.72, priority: 'secondary' }
      ],
      syllabus: [
        { type: 'bookStack', top: '11%', right: '1.5%', width: 96, animClass: 'edu-anim-book', dur: 9, depth: 1.1, opacity: 0.76, priority: 'primary' },
        { type: 'openBook', bottom: '14%', left: '1.5%', width: 98, animClass: 'edu-anim-book', dur: 8.6, delay: 0.8, depth: 1, aura: 'lavender', opacity: 0.74, priority: 'primary' },
        { type: 'pencilNotebook', top: '52%', right: '1.6%', width: 84, animClass: 'edu-anim-device', dur: 9.8, delay: 1.2, depth: 0.9, opacity: 0.7, priority: 'medium' },
        { formula: 'H₂O · CO₂', top: '20%', left: '1.8%', width: 104, animClass: 'edu-anim-formula', dur: 10, gold: true, depth: 0.75, opacity: 0.72, priority: 'secondary' },
        { formula: 'a² + b² = c²', bottom: '12%', right: '2%', width: 116, animClass: 'edu-anim-formula', dur: 10.6, delay: 1.4, depth: 0.8, opacity: 0.7, priority: 'secondary' }
      ],
      exams: [
        { type: 'trophy', top: '12%', right: '1.5%', width: 84, animClass: 'edu-anim-trophy', dur: 8.8, aura: 'gold', depth: 1.15, opacity: 0.78, priority: 'primary' },
        { type: 'questionPaper', bottom: '14%', left: '1.5%', width: 86, animClass: 'edu-anim-book', dur: 9.4, delay: 0.9, depth: 0.95, opacity: 0.74, priority: 'primary' },
        { type: 'pencilNotebook', top: '54%', right: '1.8%', width: 82, animClass: 'edu-anim-device', dur: 9.8, delay: 1.3, depth: 0.85, opacity: 0.7, priority: 'medium' },
        { formula: '∫ x dx = x²/2', top: '18%', left: '1.6%', width: 118, animClass: 'edu-anim-formula', dur: 10.4, depth: 0.75, opacity: 0.72, priority: 'secondary' }
      ],
      roadmap: [
        { type: 'gradCap', top: '11%', right: '1.6%', width: 96, animClass: 'edu-anim-cap', dur: 9.2, aura: 'lavender', depth: 1.1, opacity: 0.76, priority: 'primary' },
        { type: 'careerArrow', bottom: '13%', left: '1.5%', width: 102, animClass: 'edu-anim-device', dur: 8.8, delay: 0.7, depth: 1, opacity: 0.76, priority: 'primary' },
        { type: 'certificate', top: '52%', right: '1.5%', width: 94, animClass: 'edu-anim-book', dur: 9.6, delay: 1.4, depth: 0.9, opacity: 0.72, priority: 'medium' },
        { type: 'lightbulb', top: '20%', left: '1.8%', width: 66, animClass: 'edu-anim-bulb', dur: 8, aura: 'gold', depth: 0.85, opacity: 0.72, priority: 'secondary' }
      ],
      planner: [
        { type: 'calendarClock', top: '12%', right: '1.5%', width: 96, animClass: 'edu-anim-device', dur: 9.2, aura: 'lavender', depth: 1.1, opacity: 0.78, priority: 'primary' },
        { type: 'pencilNotebook', bottom: '14%', left: '1.5%', width: 88, animClass: 'edu-anim-book', dur: 8.8, delay: 0.8, depth: 0.95, opacity: 0.74, priority: 'primary' },
        { type: 'lightbulb', top: '56%', right: '2%', width: 66, animClass: 'edu-anim-bulb', dur: 7.8, aura: 'gold', depth: 0.9, opacity: 0.72, priority: 'medium' }
      ],
      achievement: [
        { type: 'trophy', top: '12%', right: '1.5%', width: 88, animClass: 'edu-anim-trophy', dur: 8.5, aura: 'gold', depth: 1.15, opacity: 0.78, priority: 'primary' },
        { type: 'certificate', bottom: '15%', left: '1.4%', width: 98, animClass: 'edu-anim-book', dur: 9.2, delay: 0.6, depth: 1, opacity: 0.76, priority: 'primary' },
        { type: 'medal', top: '52%', right: '1.8%', width: 74, animClass: 'edu-anim-trophy', dur: 8.2, delay: 1.2, aura: 'gold', depth: 0.95, opacity: 0.74, priority: 'medium' }
      ],
      learning: [
        { type: 'laptop', top: '12%', right: '1.4%', width: 100, animClass: 'edu-anim-device', dur: 9.4, aura: 'lavender', depth: 1.1, opacity: 0.76, priority: 'primary' },
        { type: 'openBook', bottom: '15%', left: '1.4%', width: 96, animClass: 'edu-anim-book', dur: 8.8, delay: 0.9, aura: 'lavender', depth: 1, opacity: 0.74, priority: 'primary' },
        { type: 'tablet', top: '54%', right: '1.6%', width: 78, animClass: 'edu-anim-device', dur: 9.8, delay: 1.5, depth: 0.9, opacity: 0.72, priority: 'medium' },
        { type: 'lightbulb', top: '18%', left: '1.8%', width: 66, animClass: 'edu-anim-bulb', dur: 7.6, aura: 'gold', depth: 0.85, opacity: 0.7, priority: 'secondary' }
      ]
    };

    return {
      particles: commonParticles,
      nodes: presets[category] || presets.learning
    };
  }

  function attachSectionScene(host, items) {
    if (!host) return;
    var existing = host.querySelector(':scope > .cp-edu3d-section-layer');
    if (existing) return;

    host.classList.add('cp-edu3d-section-host');
    var layer = doc.createElement('div');
    layer.className = 'cp-edu3d-section-layer';
    layer.setAttribute('aria-hidden', 'true');

    items.forEach(function (item) {
      var slot = doc.createElement('div');
      slot.className = 'cp-edu3d-slot ' + (item.pos || 'pos-br');
      slot.style.width = (item.width || 62) + 'px';
      slot.style.setProperty('--depth', String(item.depth || 0.45));
      if (item.opacity !== undefined) slot.style.setProperty('--slot-opacity', String(item.opacity));

      var floater = doc.createElement('div');
      floater.className = 'cp-edu3d-float ' + (item.animClass || '');
      floater.style.setProperty('--dur', (item.dur || 8.5) + 's');
      floater.style.setProperty('--delay', (item.delay || 0) + 's');

      if (item.aura) {
        var aura = doc.createElement('div');
        aura.className = 'cp-edu3d-aura ' + item.aura;
        floater.appendChild(aura);
      }

      if (SVG_OBJECTS[item.type]) {
        floater.insertAdjacentHTML('beforeend', SVG_OBJECTS[item.type](item.width || 62));
      }

      slot.appendChild(floater);
      layer.appendChild(slot);
    });

    host.insertBefore(layer, host.firstChild);
  }

  function decoratePageSections(category) {
    if (category === 'home') {
      // Homepage hero: graduation cap, open book, and lightbulb placed in open visual corners
      attachSectionScene(doc.querySelector('.hero-banner'), [
        { type: 'gradCap', pos: 'pos-hero-tr', width: 76, animClass: 'edu-anim-cap', dur: 9, aura: 'lavender', opacity: 0.56 },
        { type: 'lightbulb', pos: 'pos-hero-mid', width: 46, animClass: 'edu-anim-bulb', dur: 7.4, delay: 0.6, aura: 'gold', opacity: 0.44 },
        { type: 'openBook', pos: 'pos-br', width: 64, animClass: 'edu-anim-book', dur: 8.6, delay: 1.1, opacity: 0.36 }
      ]);

      // Achievement / Learning Progress card: certificates & medals
      attachSectionScene(doc.getElementById('home-progress-card'), [
        { type: 'medal', pos: 'pos-tr', width: 44, animClass: 'edu-anim-trophy', dur: 8.5, aura: 'gold', opacity: 0.34 },
        { type: 'certificate', pos: 'pos-br', width: 54, animClass: 'edu-anim-book', dur: 9.2, delay: 0.8, opacity: 0.28 }
      ]);

      // Syllabus & Quick Links section: textbooks & notebooks
      var syGrid = doc.getElementById('home-syllabus-grid');
      if (syGrid && syGrid.parentElement) {
        attachSectionScene(syGrid.parentElement, [
          { type: 'bookStack', pos: 'pos-tr', width: 62, animClass: 'edu-anim-book', dur: 9, opacity: 0.32 },
          { type: 'pencilNotebook', pos: 'pos-br', width: 54, animClass: 'edu-anim-device', dur: 9.8, delay: 0.9, opacity: 0.26 }
        ]);
      }

      // Competitive Exams promo: question papers, pencils & trophies
      attachSectionScene(doc.querySelector('.ace-promo-card'), [
        { type: 'trophy', pos: 'pos-tr', width: 54, animClass: 'edu-anim-trophy', dur: 8.4, aura: 'gold', opacity: 0.38 },
        { type: 'questionPaper', pos: 'pos-br', width: 48, animClass: 'edu-anim-book', dur: 9.2, delay: 0.7, opacity: 0.3 }
      ]);

      // Study Planner schedule card: calendar, clock & notebook
      var schedBox = doc.getElementById('home-schedule-box');
      if (schedBox && schedBox.parentElement) {
        attachSectionScene(schedBox.parentElement, [
          { type: 'calendarClock', pos: 'pos-br', width: 62, animClass: 'edu-anim-device', dur: 9.1, opacity: 0.32 }
        ]);
      }

      // Online Learning / Exams / Career Roadmap spotlight cards matched by content
      var modCards = doc.querySelectorAll('.grid-3 > .card, .grid-2 > .card');
      modCards.forEach(function (card) {
        var txt = (card.textContent || '').toLowerCase();
        if (txt.indexOf('daily newspaper') !== -1) {
          attachSectionScene(card, [{ type: 'tablet', pos: 'pos-br', width: 52, animClass: 'edu-anim-device', dur: 9.1, opacity: 0.28 }]);
        } else if (txt.indexOf('job notifications') !== -1) {
          attachSectionScene(card, [{ type: 'laptop', pos: 'pos-br', width: 58, animClass: 'edu-anim-device', dur: 9.4, opacity: 0.28 }]);
        } else if (txt.indexOf('exam syllabus') !== -1) {
          attachSectionScene(card, [{ type: 'questionPaper', pos: 'pos-br', width: 52, animClass: 'edu-anim-book', dur: 9.2, opacity: 0.28 }]);
        } else if (txt.indexOf('daily mcq') !== -1) {
          attachSectionScene(card, [{ type: 'openBook', pos: 'pos-br', width: 56, animClass: 'edu-anim-book', dur: 8.8, opacity: 0.28 }]);
        } else if (txt.indexOf('career hub') !== -1 || txt.indexOf('what next') !== -1) {
          attachSectionScene(card, [{ type: 'careerArrow', pos: 'pos-tr', width: 60, animClass: 'edu-anim-cap', dur: 9.2, opacity: 0.32 }]);
        }
      });
    } else if (category === 'roadmap') {
      attachSectionScene(doc.querySelector('.wn-hero') || doc.querySelector('.page-header'), [
        { type: 'gradCap', pos: 'pos-hero-tr', width: 76, animClass: 'edu-anim-cap', dur: 9, opacity: 0.5 },
        { type: 'careerArrow', pos: 'pos-br', width: 72, animClass: 'edu-anim-device', dur: 8.6, delay: 0.7, opacity: 0.42 }
      ]);
    } else if (category === 'planner') {
      attachSectionScene(doc.querySelector('.sp-hero') || doc.querySelector('.page-header'), [
        { type: 'calendarClock', pos: 'pos-hero-tr', width: 74, animClass: 'edu-anim-device', dur: 9.1, opacity: 0.48 },
        { type: 'pencilNotebook', pos: 'pos-br', width: 56, animClass: 'edu-anim-book', dur: 8.8, opacity: 0.32 }
      ]);
    } else if (category === 'exams') {
      attachSectionScene(doc.querySelector('.news-masthead') || doc.querySelector('.page-header'), [
        { type: 'trophy', pos: 'pos-tr', width: 64, animClass: 'edu-anim-trophy', dur: 8.4, aura: 'gold', opacity: 0.42 },
        { type: 'questionPaper', pos: 'pos-br', width: 56, animClass: 'edu-anim-book', dur: 9.2, opacity: 0.34 }
      ]);
    } else if (category === 'achievement') {
      attachSectionScene(doc.querySelector('.page-header'), [
        { type: 'certificate', pos: 'pos-tr', width: 68, animClass: 'edu-anim-book', dur: 9, opacity: 0.42 },
        { type: 'medal', pos: 'pos-br', width: 48, animClass: 'edu-anim-trophy', dur: 8.4, aura: 'gold', opacity: 0.38 }
      ]);
    } else if (category === 'syllabus') {
      attachSectionScene(doc.querySelector('.page-header'), [
        { type: 'bookStack', pos: 'pos-tr', width: 66, animClass: 'edu-anim-book', dur: 9, opacity: 0.42 }
      ]);
    } else {
      attachSectionScene(doc.querySelector('.news-masthead') || doc.querySelector('.page-header'), [
        { type: 'laptop', pos: 'pos-tr', width: 68, animClass: 'edu-anim-device', dur: 9.2, opacity: 0.4 }
      ]);
    }
  }

  function bindParallax(stage) {
    var reducedQuery = global.matchMedia ? global.matchMedia('(prefers-reduced-motion: reduce)') : null;
    var finePointer = global.matchMedia ? global.matchMedia('(pointer: fine)').matches : false;
    var rafId = 0;
    var targetX = 0;
    var targetY = 0;
    var scrollY = 0;

    function flush() {
      rafId = 0;
      if (reducedQuery && reducedQuery.matches) {
        stage.style.setProperty('--cp-px', '0px');
        stage.style.setProperty('--cp-py', '0px');
        stage.style.setProperty('--cp-scroll', '0px');
        return;
      }
      stage.style.setProperty('--cp-px', targetX.toFixed(2) + 'px');
      stage.style.setProperty('--cp-py', targetY.toFixed(2) + 'px');
      stage.style.setProperty('--cp-scroll', (-scrollY).toFixed(2) + 'px');
    }

    function scheduleFlush() {
      if (!rafId) rafId = global.requestAnimationFrame(flush);
    }

    if (finePointer) {
      global.addEventListener('mousemove', function (e) {
        if (reducedQuery && reducedQuery.matches) return;
        targetX = (e.clientX / (global.innerWidth || 1) - 0.5) * 26;
        targetY = (e.clientY / (global.innerHeight || 1) - 0.5) * 20;
        scheduleFlush();
      }, { passive: true });
    }

    global.addEventListener('scroll', function () {
      if (reducedQuery && reducedQuery.matches) return;
      scrollY = Math.min(global.scrollY || 0, 1200) * 0.14;
      scheduleFlush();
    }, { passive: true });

    if (reducedQuery && reducedQuery.addEventListener) {
      reducedQuery.addEventListener('change', scheduleFlush);
    }
  }

  function refreshSections() {
    decoratePageSections(getPageCategory());
  }

  function initEdu3DBackground() {
    if (!doc || !doc.body) return;
    var category = getPageCategory();

    if (!doc.getElementById('cp-edu-3d-backdrop')) {
      var shell = doc.querySelector('.app-shell') || doc.body;
      var stage = doc.createElement('div');
      stage.id = 'cp-edu-3d-backdrop';
      stage.className = 'cp-edu3d-stage';
      stage.setAttribute('aria-hidden', 'true');
      stage.setAttribute('data-scene', category);

      var grid = doc.createElement('div');
      grid.className = 'cp-edu3d-grid';
      stage.appendChild(grid);

      ['orb-lavender', 'orb-blue', 'orb-gold'].forEach(function (cls) {
        var orb = doc.createElement('div');
        orb.className = 'cp-edu3d-orb ' + cls;
        stage.appendChild(orb);
      });

      var sceneData = buildStageNodes(category);

      var pWrap = doc.createElement('div');
      pWrap.className = 'cp-edu3d-particles';
      sceneData.particles.forEach(function (pt) {
        var dot = doc.createElement('span');
        dot.className = 'cp-edu3d-particle ' + pt.cls;
        dot.style.left = pt.left;
        dot.style.top = pt.top;
        dot.style.width = pt.size + 'px';
        dot.style.height = pt.size + 'px';
        dot.style.setProperty('--dur', pt.dur + 's');
        dot.style.setProperty('--delay', pt.delay + 's');
        pWrap.appendChild(dot);
      });
      stage.appendChild(pWrap);

      sceneData.nodes.forEach(function (cfg) {
        stage.appendChild(createFloatingNode(cfg));
      });

      shell.insertBefore(stage, shell.firstChild);
      bindParallax(stage);
    }

    decoratePageSections(category);
  }

  CP.edu3d = {
    init: initEdu3DBackground,
    refreshSections: refreshSections,
    getPageCategory: getPageCategory
  };

  global.addEventListener('cp:language-changed', function () {
    global.setTimeout(refreshSections, 20);
  });

  if (doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', initEdu3DBackground);
  } else {
    initEdu3DBackground();
  }
})(window);
