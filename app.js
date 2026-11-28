/* Mélytanulás kattan / Deep learning clicks – static learning app. MIT License. */
(function () {
  'use strict';

  var LOCS = window.DL_LOCALES || {};
  var LANGS = ['hu', 'en', 'zh'];
  var LANG_LABEL = { hu: 'HU', en: 'EN', zh: '中文' };
  var HTML_LANG = { hu: 'hu', en: 'en', zh: 'zh-Hans' };
  // [lesson id, question group, visual]
  var STRUCT = [
    ['bev', 0, 'intro'], ['perc', 1, 'perc'], ['akt', 1, 'akt'], ['back', 1, 'back'], ['xor', 1, 'xor'],
    ['pix', 2, 'pix'], ['cnn', 2, 'cnn'], ['res', 2, 'res'],
    ['emb', 3, 'emb'], ['rnn', 3, 'rnn'], ['lstm', 3, 'lstm'],
    ['s2s', 4, 's2s'], ['att', 4, 'att'],
    ['self', 5, 'self'], ['tf', 5, 'tf'], ['bert', 5, 'bert'], ['gpt', 5, 'gpt'],
    ['moe', 6, 'moe'], ['mamba', 6, 'mamba'], ['osszeg', 7, 'osszeg']
  ];
  var KEY = 'dl-tanulo-progress-v1';
  var LKEY = 'dl-tanulo-lang';
  var FINAL_N = 25;

  /* ---------- storage ---------- */
  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* no storage */ } }
  function fetchKey(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function loadProgress() {
    try {
      var o = JSON.parse(fetchKey(KEY) || 'null');
      if (o && typeof o === 'object') return { scores: o.scores || {}, seen: o.seen || {}, known: o.known || {}, best: typeof o.best === 'number' ? o.best : undefined };
    } catch (e) { /* ignore */ }
    return { scores: {}, seen: {}, known: {} };
  }
  function saveProgress() { store(KEY, JSON.stringify(prog)); }
  function detectLang() {
    var s = fetchKey(LKEY);
    if (LANGS.indexOf(s) >= 0) return s;
    var list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || 'en'];
    for (var i = 0; i < list.length; i++) {
      var x = String(list[i] || '').toLowerCase();
      if (x.indexOf('hu') === 0) return 'hu';
      if (x.indexOf('zh') === 0) return 'zh';
      if (x.indexOf('en') === 0) return 'en';
    }
    return 'en';
  }

  /* ---------- state ---------- */
  var prog = loadProgress();
  var lang = detectLang();
  var L = LOCS[lang], U = L.ui;
  var view = { tab: 'overview', li: 0 };
  var quizAns = {};          // lessonId -> array of chosen option (original index) or -1
  var cardState = { grp: 'all', only: false, i: 0, flip: false, perm: null };
  var testState = null;      // {order:[[li,qi]], pos, ans:[]}

  /* ---------- helpers ---------- */
  function tr(str, vars) { return String(str).replace(/\{(\w+)\}/g, function (m, k) { return vars && vars[k] !== undefined ? vars[k] : m; }); }
  function d2(n, k) { if (k === undefined) k = 2; var s = n.toFixed(k); if (U.dec === ',') s = s.replace('.', ','); return s.replace('-', '\u2212'); }
  function nf(n) { return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, U.thou); }
  function sig(z) { return 1 / (1 + Math.exp(-z)); }
  function lessons() { return L.lessons; }
  function lessonById(id) { for (var i = 0; i < L.lessons.length; i++) if (L.lessons[i].id === id) return i; return -1; }
  function normQ(q) { return Array.isArray(q) ? { q: q[0], o: q[1], a: q[2], e: q[3] } : q; }
  function qs(li) { return L.lessons[li].qz.map(normQ); }
  // deterministic option order per question (same in all languages)
  function perm(n, seed) {
    var a = []; for (var i = 0; i < n; i++) a.push(i);
    var x = seed * 2654435761 % 4294967296 || 1;
    for (var j = n - 1; j > 0; j--) { x = (x * 1103515245 + 12345) % 2147483648; var r = x % (j + 1); var t = a[j]; a[j] = a[r]; a[r] = t; }
    return a;
  }
  function optOrder(li, qi, n) { return perm(n, li * 31 + qi * 7 + 3); }

  var SVGNS = 'http://www.w3.org/2000/svg';
  var uid = 0;
  function setA(e, a, svg) {
    if (!a) return;
    Object.keys(a).forEach(function (k) {
      var v = a[k];
      if (v === null || v === undefined || v === false) return;
      if (k === 'style' && typeof v === 'object') { Object.keys(v).forEach(function (p) { e.style[p] = v[p]; }); }
      else if (k.slice(0, 2) === 'on' && typeof v === 'function') e.addEventListener(k.slice(2).toLowerCase(), v);
      else if (!svg && (k === 'value' || k === 'checked' || k === 'disabled')) e[k] = v;
      else e.setAttribute(k, v === true ? '' : v);
    });
  }
  function addC(e, c) {
    for (var i = 0; i < c.length; i++) {
      var x = c[i];
      if (x === null || x === undefined || x === false) continue;
      if (Array.isArray(x)) addC(e, x);
      else e.appendChild(x instanceof Node ? x : document.createTextNode(String(x)));
    }
  }
  function h(tag, a) { var e = document.createElement(tag); setA(e, a, false); addC(e, Array.prototype.slice.call(arguments, 2)); return e; }
  function s(tag, a) { var e = document.createElementNS(SVGNS, tag); setA(e, a, true); addC(e, Array.prototype.slice.call(arguments, 2)); return e; }
  function rc(e) { while (e.firstChild) e.removeChild(e.firstChild); addC(e, Array.prototype.slice.call(arguments, 1)); return e; }
  function txt(t) { return h('p', { 'class': 'text' }, t); }
  function note(t) { return h('div', { 'class': 'note' }, t); }
  function row() { return h('div', { 'class': 'row' }, Array.prototype.slice.call(arguments)); }
  function btn(label, on, primary, disabled) { return h('button', { type: 'button', 'class': 'btn' + (primary ? ' primary' : ''), onclick: on, disabled: !!disabled }, label); }
  function lab(title) { return h('div', { 'class': 'lab' }, h('div', { 'class': 'lab-title' }, title), Array.prototype.slice.call(arguments, 1)); }
  function seg(opts, val, on) {
    var el = h('div', { 'class': 'seg', role: 'group' });
    var bs = opts.map(function (o) {
      var b = h('button', { type: 'button', 'class': o.value === val ? 'on' : '', 'aria-pressed': o.value === val ? 'true' : 'false' }, o.label);
      b.addEventListener('click', function () { el.setVal(o.value); on(o.value); });
      b._v = o.value; return b;
    });
    el.setVal = function (v) { bs.forEach(function (x) { x.classList.toggle('on', x._v === v); x.setAttribute('aria-pressed', x._v === v ? 'true' : 'false'); }); };
    addC(el, bs); return el;
  }
  function slider(label, min, max, step, val, on, fmt) {
    var f = fmt || function (v) { return d2(v, 1); };
    var vs = h('span', { 'class': 'sv' }, f(val));
    var inp = h('input', { type: 'range', min: min, max: max, step: step, value: val, 'aria-label': label });
    inp.addEventListener('input', function () { var v = parseFloat(inp.value); vs.textContent = f(v); on(v); });
    return { el: h('label', { 'class': 'slider' }, h('div', { 'class': 'srow' }, h('span', null, label), vs), inp), set: function (v) { inp.value = v; vs.textContent = f(v); } };
  }
  function table(cols, rows) {
    return h('div', { 'class': 'tablewrap' }, h('table', null,
      h('thead', null, h('tr', null, cols.map(function (c) { return h('th', null, c); }))),
      h('tbody', null, rows.map(function (r) { return h('tr', null, r.map(function (c) { return h('td', null, c); })); }))));
  }
  function props(items) {
    return h('dl', { 'class': 'props' }, items.map(function (it) { return h('div', { 'class': 'prop' }, h('dt', null, it[0]), h('dd', null, it[1])); }));
  }
  function bars(items, emph) {
    var mx = Math.max.apply(null, items.map(function (b) { return b.value; }));
    return h('div', { 'class': 'bars' }, items.map(function (b, i) {
      return h('div', { 'class': 'bar' }, h('div', { 'class': 'bar-label' }, b.label),
        h('div', { 'class': 'bar-track' }, h('div', { 'class': 'bar-fill' + (emph === i ? ' emph' : ''), style: { width: (b.value / mx * 100) + '%' } })),
        h('div', { 'class': 'bar-val' }, b.display));
    }));
  }
  function progressBar(frac, thin) { return h('div', { 'class': 'pbar' + (thin ? ' thin' : '') }, h('div', { 'class': 'pfill', style: { width: (frac * 100) + '%' } })); }
  function metrics(items) { return h('div', { 'class': 'metrics' }, items.map(function (m) { return h('div', { 'class': 'metric' }, h('div', { 'class': 'mval' }, m[0]), h('div', { 'class': 'mlab' }, m[1])); })); }
  function split() { return h('div', { 'class': 'split' }, Array.prototype.slice.call(arguments)); }
  function boxes(list) {
    var out = [];
    list.forEach(function (b, i) {
      if (i) out.push(h('span', { 'class': 'arrow' }, '→'));
      out.push(h('div', { 'class': 'chip' }, h('div', { 'class': 'chip-k' }, b[0]), h('div', { 'class': 'chip-v' }, b[1])));
    });
    return h('div', { 'class': 'row' }, out);
  }

  /* ---------- labs ---------- */
  var PTS = [[0, 0], [0, 1], [1, 0], [1, 1]];

  function perceptronLab(train, start) {
    var P = U.labs.perc;
    var init = train ? { w1: 1, w2: 0, b: 0 } : { w1: 3.1, w2: 3.1, b: -4.9 };
    var task = start, w = { w1: init.w1, w2: init.w2, b: init.b }, steps = 0;
    var clip = 'pclip' + (++uid);
    var plot = h('div', { 'class': 'plot' });
    var dyn = h('div', { 'class': 'col' });
    function ys() { return task === 'and' ? [0, 0, 0, 1] : [0, 1, 1, 0]; }
    var sl = {
      w1: slider('w₁', -5, 5, 0.1, w.w1, function (v) { w.w1 = v; draw(); }),
      w2: slider('w₂', -5, 5, 0.1, w.w2, function (v) { w.w2 = v; draw(); }),
      b: slider(P.bias, -6, 6, 0.1, w.b, function (v) { w.b = v; draw(); })
    };
    function sync() { sl.w1.set(w.w1); sl.w2.set(w.w2); sl.b.set(w.b); }
    function reset() { w = { w1: init.w1, w2: init.w2, b: init.b }; steps = 0; sync(); draw(); }
    function run(n) {
      var Y = ys(), w1 = w.w1, w2 = w.w2, b = w.b;
      for (var st = 0; st < n; st++) {
        var g1 = 0, g2 = 0, gb = 0;
        for (var i = 0; i < 4; i++) {
          var d = sig(w1 * PTS[i][0] + w2 * PTS[i][1] + b) - Y[i];
          g1 += d * PTS[i][0]; g2 += d * PTS[i][1]; gb += d;
        }
        w1 -= g1 / 4; w2 -= g2 / 4; b -= gb / 4;
      }
      w = { w1: w1, w2: w2, b: b }; steps += n; sync(); draw();
    }
    var segEl = seg([{ value: 'and', label: P.and }, { value: 'xor', label: P.xor }], task, function (v) { task = v; if (train) reset(); else draw(); });
    var controls = train
      ? row(btn(P.step1, function () { run(1); }), btn(P.step13, function () { run(13); }), btn(P.step100, function () { run(100); }, true), btn(P.restart, reset))
      : row(btn(P.videoVals, function () { w = { w1: 3.1, w2: 3.1, b: -4.9 }; task = 'and'; segEl.setVal('and'); sync(); draw(); }));
    function X(x) { return 30 + ((x + 0.25) / 1.5) * 240; }
    function Yc(y) { return 270 - ((y + 0.25) / 1.5) * 240; }
    function draw() {
      var Y = ys();
      var tot = PTS.map(function (p) { return w.w1 * p[0] + w.w2 * p[1] + w.b; });
      var ans = tot.map(function (z) { return z > 0 ? 1 : 0; });
      var wrong = ans.filter(function (a, i) { return a !== Y[i]; }).length;
      var loss = 0;
      for (var i = 0; i < 4; i++) { var pr = Math.min(Math.max(sig(tot[i]), 1e-9), 1 - 1e-9); loss -= (Y[i] * Math.log(pr) + (1 - Y[i]) * Math.log(1 - pr)); }
      loss /= 4;
      var cells = [];
      for (var a = 0; a < 24; a++) for (var c = 0; c < 24; c++) {
        var x = -0.25 + ((a + 0.5) * 1.5) / 24, y = -0.25 + ((c + 0.5) * 1.5) / 24;
        cells.push(s('rect', { x: 30 + a * 10, y: 270 - (c + 1) * 10, width: 10, height: 10, 'class': (w.w1 * x + w.w2 * y + w.b) > 0 ? 'f-yes' : 'f-no' }));
      }
      var line = null;
      if (Math.abs(w.w2) > 1e-6) {
        var ya = -(w.w1 * -0.25 + w.b) / w.w2, yb = -(w.w1 * 1.25 + w.b) / w.w2;
        line = s('line', { x1: X(-0.25), y1: Yc(ya), x2: X(1.25), y2: Yc(yb), 'class': 's-ink', 'stroke-width': 2.5, 'clip-path': 'url(#' + clip + ')' });
      } else if (Math.abs(w.w1) > 1e-6) {
        var x0 = -w.b / w.w1;
        line = s('line', { x1: X(x0), y1: Yc(-0.25), x2: X(x0), y2: Yc(1.25), 'class': 's-ink', 'stroke-width': 2.5, 'clip-path': 'url(#' + clip + ')' });
      }
      var svg = s('svg', { viewBox: '0 0 300 300', width: '100%', role: 'img', 'aria-label': P.aria },
        s('defs', null, s('clipPath', { id: clip }, s('rect', { x: 30, y: 30, width: 240, height: 240 }))),
        cells, s('rect', { x: 30, y: 30, width: 240, height: 240, fill: 'none', 'class': 's-border' }), line,
        PTS.map(function (p, i) {
          return s('g', null,
            ans[i] !== Y[i] ? s('circle', { cx: X(p[0]), cy: Yc(p[1]), r: 16, fill: 'none', 'class': 's-ink', 'stroke-width': 2, 'stroke-dasharray': '3 3' }) : null,
            s('circle', { cx: X(p[0]), cy: Yc(p[1]), r: 11, 'class': Y[i] === 1 ? 'f-okdot' : 'f-baddot' }),
            s('text', { x: X(p[0]), y: Yc(p[1]) + 4, 'text-anchor': 'middle', 'font-size': 12, 'class': 't-on' }, String(ans[i])));
        }),
        s('text', { x: X(0), y: 288, 'text-anchor': 'middle', 'font-size': 11, 'class': 't-mute' }, '0'),
        s('text', { x: X(1), y: 288, 'text-anchor': 'middle', 'font-size': 11, 'class': 't-mute' }, '1'),
        s('text', { x: 150, y: 298, 'text-anchor': 'middle', 'font-size': 11, 'class': 't-mute' }, 'x₁'),
        s('text', { x: 16, y: Yc(0) + 4, 'text-anchor': 'middle', 'font-size': 11, 'class': 't-mute' }, '0'),
        s('text', { x: 16, y: Yc(1) + 4, 'text-anchor': 'middle', 'font-size': 11, 'class': 't-mute' }, '1'),
        s('text', { x: 10, y: 150, 'text-anchor': 'middle', 'font-size': 11, 'class': 't-mute', transform: 'rotate(-90 10 150)' }, 'x₂'));
      rc(plot, svg, note(P.plotNote));
      rc(dyn, 
        txt(tr(P.wrongPts, { w: wrong }) + (train ? tr(P.stepsLoss, { s: steps, l: d2(loss, 2) }) : '')),
        table(P.cols, PTS.map(function (p, i) { return [p[0] + ', ' + p[1], d2(tot[i], 1), ans[i] ? P.yes : P.no, Y[i] ? P.yes : P.no]; })),
        task === 'xor' ? note(P.xorNote) : null);
      dyn.setAttribute('data-wrong', String(wrong));
      dyn.setAttribute('data-loss', loss.toFixed(3));
    }
    draw();
    return lab(train ? P.titleTrain : P.titleSet, row(segEl),
      split(h('div', { 'class': 'pane narrow' }, plot), h('div', { 'class': 'pane col' }, sl.w1.el, sl.w2.el, sl.b.el, controls, dyn)));
  }

  function actFn(n, x) { if (n === 'step') return x > 0 ? 1 : 0; if (n === 'sigmoid') return sig(x); if (n === 'tanh') return Math.tanh(x); return Math.max(0, x); }
  function activationLab() {
    var A = U.labs.act, fn = 'relu', x = 1.2;
    var plot = h('div'), dyn = h('div', { 'class': 'col' });
    function Y(v) { return 150 - ((v + 1.2) / 5.4) * 130; }
    function draw() {
      var pts = [];
      for (var i = 0; i <= 160; i++) { var xx = -4 + (i * 8) / 160; pts.push((20 + ((xx + 4) / 8) * 260) + ',' + Y(actFn(fn, xx))); }
      rc(plot, s('svg', { viewBox: '0 0 300 170', width: '100%', role: 'img', 'aria-label': A.title },
        s('line', { x1: 20, x2: 280, y1: Y(0), y2: Y(0), 'class': 's-border' }),
        s('line', { x1: 150, x2: 150, y1: 10, y2: 155, 'class': 's-border' }),
        s('polyline', { points: pts.join(' '), fill: 'none', 'class': 's-accent', 'stroke-width': 2.5 }),
        s('circle', { cx: 20 + ((x + 4) / 8) * 260, cy: Y(actFn(fn, x)), r: 5, 'class': 'f-ink' }),
        s('text', { x: 150, y: 166, 'text-anchor': 'middle', 'font-size': 10, 'class': 't-mute' }, A.axis)));
      rc(dyn, txt(A.info[fn]), table([A.colFn, tr(A.colOut, { x: d2(x, 1) })], [
        [A.names.step, d2(actFn('step', x), 0)], [A.names.sigmoid, d2(actFn('sigmoid', x), 3)],
        [A.names.tanh, d2(actFn('tanh', x), 3)], [A.names.relu, d2(actFn('relu', x), 1)]]));
    }
    var sx = slider(A.slider, -4, 4, 0.1, x, function (v) { x = v; draw(); });
    draw();
    return lab(A.title, seg(['step', 'sigmoid', 'tanh', 'relu'].map(function (k) { return { value: k, label: A.names[k] }; }), fn, function (v) { fn = v; draw(); }),
      split(h('div', { 'class': 'pane' }, plot, sx.el), h('div', { 'class': 'pane' }, dyn)));
  }

  function mlpDiagram() {
    var M = U.labs.mlp;
    var hid = ['+' + d2(1, 2), d2(-0.97), d2(-0.91), d2(-0.89)], hy = [40, 100, 160, 220], iy = [100, 160];
    function node(cx, cy, l) { return s('g', null, s('circle', { cx: cx, cy: cy, r: 22, 'class': 'f-subtle s-strong' }), s('text', { x: cx, y: cy + 4, 'text-anchor': 'middle', 'font-size': 12, 'class': 't-ink' }, l)); }
    var lines = [];
    iy.forEach(function (a) { hy.forEach(function (b) { lines.push(s('line', { x1: 80, y1: a, x2: 270, y2: b, 'class': 's-border' })); }); });
    hy.forEach(function (b) { lines.push(s('line', { x1: 270, y1: b, x2: 450, y2: 130, 'class': 's-border' })); });
    return lab(M.title, h('div', { 'class': 'maxw620' }, s('svg', { viewBox: '0 0 580 270', width: '100%', role: 'img', 'aria-label': M.title }, lines,
      node(80, 100, 'x₁=0'), node(80, 160, 'x₂=1'), hid.map(function (v, j) { return node(270, hy[j], v); }), node(450, 130, d2(6.59)),
      s('text', { x: 80, y: 14, 'text-anchor': 'middle', 'font-size': 11, 'class': 't-mute' }, M.input),
      s('text', { x: 270, y: 14, 'text-anchor': 'middle', 'font-size': 11, 'class': 't-mute' }, M.hidden),
      s('text', { x: 450, y: 14, 'text-anchor': 'middle', 'font-size': 11, 'class': 't-mute' }, M.output),
      s('text', { x: 450, y: 176, 'text-anchor': 'middle', 'font-size': 12, 'class': 't-ink' }, M.above),
      s('text', { x: 450, y: 194, 'text-anchor': 'middle', 'font-size': 11, 'class': 't-mute' }, M.xor))), note(M.note));
  }

  function pixelLab() {
    var X = U.labs.pix, side = '256', hid = '1000';
    var out = h('div');
    var i1 = h('input', { type: 'number', value: side, min: 1, max: 4096, 'aria-label': X.side });
    var i2 = h('input', { type: 'number', value: hid, min: 1, max: 100000, 'aria-label': X.neurons });
    function draw() {
      var n = Math.min(4096, Math.max(1, Math.round(parseFloat(i1.value) || 1)));
      var hh = Math.min(100000, Math.max(1, Math.round(parseFloat(i2.value) || 1)));
      var inputs = n * n * 3, mlp = inputs * hh + hh, cnn = 16 * (3 * 3 * 3 + 1);
      rc(out, props([[X.pInputs, nf(inputs)], [X.pMlp, nf(mlp)], [X.pCnn, nf(cnn)], [X.pRatio, tr(X.times, { n: nf(mlp / cnn) })]]));
    }
    i1.addEventListener('input', draw); i2.addEventListener('input', draw);
    draw();
    return lab(X.title, row(h('label', { 'class': 'field' }, h('span', null, X.side), i1), h('label', { 'class': 'field' }, h('span', null, X.neurons), i2),
      btn(X.videoBtn, function () { i1.value = '256'; i2.value = '1000'; draw(); })), out, note(X.note));
  }

  var SHAPE = [[1, 0, 0, 0, 0, 1], [1, 1, 0, 0, 1, 1], [1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1], [0, 1, 1, 1, 1, 0]];
  var FILT = [[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]];
  function gridSvg(data, cell, kind, hl) {
    var hh = data.length, ww = data[0].length, out = [];
    data.forEach(function (r, i) {
      r.forEach(function (v, j) {
        var cls, op;
        if (kind === 'img') { cls = v > 0.5 ? 'f-light' : 'f-dark'; op = 1; }
        else { cls = v >= 0 ? 'f-accent' : 'f-neg'; op = Math.min(1, Math.abs(v) / 3) * 0.8 + 0.05; }
        out.push(s('rect', { x: 1 + j * cell, y: 1 + i * cell, width: cell, height: cell, 'class': cls + ' s-border', 'fill-opacity': op }));
        out.push(s('text', { x: 1 + j * cell + cell / 2, y: 1 + i * cell + cell / 2 + 4, 'text-anchor': 'middle', 'font-size': 11, 'class': kind === 'img' ? (v > 0.5 ? 't-darkink' : 't-lightink') : 't-ink' }, String(v).replace('-', '\u2212')));
      });
    });
    if (hl) out.push(s('rect', { x: 1 + hl.c * cell, y: 1 + hl.r * cell, width: hl.s * cell, height: hl.s * cell, fill: 'none', 'class': 's-ink', 'stroke-width': 3 }));
    return s('svg', { viewBox: '0 0 ' + (ww * cell + 2) + ' ' + (hh * cell + 2), width: '100%', style: { maxWidth: (ww * cell + 2) + 'px' } }, out);
  }
  function convLab() {
    var C = U.labs.conv, shift = 1, stage = 'conv', pr = 2, pc = 2;
    var area = h('div', { 'class': 'gridrow' }), formula = h('p', { 'class': 'text mono' });
    function draw() {
      var img = []; for (var i = 0; i < 8; i++) { img.push([0, 0, 0, 0, 0, 0, 0, 0]); }
      SHAPE.forEach(function (r, i) { r.forEach(function (v, j) { img[i + 1][j + shift] = v; }); });
      var conv = [];
      for (var r = 0; r < 6; r++) { var rr = []; for (var c = 0; c < 6; c++) { var sm = 0; for (var a = 0; a < 3; a++) for (var b = 0; b < 3; b++) sm += img[r + a][c + b] * FILT[a][b]; rr.push(sm); } conv.push(rr); }
      var relu = conv.map(function (r) { return r.map(function (v) { return Math.max(0, v); }); });
      var pool = [];
      for (var r2 = 0; r2 < 3; r2++) { var pp = []; for (var c2 = 0; c2 < 3; c2++) pp.push(Math.max(relu[2 * r2][2 * c2], relu[2 * r2][2 * c2 + 1], relu[2 * r2 + 1][2 * c2], relu[2 * r2 + 1][2 * c2 + 1])); pool.push(pp); }
      var out = stage === 'conv' ? conv : stage === 'relu' ? relu : pool;
      rc(area, 
        h('div', { 'class': 'gcell w240' }, gridSvg(img, 28, 'img', { r: pr, c: pc, s: 3 }), note(C.imgNote)),
        h('div', { 'class': 'gcell w110' }, gridSvg(FILT, 34, 'flt'), note(C.filtNote)),
        h('div', { 'class': 'gcell ' + (stage === 'pool' ? 'w150' : 'w200') }, gridSvg(out, stage === 'pool' ? 46 : 32, 'out', stage === 'pool' ? null : { r: pr, c: pc, s: 1 }),
          note(stage === 'conv' ? C.outConv : stage === 'relu' ? C.outRelu : C.outPool)));
      var terms = [];
      for (var a2 = 0; a2 < 3; a2++) for (var b2 = 0; b2 < 3; b2++) terms.push('(' + String(FILT[a2][b2]).replace('-', '\u2212') + '·' + img[pr + a2][pc + b2] + ')');
      formula.textContent = tr(C.inBox, { e: terms.join(' + '), r: String(conv[pr][pc]).replace('-', '\u2212') });
      formula.setAttribute('data-result', String(conv[pr][pc]));
    }
    function f0(v) { return String(v); }
    var s1 = slider(C.row, 0, 5, 1, pr, function (v) { pr = v; draw(); }, f0);
    var s2 = slider(C.col, 0, 5, 1, pc, function (v) { pc = v; draw(); }, f0);
    var s3 = slider(C.shift, 0, 2, 1, shift, function (v) { shift = v; draw(); }, f0);
    draw();
    return lab(C.title, seg([{ value: 'conv', label: C.stConv }, { value: 'relu', label: C.stRelu }, { value: 'pool', label: C.stPool }], stage, function (v) { stage = v; draw(); }),
      area, h('div', { 'class': 'sgrid' }, s1.el, s2.el, s3.el), formula, note(C.note));
  }

  function sci(v) {
    if (v >= 0.01) return d2(v, 2);
    var p = v.toExponential(1).split('e');
    return (U.dec === ',' ? p[0].replace('.', ',') : p[0]) + '×10^' + parseInt(p[1], 10);
  }
  function fadeLab(title, sliderLabel, unit, init) {
    var F = U.labs.fade, f = init;
    var out = h('div', { 'class': 'split' });
    function draw() {
      var pts = [];
      for (var k = 0; k <= 50; k++) pts.push((10 + (k / 50) * 280) + ',' + (80 - Math.pow(f, k) * 70));
      rc(out, 
        h('div', { 'class': 'pane' }, s('svg', { viewBox: '0 0 300 95', width: '100%', role: 'img', 'aria-label': title },
          s('line', { x1: 10, x2: 290, y1: 80, y2: 80, 'class': 's-border' }),
          s('polyline', { points: pts.join(' '), fill: 'none', 'class': 's-accent', 'stroke-width': 2.5 }),
          s('text', { x: 10, y: 92, 'font-size': 10, 'class': 't-mute' }, '0'),
          s('text', { x: 290, y: 92, 'text-anchor': 'end', 'font-size': 10, 'class': 't-mute' }, '50 ' + unit))),
        h('div', { 'class': 'pane' }, table([tr(F.colDist, { u: unit }), F.colLeft], [1, 5, 10, 20, 40, 50].map(function (k) { return [String(k), sci(Math.pow(f, k))]; }))));
    }
    var sl = slider(sliderLabel, 0.1, 1, 0.01, f, function (v) { f = v; draw(); }, function (v) { return d2(v, 2); });
    draw();
    return lab(title, sl.el, out, note(F.note));
  }

  function resLab() {
    var R = U.labs.res, skip = true, fx = 0;
    var out = h('div', { 'class': 'col' });
    function draw() {
      var o = skip ? fx + 3 : fx, ok = Math.abs(o - 3) < 0.05;
      rc(out, props([[R.pOut, skip ? 'f(x) + x = ' + d2(o, 1) : 'f(x) = ' + d2(o, 1)], [R.pSame, ok ? R.yes : R.no]]), txt(skip ? R.txtOn : R.txtOff));
    }
    var sl = slider(R.slider, -4, 6, 0.1, fx, function (v) { fx = v; draw(); });
    draw();
    return lab(R.title, seg([{ value: 'off', label: R.skip + ': ' + R.off }, { value: 'on', label: R.skip + ': ' + R.on }], 'on', function (v) { skip = v === 'on'; draw(); }), sl.el, out);
  }

  function embeddingLab() {
    var E = U.labs.emb, step = '0';
    var area = h('div', { 'class': 'maxw380' });
    function draw() {
      var st = parseInt(step, 10), mk = 'ah' + (++uid);
      rc(area, s('svg', { viewBox: '0 0 300 220', width: '100%', role: 'img', 'aria-label': E.arithTitle },
        s('defs', null, s('marker', { id: mk, markerWidth: 8, markerHeight: 8, refX: 6, refY: 3, orient: 'auto' }, s('path', { d: 'M0,0 L6,3 L0,6 z', 'class': 'f-sec' }))),
        s('line', { x1: 50, y1: 175, x2: 108, y2: 82, 'class': 's-sec', 'stroke-width': 2, 'marker-end': 'url(#' + mk + ')' }),
        st >= 1 ? s('line', { x1: 170, y1: 190, x2: 228, y2: 97, 'class': 's-sec', 'stroke-width': 2, 'stroke-dasharray': '5 4', 'marker-end': 'url(#' + mk + ')' }) : null,
        [['man', 50, 175], ['woman', 110, 78], ['king', 170, 190]].map(function (p) {
          return s('g', null, s('circle', { cx: p[1], cy: p[2], r: 5, 'class': 'f-ink' }), s('text', { x: p[1] + 8, y: p[2] + 4, 'font-size': 12, 'class': 't-ink' }, p[0]));
        }),
        st >= 2 ? s('g', null, s('circle', { cx: 230, cy: 92, r: 7, 'class': 'f-accent' }), s('text', { x: 240, y: 90, 'font-size': 12, 'class': 't-ink' }, 'queen'), s('text', { x: 240, y: 106, 'font-size': 11, 'class': 't-mute' }, d2(0.71))) : null));
    }
    draw();
    return [
      lab(E.diagTitle, boxes([[E.bWord, 'cat'], [E.bId, '3797'], [E.bRow, E.bRowV], [E.bVec, E.bVecV]])),
      lab(E.simTitle, h('div', { 'class': 'maxw520' }, bars([{ label: 'dog', value: 0.55, display: d2(0.55) }, { label: 'mat', value: 0.26, display: d2(0.26) }]))),
      lab(E.arithTitle, seg([{ value: '0', label: E.s1 }, { value: '1', label: E.s2 }, { value: '2', label: E.s3 }], step, function (v) { step = v; draw(); }), area, note(E.note))
    ];
  }

  function rnnLab() {
    var R = U.labs.rnn, W = ['the', 'cat', 'sat', 'on', 'the', 'mat', '.'], i = 0;
    var area = h('div', { 'class': 'col' });
    function draw() {
      var cells = []; for (var k = 0; k < 32; k++) cells.push(h('div', { 'class': 'mcell', style: { opacity: String(0.12 + 0.88 * ((Math.sin((i + 1) * (k + 1) * 1.7) + 1) / 2)) } }));
      rc(area, 
        h('div', { 'class': 'row' }, W.map(function (w, k) { return h('span', { 'class': 'tok' + (k === i ? ' cur' : '') + (k <= i ? '' : ' later') }, w); })),
        h('div', { 'class': 'mgrid' }, cells),
        txt(tr(R.cur, { w: W[i], i: i + 1, n: W.length })),
        row(btn(R.prevW, function () { i = Math.max(0, i - 1); draw(); }, false, i === 0), btn(R.nextW, function () { i = Math.min(W.length - 1, i + 1); draw(); }, true, i === W.length - 1), btn(R.again, function () { i = 0; draw(); })));
    }
    draw();
    return lab(R.title, area, note(R.note));
  }

  function softmaxLab(title, labels, init, topK, unitLabel, noteText) {
    var S = U.labs.sm, sc = init.slice(), k = topK || init.length;
    var fills = [], vals = [], sliders = [];
    var sumEl = h('p', { 'class': 'text' });
    var gridEl = h('div', { 'class': 'smgrid' });
    labels.forEach(function (lb, i) {
      var sl = slider(unitLabel + ': ' + lb, -3, 6, 0.1, sc[i], function (v) { sc[i] = v; draw(); });
      sliders.push(sl);
      var fill = h('div', { 'class': 'smfill' }), val = h('span', { 'class': 'smval' });
      fills.push(fill); vals.push(val);
      gridEl.appendChild(h('div', { 'class': 'smitem' }, sl.el, h('div', { 'class': 'smbar' }, h('div', { 'class': 'smtrack' }, fill), val)));
    });
    function draw() {
      var idx = sc.map(function (v, i) { return i; }).sort(function (a, b) { return sc[b] - sc[a]; }).slice(0, k);
      var mx = Math.max.apply(null, idx.map(function (i) { return sc[i]; }));
      var ex = sc.map(function (v, i) { return idx.indexOf(i) >= 0 ? Math.exp(v - mx) : 0; });
      var sum = ex.reduce(function (a, b) { return a + b; }, 0);
      var wts = ex.map(function (e) { return e / sum; });
      wts.forEach(function (wv, i) { fills[i].style.width = (wv * 100) + '%'; vals[i].textContent = wv > 0 ? tr(S.weight, { w: d2(wv, 2) }) : S.skipped; vals[i].classList.toggle('mute', !(wv > 0)); });
      sumEl.textContent = tr(S.sum, { s: d2(wts.reduce(function (a, b) { return a + b; }, 0), 2) });
      gridEl.setAttribute('data-weights', wts.map(function (x) { return x.toFixed(3); }).join(','));
    }
    draw();
    return lab(title, gridEl, sumEl, row(btn(S.reset, function () { sc = init.slice(); sliders.forEach(function (sl, i) { sl.set(sc[i]); }); draw(); })), note(noteText));
  }

  function seq2seqLab() {
    var Q = U.labs.s2s, n = 6, out = h('div');
    function draw() { rc(out, props([[Q.pSize, Q.pSizeV], [Q.pWpn, d2(n / 128, 2)], [Q.pNpw, d2(128 / n, 1)]])); }
    var sl = slider(Q.slider, 1, 100, 1, n, function (v) { n = v; draw(); }, function (v) { return String(v); });
    draw();
    return lab(Q.title, boxes([[Q.bEnc, 'The cat sat on the mat.'], [Q.bVec, Q.bVecV], [Q.bDec, 'Le chat était assis sur le tapis.']]), sl.el, out, note(Q.note));
  }

  function maskLab() {
    var M = U.labs.mask, T = ['The', 'cat', 'sat', 'on', 'the', 'mat', '.'], mode = 'gpt', rw = 5;
    var area = h('div', { 'class': 'maxw360' }), info = h('p', { 'class': 'text' });
    function lit(i, j) { return mode === 'bert' || j <= i; }
    function draw() {
      rc(area, s('svg', { viewBox: '0 0 300 300', width: '100%', role: 'img', 'aria-label': M.title },
        T.map(function (w, j) { var x = 70 + j * 32 + 16; return s('text', { x: x, y: 40, 'text-anchor': 'middle', 'font-size': 11, 'class': 't-mute', transform: 'rotate(-40 ' + x + ' 40)' }, w); }),
        T.map(function (w, i) {
          var g = s('g', { 'class': 'clickrow', 'data-row': i },
            s('text', { x: 62, y: 74 + i * 32, 'text-anchor': 'end', 'font-size': 12, 'class': i === rw ? 't-ink bold' : 't-sec' }, w),
            T.map(function (x, j) { return s('rect', { x: 70 + j * 32, y: 56 + i * 32, width: 30, height: 30, rx: 4, 'class': (lit(i, j) ? 'f-accent' : 'f-off') + (i === rw ? ' s-ink' : ''), 'fill-opacity': lit(i, j) ? (i === rw ? 0.95 : 0.45) : 0.5 }); }));
          g.addEventListener('click', function () { rw = i; draw(); });
          return g;
        })));
      info.textContent = tr(M.sees, { w: T[rw], l: T.filter(function (x, j) { return lit(rw, j); }).join(', ') });
    }
    draw();
    return lab(M.title, seg([{ value: 'gpt', label: M.gpt }, { value: 'bert', label: M.bert }], mode, function (v) { mode = v; draw(); }), area, info, note(M.note));
  }

  function bertLab() {
    var B = U.labs.bert, w = 'purred', area = h('div', { 'class': 'col' });
    function draw() { rc(area, h('div', { 'class': 'sentence' }, 'The [MASK] sat on the mat and ' + w + '.'), props([[B.best, w === 'purred' ? 'cat (' + d2(0.35) + ')' : 'dog (' + d2(0.55) + ')']])); }
    draw();
    return lab(B.title, seg([{ value: 'purred', label: '…and purred' }, { value: 'barked', label: '…and barked' }], w, function (v) { w = v; draw(); }), area, note(B.note));
  }

  function transformerLab() {
    var T = U.labs.tf, sel = 4, list = h('div', { 'class': 'col tight' }), desc = h('div');
    var inside = [false, true, true, true, true, false];
    function draw() {
      rc(list, T.parts.map(function (p, i) {
        return h('button', { type: 'button', 'class': 'tfpart' + (inside[i] ? ' inside' : '') + (i === sel ? ' sel' : ''), onclick: function () { sel = i; draw(); } }, p[0]);
      }).concat([note(T.note)]));
      rc(desc, txt(T.parts[sel][1]));
    }
    draw();
    return lab(T.title, split(h('div', { 'class': 'pane narrow' }, list), h('div', { 'class': 'pane' }, desc)));
  }

  function mambaLab() {
    var M = U.labs.mamba, n = 10, out = h('div');
    function draw() {
      var g = 18432 * n, m = 737280;
      rc(out, props([[M.pGpt, nf(g)], [M.pMamba, nf(m)], [M.pWhich, g < m ? M.aGpt : g === m ? M.aEq : M.aMamba]]));
    }
    var sl = slider(M.slider, 1, 1000, 1, n, function (v) { n = v; draw(); }, function (v) { return String(v); });
    draw();
    // grouped column chart
    var ks = [10, 40, 100, 250, 500, 1000], mx = 18432 * 1000, cols = [];
    ks.forEach(function (k, i) {
      var x0 = 70 + i * 100, gv = 18432 * k, mv = 737280;
      var gh = gv / mx * 170, mh = mv / mx * 170;
      cols.push(s('rect', { x: x0, y: 200 - gh, width: 30, height: Math.max(gh, 1), 'class': 'f-accent' }));
      cols.push(s('rect', { x: x0 + 34, y: 200 - mh, width: 30, height: Math.max(mh, 1), 'class': 'f-c2' }));
      cols.push(s('text', { x: x0 + 32, y: 216, 'text-anchor': 'middle', 'font-size': 12, 'class': 't-mute' }, String(k)));
    });
    [0, 0.25, 0.5, 0.75, 1].forEach(function (f) {
      cols.push(s('line', { x1: 60, x2: 680, y1: 200 - f * 170, y2: 200 - f * 170, 'class': 's-subtle' }));
      cols.push(s('text', { x: 56, y: 204 - f * 170, 'text-anchor': 'end', 'font-size': 11, 'class': 't-mute' }, nf(f * mx)));
    });
    var chart = h('div', null,
      h('div', { 'class': 'legend' }, h('span', { 'class': 'lg' }, h('i', { 'class': 'sw c1' }), M.sGpt), h('span', { 'class': 'lg' }, h('i', { 'class': 'sw c2' }), M.sMamba)),
      s('svg', { viewBox: '0 0 700 230', width: '100%', role: 'img', 'aria-label': M.chartTitle }, cols,
        s('text', { x: 680, y: 228, 'text-anchor': 'end', 'font-size': 11, 'class': 't-mute' }, M.axis)));
    return lab(M.title, sl.el, out, chart, note(M.note));
  }

  /* ---------- visuals per lesson ---------- */
  function visual(v) {
    var T = U.tables, X = U.labs;
    switch (v) {
      case 'intro': return table(T.intro.cols, T.intro.rows);
      case 'perc': return perceptronLab(false, 'and');
      case 'akt': return activationLab();
      case 'back': return perceptronLab(true, 'and');
      case 'xor': return [perceptronLab(true, 'xor'), mlpDiagram()];
      case 'pix': return pixelLab();
      case 'cnn': return [convLab(), lab(X.alex.title, h('div', { 'class': 'maxw560' }, bars([{ label: X.alex.second, value: 26.2, display: d2(26.2, 1) + '%' }, { label: 'AlexNet', value: 15.3, display: d2(15.3, 1) + '%' }], 1)))];
      case 'res': return [resLab(), fadeLab(X.fade.titleRes, X.fade.sliderRes, X.fade.unitLayer, 0.6),
        lab(X.res.barsTitle, h('div', { 'class': 'maxw560' }, bars([{ label: X.res.l20, value: 8.75, display: d2(8.75) + '%' }, { label: X.res.l56, value: 6.97, display: d2(6.97) + '%' }], 1)), note(X.res.attrNote))];
      case 'emb': return embeddingLab();
      case 'rnn': return [rnnLab(), fadeLab(X.fade.titleRnn, X.fade.sliderRnn, X.fade.unitWord, 0.5)];
      case 'lstm': return [table(T.lstm.cols, T.lstm.rows), fadeLab(X.fade.titleLstm, X.fade.sliderLstm, X.fade.unitWord, 0.9)];
      case 's2s': return [seq2seqLab(), lab(X.s2s.bleuTitle, h('div', { 'class': 'maxw560' }, bars([{ label: X.s2s.bleuS2s, value: 34.8, display: d2(34.8, 1) }, { label: X.s2s.bleuPhrase, value: 33.3, display: d2(33.3, 1) }], 0)))];
      case 'att': return softmaxLab(X.att.title, ['the', 'cat', 'sat', 'on', 'the', 'mat', '.', '<end>'], [0, 3, 0, 0, 0, 0, 0, 0], 0, X.sm.unitScore, X.att.note);
      case 'self': return softmaxLab(X.self.title, ['The', 'cat', 'sat', 'on', 'the', 'mat', 'because', 'it'], [0, 3.6, 0, 0, 0, 0, 0, 0], 0, X.sm.unitScore, X.self.note);
      case 'tf': return [metrics([['12', X.tf.m1], ['12', X.tf.m2], ['768', X.tf.m3], [X.tf.m4v, X.tf.m4]]), transformerLab()];
      case 'bert': return [bertLab(), table(T.bert.cols, T.bert.rows)];
      case 'gpt': return [maskLab(), table(T.gpt.cols, T.gpt.rows)];
      case 'moe': return softmaxLab(X.moe.title, ['0', '1', '2', '3', '4', '5', '6', '7'], [2, 0.3, -0.5, 0.1, -1, 0.4, -0.2, 1.6], 2, X.sm.unitExpert, X.moe.note);
      case 'mamba': return mambaLab();
      case 'osszeg': return [table(T.ideas.cols, T.ideas.rows), table(T.cat.cols, T.cat.rows)];
      default: return null;
    }
  }

  /* ---------- quiz ---------- */
  function optButton(label, state, on) {
    return h('button', { type: 'button', 'class': 'opt ' + state, onclick: on, disabled: state !== 'idle' ? true : false },
      state === 'ok' ? '✓ ' : state === 'bad' ? '✗ ' : '', label);
  }
  function quizEl(li) {
    var lesson = L.lessons[li], Q = qs(li), id = lesson.id;
    if (!quizAns[id] || quizAns[id].length !== Q.length) quizAns[id] = Q.map(function () { return -1; });
    var box = h('div', { 'class': 'quiz', 'data-lesson': id });
    function draw() {
      var ans = quizAns[id];
      var done = ans.every(function (a) { return a >= 0; });
      var score = ans.reduce(function (sm, a, i) { return sm + (a === Q[i].a ? 1 : 0); }, 0);
      rc(box, Q.map(function (q, qi) {
        var a = ans[qi], order = optOrder(li, qi, q.o.length);
        return h('div', { 'class': 'qblock' },
          h('div', { 'class': 'qtext' }, (qi + 1) + '. ' + q.q),
          order.map(function (oi) {
            var st = a < 0 ? 'idle' : oi === q.a ? 'ok' : oi === a ? 'bad' : 'dim';
            return optButton(q.o[oi], st, function () {
              if (ans[qi] >= 0) return;
              ans[qi] = oi;
              if (ans.every(function (x) { return x >= 0; })) {
                var sc = ans.reduce(function (sm, x, i) { return sm + (x === Q[i].a ? 1 : 0); }, 0);
                prog.scores[id] = Math.max(prog.scores[id] || 0, sc); saveProgress();
              }
              draw();
            });
          }),
          a >= 0 ? h('div', { 'class': 'expl' }, (a === q.a ? U.correct : tr(U.wrong, { a: q.o[q.a] })) + q.e) : null);
      }), done ? row(h('p', { 'class': 'text', 'data-score': String(score) }, tr(U.quizResult, { s: score, n: Q.length }) + (prog.scores[id] !== undefined ? tr(U.quizBest, { b: prog.scores[id], n: Q.length }) : '')),
        btn(U.quizRetry, function () { quizAns[id] = Q.map(function () { return -1; }); draw(); })) : null);
    }
    draw();
    return box;
  }

  /* ---------- views ---------- */
  function openLesson(id) {
    var k = lessonById(id); if (k < 0) return;
    view.li = k; view.tab = 'lessons';
    prog.seen[id] = true; saveProgress();
    render(); window.scrollTo(0, 0);
  }

  function overviewView() {
    var LS = L.lessons;
    var doneCount = LS.filter(function (l) { return prog.scores[l.id] !== undefined; }).length;
    var seenCount = LS.filter(function (l) { return prog.seen[l.id]; }).length;
    var gotQ = 0, doneQ = 0;
    LS.forEach(function (l) { if (prog.scores[l.id] !== undefined) { gotQ += prog.scores[l.id]; doneQ += l.qz.length; } });
    return h('section', null, h('h2', null, U.progressHeading),
      metrics([[doneCount + '/' + LS.length, U.mDone], [seenCount + '/' + LS.length, U.mSeen], [doneQ > 0 ? gotQ + '/' + doneQ : '—', U.mGood], [prog.best !== undefined ? prog.best + '/' + FINAL_N : '—', U.mBest]]),
      progressBar(doneCount / LS.length), txt(U.progressNote),
      L.groups.map(function (gname, g) {
        return h('div', { 'class': 'group' }, h('h3', null, gname), h('div', { 'class': 'row' }, LS.map(function (l, k) {
          if (STRUCT[k][1] !== g) return null;
          var sc = prog.scores[l.id];
          return btn((sc !== undefined ? '✓ ' : '') + k + '. ' + l.t + (sc !== undefined ? ' (' + sc + '/' + l.qz.length + ')' : ''), function () { openLesson(l.id); });
        })));
      }),
      aboutEl(),
      row(btn(U.resetProgress, function () { if (window.confirm(U.resetConfirm)) { prog = { scores: {}, seen: {}, known: {} }; quizAns = {}; saveProgress(); render(); } })));
  }

  /* ---------- about / source ---------- */
  function aboutEl() {
    var A = U.about, V = window.DL_FIGS && window.DL_FIGS.video;
    if (!A || !V) return null;
    return h('div', { 'class': 'about-sec', id: 'about' }, h('h3', null, A.title),
      h('p', null, A.body.replace('{title}', V.title).replace('{channel}', V.channel)),
      h('p', null, h('a', { href: V.url, target: '_blank', rel: 'noopener' }, A.link + ' ▶ ' + V.title + ' — ' + V.channel)),
      h('p', { 'class': 'vid-note' }, A.note));
  }

  /* ---------- lesson body with reconstructed figures ---------- */
  function lessonBody(l, li, st) {
    var FG = window.DL_FIGS, at = {}, k = 0, out = [];
    if (FG && L.figs) FG.placements(l.id).forEach(function (p) { (at[p[1]] = at[p[1]] || []).push(p[0]); });
    function figs(slot) {
      return (at[slot] || []).map(function (id) { k++; return FG.render(id, li + '.' + k, L, { d2: d2, nf: nf }); });
    }
    l.b.forEach(function (t, i) { out.push(txt(t), figs('b' + i)); });
    out.push(visual(st[2]));
    var cur = [];
    (l.p || []).forEach(function (t, i) {
      cur.push(h('li', null, t));
      var f = figs('p' + i);
      if (f.length) { out.push(h('ul', { 'class': 'bullets' }, cur), f); cur = []; }
    });
    if (cur.length) out.push(h('ul', { 'class': 'bullets' }, cur));
    return out;
  }

  function lessonView() {
    var li = view.li, l = L.lessons[li], n = L.lessons.length, st = STRUCT[li];
    var sel = h('select', { 'class': 'select', 'aria-label': U.tabs.lessons }, L.lessons.map(function (x, k) {
      return h('option', { value: x.id }, (prog.scores[x.id] !== undefined ? '✓ ' : '') + k + '. ' + x.t);
    }));
    sel.value = l.id;
    sel.addEventListener('change', function () { openLesson(sel.value); });
    return h('section', { 'class': 'lesson', 'data-id': l.id }, h('h2', null, li + '. ' + l.t),
      row(btn(U.prev, function () { openLesson(L.lessons[li - 1].id); }, false, li === 0), sel, btn(U.next, function () { openLesson(L.lessons[li + 1].id); }, true, li === n - 1)),
      progressBar((li + 1) / n, true),
      note(L.groups[st[1]] + (l.y ? ' · ' + l.y : '') + ' · ' + tr(U.lessonOf, { i: li + 1, n: n })),
      window.DL_FIGS && L.ui.vid ? window.DL_FIGS.lessonVideo(l.id, L) : null,
      lessonBody(l, li, st),
      h('div', { 'class': 'callout' }, h('div', { 'class': 'callout-lead' }, U.keyIdea), h('div', null, l.k)),
      h('h3', null, U.selfQuiz), quizEl(li),
      row(btn(U.prevLesson, function () { openLesson(L.lessons[li - 1].id); }, false, li === 0),
        li < n - 1 ? btn(tr(U.nextLesson, { t: L.lessons[li + 1].t }), function () { openLesson(L.lessons[li + 1].id); }, true)
          : btn(U.toTest, function () { view.tab = 'test'; render(); window.scrollTo(0, 0); }, true)));
  }

  function cardsView() {
    var box = h('section', null, h('h2', null, U.cardsHeading));
    var body = h('div', { 'class': 'col' });
    box.appendChild(body);
    var F = L.flash;
    if (!cardState.perm || cardState.perm.length !== F.length) cardState.perm = F.map(function (c, k) { return k; });
    function grpOf(id) { var k = lessonById(id); return k < 0 ? 0 : STRUCT[k][1]; }
    function draw() {
      var cs = cardState;
      var deck = cs.perm.filter(function (ix) { return (cs.grp === 'all' || String(grpOf(F[ix][2])) === cs.grp) && (!cs.only || !prog.known[ix]); });
      var idx = Math.min(cs.i, Math.max(0, deck.length - 1));
      var known = F.filter(function (c, k) { return prog.known[k]; }).length;
      var sel = h('select', { 'class': 'select', 'aria-label': U.topic }, [h('option', { value: 'all' }, U.allCards)].concat([1, 2, 3, 4, 5, 6].map(function (g) { return h('option', { value: String(g) }, L.groups[g]); })));
      sel.value = cs.grp;
      sel.addEventListener('change', function () { cs.grp = sel.value; cs.i = 0; cs.flip = false; draw(); });
      var chk = h('input', { type: 'checkbox', checked: cs.only });
      chk.addEventListener('change', function () { cs.only = chk.checked; cs.i = 0; cs.flip = false; draw(); });
      function go(d) { cs.flip = false; cs.i = Math.max(0, Math.min(deck.length - 1, idx + d)); draw(); }
      var parts = [row(h('label', { 'class': 'field inline' }, h('span', null, U.topic), sel), h('label', { 'class': 'check' }, chk, h('span', null, U.onlyUnknown)),
        btn(U.shuffle, function () { var a = F.map(function (c, k) { return k; }); for (var k = a.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)); var t = a[k]; a[k] = a[j]; a[j] = t; } cs.perm = a; cs.i = 0; cs.flip = false; draw(); })),
      txt(tr(U.cardStats, { k: known, n: F.length, d: deck.length }))];
      if (deck.length) {
        var ix = deck[idx], c = F[ix];
        parts.push(h('div', { 'class': 'card' + (cs.flip ? ' flipped' : ''), role: 'button', tabindex: '0', 'data-ix': String(ix), onclick: function () { cs.flip = !cs.flip; draw(); },
          onkeydown: function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); cs.flip = !cs.flip; draw(); } } },
          h('div', { 'class': 'note' }, (idx + 1) + ' / ' + deck.length + ' · ' + (cs.flip ? U.cardSideMeaning : U.cardSideTerm)),
          h('div', { 'class': cs.flip ? 'card-meaning' : 'card-term' }, cs.flip ? c[1] : c[0]),
          cs.flip ? h('div', { 'class': 'note' }, tr(U.termIs, { t: c[0] })) : null));
        parts.push(row(btn(U.prev, function () { go(-1); }, false, idx === 0), btn(cs.flip ? U.flipBack : U.flip, function () { cs.flip = !cs.flip; draw(); }),
          btn(U.next, function () { go(1); }, false, idx >= deck.length - 1),
          btn(U.know, function () { prog.known[ix] = true; saveProgress(); go(cs.only ? 0 : 1); }, true),
          btn(U.practice, function () { delete prog.known[ix]; saveProgress(); go(1); }),
          btn(U.openLesson, function () { openLesson(c[2]); })));
      } else parts.push(txt(U.allKnown));
      rc(body, parts);
    }
    draw();
    return box;
  }

  function timelineView() {
    return h('section', null, h('h2', null, U.timelineHeading), h('div', { 'class': 'timeline' }, L.timeline.map(function (e) {
      return h('div', { 'class': 'tl' }, h('div', { 'class': 'tl-year' }, e[0]), h('div', { 'class': 'tl-rail' }, h('div', { 'class': 'tl-dot' }), h('div', { 'class': 'tl-line' })),
        h('div', { 'class': 'tl-body' }, h('div', { 'class': 'tl-title' }, e[1]), h('div', { 'class': 'tl-text' }, e[2]), btn(U.openLesson, function () { openLesson(e[3]); })));
    })));
  }

  function allQuestions() {
    var out = [];
    L.lessons.forEach(function (l, li) { l.qz.forEach(function (q, qi) { out.push([li, qi]); }); });
    return out;
  }
  function testView() {
    var box = h('section', null, h('h2', null, tr(U.testHeading, { n: FINAL_N })));
    var body = h('div', { 'class': 'col', id: 'final-test' });
    box.appendChild(body);
    function start() {
      var a = allQuestions();
      for (var k = a.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)); var t = a[k]; a[k] = a[j]; a[j] = t; }
      testState = { order: a.slice(0, FINAL_N), pos: 0, ans: [] }; draw();
    }
    function Qat(p) { var o = testState.order[p]; return normQ(L.lessons[o[0]].qz[o[1]]); }
    function draw() {
      var parts = [];
      if (!testState) {
        parts.push(txt(tr(U.testIntro, { n: FINAL_N, t: allQuestions().length })));
        if (prog.best !== undefined) parts.push(txt(tr(U.testBest, { b: prog.best, n: FINAL_N })));
        parts.push(row(btn(U.testStart, start, true)));
      } else {
        var ts = testState, N = ts.order.length;
        var score = ts.ans.reduce(function (sm, a, i) { return sm + (a === Qat(i).a ? 1 : 0); }, 0);
        if (ts.pos >= N) {
          var pct = Math.round(score / N * 100);
          parts.push(metrics([[score + '/' + N, U.tScore], [pct + '%', U.tRate]]));
          parts.push(h('p', { 'class': 'text', id: 'final-score', 'data-score': String(score) }, pct >= 85 ? U.verdictHigh : pct >= 60 ? U.verdictMid : U.verdictLow));
          var wrongs = ts.order.map(function (o, i) { return { o: o, q: Qat(i), a: ts.ans[i] }; }).filter(function (x) { return x.a !== x.q.a; });
          if (wrongs.length) {
            parts.push(h('h3', null, U.reviewThese));
            wrongs.forEach(function (wv) {
              var lid = L.lessons[wv.o[0]].id;
              parts.push(h('div', { 'class': 'review' }, h('div', { 'class': 'qtext' }, wv.q.q), h('div', { 'class': 'expl' }, tr(U.yourAnswer, { y: wv.q.o[wv.a], c: wv.q.o[wv.q.a] })), h('div', { 'class': 'expl' }, wv.q.e),
                row(btn(tr(U.lessonBtn, { t: L.lessons[wv.o[0]].t }), function () { openLesson(lid); }))));
            });
          } else parts.push(txt(U.perfect));
          parts.push(row(btn(U.newTest, start, true)));
        } else {
          var q = Qat(ts.pos), cur = ts.ans[ts.pos] === undefined ? -1 : ts.ans[ts.pos], o = ts.order[ts.pos];
          parts.push(progressBar(ts.pos / N));
          parts.push(txt(tr(U.qOf, { i: ts.pos + 1, n: N, s: score, a: ts.ans.length, t: L.lessons[o[0]].t })));
          parts.push(h('div', { 'class': 'qtext big' }, q.q));
          parts.push(h('div', { 'class': 'col tight' }, optOrder(o[0], o[1], q.o.length).map(function (oi) {
            var st = cur < 0 ? 'idle' : oi === q.a ? 'ok' : oi === cur ? 'bad' : 'dim';
            return optButton(q.o[oi], st, function () {
              if (cur >= 0) return;
              ts.ans[ts.pos] = oi;
              if (ts.pos === N - 1) {
                var sc = ts.ans.reduce(function (sm, a, i) { return sm + (a === Qat(i).a ? 1 : 0); }, 0);
                prog.best = Math.max(prog.best || 0, sc); saveProgress();
              }
              draw();
            });
          })));
          if (cur >= 0) {
            parts.push(h('div', { 'class': 'expl' }, (cur === q.a ? U.correct : tr(U.wrong, { a: q.o[q.a] })) + q.e));
            parts.push(row(btn(ts.pos === N - 1 ? U.showResult : U.nextQ, function () { ts.pos++; draw(); window.scrollTo(0, box.offsetTop - 10); }, true)));
          }
        }
      }
      rc(body, parts);
    }
    draw();
    return box;
  }

  /* ---------- shell ---------- */
  function setLang(l) {
    lang = l; L = LOCS[l]; U = L.ui; store(LKEY, l); render();
  }
  function render() {
    document.documentElement.lang = HTML_LANG[lang];
    document.title = U.appTitle;
    var app = document.getElementById('app');
    var tabs = ['overview', 'lessons', 'cards', 'timeline', 'test'];
    var v = view.tab === 'overview' ? overviewView() : view.tab === 'lessons' ? lessonView() : view.tab === 'cards' ? cardsView() : view.tab === 'timeline' ? timelineView() : testView();
    rc(app, 
      h('header', null,
        h('div', { 'class': 'topbar' }, h('div', { 'class': 'langs', role: 'group', 'aria-label': U.langLabel }, LANGS.map(function (k) {
          return h('button', { type: 'button', 'class': 'lang' + (k === lang ? ' on' : ''), 'data-lang': k, lang: HTML_LANG[k], 'aria-pressed': k === lang ? 'true' : 'false', onclick: function () { setLang(k); } }, LANG_LABEL[k]);
        }))),
        h('h1', null, U.appTitle), h('p', { 'class': 'summary' }, U.summary),
        h('nav', { 'class': 'tabs' }, tabs.map(function (k) {
          return h('button', { type: 'button', 'class': 'tab' + (view.tab === k ? ' on' : ''), 'data-tab': k, onclick: function () { if (k === 'lessons') prog.seen[L.lessons[view.li].id] = true, saveProgress(); view.tab = k; render(); } }, U.tabs[k]);
        }))),
      h('main', null, v),
      h('footer', null, h('p', null, U.footer)));
    if (window.DL_FIGS) window.DL_FIGS.afterRender(app);
  }

  window.DLApp = { setLang: setLang, openLesson: openLesson, get lang() { return lang; } };
  render();
})();
