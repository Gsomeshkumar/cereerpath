/* CareerPath AI - Interactive Knowledge Playground (Science Labs, Math Explorer, CS Sandbox, Bilingual & Unit Converter) */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});
  var NG = (CP.nextgen = CP.nextgen || {});

  NG.initPlayground = function () {
    var root = global.document.getElementById('ng-play-root');
    if (!root) return;

    var tab = 'physics';
    var volt = 12;
    var res = 4;
    var quadA = 1, quadB = -5, quadC = 6;
    var trigDeg = 45;
    var phVal = 7;
    var activeElementSym = 'H';
    var lonVal = 82.5;
    var activeBio = null;
    var fcIdx = 0, fcFlip = false;
    var puzAns = {};
    var activeSandhiIdx = 0;
    var convType = 'speed';
    var convVal = 72;

    var JS_PRESETS = {
      squares: 'const nums = [1, 4, 9, 16, 25];\nconst sum = nums.reduce((a, b) => a + b, 0);\nreturn "Squares Sum = " + sum;',
      prime: 'const n = 29;\nlet isPrime = n > 1;\nfor (let i = 2; i * i <= n; i++) if (n % i === 0) isPrime = false;\nreturn n + (isPrime ? " is Prime" : " is Composite");',
      factorial: 'function fact(n) { return n <= 1 ? 1 : n * fact(n - 1); }\nreturn "6! = " + fact(6);',
      fibo: 'let a = 0, b = 1, seq = [];\nfor (let i = 0; i < 8; i++) { seq.push(a); [a, b] = [b, a + b]; }\nreturn "Fibonacci: " + seq.join(", ");'
    };

    var SANDHI_RULES = [
      { name: 'సవర్ణదీర్ఘ సంధి (Savarna Deergha)', rule: 'అ, ఇ, ఉ, ఋ లకు సవర్ణ అచ్చులు పరమైనప్పుడు దీర్ఘం ఏకాదేశమవుతుంది.', ex: 'రామ + ఆలయం = రామాలయం (అ + ఆ → ఆ)' },
      { name: 'గుణ సంధి (Guna Sandhi)', rule: 'అకారానికి ఇ, ఉ, ఋ పరమైతే క్రమంగా ఏ, ఓ, అర్ ఆదేశమవుతాయి.', ex: 'రాజ + ఇంద్రుడు = రాజేంద్రుడు (అ + ఇ → ఏ)' },
      { name: 'యణాదేశ సంధి (Yanadesa Sandhi)', rule: 'ఇ, ఉ, ఋ లకు అసవర్ణ అచ్చు పరమైనప్పుడు య్, వ్, ర్ వస్తాయి.', ex: 'అతి + అంత = అత్యంత (ఇ + అ → య)' },
      { name: 'వృద్ధి సంధి (Vriddhi Sandhi)', rule: 'అకారానికి ఏ/ఐ పరమైతే ఐ, ఓ/ఔ పరమైతే ఔ ఆదేశమవుతాయి.', ex: 'ఏక + ఏక = ఏకైక (అ + ఏ → ఐ)' }
    ];

    var FLASHCARDS = [
      { front: "Newton's Second Law & SI Unit of Force", back: "F = m × a • Newton (kg·m/s²)" },
      { front: "Ohm's Law & Electrical Power", back: "V = I × R • P = V × I = I²R" },
      { front: "Balanced Diet & Vitamin C Deficiency", back: "Contains all nutrients + fibre + water • Scurvy" },
      { front: "Article 32 Constitutional Writs", back: "Habeas Corpus, Mandamus, Prohibition, Certiorari, Quo Warranto" },
      { front: "73rd Constitutional Amendment (1992)", back: "Panchayati Raj Constitutional Status • Part IX & 11th Schedule (29 subjects)" },
      { front: "Quadratic Discriminant D = b² − 4ac", back: "D > 0 (2 Real Roots), D = 0 (Equal Roots), D < 0 (No Real Roots)" },
      { front: "Primary Deficit Formula", back: "Primary Deficit = Fiscal Deficit − Interest Payments" },
      { front: "Indian Standard Time (IST) Meridian", back: "82°30' East Longitude passing near Mirzapur (GMT +5h 30m)" },
      { front: "First-Order Half-Life Formula", back: "t₁/₂ = 0.693 / k (Independent of initial reactant concentration)" },
      { front: "Telugu Sandhi Example: అతి + అంత", back: "అత్యంత — యణాదేశ సంధి (ఇ + అ → య)" }
    ];

    function render() {
      var d = NG.getData().playground;
      var esc = NG.esc;
      if (!activeBio && d.biologyParts && d.biologyParts.length) activeBio = d.biologyParts[0];

      var tabs = [
        { id: 'physics', label: '⚡ Physics & Circuit Lab' },
        { id: 'math', label: '📐 Math & Trig Explorer' },
        { id: 'chem', label: '🧪 Chemistry & Elements' },
        { id: 'bio', label: '🧬 Biology Diagrams' },
        { id: 'geo', label: '🌍 Geo & History Timeline' },
        { id: 'code', label: '💻 CS Coding & SQL Lab' },
        { id: 'lang', label: '🔤 English & Telugu Lab' },
        { id: 'convert', label: '⚖️ SI Unit Converter' },
        { id: 'puzzle', label: '🧩 Puzzles & Flashcards' }
      ];

      var body = '';
      if (tab === 'physics') {
        var curI = (volt / res).toFixed(2);
        var pow = (volt * Number(curI)).toFixed(1);
        var glow = Math.min(1, Number(pow) / 60);
        body =
          '<div class="grid-2">' +
          '  <section class="card">' +
          '    <h2 class="card-title">Ohm\'s Law Interactive Circuit Simulator (V = I × R)</h2>' +
          '    <div class="ng-lab-canvas" style="margin-top:10px;">' +
          '      <label class="form-label">Battery Voltage V: <strong id="pg-v-lbl">' + volt + ' V</strong></label>' +
          '      <input id="pg-volt" type="range" min="1" max="24" value="' + volt + '" style="width:100%;">' +
          '      <label class="form-label" style="margin-top:10px;">Circuit Resistance R: <strong id="pg-r-lbl">' + res + ' Ω</strong></label>' +
          '      <input id="pg-res" type="range" min="1" max="24" value="' + res + '" style="width:100%;">' +
          '      <svg viewBox="0 0 280 120" style="width:100%;max-width:340px;margin:12px auto;">' +
          '        <rect x="30" y="24" width="220" height="72" rx="10" fill="none" stroke="#6D3DF5" stroke-width="3"/>' +
          '        <circle cx="140" cy="24" r="18" fill="rgba(214,173,85,' + glow.toFixed(2) + ')" stroke="#D6AD55" stroke-width="3"/>' +
          '        <text x="140" y="28" text-anchor="middle" font-size="11" font-weight="700" fill="#172033">BULB</text>' +
          '        <rect x="108" y="84" width="64" height="22" rx="6" fill="#FFFFFF" stroke="#6D3DF5" stroke-width="2"/>' +
          '        <text x="140" y="99" text-anchor="middle" font-size="11" font-weight="700" fill="#172033">' + res + ' Ω</text>' +
          '      </svg>' +
          '      <div class="nc-stat-row">' +
          '        <div class="nc-stat-card"><strong>' + curI + ' A</strong><span>Current (I = V/R)</span></div>' +
          '        <div class="nc-stat-card"><strong>' + pow + ' W</strong><span>Power (P = V×I)</span></div>' +
          '      </div>' +
          '    </div>' +
          '  </section>' +
          '  <section class="card">' +
          '    <h2 class="card-title">Physics Formula Calculator Explorer (' + d.physicsFormulas.length + ' Calculators)</h2>' +
          '    <div style="display:flex;flex-direction:column;gap:10px;margin-top:10px;">' +
          d.physicsFormulas.map(function (pf) {
            return (
              '<div class="nc-topic-box">' +
              '  <strong>' + esc(pf.name) + '</strong> <span class="nc-formula-pill">' + esc(pf.expr) + '</span>' +
              '  <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;align-items:center;">' +
              '    <input type="number" step="any" class="form-control pf-a" data-pf="' + pf.id + '" placeholder="' + esc(pf.inputs[0]) + '" style="max-width:130px;" value="10">' +
              '    <input type="number" step="any" class="form-control pf-b" data-pf="' + pf.id + '" placeholder="' + esc(pf.inputs[1]) + '" style="max-width:130px;" value="2">' +
              '    <button type="button" class="btn btn-sm btn-secondary pf-calc" data-key="' + pf.formulaKey + '" data-pf="' + pf.id + '" data-unit="' + esc(pf.unit) + '">Compute</button>' +
              '    <span id="pf-out-' + pf.id + '" class="badge badge-gold"></span>' +
              '  </div>' +
              '</div>'
            );
          }).join('') +
          '    </div>' +
          '  </section>' +
          '</div>';
      } else if (tab === 'math') {
        var disc = quadB * quadB - 4 * quadA * quadC;
        var nature = disc > 0 ? 'Two Distinct Real Roots' : (disc === 0 ? 'Two Equal Real Roots' : 'No Real Roots');
        var rootsTxt = disc >= 0 && quadA !== 0
          ? 'x₁ = ' + ((-quadB + Math.sqrt(disc)) / (2 * quadA)).toFixed(2) + ', x₂ = ' + ((-quadB - Math.sqrt(disc)) / (2 * quadA)).toFixed(2)
          : (quadA === 0 ? 'a must be ≠ 0' : 'Complex roots (D < 0)');
        var rad = trigDeg * Math.PI / 180;
        body =
          '<div class="grid-2">' +
          '  <section class="card">' +
          '    <h2 class="card-title">Quadratic Equation &amp; Discriminant Solver (ax² + bx + c = 0)</h2>' +
          '    <div class="grid-3" style="margin:10px 0;">' +
          '      <div><label class="form-label">a</label><input id="mq-a" type="number" class="form-control" value="' + quadA + '"></div>' +
          '      <div><label class="form-label">b</label><input id="mq-b" type="number" class="form-control" value="' + quadB + '"></div>' +
          '      <div><label class="form-label">c</label><input id="mq-c" type="number" class="form-control" value="' + quadC + '"></div>' +
          '    </div>' +
          '    <button type="button" id="mq-solve" class="btn btn-sm btn-secondary">Solve Roots</button>' +
          '    <div class="notice-banner info" style="margin-top:12px;"><div><strong>Discriminant D = ' + disc + '</strong> (' + nature + ')<br><strong>' + rootsTxt + '</strong></div></div>' +
          '  </section>' +
          '  <section class="card">' +
          '    <h2 class="card-title">Trigonometry Ratios Interactive Angle (θ = ' + trigDeg + '°)</h2>' +
          '    <input id="mt-deg" type="range" min="0" max="89" value="' + trigDeg + '" style="width:100%;margin:10px 0;">' +
          '    <div class="nc-stat-row">' +
          '      <div class="nc-stat-card"><strong>' + Math.sin(rad).toFixed(3) + '</strong><span>sin ' + trigDeg + '°</span></div>' +
          '      <div class="nc-stat-card"><strong>' + Math.cos(rad).toFixed(3) + '</strong><span>cos ' + trigDeg + '°</span></div>' +
          '      <div class="nc-stat-card"><strong>' + Math.tan(rad).toFixed(3) + '</strong><span>tan ' + trigDeg + '°</span></div>' +
          '    </div>' +
          '  </section>' +
          '</div>';
      } else if (tab === 'chem') {
        var phInfo = d.chemistryPhSamples.reduce(function (best, cur) {
          return Math.abs(cur.ph - phVal) < Math.abs(best.ph - phVal) ? cur : best;
        }, d.chemistryPhSamples[0]);
        var elements = d.chemistryElements || [];
        var elInfo = elements.find(function (e) { return e.sym === activeElementSym; }) || elements[0];
        body =
          '<div class="grid-2">' +
          '  <section class="card">' +
          '    <h2 class="card-title">Interactive Acids, Bases &amp; pH Indicator Scale (0 – 14)</h2>' +
          '    <div class="ng-ph-bar"></div>' +
          '    <input id="ch-ph" type="range" min="0" max="14" value="' + phVal + '" style="width:100%;margin:8px 0;">' +
          '    <div class="nc-stat-row" style="margin-top:10px;">' +
          '      <div class="nc-stat-card"><strong style="color:' + phInfo.color + ';">pH ' + phVal + '</strong><span>Selected Scale Value</span></div>' +
          '      <div class="nc-stat-card"><strong>' + (phVal < 7 ? 'Acidic' : (phVal === 7 ? 'Neutral' : 'Basic / Alkaline')) + '</strong><span>Litmus: ' + esc(phInfo.litmus) + '</span></div>' +
          '      <div class="nc-stat-card"><strong>' + esc(phInfo.name) + '</strong><span>' + esc(phInfo.type) + '</span></div>' +
          '    </div>' +
          '  </section>' +
          '  <section class="card">' +
          '    <h2 class="card-title">Essential Periodic Elements Explorer</h2>' +
          '    <div style="display:flex;gap:6px;flex-wrap:wrap;margin:10px 0;">' +
          elements.map(function (el) {
            return '<button type="button" class="btn btn-sm ' + (elInfo && elInfo.sym === el.sym ? 'btn-primary' : 'btn-outline') + ' ch-elem-btn" data-sym="' + esc(el.sym) + '">' + esc(el.z + ' ' + el.sym) + '</button>';
          }).join('') +
          '    </div>' +
          (elInfo
            ? '<div class="nc-topic-box"><strong>' + esc(elInfo.name) + ' (' + esc(elInfo.sym) + ')</strong><div class="card-muted" style="font-size:0.84rem;margin-top:4px;">Atomic No: <strong>' + elInfo.z + '</strong> • Atomic Mass: <strong>' + esc(elInfo.mass) + ' u</strong><br>Group: ' + esc(elInfo.group) + '<br>Real-world Uses: ' + esc(elInfo.use) + '</div></div>'
            : '') +
          '  </section>' +
          '</div>';
      } else if (tab === 'bio') {
        body =
          '<div class="grid-2">' +
          '  <section class="card">' +
          '    <h2 class="card-title">Interactive Biology Systems &amp; Cell Explorer (' + d.biologyParts.length + ' Modules)</h2>' +
          '    <div class="ng-subject-chips" style="margin:10px 0;">' +
          d.biologyParts.map(function (bp) {
            return '<button type="button" class="cm-pill' + (activeBio.id === bp.id ? ' active' : '') + ' pg-bio" data-bid="' + bp.id + '">' + esc(bp.name) + '</button>';
          }).join('') +
          '    </div>' +
          '    <svg viewBox="0 0 260 150" style="width:100%;max-width:340px;margin:8px auto;">' +
          '      <ellipse cx="130" cy="75" rx="115" ry="62" fill="#EDE8FF" stroke="#6D3DF5" stroke-width="3"/>' +
          '      <circle cx="95" cy="72" r="24" fill="#7046E8" class="ng-bio-node pg-bio" data-bid="bio-nuc"/>' +
          '      <ellipse cx="165" cy="54" rx="22" ry="12" fill="#D6AD55" class="ng-bio-node pg-bio" data-bid="bio-mit"/>' +
          '      <rect x="148" y="88" width="42" height="22" rx="8" fill="#10B981" class="ng-bio-node pg-bio" data-bid="bio-chl"/>' +
          '      <text x="95" y="76" text-anchor="middle" font-size="10" fill="#FFF">Nucleus</text>' +
          '      <text x="165" y="58" text-anchor="middle" font-size="9" fill="#172033">Mito</text>' +
          '      <text x="169" y="103" text-anchor="middle" font-size="9" fill="#FFF">Chloro</text>' +
          '    </svg>' +
          '  </section>' +
          '  <section class="card">' +
          '    <span class="badge badge-purple">' + esc(activeBio.system) + '</span>' +
          '    <h2 class="card-title" style="margin-top:8px;">' + esc(activeBio.name) + '</h2>' +
          '    <p style="margin-top:8px;">' + esc(activeBio.role) + '</p>' +
          '  </section>' +
          '</div>';
      } else if (tab === 'geo') {
        var minsFromGmt = lonVal * 4;
        var hrs = Math.floor(Math.abs(minsFromGmt) / 60);
        var rem = Math.round(Math.abs(minsFromGmt) % 60);
        var sign = minsFromGmt >= 0 ? '+' : '-';
        body =
          '<div class="grid-2">' +
          '  <section class="card">' +
          '    <h2 class="card-title">Geography Meridian Time-Zone Calculator</h2>' +
          '    <label class="form-label">Longitude (°E positive / °W negative): <strong>' + lonVal + '°</strong></label>' +
          '    <input id="geo-lon" type="range" min="-180" max="180" step="0.5" value="' + lonVal + '" style="width:100%;margin:10px 0;">' +
          '    <div class="notice-banner info"><strong>Offset from Greenwich (GMT):</strong> GMT ' + sign + hrs + 'h ' + rem + 'm (at 4 minutes per 1° longitude). India uses 82.5°E = GMT +5h 30m.</div>' +
          '  </section>' +
          '  <section class="card">' +
          '    <h2 class="card-title">Syllabus Indian History Chronological Timeline (' + d.historyTimeline.length + ' Milestones)</h2>' +
          '    <div style="display:flex;flex-direction:column;gap:8px;margin-top:8px;max-height:360px;overflow-y:auto;">' +
          d.historyTimeline.map(function (ev) {
            return '<div class="nc-topic-box"><strong>' + esc(ev.year) + ' — ' + esc(ev.event) + '</strong><div class="card-muted" style="font-size:0.82rem;">' + esc(ev.detail) + '</div></div>';
          }).join('') +
          '    </div>' +
          '  </section>' +
          '</div>';
      } else if (tab === 'code') {
        body =
          '<div class="grid-2">' +
          '  <section class="card">' +
          '    <h2 class="card-title">Safe JavaScript Expression Playground</h2>' +
          '    <div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0;">' +
          '      <button type="button" class="btn btn-sm btn-outline cs-preset" data-key="squares">Squares Sum</button>' +
          '      <button type="button" class="btn btn-sm btn-outline cs-preset" data-key="prime">Prime Check</button>' +
          '      <button type="button" class="btn btn-sm btn-outline cs-preset" data-key="factorial">Factorial</button>' +
          '      <button type="button" class="btn btn-sm btn-outline cs-preset" data-key="fibo">Fibonacci</button>' +
          '    </div>' +
          '    <textarea id="cs-code" rows="4" class="form-control" style="font-family:var(--cp-font-mono);margin-top:4px;">' + JS_PRESETS.squares + '</textarea>' +
          '    <button type="button" id="cs-run" class="btn btn-sm btn-secondary" style="margin-top:8px;">Run Code</button>' +
          '    <div id="cs-out" class="notice-banner info" style="margin-top:10px;">Output will appear here.</div>' +
          '  </section>' +
          '  <section class="card">' +
          '    <h2 class="card-title">Interactive SQL Query Filter Lab (Students Table)</h2>' +
          '    <div style="display:flex;gap:8px;flex-wrap:wrap;margin:8px 0;">' +
          '      <select id="sql-stream" class="form-control" style="max-width:170px;"><option value="ALL">WHERE stream = ALL</option><option value="Science">Science</option><option value="Commerce">Commerce</option><option value="Humanities">Humanities</option></select>' +
          '      <select id="sql-sort" class="form-control" style="max-width:190px;"><option value="roll">ORDER BY roll ASC</option><option value="score_desc">ORDER BY score DESC</option></select>' +
          '    </div>' +
          '    <div id="sql-preview" style="font-family:var(--cp-font-mono);font-size:0.78rem;margin-bottom:8px;color:var(--cp-text-500);"></div>' +
          '    <div id="sql-res"></div>' +
          '  </section>' +
          '</div>';
      } else if (tab === 'lang') {
        var sr = SANDHI_RULES[activeSandhiIdx] || SANDHI_RULES[0];
        body =
          '<div class="grid-2">' +
          '  <section class="card">' +
          '    <h2 class="card-title">తెలుగు సంధుల ప్రయోగశాల (Telugu Sandhi Explorer)</h2>' +
          '    <div style="display:flex;gap:6px;flex-wrap:wrap;margin:10px 0;">' +
          SANDHI_RULES.map(function (r, idx) {
            return '<button type="button" class="btn btn-sm ' + (idx === activeSandhiIdx ? 'btn-primary' : 'btn-outline') + ' pg-sandhi-btn" data-idx="' + idx + '">' + esc(r.name.split('(')[0].trim()) + '</button>';
          }).join('') +
          '    </div>' +
          '    <div class="nc-topic-box"><strong>' + esc(sr.name) + '</strong><p style="margin:6px 0 4px;">' + esc(sr.rule) + '</p><div class="nc-formula-pill">' + esc(sr.ex) + '</div></div>' +
          '  </section>' +
          '  <section class="card">' +
          '    <h2 class="card-title">Bilingual English Grammar Quick Reference</h2>' +
          '    <div style="display:flex;flex-direction:column;gap:8px;margin-top:8px;">' +
          '      <div class="nc-topic-box"><strong>Articles (A / An / The)</strong><div class="card-muted" style="font-size:0.83rem;">Use "an" before vowel sounds (an hour, an umbrella); "the" for unique or previously introduced nouns.</div></div>' +
          '      <div class="nc-topic-box"><strong>Active → Passive Voice</strong><div class="card-muted" style="font-size:0.83rem;">Simple Past "wrote" shifts to "was/were written"; Present Continuous "is writing" becomes "is being written".</div></div>' +
          '      <div class="nc-topic-box"><strong>Neither / Nor Subject Agreement</strong><div class="card-muted" style="font-size:0.83rem;">The verb always matches the nearer subject: "Neither the teacher nor the students <strong>were</strong> ready."</div></div>' +
          '    </div>' +
          '  </section>' +
          '</div>';
      } else if (tab === 'convert') {
        var convOut = '';
        var vNum = Number(convVal) || 0;
        if (convType === 'speed') {
          convOut = vNum + ' km/h = ' + (vNum * 5 / 18).toFixed(2) + ' m/s  |  ' + vNum + ' m/s = ' + (vNum * 18 / 5).toFixed(2) + ' km/h';
        } else if (convType === 'temp') {
          convOut = vNum + ' °C = ' + (vNum * 9 / 5 + 32).toFixed(2) + ' °F  |  ' + (vNum + 273.15).toFixed(2) + ' K';
        } else if (convType === 'energy') {
          convOut = vNum + ' Calories = ' + (vNum * 4.184).toFixed(2) + ' Joules  |  ' + vNum + ' kWh = ' + (vNum * 3.6).toFixed(2) + ' MJ';
        } else {
          convOut = vNum + ' GB = ' + (vNum * 1024).toFixed(0) + ' MB  |  ' + vNum + ' MB = ' + (vNum * 1024).toFixed(0) + ' KB';
        }
        body =
          '<section class="card">' +
          '  <h2 class="card-title">STEM SI Unit &amp; Speed Math Converter</h2>' +
          '  <div style="display:flex;gap:10px;flex-wrap:wrap;margin:12px 0;">' +
          '    <select id="cv-type" class="form-control" style="max-width:240px;">' +
          '      <option value="speed"' + (convType === 'speed' ? ' selected' : '') + '>Speed (km/h ↔ m/s)</option>' +
          '      <option value="temp"' + (convType === 'temp' ? ' selected' : '') + '>Temperature (°C ↔ °F ↔ K)</option>' +
          '      <option value="energy"' + (convType === 'energy' ? ' selected' : '') + '>Energy (Cal ↔ J | kWh ↔ MJ)</option>' +
          '      <option value="data"' + (convType === 'data' ? ' selected' : '') + '>Digital Storage (GB ↔ MB ↔ KB)</option>' +
          '    </select>' +
          '    <input id="cv-val" type="number" step="any" class="form-control" style="max-width:160px;" value="' + esc(convVal) + '">' +
          '  </div>' +
          '  <div class="notice-banner info"><strong>Live Result:</strong> ' + esc(convOut) + '</div>' +
          '</section>';
      } else {
        var fc = FLASHCARDS[fcIdx];
        body =
          '<div class="grid-2">' +
          '  <section class="card">' +
          '    <h2 class="card-title">Logical Reasoning &amp; Aptitude Puzzles (' + d.puzzles.length + ' Puzzles)</h2>' +
          d.puzzles.map(function (p) {
            var pk = puzAns[p.id];
            return (
              '<div class="nc-topic-box" style="margin-top:10px;"><strong>' + esc(p.title) + ':</strong> ' + esc(p.prompt) +
              '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">' +
              p.options.map(function (o) {
                var c = pk ? (o === p.ans ? ' correct' : (o === pk ? ' wrong' : '')) : '';
                return '<button type="button" class="nc-opt-btn' + c + ' pz-opt" style="width:auto;" data-pid="' + p.id + '" data-opt="' + esc(o) + '">' + esc(o) + '</button>';
              }).join('') +
              '</div>' + (pk ? '<div class="card-muted" style="font-size:0.82rem;margin-top:6px;"><strong>Answer:</strong> ' + esc(p.exp) + '</div>' : '') + '</div>'
            );
          }).join('') +
          '  </section>' +
          '  <section class="card">' +
          '    <h2 class="card-title">Quick Study Flashcard (' + (fcIdx + 1) + '/' + FLASHCARDS.length + ')</h2>' +
          '    <div id="pg-fc" class="nc-topic-box" style="min-height:150px;display:grid;place-items:center;text-align:center;cursor:pointer;margin:12px 0;"><strong>' + esc(fcFlip ? fc.back : fc.front) + '</strong><span class="card-muted" style="font-size:0.78rem;">Click card to flip answer</span></div>' +
          '    <div style="display:flex;gap:8px;justify-content:center;">' +
          '      <button type="button" id="pg-fc-prev" class="btn btn-sm btn-outline">← Previous</button>' +
          '      <button type="button" id="pg-fc-next" class="btn btn-sm btn-secondary">Next Flashcard →</button>' +
          '    </div>' +
          '  </section>' +
          '</div>';
      }

      root.innerHTML =
        '<div class="nc-subject-chips">' +
        tabs.map(function (t) {
          return '<button type="button" class="cm-pill' + (tab === t.id ? ' active' : '') + '" data-pgt="' + t.id + '">' + t.label + '</button>';
        }).join('') +
        '</div>' + body;

      root.querySelectorAll('[data-pgt]').forEach(function (b) {
        b.addEventListener('click', function () { tab = b.getAttribute('data-pgt'); render(); });
      });

      var vEl = global.document.getElementById('pg-volt');
      var rEl = global.document.getElementById('pg-res');
      if (vEl && rEl) {
        vEl.addEventListener('change', function () { volt = Number(vEl.value); render(); });
        rEl.addEventListener('change', function () { res = Number(rEl.value); render(); });
      }
      root.querySelectorAll('.pf-calc').forEach(function (b) {
        b.addEventListener('click', function () {
          var pid = b.getAttribute('data-pf');
          var key = b.getAttribute('data-key');
          var a = Number(root.querySelector('.pf-a[data-pf="' + pid + '"]').value || 0);
          var c = Number(root.querySelector('.pf-b[data-pf="' + pid + '"]').value || 1);
          var ans = 0;
          if (key === 'mul') ans = a * c;
          else if (key === 'ke') ans = 0.5 * a * c * c;
          else if (key === 'pe') ans = a * 9.8 * c;
          else if (key === 'parallel') ans = (a + c) ? (a * c) / (a + c) : 0;
          else if (key === 'div') ans = c ? a / c : 0;
          else ans = 2 * Math.PI * Math.sqrt(Math.max(0, a) / Math.max(0.1, c));
          global.document.getElementById('pf-out-' + pid).textContent = ans.toFixed(2) + ' ' + b.getAttribute('data-unit');
        });
      });

      var mqBtn = global.document.getElementById('mq-solve');
      if (mqBtn) mqBtn.addEventListener('click', function () {
        quadA = Number(global.document.getElementById('mq-a').value || 1);
        quadB = Number(global.document.getElementById('mq-b').value || 0);
        quadC = Number(global.document.getElementById('mq-c').value || 0);
        render();
      });
      var degEl = global.document.getElementById('mt-deg');
      if (degEl) degEl.addEventListener('change', function () { trigDeg = Number(degEl.value); render(); });

      var phEl = global.document.getElementById('ch-ph');
      if (phEl) phEl.addEventListener('change', function () { phVal = Number(phEl.value); render(); });
      root.querySelectorAll('.ch-elem-btn').forEach(function (b) {
        b.addEventListener('click', function () { activeElementSym = b.getAttribute('data-sym'); render(); });
      });

      root.querySelectorAll('.pg-bio').forEach(function (el) {
        el.addEventListener('click', function () {
          var bid = el.getAttribute('data-bid');
          activeBio = d.biologyParts.find(function (x) { return x.id === bid; }) || activeBio;
          render();
        });
      });

      var lonEl = global.document.getElementById('geo-lon');
      if (lonEl) lonEl.addEventListener('change', function () { lonVal = Number(lonEl.value); render(); });

      root.querySelectorAll('.cs-preset').forEach(function (b) {
        b.addEventListener('click', function () {
          var ta = global.document.getElementById('cs-code');
          var key = b.getAttribute('data-key');
          if (ta && JS_PRESETS[key]) ta.value = JS_PRESETS[key];
        });
      });

      var runBtn = global.document.getElementById('cs-run');
      if (runBtn) runBtn.addEventListener('click', function () {
        var code = global.document.getElementById('cs-code').value;
        try {
          var fn = new Function(code);
          global.document.getElementById('cs-out').textContent = 'Result: ' + String(fn());
        } catch (err) {
          global.document.getElementById('cs-out').textContent = 'Syntax/Runtime Error: ' + err.message;
        }
      });

      function renderSql() {
        var sBox = global.document.getElementById('sql-res');
        var pBox = global.document.getElementById('sql-preview');
        if (!sBox) return;
        var strm = global.document.getElementById('sql-stream').value;
        var srt = global.document.getElementById('sql-sort').value;
        if (pBox) {
          pBox.textContent = 'SELECT roll, name, stream, score FROM students' +
            (strm !== 'ALL' ? " WHERE stream = '" + strm + "'" : '') +
            (srt === 'score_desc' ? ' ORDER BY score DESC;' : ' ORDER BY roll ASC;');
        }
        var rows = d.sqlDemoTable.filter(function (r) { return strm === 'ALL' || r.stream === strm; }).slice();
        if (srt === 'score_desc') rows.sort(function (a, b) { return b.score - a.score; });
        sBox.innerHTML = '<div class="table-wrap"><table class="data-table"><thead><tr><th>Roll</th><th>Name</th><th>Stream</th><th>Score</th></tr></thead><tbody>' +
          rows.map(function (r) { return '<tr><td>' + r.roll + '</td><td>' + esc(r.name) + '</td><td>' + esc(r.stream) + '</td><td><strong>' + r.score + '</strong></td></tr>'; }).join('') +
          '</tbody></table></div>';
      }
      if (global.document.getElementById('sql-res')) {
        renderSql();
        global.document.getElementById('sql-stream').addEventListener('change', renderSql);
        global.document.getElementById('sql-sort').addEventListener('change', renderSql);
      }

      root.querySelectorAll('.pg-sandhi-btn').forEach(function (b) {
        b.addEventListener('click', function () { activeSandhiIdx = Number(b.getAttribute('data-idx') || 0); render(); });
      });

      var cvTypeEl = global.document.getElementById('cv-type');
      var cvValEl = global.document.getElementById('cv-val');
      if (cvTypeEl) cvTypeEl.addEventListener('change', function () { convType = cvTypeEl.value; render(); });
      if (cvValEl) cvValEl.addEventListener('change', function () { convVal = Number(cvValEl.value || 0); render(); });

      root.querySelectorAll('.pz-opt').forEach(function (b) {
        b.addEventListener('click', function () { puzAns[b.getAttribute('data-pid')] = b.getAttribute('data-opt'); render(); });
      });
      var fcBox = global.document.getElementById('pg-fc');
      if (fcBox) fcBox.addEventListener('click', function () { fcFlip = !fcFlip; render(); });
      var fcPrev = global.document.getElementById('pg-fc-prev');
      if (fcPrev) fcPrev.addEventListener('click', function () { fcFlip = false; fcIdx = (fcIdx - 1 + FLASHCARDS.length) % FLASHCARDS.length; render(); });
      var fcNext = global.document.getElementById('pg-fc-next');
      if (fcNext) fcNext.addEventListener('click', function () { fcFlip = false; fcIdx = (fcIdx + 1) % FLASHCARDS.length; render(); });
    }

    render();
  };
})(window);
