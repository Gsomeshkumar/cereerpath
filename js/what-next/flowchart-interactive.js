/* CareerPath AI - Interactive Zoomable & Pannable Education-to-Career Flowchart */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});

  var NODES = [
    { id: 'ssc', x: 24, y: 310, stage: 'Stage 1', title: '10th / SSC Foundation', sub: 'Board Stage Qualification', href: 'pages/what-next/after-ssc.html', next: ['mpc', 'bipc', 'mecec', 'diploma'], exams: 'Polytechnic CET, ITI Merit, NTSE', info: 'After 10th/SSC, students branch into Intermediate streams, Polytechnic Diplomas, ITI trades, or foundational Defence/Govt prep.' },
    { id: 'mpc', x: 280, y: 70, stage: 'Intermediate', title: 'Intermediate MPC', sub: 'Maths, Physics, Chemistry', href: 'pages/what-next/after-intermediate.html', next: ['btech', 'bsc_ba'], exams: 'JEE Main/Adv, EAPCET, BITSAT, NDA', info: 'Opens Engineering, Architecture, Aviation, Defence (NDA), Pure Sciences & Data Science degrees.' },
    { id: 'bipc', x: 280, y: 230, stage: 'Intermediate', title: 'Intermediate BiPC', sub: 'Biology, Physics, Chemistry', href: 'pages/what-next/after-intermediate.html', next: ['mbbs', 'bsc_ba'], exams: 'NEET UG, EAPCET (Agri/Pharm)', info: 'Leads to Medical (MBBS/BDS/AYUSH), Pharmacy, Nursing, Biotechnology, and Agriculture.' },
    { id: 'mecec', x: 280, y: 390, stage: 'Intermediate', title: 'MEC / CEC / HEC', sub: 'Commerce, Eco, Civics, History', href: 'pages/what-next/after-intermediate.html', next: ['bcom_law'], exams: 'CLAT, CUET, CA Foundation, IPMAT', info: 'Gateway to Chartered Accountancy (CA), CMA, CS, Economics, Management, Law & Civil Services.' },
    { id: 'diploma', x: 280, y: 550, stage: 'Skill Track', title: 'Polytechnic Diploma / ITI', sub: 'Hands-on Technical & Vocational', href: 'pages/what-next/after-diploma.html', next: ['btech', 'dest_tech'], exams: 'ECET Lateral Entry, RRB Technician', info: 'Allows lateral entry directly into 2nd year B.Tech or immediate PSU/Railways/Private technical employment.' },
    { id: 'btech', x: 560, y: 90, stage: 'UG Degree', title: 'B.Tech / B.E. / B.Arch', sub: 'Engineering & Technology', href: 'pages/what-next/after-degree.html', next: ['pg_tech', 'dest_tech'], exams: 'GATE, GRE, CAT, SSC JE', info: '4-year undergraduate engineering leading to software/core roles, M.Tech research, or MBA.' },
    { id: 'mbbs', x: 560, y: 240, stage: 'UG Degree', title: 'MBBS / BDS / BPharm / Nursing', sub: 'Medical & Healthcare', href: 'pages/what-next/after-degree.html', next: ['pg_med', 'dest_health'], exams: 'NEET PG, USMLE, AIIMS', info: 'Clinical medical practice, pharmacology R&D, hospital administration, and specialisation.' },
    { id: 'bcom_law', x: 560, y: 400, stage: 'UG Degree', title: 'BCom / BBA / LLB / CA', sub: 'Finance, Law & Management', href: 'pages/what-next/after-degree.html', next: ['pg_mgmt', 'dest_govt'], exams: 'CAT, UPSC CSE, IBPS PO, Judiciary', info: 'Prepares for Chartered Accountancy, Corporate Law, Banking PO/RBI, and Civil Services.' },
    { id: 'bsc_ba', x: 560, y: 560, stage: 'UG Degree', title: 'BSc / BA / BCA', sub: 'Science, Arts & Computing', href: 'pages/what-next/after-degree.html', next: ['pg_tech', 'dest_govt'], exams: 'CUET PG, IIT JAM, SSC CGL, UPSC', info: 'Flexible degree paths across Data/IT, Teaching (B.Ed/TET), Academic Research & Government services.' },
    { id: 'pg_tech', x: 830, y: 120, stage: 'PG & Research', title: 'M.Tech / MSc / PhD / Postdoc', sub: 'Advanced Research & R&D', href: 'pages/what-next/after-pg.html', next: ['dest_health'], exams: 'UGC NET, CSIR NET, GATE', info: 'Specialised R&D, Assistant Professorship, Scientists (ISRO/DRDO/CSIR), and Postdoctoral fellowships.' },
    { id: 'pg_med', x: 830, y: 270, stage: 'PG Degree', title: 'MD / MS / MPharm / MPH', sub: 'Medical Specialisation', href: 'pages/what-next/after-pg.html', next: ['dest_health'], exams: 'INI-CET, NEET SS', info: 'Senior medical specialist, public health leadership, or clinical investigator.' },
    { id: 'pg_mgmt', x: 830, y: 420, stage: 'PG Degree', title: 'MBA / MCom / LLM', sub: 'Leadership & Strategy', href: 'pages/what-next/after-pg.html', next: ['dest_govt'], exams: 'CAT, XAT, CLAT PG', info: 'Executive management, consulting, finance leadership, or higher legal practice.' },
    { id: 'dest_tech', x: 950, y: 20, stage: 'Destination', title: 'Software, Core Eng & PSUs', sub: 'IT, AI, Gate PSUs, Startups', href: 'pages/job-notifications.html', next: [], isDest: true, exams: 'GATE, Coding & Technical Interviews', info: 'Software Engineers, Core R&D Engineers, ISRO/DRDO/NTPC/BHEL & Product Innovators.' },
    { id: 'dest_health', x: 950, y: 200, stage: 'Destination', title: 'Doctors, Scientists & Faculty', sub: 'Hospitals, Labs & Universities', href: 'pages/what-next/after-phd.html', next: [], isDest: true, exams: 'NEET PG, CSIR/UGC NET', info: 'Medical Specialists, Principal Investigators, University Professors & Biotech Leads.' },
    { id: 'dest_govt', x: 950, y: 530, stage: 'Destination', title: 'Civil Services, Banking & Law', sub: 'IAS/IPS, APPSC, RBI, Corporate', href: 'pages/competitive-exams.html', next: [], isDest: true, exams: 'UPSC CSE, APPSC/TSPSC, SSC, IBPS', info: 'Public Administration, Judiciary, Financial Analysts, Policy & Enterprise Leaders.' }
  ];

  CP.initEducationFlowchart = function () {
    var root = global.document.getElementById('wn-flowchart-root');
    if (!root) return;

    var scale = 0.92;
    var panX = 14;
    var panY = 14;
    var selectedId = 'ssc';
    var qStr = '';

    var dragging = false;
    var dragStartX = 0;
    var dragStartY = 0;

    function getNode(id) {
      return NODES.find(function (n) { return n.id === id; });
    }

    function getRelatedIds(id) {
      var set = {};
      set[id] = true;
      var cur = getNode(id);
      if (cur && cur.next) {
        cur.next.forEach(function (nid) {
          set[nid] = true;
          var child = getNode(nid);
          if (child && child.next) child.next.forEach(function (cid) { set[cid] = true; });
        });
      }
      return set;
    }

    function applyTransform() {
      var cvs = global.document.getElementById('fc-canvas');
      var zLbl = global.document.getElementById('fc-zoom-lbl');
      if (cvs) cvs.style.transform = 'translate(' + panX + 'px,' + panY + 'px) scale(' + scale + ')';
      if (zLbl) zLbl.textContent = Math.round(scale * 100) + '%';
    }

    function render() {
      var esc = CP.storage.escapeHtml;
      var activeNode = getNode(selectedId) || NODES[0];
      var rel = getRelatedIds(activeNode.id);

      var edgesSvg = '';
      NODES.forEach(function (n) {
        (n.next || []).forEach(function (tid) {
          var t = getNode(tid);
          if (!t) return;
          var x1 = n.x + 205;
          var y1 = n.y + 42;
          var x2 = t.x;
          var y2 = t.y + 42;
          var cx1 = x1 + (x2 - x1) * 0.5;
          var cx2 = x2 - (x2 - x1) * 0.5;
          var isAct = rel[n.id] && rel[t.id];
          edgesSvg += '<path class="cp-flow-edge' + (isAct ? ' active' : '') + '" d="M ' + x1 + ' ' + y1 + ' C ' + cx1 + ' ' + y1 + ', ' + cx2 + ' ' + y2 + ', ' + x2 + ' ' + y2 + '"/>';
        });
      });

      root.innerHTML =
        '<section class="card">' +
        '  <div class="section-head">' +
        '    <div><h1 class="page-title" style="font-size:1.45rem;">Interactive Education-to-Career Flowchart</h1><p class="card-muted" style="margin:0;">Click any qualification node to illuminate branches • Drag canvas to pan • Zoom in/out.</p></div>' +
        '    <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">' +
        '      <input id="fc-search" type="search" class="form-control" style="max-width:210px;" placeholder="Search pathway (e.g., B.Tech, CA)..." value="' + esc(qStr) + '">' +
        '      <button type="button" id="fc-zout" class="btn btn-sm btn-outline" aria-label="Zoom Out">➖</button>' +
        '      <span id="fc-zoom-lbl" class="badge badge-navy">' + Math.round(scale * 100) + '%</span>' +
        '      <button type="button" id="fc-zin" class="btn btn-sm btn-outline" aria-label="Zoom In">➕</button>' +
        '      <button type="button" id="fc-zreset" class="btn btn-sm btn-outline">Reset</button>' +
        '    </div>' +
        '  </div>' +
        '  <div id="fc-viewport" class="cp-flow-viewport">' +
        '    <div id="fc-canvas" class="cp-flow-canvas" style="transform:translate(' + panX + 'px,' + panY + 'px) scale(' + scale + ');">' +
        '      <svg class="cp-flow-lines" viewBox="0 0 1180 760">' + edgesSvg + '</svg>' +
        NODES.map(function (n) {
          var isMatch = qStr && (n.title + ' ' + n.sub + ' ' + n.exams).toLowerCase().indexOf(qStr.toLowerCase()) !== -1;
          var cls = 'cp-fnode' + (n.isDest ? ' is-dest' : '') + (n.id === activeNode.id || isMatch ? ' selected' : '');
          var dim = (!qStr && !rel[n.id]) ? 'opacity:0.68;' : '';
          return (
            '<div class="' + cls + '" data-nid="' + esc(n.id) + '" style="left:' + n.x + 'px;top:' + n.y + 'px;' + dim + '">' +
            '  <span class="badge ' + (n.isDest ? 'badge-gold' : 'badge-purple') + '" style="font-size:0.68rem;">' + esc(n.stage) + '</span>' +
            '  <strong style="display:block;font-size:0.88rem;margin:4px 0 2px;">' + esc(n.title) + '</strong>' +
            '  <span class="card-muted" style="font-size:0.74rem;display:block;">' + esc(n.sub) + '</span>' +
            '</div>'
          );
        }).join('') +
        '    </div>' +
        '  </div>' +
        '</section>' +

        '<section class="card">' +
        '  <div class="card-header">' +
        '    <div><span class="badge badge-purple">' + esc(activeNode.stage) + '</span><h2 class="card-title" style="margin-top:6px;">' + esc(activeNode.title) + '</h2></div>' +
        '    <a class="btn btn-secondary" href="' + CP.router.url(activeNode.href) + '">Explore Complete Pathway →</a>' +
        '  </div>' +
        '  <p style="margin:6px 0 10px;">' + esc(activeNode.info) + '</p>' +
        '  <div class="mini-stat-box"><span>🎯</span><span>Key Exams / Entry: <strong>' + esc(activeNode.exams) + '</strong></span></div>' +
        '</section>';

      var vp = global.document.getElementById('fc-viewport');
      vp.addEventListener('mousedown', function (e) {
        if (e.target.closest('.cp-fnode')) return;
        dragging = true;
        dragStartX = e.clientX - panX;
        dragStartY = e.clientY - panY;
      });
      global.addEventListener('mousemove', function (e) {
        if (!dragging) return;
        panX = e.clientX - dragStartX;
        panY = e.clientY - dragStartY;
        applyTransform();
      });
      global.addEventListener('mouseup', function () { dragging = false; });

      vp.addEventListener('wheel', function (e) {
        e.preventDefault();
        scale = Math.max(0.45, Math.min(1.55, scale + (e.deltaY < 0 ? 0.08 : -0.08)));
        applyTransform();
      }, { passive: false });

      global.document.getElementById('fc-zin').addEventListener('click', function () {
        scale = Math.min(1.55, scale + 0.12); applyTransform();
      });
      global.document.getElementById('fc-zout').addEventListener('click', function () {
        scale = Math.max(0.45, scale - 0.12); applyTransform();
      });
      global.document.getElementById('fc-zreset').addEventListener('click', function () {
        scale = 0.92; panX = 14; panY = 14; applyTransform();
      });
      global.document.getElementById('fc-search').addEventListener('input', function (e) {
        qStr = e.target.value;
        var hit = qStr ? NODES.find(function (n) { return (n.title + ' ' + n.sub).toLowerCase().indexOf(qStr.toLowerCase()) !== -1; }) : null;
        if (hit) selectedId = hit.id;
        render();
      });

      root.querySelectorAll('.cp-fnode').forEach(function (el) {
        el.addEventListener('click', function () {
          selectedId = el.getAttribute('data-nid');
          render();
        });
      });
    }

    render();
  };
})(window);
