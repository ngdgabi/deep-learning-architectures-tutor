/* Figures reconstructed from the source video (inline SVG; no video frames are included). MIT License.
 * Each figure: DL_FIGS.render(id, number, locale) -> <figure>. Labels come from locale.figs[id].l,
 * caption/explanation from locale.figs[id].cap / .ex. Animated figures get a play/pause button. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var F = {};
  // lesson id -> [[figure id, slot]] ; slot 'bN' = after body paragraph N, 'pN' = after bullet N
  var PLACE = {
    bev: [['mapQ', 'b1'], ['key', 'b1']],
    perc: [['percDiag', 'b1'], ['andLine', 'b2']],
    akt: [['actCurves', 'b0']],
    back: [['backGraph', 'b1'], ['lossCurve', 'b2']],
    xor: [['xorLines', 'b0'], ['mlpXor', 'b1'], ['catRegion', 'p2']],
    pix: [['pixGrid', 'b0'], ['flatten', 'b2'], ['shift', 'b3']],
    cnn: [['convSlide', 'b1'], ['cnnPipe', 'p1'], ['hier', 'p2']],
    res: [['resBlock', 'b2'], ['vanish', 'b3']],
    emb: [['tokens', 'b0'], ['embMap', 'b2'], ['kingQueen', 'p1']],
    rnn: [['rnnUnroll', 'b2'], ['rnnGrad', 'p0']],
    lstm: [['lstmCell', 'b2'], ['gruCell', 'b5']],
    s2s: [['s2sFig', 'b1'], ['sentSpace', 'p1']],
    att: [['attAlign', 'b0'], ['attStep', 'b2'], ['bleuLen', 'p3']],
    self: [['qkv', 'b3'], ['selfMatrix', 'p0'], ['heads', 'p1'], ['attGrad', 'p2']],
    tf: [['parallel', 'b0'], ['posEnc', 'b2'], ['tfTower', 'p0'], ['towers', 'p1']],
    bert: [['bertMask', 'b1'], ['bertHeads', 'p2']],
    gpt: [['gptGen', 'b1'], ['threeWays', 'b2']],
    moe: [['moeLayer', 'b1'], ['mixtral', 'p2']],
    mamba: [['kvGrow', 'b0'], ['mambaBlock', 'b2'], ['jamba', 'b3']],
    osszeg: [['ideas', 'b0'], ['journey', 'b0']]
  };
  // 'illus' = illustrative values/shapes, 'calc' = computed by this app from the video's numbers, 'approx' = in-between values interpolated
  var FLAGS = { lossCurve: 'calc', andLine: 'calc', pixGrid: 'illus', shift: 'illus', convSlide: 'illus', vanish: 'illus', embMap: 'illus', kingQueen: 'illus',
    catRegion: 'illus', sentSpace: 'illus', attAlign: 'illus', attStep: 'illus', bleuLen: 'illus', selfMatrix: 'illus', bertMask: 'illus', moeLayer: 'illus', rnnGrad: 'approx' };
  var ANIM = { andLine: 1, xorLines: 1, convSlide: 1, vanish: 1, parallel: 1, gptGen: 1, kvGrow: 1 };
  // the source video and where each figure / lesson appears in it (seconds)
  var VIDEO = { id: 'wbc-oxFFV9c', title: 'Give Me 1 Hour, I\'ll Make Deep Learning Click Forever', channel: 'Zachary Huang', url: 'https://www.youtube.com/watch?v=wbc-oxFFV9c' };
  var TIME = { mapQ: 55, key: 260, percDiag: 250, andLine: 190, actCurves: 295, backGraph: 425, lossCurve: 440, xorLines: 470, mlpXor: 630, catRegion: 760,
    pixGrid: 840, flatten: 895, shift: 935, convSlide: 1000, cnnPipe: 1145, hier: 1185, resBlock: 1432, vanish: 1452, tokens: 1598, embMap: 1650, kingQueen: 1680,
    rnnUnroll: 1862, rnnGrad: 2040, lstmCell: 2112, gruCell: 2290, s2sFig: 2460, sentSpace: 2500, attAlign: 2630, attStep: 2705, bleuLen: 2585,
    qkv: 2985, selfMatrix: 3005, heads: 3095, attGrad: 3170, parallel: 3232, posEnc: 3268, tfTower: 3312, towers: 3392, bertMask: 3520, bertHeads: 3680,
    gptGen: 3895, threeWays: 3995, moeLayer: 4092, mixtral: 4215, kvGrow: 4310, mambaBlock: 4372, jamba: 4342, ideas: 4490, journey: 4505 };
  var LTIME = { bev: [0, 73], perc: [73, 270], akt: [270, 312], back: [312, 450], xor: [450, 800], pix: [800, 954], cnn: [954, 1290], res: [1290, 1555],
    emb: [1555, 1810], rnn: [1810, 2054], lstm: [2054, 2370], s2s: [2370, 2599], att: [2599, 2850], self: [2850, 3220], tf: [3220, 3471],
    bert: [3471, 3806], gpt: [3806, 4030], moe: [4030, 4240], mamba: [4240, 4465], osszeg: [4465, 4572] };
  function mmss(t) { t = Math.round(t); var m = Math.floor(t / 60), s = t % 60; return m + ':' + (s < 10 ? '0' : '') + s; }
  function vurl(t) { return VIDEO.url + '&t=' + Math.round(t) + 's'; }
  var uid = 0, active = [], timer = null;

  function el(tag, a, kids) {
    var e = document.createElementNS(NS, tag);
    if (a) Object.keys(a).forEach(function (k) { if (a[k] !== null && a[k] !== undefined) e.setAttribute(k, a[k]); });
    add(e, kids);
    return e;
  }
  function add(e, kids) {
    if (kids === null || kids === undefined) return;
    if (Array.isArray(kids)) { kids.forEach(function (k) { add(e, k); }); return; }
    e.appendChild(typeof kids === 'object' ? kids : document.createTextNode(String(kids)));
  }
  function hel(tag, cls, kids) { var e = document.createElement(tag); if (cls) e.className = cls; add(e, kids); return e; }

  function ctx(id, loc, fmt) {
    var fl = loc.figs[id], lab = fl.l || {}, mid = 'fa' + (++uid);
    var c = {
      id: id, uid: mid, fmt: fmt, ui: loc.ui,
      l: function (k) { if (!(k in lab)) throw new Error('figure ' + id + ': missing label ' + k); return lab[k]; },
      el: el,
      // text: o = {a: anchor, s: size, c: class, w: max width, b: bold, r: rotate}
      T: function (x, y, str, o) {
        o = o || {};
        return el('text', { x: x, y: y, 'text-anchor': o.a || 'middle', 'font-size': o.s || 12, 'class': (o.c || 't-ink') + (o.b ? ' bold' : ''),
          'data-w': o.w || null, transform: o.r ? 'rotate(' + o.r + ' ' + x + ' ' + y + ')' : null, 'font-family': o.mono ? 'ui-monospace,Menlo,Consolas,monospace' : null }, str);
      },
      // box kinds: learn (teal, learned layer), op (pink, no weights), data, hi (accent), mute
      B: function (x, y, w, hgt, kind, label, sub, o) {
        o = o || {};
        var g = [el('rect', { x: x, y: y, width: w, height: hgt, rx: o.rx === undefined ? 8 : o.rx, 'class': 'k-' + (kind || 'data'), 'stroke-width': o.sw || 1.5 })];
        if (label !== undefined && label !== null) g.push(c.T(x + w / 2, y + hgt / 2 + (sub ? -3 : 4), label, { s: o.s || 12, w: w - 8, b: o.b, c: kind === 'hi' ? 't-on' : 't-ink' }));
        if (sub) g.push(c.T(x + w / 2, y + hgt / 2 + 12, sub, { s: o.ss || 10, w: w - 8, c: kind === 'hi' ? 't-on' : 't-sec' }));
        return el('g', null, g);
      },
      A: function (x1, y1, x2, y2, o) {
        o = o || {};
        return el('line', { x1: x1, y1: y1, x2: x2, y2: y2, 'class': o.c || 's-sec', 'stroke-width': o.sw || 1.5, 'stroke-dasharray': o.dash ? '5 4' : null, 'marker-end': o.noHead ? null : 'url(#' + mid + (o.acc ? 'b' : 'a') + ')' });
      },
      P: function (d, o) {
        o = o || {};
        return el('path', { d: d, fill: 'none', 'class': o.c || 's-sec', 'stroke-width': o.sw || 1.5, 'stroke-dasharray': o.dash ? '5 4' : null, 'stroke-opacity': o.op || null, 'marker-end': o.noHead ? null : 'url(#' + mid + (o.acc ? 'b' : 'a') + ')' });
      },
      C: function (cx, cy, r, cls, label, o) {
        o = o || {};
        return el('g', null, [el('circle', { cx: cx, cy: cy, r: r, 'class': cls || 'k-data', 'stroke-width': 1.5 }), label !== undefined ? c.T(cx, cy + 4, label, { s: o.s || 12, b: o.b, w: o.w || null }) : null]);
      },
      R: function (x, y, w, hgt, cls, o) { o = o || {}; return el('rect', { x: x, y: y, width: w, height: hgt, rx: o.rx || 0, 'class': cls, 'fill-opacity': o.op === undefined ? null : o.op, 'stroke-width': o.sw || null, fill: o.fill || null, stroke: o.stroke || null }); },
      svg: function (w, hgt, kids) {
        var tid = mid + 't', did = mid + 'd';
        return el('svg', { viewBox: '0 0 ' + w + ' ' + hgt, role: 'img', 'aria-labelledby': tid + ' ' + did, 'class': 'figsvg', style: 'max-width:' + w + 'px' }, [
          el('title', { id: tid }, fl.cap), el('desc', { id: did }, fl.ex),
          el('defs', null, [
            el('marker', { id: mid + 'a', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, el('path', { d: 'M0 0L10 5L0 10z', 'class': 'f-sec' })),
            el('marker', { id: mid + 'b', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, el('path', { d: 'M0 0L10 5L0 10z', 'class': 'f-accent' }))]),
          kids]);
      },
      d2: function (n, k) { return fmt.d2(n, k); },
      nf: function (n) { return fmt.nf(n); }
    };
    return c;
  }

  function render(id, num, loc, fmt) {
    var U = loc.ui.fig, fl = loc.figs[id];
    var c = ctx(id, loc, fmt), out = F[id](c);
    var svg = out.svg || out;
    var media = hel('div', 'fig-media', svg);
    var t = TIME[id], ts = mmss(t);
    var tags = [hel('span', 'fig-tag', U.recon.replace('{t}', ts))];
    if (FLAGS[id]) tags.push(hel('span', 'fig-tag ' + FLAGS[id], U[FLAGS[id]]));
    var cap = hel('figcaption', null, [hel('div', 'fig-cap', [hel('b', null, U.label.replace('{n}', num) + ' '), fl.cap]), hel('div', 'fig-tags', tags), hel('p', 'fig-ex', fl.ex), watchLink(t, U.watch.replace('{t}', ts), 'fig-watch')]);
    var fig = hel('figure', 'fig', [media]);
    fig.id = 'fig-' + id; fig.setAttribute('data-fig', id); fig.setAttribute('data-t', String(t));
    if (out.tick) {
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var st = { fig: fig, tick: out.tick, k: 0, playing: !reduce, n: out.frames || 0 };
      var b = hel('button', 'btn fig-play', st.playing ? U.pause : U.play);
      b.type = 'button';
      b.addEventListener('click', function () { st.playing = !st.playing; b.textContent = st.playing ? U.pause : U.play; b.setAttribute('aria-pressed', st.playing ? 'true' : 'false'); });
      var stepB = hel('button', 'btn fig-step', U.step); stepB.type = 'button';
      stepB.addEventListener('click', function () { st.k++; st.tick(st.k); fig.setAttribute('data-frame', String(st.k)); });
      fig.appendChild(hel('div', 'row fig-ctl', [b, stepB]));
      fig.setAttribute('data-anim', '1');
      out.tick(0);
      fig._anim = st;
    }
    fig.appendChild(cap);
    return fig;
  }

  function watchLink(t, text, cls) {
    var a = hel('a', cls, text);
    a.href = vurl(t); a.target = '_blank'; a.rel = 'noopener noreferrer';
    return a;
  }
  // per-lesson video section line + click-to-load YouTube embed (nothing is loaded from YouTube before the click)
  function lessonVideo(lessonId, loc) {
    var r = LTIME[lessonId], V = loc.ui.vid;
    if (!r) return null;
    var box = hel('div', 'vid-sec', null);
    box.setAttribute('data-start', String(r[0])); box.setAttribute('data-end', String(r[1]));
    var line = hel('p', 'vid-line', [V.section.replace('{a}', mmss(r[0])).replace('{b}', mmss(r[1])) + ' · ', watchLink(r[0], V.open, 'vid-open')]);
    var slot = hel('div', 'vid-embed', null);
    var b = hel('button', 'btn vid-play', V.embed); b.type = 'button';
    b.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + VIDEO.id + '?start=' + r[0] + '&end=' + r[1] + '&autoplay=1&rel=0';
      f.title = VIDEO.title; f.allow = 'autoplay; encrypted-media; picture-in-picture'; f.setAttribute('allowfullscreen', '');
      f.setAttribute('loading', 'lazy'); f.className = 'vid-frame';
      slot.innerHTML = ''; slot.appendChild(f); b.remove();
    });
    box.appendChild(line); box.appendChild(b); box.appendChild(slot); box.appendChild(hel('p', 'vid-note', V.embedNote));
    return box;
  }
  function fit(root) {
    var ts = root.querySelectorAll('.figsvg text[data-w]');
    for (var i = 0; i < ts.length; i++) {
      var t = ts[i], w = parseFloat(t.getAttribute('data-w')), len = 0;
      try { len = t.getComputedTextLength(); } catch (e) { len = 0; }
      if (len > w && len > 0) {
        var fs = parseFloat(t.getAttribute('font-size')) || 12;
        t.setAttribute('font-size', Math.max(7, fs * w / len).toFixed(2));
      }
    }
  }
  function afterRender(root) {
    fit(root);
    active = active.filter(function (st) { return document.body.contains(st.fig); });
    var figs = root.querySelectorAll('figure[data-anim]');
    for (var i = 0; i < figs.length; i++) if (figs[i]._anim && active.indexOf(figs[i]._anim) < 0) active.push(figs[i]._anim);
    if (!timer && active.length) timer = setInterval(function () {
      active = active.filter(function (st) { return document.body.contains(st.fig); });
      if (!active.length) { clearInterval(timer); timer = null; return; }
      active.forEach(function (st) { if (st.playing) { st.k++; st.tick(st.k); st.fig.setAttribute('data-frame', String(st.k)); fit(st.fig); } });
    }, 750);
  }
  function placements(lessonId) { return PLACE[lessonId] || []; }
  function all() { var o = []; Object.keys(PLACE).forEach(function (k) { PLACE[k].forEach(function (p) { o.push(p[0]); }); }); return o; }

  window.DL_FIGS = { draw: F, render: render, afterRender: afterRender, placements: placements, all: all, flags: FLAGS, anim: ANIM,
    video: VIDEO, times: TIME, lessonTimes: LTIME, mmss: mmss, url: vurl, lessonVideo: lessonVideo };
  /* ===== Intro ===== */
  F.key = function (c) {
    var T = c.T, B = c.B, l = c.l;
    var g = [
      T(20, 24, l('legend'), { a: 'start', b: 1, c: 't-sec', w: 300 }),
      B(20, 38, 90, 34, 'learn', l('layer')), T(122, 60, l('learnTxt'), { a: 'start', s: 11, c: 't-sec', w: 190 }),
      B(20, 84, 90, 34, 'op', 'Σ'), T(122, 106, l('opTxt'), { a: 'start', s: 11, c: 't-sec', w: 190 }),
      c.A(25, 146, 105, 146), T(122, 150, l('vecTxt'), { a: 'start', s: 11, c: 't-sec', w: 190 }),
      c.A(25, 186, 60, 186, { noHead: 1 }), c.el('circle', { cx: 60, cy: 186, r: 4.5, 'class': 'f-sec' }), c.A(60, 186, 100, 172), c.A(60, 186, 100, 200),
      T(122, 190, l('copyTxt'), { a: 'start', s: 11, c: 't-sec', w: 190 }),
      c.el('line', { x1: 330, y1: 20, x2: 330, y2: 205, 'class': 's-border' }),
      T(350, 24, l('inputs'), { a: 'start', b: 1, c: 't-sec', w: 280 })
    ];
    // a simple cat-photo icon (illustration)
    var cx = 420, cy = 120;
    g.push(c.R(360, 40, 120, 130, 'k-data', { rx: 10 }));
    g.push(c.el('path', { d: 'M' + (cx - 34) + ' ' + (cy - 18) + ' L' + (cx - 30) + ' ' + (cy - 52) + ' L' + (cx - 8) + ' ' + (cy - 30) + ' Z M' + (cx + 34) + ' ' + (cy - 18) + ' L' + (cx + 30) + ' ' + (cy - 52) + ' L' + (cx + 8) + ' ' + (cy - 30) + ' Z', 'class': 'f-c2' }));
    g.push(c.el('ellipse', { cx: cx, cy: cy, rx: 38, ry: 32, 'class': 'f-c2' }));
    g.push(c.el('circle', { cx: cx - 14, cy: cy - 6, r: 4, 'class': 'f-ink' }), c.el('circle', { cx: cx + 14, cy: cy - 6, r: 4, 'class': 'f-ink' }));
    g.push(c.el('path', { d: 'M' + (cx - 4) + ' ' + (cy + 6) + ' L' + (cx + 4) + ' ' + (cy + 6) + ' L' + cx + ' ' + (cy + 11) + ' Z', 'class': 'f-neg' }));
    g.push(T(420, 188, l('photo'), { s: 11, c: 't-sec', w: 150 }));
    g.push(c.B(500, 88, 130, 46, 'data', '“the cat sat on the mat”', null, { s: 11 }));
    g.push(T(565, 156, l('sentence'), { s: 11, c: 't-sec', w: 130 }));
    return c.svg(640, 215, g);
  };

  /* ===== Q1: perceptron ===== */
  F.percDiag = function (c) {
    var T = c.T, B = c.B, l = c.l, d = c.d2;
    var g = [
      c.C(50, 60, 22, 'k-data', 'x₁'), c.C(50, 150, 22, 'k-data', 'x₂'),
      B(110, 42, 96, 36, 'learn', '× w₁ = ' + d(3.1, 1)), B(110, 132, 96, 36, 'learn', '× w₂ = ' + d(3.1, 1)),
      c.A(72, 60, 108, 60), c.A(72, 150, 108, 150),
      B(250, 8, 110, 32, 'learn', '+ b = ' + d(-4.9, 1)),
      c.C(305, 105, 26, 'k-op', 'Σ', { s: 18 }),
      c.A(206, 60, 282, 92), c.A(206, 150, 282, 118), c.A(305, 40, 305, 77),
      B(380, 84, 90, 42, 'op', null),
      c.P('M392 116 L425 116 L425 94 L458 94', { noHead: 1, c: 's-ink', sw: 2 }),
      c.A(331, 105, 378, 105),
      B(510, 84, 110, 42, 'data', l('out')),
      c.A(470, 105, 508, 105),
      T(158, 30, l('weights'), { s: 11, c: 't-sec', w: 120 }),
      T(305, 150, l('sum'), { s: 11, c: 't-sec', w: 140 }),
      T(425, 142, l('step'), { s: 11, c: 't-sec', w: 110 }),
      T(20, 205, '(1, 1):  ' + d(3.1, 1) + ' + ' + d(3.1, 1) + ' − ' + d(4.9, 1) + ' = ' + d(1.3, 1) + ' > 0  →  ' + l('yes'), { a: 'start', s: 13, mono: 1, w: 600 })
    ];
    return c.svg(640, 220, g);
  };

  F.lossCurve = function (c) {
    var T = c.T, l = c.l, d = c.d2, P4 = [[0, 0], [0, 1], [1, 0], [1, 1]], Y4 = [0, 0, 0, 1];
    var w1 = 1, w2 = 0, b = 0, loss = [], allOk = -1;
    function L() { var s = 0; for (var i = 0; i < 4; i++) { var p = 1 / (1 + Math.exp(-(w1 * P4[i][0] + w2 * P4[i][1] + b))); s += -(Y4[i] * Math.log(p) + (1 - Y4[i]) * Math.log(1 - p)); } return s / 4; }
    function ok() { for (var i = 0; i < 4; i++) { if (((w1 * P4[i][0] + w2 * P4[i][1] + b) > 0 ? 1 : 0) !== Y4[i]) return false; } return true; }
    for (var st = 0; st <= 100; st++) {
      loss.push(L()); if (allOk < 0 && ok()) allOk = st;
      var g1 = 0, g2 = 0, gb = 0;
      for (var i = 0; i < 4; i++) { var dd = 1 / (1 + Math.exp(-(w1 * P4[i][0] + w2 * P4[i][1] + b))) - Y4[i]; g1 += dd * P4[i][0]; g2 += dd * P4[i][1]; gb += dd; }
      w1 -= g1 / 4; w2 -= g2 / 4; b -= gb / 4;
    }
    var x0 = 60, x1 = 610, y0 = 194, y1 = 36;
    function X(s) { return x0 + s / 100 * (x1 - x0); }
    function Yv(v) { return y0 - v / 0.8 * (y0 - y1); }
    var g = [c.el('line', { x1: x0, x2: x1, y1: y0, y2: y0, 'class': 's-strong' }), c.el('line', { x1: x0, x2: x0, y1: y1, y2: y0, 'class': 's-strong' })];
    [0, 0.2, 0.4, 0.6, 0.8].forEach(function (v) { g.push(T(x0 - 6, Yv(v) + 4, d(v, 1), { a: 'end', s: 10, c: 't-mute' }), c.el('line', { x1: x0, x2: x1, y1: Yv(v), y2: Yv(v), 'class': 's-subtle' })); });
    [0, 25, 50, 75, 100].forEach(function (s) { g.push(T(X(s), y0 + 16, String(s), { s: 10, c: 't-mute' })); });
    g.push(c.P(loss.map(function (v, s) { return (s ? 'L' : 'M') + X(s).toFixed(1) + ' ' + Yv(v).toFixed(1); }).join(' '), { noHead: 1, c: 's-accent', sw: 2.5 }));
    g.push(c.el('line', { x1: X(allOk), x2: X(allOk), y1: y1, y2: y0, 'class': 's-ok', 'stroke-dasharray': '4 3' }));
    g.push(T(X(allOk) + 6, y1 + 14, l('allOk').replace('{s}', allOk), { a: 'start', s: 11, c: 't-ok', w: 260 }));
    g.push(T(X(0) + 6, Yv(loss[0]) - 6, d(loss[0]), { a: 'start', s: 11, b: 1 }), T(X(100), Yv(loss[100]) - 8, d(loss[100]), { a: 'end', s: 11, b: 1 }));
    g.push(T(x1, y0 + 32, l('x'), { a: 'end', s: 11, c: 't-sec' }), T(x0, 14, l('y'), { a: 'start', s: 11, c: 't-sec' }));
    var svg = c.svg(640, 232, g);
    svg.setAttribute('data-fig-loss', loss[0].toFixed(3) + ',' + loss[100].toFixed(3)); svg.setAttribute('data-fig-allok', String(allOk));
    return svg;
  };

  F.xorLines = function (c) {
    var T = c.T, l = c.l, P4 = [[0, 0], [0, 1], [1, 0], [1, 1]], Y4 = [0, 1, 1, 0];
    function X(x) { return 40 + (x + 0.3) / 1.6 * 220; }
    function Yc(y) { return 250 - (y + 0.3) / 1.6 * 220; }
    var line = c.el('line', { 'class': 's-ink', 'stroke-width': 2.5 });
    var dots = P4.map(function (p, i) { return c.el('circle', { cx: X(p[0]), cy: Yc(p[1]), r: 13, 'class': Y4[i] ? 'f-okdot' : 'f-baddot' }); });
    var rings = P4.map(function (p) { return c.el('circle', { cx: X(p[0]), cy: Yc(p[1]), r: 19, fill: 'none', 'class': 's-ink', 'stroke-dasharray': '4 3', 'stroke-width': 2 }); });
    var cnt = T(300, 120, '', { a: 'start', s: 15, b: 1, w: 320 });
    var g = [c.R(X(-0.3), Yc(1.3), 220, 220, 'k-data', { rx: 8 }), line, dots, rings,
      T(300, 60, l('try'), { a: 'start', s: 12, c: 't-sec', w: 320 }), cnt,
      T(300, 160, l('min'), { a: 'start', s: 12, w: 320 }), T(300, 184, l('legend'), { a: 'start', s: 11, c: 't-sec', w: 320 })];
    var svg = c.svg(640, 270, g);
    var N = 24;
    function tick(k) {
      var ang = (k % N) / N * Math.PI, off = 0.35 * Math.sin(k * 0.9);
      var nx = Math.cos(ang), ny = Math.sin(ang), cx = 0.5 + nx * off, cy = 0.5 + ny * off;
      var dx = -ny, dy = nx; // line direction
      line.setAttribute('x1', X(cx - dx * 2)); line.setAttribute('y1', Yc(cy - dy * 2)); line.setAttribute('x2', X(cx + dx * 2)); line.setAttribute('y2', Yc(cy + dy * 2));
      // best orientation: count wrong both ways, keep the smaller
      var side = P4.map(function (p) { return ((p[0] - cx) * nx + (p[1] - cy) * ny) > 0 ? 1 : 0; });
      var w1 = 0, w2 = 0; side.forEach(function (s, i) { if (s !== Y4[i]) w1++; if ((1 - s) !== Y4[i]) w2++; });
      var flip = w2 < w1, wrong = Math.min(w1, w2);
      rings.forEach(function (r, i) { var a = flip ? 1 - side[i] : side[i]; r.setAttribute('visibility', a !== Y4[i] ? 'visible' : 'hidden'); });
      cnt.textContent = l('wrong').replace('{w}', wrong);
      svg.setAttribute('data-fig-wrong', String(wrong));
    }
    return { svg: svg, tick: tick, frames: N };
  };
  /* ===== Q2: pictures ===== */
  function catPixels() {
    // 16x16 illustrative pixel cat: 0 background, 1 fur, 2 stripe, 3 eye, 4 nose, 5 muzzle
    var g = [];
    for (var i = 0; i < 16; i++) {
      var r = [];
      for (var j = 0; j < 16; j++) {
        var v = 0, dx = (j - 7.5) / 6.2, dy = (i - 9.2) / 5.6;
        if (dx * dx + dy * dy <= 1) v = 1;
        if ((i >= 1 && i <= 5) && ((j >= 2 && j <= 4 && j - 2 <= i - 1 + 0) || (j >= 11 && j <= 13 && 13 - j <= i - 1))) v = 1;
        if (v === 1 && (i === 5 || i === 6) && (j === 6 || j === 9)) v = 2;
        if (v === 1 && i === 7 && j === 7) v = 2;
        if (i === 8 && (j === 5 || j === 10)) v = 3;
        if (i >= 10 && i <= 12 && j >= 6 && j <= 9) v = 5;
        if (i === 10 && (j === 7 || j === 8)) v = 4;
        r.push(v);
      }
      g.push(r);
    }
    return g;
  }
  var PIXCOL = ['#c9d3de', 'rgb(198,137,71)', '#8a5a2b', '#1f2328', '#e58a9a', '#f3e6d6'];
  F.pixGrid = function (c) {
    var T = c.T, l = c.l, px = catPixels(), g = [], cell = 12, x0 = 20, y0 = 26;
    px.forEach(function (r, i) { r.forEach(function (v, j) { g.push(c.el('rect', { x: x0 + j * cell, y: y0 + i * cell, width: cell, height: cell, fill: PIXCOL[v], stroke: '#00000022', 'stroke-width': 0.5 })); }); });
    var pi = 6, pj = 4; // an orange fur pixel
    g.push(c.el('rect', { x: x0 + pj * cell, y: y0 + pi * cell, width: cell, height: cell, fill: 'none', 'class': 's-ink', 'stroke-width': 2.5 }));
    g.push(T(x0 + 96, 18, l('photo'), { s: 11, c: 't-sec', w: 200 }));
    g.push(c.P('M' + (x0 + pj * cell + cell) + ' ' + (y0 + pi * cell) + ' L 262 40', { noHead: 1, c: 's-strong' }), c.P('M' + (x0 + pj * cell + cell) + ' ' + (y0 + pi * cell + cell) + ' L 262 130', { noHead: 1, c: 's-strong' }));
    g.push(c.el('rect', { x: 262, y: 40, width: 90, height: 90, rx: 6, fill: 'rgb(198,137,71)', 'class': 's-ink', 'stroke-width': 1.5 }));
    g.push(T(307, 150, l('pixel'), { s: 11, c: 't-sec', w: 120 }));
    [['R', 198, '#e0453a'], ['G', 137, '#1a8f4c'], ['B', 71, '#1d6ef2']].forEach(function (k, i) {
      g.push(c.el('rect', { x: 262, y: 162 + i * 18, width: 90 * k[1] / 255, height: 13, fill: k[2], rx: 2 }));
      g.push(T(258, 173 + i * 18, k[0], { a: 'end', s: 11, b: 1 }), T(358, 173 + i * 18, String(k[1]), { a: 'start', s: 11, mono: 1 }));
    });
    // three stacked channel grids
    ['B', 'G', 'R'].forEach(function (ch, i) {
      var ox = 450 + (2 - i) * 18, oy = 40 + i * 18;
      g.push(c.el('rect', { x: ox, y: oy, width: 130, height: 130, rx: 4, fill: ['#1d6ef2', '#1a8f4c', '#e0453a'][i], 'fill-opacity': 0.22, 'class': 's-strong' }));
      g.push(T(ox + 8, oy + 16, ch, { a: 'start', s: 11, b: 1 }));
    });
    g.push(T(530, 214, l('tensor'), { s: 11, c: 't-sec', w: 210 }));
    g.push(T(530, 230, l('scale'), { s: 10, c: 't-mute', w: 210 }));
    return c.svg(640, 238, g);
  };

  F.flatten = function (c) {
    var T = c.T, l = c.l, g = [];
    ['#e0453a', '#1a8f4c', '#1d6ef2'].forEach(function (col, i) {
      g.push(c.el('rect', { x: 20 + i * 10, y: 30 + i * 10, width: 70, height: 70, fill: col, 'fill-opacity': 0.25, 'class': 's-strong' }));
    });
    g.push(T(65, 136, '3 × 256 × 256', { s: 11, mono: 1 }));
    g.push(c.A(115, 75, 150, 75));
    for (var k = 0; k < 18; k++) g.push(c.el('rect', { x: 155, y: 20 + k * 9.5, width: 26, height: 8.5, fill: ['#e0453a', '#1a8f4c', '#1d6ef2'][k % 3], 'fill-opacity': 0.45 }));
    g.push(T(168, 200, '196,608'.replace(/,/g, c.ui.thou), { s: 11, b: 1 }), T(168, 214, l('numbers'), { s: 10, c: 't-sec', w: 110 }));
    var ny = [30, 60, 90, 120, 150];
    for (var a = 0; a < 18; a += 2) ny.forEach(function (y) { g.push(c.el('line', { x1: 181, y1: 24 + a * 9.5, x2: 350, y2: y, 'class': 's-border', 'stroke-width': 0.6 })); });
    ny.forEach(function (y) { g.push(c.el('circle', { cx: 360, cy: y, r: 10, 'class': 'k-learn', 'stroke-width': 1.5 })); });
    g.push(T(360, 182, '⋮', { s: 16 }), T(360, 200, '1,000'.replace(/,/g, c.ui.thou), { s: 11, b: 1 }), T(360, 214, l('neurons'), { s: 10, c: 't-sec', w: 110 }));
    g.push(c.B(410, 50, 220, 96, 'hi', '196,608 × 1,000 + 1,000'.replace(/,/g, c.ui.thou), l('total'), { s: 12, ss: 11 }));
    g.push(T(520, 172, l('first'), { s: 11, c: 't-sec', w: 220 }));
    return c.svg(640, 224, g);
  };

  F.shift = function (c) {
    var T = c.T, l = c.l, g = [], n = 50;
    // illustrative: 17 of 50 cells (34%) light up as changed
    var changed = {}; [2, 5, 6, 9, 12, 13, 17, 20, 21, 26, 29, 30, 34, 37, 41, 44, 47].forEach(function (k) { changed[k] = 1; });
    var cw = 11.6;
    g.push(T(20, 22, l('before'), { a: 'start', s: 11, c: 't-sec', w: 300 }));
    for (var k = 0; k < n; k++) g.push(c.R(20 + k * cw, 30, cw - 1.5, 26, 'f-c2', { op: 0.25 + 0.5 * ((k * 37) % 11) / 11 }));
    g.push(T(20, 86, l('after'), { a: 'start', s: 11, c: 't-sec', w: 400 }));
    for (var j = 0; j < n; j++) {
      g.push(c.R(20 + j * cw, 94, cw - 1.5, 26, 'f-c2', { op: changed[j] ? 0.95 - 0.4 * ((j * 13) % 7) / 7 : 0.25 + 0.5 * ((j * 37) % 11) / 11 }));
      if (changed[j]) g.push(c.R(20 + j * cw, 124, cw - 1.5, 5, 'f-neg'));
    }
    g.push(T(20, 152, l('changed'), { a: 'start', s: 13, b: 1, w: 600 }));
    g.push(T(20, 174, l('why'), { a: 'start', s: 11, c: 't-sec', w: 600 }));
    return c.svg(620, 186, g);
  };

  var SHAPE = [[1, 0, 0, 0, 0, 1], [1, 1, 0, 0, 1, 1], [1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1], [0, 1, 1, 1, 1, 0]];
  var FILT = [[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]]; // the video's 3x3 edge filter
  F.convSlide = function (c) {
    var T = c.T, l = c.l, img = [], conv = [], i, j;
    for (i = 0; i < 8; i++) img.push([0, 0, 0, 0, 0, 0, 0, 0]);
    SHAPE.forEach(function (r, a) { r.forEach(function (v, b) { img[a + 1][b + 1] = v; }); });
    for (i = 0; i < 6; i++) { conv.push([]); for (j = 0; j < 6; j++) { var sm = 0; for (var a = 0; a < 3; a++) for (var b = 0; b < 3; b++) sm += img[i + a][j + b] * FILT[a][b]; conv[i].push(sm); } }
    var cell = 24, g = [], x0 = 20, y0 = 30, ox = 400, oy = 54;
    img.forEach(function (r, a) { r.forEach(function (v, b) { g.push(c.R(x0 + b * cell, y0 + a * cell, cell, cell, v ? 'f-light' : 'f-dark', { sw: 0.5, stroke: '#888' })); g.push(T(x0 + b * cell + cell / 2, y0 + a * cell + cell / 2 + 4, String(v), { s: 10, c: v ? 't-darkink' : 't-lightink' })); }); });
    var win = c.el('rect', { width: 3 * cell, height: 3 * cell, fill: 'none', 'class': 's-accent', 'stroke-width': 3.5, rx: 3 });
    g.push(win);
    // filter
    FILT.forEach(function (r, a) { r.forEach(function (v, b) { g.push(c.R(240 + b * 26, 70 + a * 26, 25, 25, v < 0 ? 'f-neg' : v > 0 ? 'f-accent' : 'f-off', { op: v ? 0.35 : 1 })); g.push(T(240 + b * 26 + 12.5, 70 + a * 26 + 17, String(v).replace('-', '−'), { s: 11 })); }); });
    g.push(T(279, 60, l('filter'), { s: 11, c: 't-sec', w: 130 }), T(279, 168, l('each'), { s: 10.5, w: 150 }), T(279, 184, l('add'), { s: 10.5, c: 't-amb', w: 150 }), T(279, 210, l('conv2d'), { s: 12, b: 1, c: 't-amb', w: 150 }));
    var outCells = [], outTxt = [];
    for (i = 0; i < 6; i++) for (j = 0; j < 6; j++) {
      var r0 = c.R(ox + j * 30, oy + i * 30, 29, 29, 'f-off');
      var t0 = T(ox + j * 30 + 14.5, oy + i * 30 + 19, '', { s: 11 });
      outCells.push(r0); outTxt.push(t0); g.push(r0, t0);
    }
    var link = c.el('line', { 'class': 's-accent', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' });
    // link line removed: it crossed the picture and the map values
    g.push(T(x0 + 96, 22, l('image'), { s: 11, c: 't-sec', w: 200 }), T(ox + 90, oy - 10, l('map'), { s: 11, c: 't-sec', w: 200 }));
    var sumT = T(20, 246, '', { a: 'start', s: 12, mono: 1, w: 600 });
    g.push(sumT);
    var svg = c.svg(640, 256, g);
    function tick(k) {
      var p = k % 37; if (p === 36) p = 35;
      var r = Math.floor(p / 6), cc = p % 6;
      win.setAttribute('x', x0 + cc * cell); win.setAttribute('y', y0 + r * cell);
      for (var q = 0; q < 36; q++) {
        var v = conv[Math.floor(q / 6)][q % 6], on = q <= p;
        outCells[q].setAttribute('class', on ? (v > 0 ? 'f-accent' : v < 0 ? 'f-neg' : 'f-subtle') : 'f-off');
        outCells[q].setAttribute('fill-opacity', on ? (v ? Math.min(1, Math.abs(v) / 3) * 0.75 + 0.15 : 1) : 1);
        outCells[q].setAttribute('stroke', q === p ? 'currentColor' : 'none');
        outTxt[q].textContent = on ? String(v).replace('-', '−') : '';
      }
      link.setAttribute('x1', x0 + cc * cell + 1.5 * cell); link.setAttribute('y1', y0 + r * cell + 1.5 * cell);
      link.setAttribute('x2', ox + cc * 30 + 14.5); link.setAttribute('y2', oy + r * 30 + 14.5);
      sumT.textContent = l('sum').replace('{r}', r + 1).replace('{c}', cc + 1).replace('{v}', String(conv[r][cc]).replace('-', '−'));
      svg.setAttribute('data-fig-pos', r + ',' + cc + ',' + conv[r][cc]);
    }
    return { svg: svg, tick: tick, frames: 36 };
  };

  F.vanish = function (c) {
    var T = c.T, l = c.l, g = [], n = 20, fac = 0.7, bars1 = [], bars2 = [];
    g.push(T(20, 22, l('plain'), { a: 'start', s: 12, b: 1, w: 400 }), T(20, 132, l('skip'), { a: 'start', s: 12, b: 1, w: 400 }));
    for (var k = 0; k < n; k++) {
      var x = 30 + k * 29;
      g.push(c.R(x, 92, 22, 6, 'k-learn', { rx: 2 }), c.R(x, 202, 22, 6, 'k-learn', { rx: 2 }));
      var b1 = c.R(x, 92, 22, 0, 'f-accent'), b2 = c.R(x, 202, 22, 0, 'f-accent');
      bars1.push(b1); bars2.push(b2); g.push(b1, b2);
    }
    g.push(T(30, 112, l('first'), { a: 'start', s: 10, c: 't-mute' }), T(30 + 19 * 29 + 22, 112, l('last'), { a: 'end', s: 10, c: 't-mute' }));
    g.push(T(320, 236, l('note'), { s: 11, c: 't-sec', w: 600 }));
    var svg = c.svg(640, 246, g);
    function tick(k) {
      var p = k % (n + 3); // how many layers the backward pulse has reached (from the last layer)
      for (var q = 0; q < n; q++) {
        var dist = n - 1 - q, on = dist < p;
        var h1 = on ? 60 * Math.pow(fac, dist) : 0, h2 = on ? 60 : 0;
        bars1[q].setAttribute('y', 92 - h1); bars1[q].setAttribute('height', h1);
        bars2[q].setAttribute('y', 202 - h2); bars2[q].setAttribute('height', h2);
      }
    }
    return { svg: svg, tick: tick, frames: n + 3 };
  };
  /* ===== Q3: reading a sentence ===== */  /* ===== Q4: sentence to sentence ===== */
  F.s2sFig = function (c) {
    var T = c.T, l = c.l, B = c.B, g = [], E = ['The', 'cat', 'sat', 'on', 'the', 'mat', '.'], D = ['Le', 'chat', 'était', 'assis', 'sur', 'le', 'tapis', '.', '<end>'];
    var cw = 50;
    g.push(T(20 + 3.5 * cw, 20, l('enc'), { s: 12, b: 1, w: 340 }));
    E.forEach(function (w, i) {
      var x = 20 + i * cw;
      g.push(B(x, 70, cw - 12, 34, 'learn', null), T(x + (cw - 12) / 2, 150, w, { s: 11, w: cw - 2 }), c.A(x + 19, 138, x + 19, 106));
      if (i) g.push(c.A(x - 12, 87, x - 1, 87));
    });
    var vx = 20 + 7 * cw + 6;
    g.push(c.A(vx - 18, 87, vx + 2, 87), B(vx + 4, 58, 64, 58, 'hi', l('vec'), '128', { s: 11, ss: 12 }), c.A(vx + 68, 87, vx + 88, 87));
    var dx0 = vx + 92;
    g.push(T(dx0 + 4.5 * cw, 20, l('dec'), { s: 12, b: 1, w: 420 }));
    D.forEach(function (w, i) {
      var x = dx0 + i * cw;
      g.push(B(x, 70, cw - 12, 34, 'learn', null), c.A(x + 19, 70, x + 19, 44), T(x + 19, 38, w, { s: 11, b: 1, w: cw - 2 }));
      if (i) g.push(c.A(x - 12, 87, x - 1, 87));
      if (i < D.length - 1) g.push(c.P('M' + (x + 26) + ' 34 C ' + (x + 44) + ' 10, ' + (x + 48) + ' 150, ' + (x + cw + 19) + ' 106', { c: 's-border', sw: 1 }));
    });
    g.push(T(dx0 + 4.5 * cw, 176, l('feed'), { s: 11, c: 't-sec', w: 440 }));
    g.push(T(20, 200, l('bottle'), { a: 'start', s: 11, c: 't-sec', w: 860 }));
    return c.svg(dx0 + D.length * cw + 10, 210, g);
  };

  F.sentSpace = function (c) {
    var T = c.T, l = c.l, g = [];
    g.push(c.R(20, 20, 600, 190, 'k-data', { rx: 10 }));
    g.push(c.el('ellipse', { cx: 190, cy: 100, rx: 130, ry: 50, fill: 'none', 'class': 's-accent', 'stroke-dasharray': '5 4' }));
    g.push(c.el('circle', { cx: 120, cy: 90, r: 6, 'class': 'f-accent' }), T(130, 80, '“I gave her a card in the garden”', { a: 'start', s: 11, w: 300 }));
    g.push(c.el('circle', { cx: 150, cy: 118, r: 6, 'class': 'f-accent' }), T(160, 132, '“In the garden I gave her a card”', { a: 'start', s: 11, w: 300 }));
    g.push(c.el('circle', { cx: 520, cy: 160, r: 6, 'class': 'f-neg' }), T(510, 186, l('flip'), { a: 'end', s: 11, w: 300 }));
    g.push(T(190, 170, l('close'), { s: 11, c: 't-accent', b: 1, w: 300 }), c.P('M200 125 C 330 150, 420 160, 510 160', { c: 's-strong', dash: 1 }), T(420, 140, l('far'), { s: 11, c: 't-sec', w: 160 }));
    g.push(T(610, 40, l('space'), { a: 'end', s: 11, c: 't-sec', w: 300 }));
    return c.svg(640, 220, g);
  };

  F.attStep = function (c) {
    var T = c.T, l = c.l, B = c.B, g = [], E = ['The', 'cat', 'sat', 'on', 'the', 'mat', '.', '<end>'];
    var wt = [0.04, 0.62, 0.08, 0.04, 0.04, 0.08, 0.05, 0.05]; // illustrative
    E.forEach(function (w, i) {
      var x = 30 + i * 62;
      g.push(B(x, 200, 50, 30, 'data', 'H' + (i + 1), null, { s: 11 }), T(x + 25, 248, w, { s: 11, c: 't-sec', w: 60 }));
      g.push(c.R(x + 10, 190 - wt[i] * 90, 30, wt[i] * 90, 'f-accent', { op: 0.85 }));
      g.push(c.P('M' + (x + 25) + ' 135 L' + (x + 25) + ' 148', { noHead: 1, c: 's-border' }));
    });
    g.push(T(18, 196, l('w'), { a: 'start', s: 10, c: 't-sec', w: 120, r: -90 }));
    g.push(B(30, 100, 486, 34, 'op', 'softmax', null, { s: 12 }), B(30, 54, 486, 34, 'learn', l('score'), null, { s: 12 }), c.A(273, 88, 273, 98));
    g.push(B(560, 54, 70, 34, 'data', 'S', l('state'), { s: 12 }), c.A(558, 71, 518, 71));
    g.push(c.B(560, 140, 70, 40, 'op', 'Σ', l('wsum'), { s: 13 }), c.A(516, 168, 558, 160), c.A(595, 140, 595, 112, {}));
    g.push(B(650, 140, 50, 40, 'hi', 'C', null, { s: 13 }), c.A(630, 160, 648, 160));
    g.push(B(650, 54, 50, 34, 'learn', l('dec'), null, { s: 10 }), c.A(675, 140, 675, 90), c.A(675, 54, 675, 30), T(675, 22, 'chat', { s: 13, b: 1 }));
    g.push(T(30, 30, l('note'), { a: 'start', s: 11, c: 't-sec', w: 560 }));
    return c.svg(712, 262, g);
  };

  F.bleuLen = function (c) {
    var T = c.T, l = c.l, g = [], x0 = 60, x1 = 600, y0 = 180, y1 = 30;
    function X(n) { return x0 + n / 60 * (x1 - x0); }
    g.push(c.el('line', { x1: x0, x2: x1, y1: y0, y2: y0, 'class': 's-strong' }), c.el('line', { x1: x0, x2: x0, y1: y1, y2: y0, 'class': 's-strong' }));
    [0, 10, 20, 30, 40, 50, 60].forEach(function (n) { g.push(T(X(n), y0 + 16, String(n), { s: 10, c: 't-mute' })); });
    g.push(c.el('line', { x1: X(20), x2: X(20), y1: y1, y2: y0, 'class': 's-border', 'stroke-dasharray': '3 3' }), T(X(20) + 4, y1 + 10, '≈ 20', { a: 'start', s: 10, c: 't-sec' }));
    var plain = [], att = [];
    for (var n = 2; n <= 60; n += 2) {
      var yp = n <= 20 ? 70 - n * 0.4 : 78 + (n - 20) * 2.3, ya = 62 + Math.max(0, n - 50) * 0.3;
      plain.push((n === 2 ? 'M' : 'L') + X(n) + ' ' + yp); att.push((n === 2 ? 'M' : 'L') + X(n) + ' ' + ya);
    }
    g.push(c.P(att.join(' '), { noHead: 1, c: 's-accent', sw: 3 }), c.P(plain.join(' '), { noHead: 1, c: 's-neg', sw: 2.5, dash: 1 }));
    g.push(T(X(60), 54, l('att'), { a: 'end', s: 11, c: 't-accent', b: 1, w: 300 }), T(X(40), 152, l('plain'), { a: 'end', s: 11, c: 't-neg', b: 1, w: 300 }));
    g.push(T(x1, y0 + 34, l('x'), { a: 'end', s: 11, c: 't-sec', w: 300 }), T(x0 - 8, y1 - 10, l('y'), { a: 'start', s: 11, c: 't-sec', w: 300 }));
    return c.svg(640, 222, g);
  };
  /* ===== Q5: every word looks at every word ===== */
  F.selfMatrix = function (c) {
    var T = c.T, l = c.l, B = c.B, g = [], n = 7;
    g.push(B(20, 90, 60, 80, 'data', 'X', l('xs'), { s: 14, ss: 9 }));
    ['Q', 'K', 'V'].forEach(function (q, i) {
      var y = 40 + i * 70;
      g.push(c.A(80, 130, 108, y + 18), B(110, y, 56, 36, 'learn', 'W' + ['ᵠ', 'ᴷ', 'ⱽ'][i].replace('ᵠ', 'Q').replace('ᴷ', 'K').replace('ⱽ', 'V'), null, { s: 11 }), c.A(166, y + 18, 186, y + 18), B(188, y, 40, 36, 'data', q, null, { s: 13, b: 1 }));
    });
    // score grid with causal mask
    var gx = 280, gy = 50, cs = 16;
    for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) g.push(c.R(gx + j * cs, gy + i * cs, cs - 2, cs - 2, j <= i ? 'f-accent' : 'f-off', { op: j <= i ? 0.25 + 0.6 * (((i * 3 + j * 5) % 7) / 7) : 1, rx: 2 }));
    g.push(c.A(228, 58, 276, 70), c.A(228, 128, 276, 100), T(gx + n * cs / 2, gy - 12, 'Q · Kᵀ', { s: 12, b: 1, mono: 1 }), T(gx + n * cs / 2, gy + n * cs + 16, l('mask'), { s: 10, c: 't-sec', w: 150 }));
    g.push(c.A(gx + n * cs + 6, gy + 56, 418, gy + 56), B(420, 88, 80, 36, 'op', 'softmax', null, { s: 11 }));
    g.push(c.A(500, 106, 522, 106), B(524, 82, 40, 48, 'op', '×', null, { s: 15 }), c.P('M228 198 L544 198 L544 132', { c: 's-sec' }));
    g.push(c.A(564, 106, 584, 106), B(586, 82, 44, 48, 'hi', null, null), T(608, 148, l('out'), { s: 10, c: 't-sec', w: 120 }));
    g.push(T(20, 236, l('note'), { a: 'start', s: 11, c: 't-sec', w: 610 }));
    return c.svg(680, 246, g);
  };

  F.parallel = function (c) {
    var T = c.T, l = c.l, g = [], W = ['The', 'cat', 'sat', 'on', 'the', 'mat', '.'], r1 = [], r2 = [];
    g.push(T(20, 24, 'RNN', { a: 'start', s: 13, b: 1 }), T(20, 128, 'Transformer', { a: 'start', s: 13, b: 1 }));
    W.forEach(function (w, i) {
      var x = 130 + i * 70;
      var a = c.R(x, 36, 60, 40, 'k-data', { rx: 8 }), b = c.R(x, 140, 60, 40, 'k-data', { rx: 8 });
      r1.push(a); r2.push(b);
      g.push(a, T(x + 30, 61, w, { s: 12 }), b, T(x + 30, 165, w, { s: 12 }));
      if (i) g.push(c.A(x - 9, 56, x - 1, 56));
    });
    var c1 = T(20, 98, '', { a: 'start', s: 11, c: 't-sec', w: 600 }), c2 = T(20, 202, '', { a: 'start', s: 11, c: 't-sec', w: 600 });
    g.push(c1, c2);
    var svg = c.svg(640, 214, g);
    function tick(k) {
      var p = k % 9; // 0..6 busy word, 7..8 pause on 'done'
      r1.forEach(function (r, i) { r.setAttribute('class', i === p ? 'k-hi' : i < p ? 'k-learn' : 'k-data'); });
      r2.forEach(function (r) { r.setAttribute('class', p === 0 ? 'k-hi' : 'k-learn'); });
      c1.textContent = l('seq').replace('{s}', Math.min(p + 1, 7));
      c2.textContent = l('par');
    }
    return { svg: svg, tick: tick, frames: 9 };
  };

  F.posEnc = function (c) {
    var T = c.T, l = c.l, B = c.B, g = [];
    var S1 = ['The', 'cat', 'sat', 'on', 'the', 'mat'], S2 = ['The', 'mat', 'sat', 'on', 'the', 'cat'];
    [S1, S2].forEach(function (S, r) {
      var y = 30 + r * 50;
      S.forEach(function (w, i) {
        var hi = w === 'cat';
        g.push(B(20 + i * 52, y, 46, 28, hi ? 'hi' : 'data', w, null, { s: 11 }));
        g.push(B(340 + i * 52, y, 46, 28, hi ? 'hi' : 'data', w + '+' + (i + 1), null, { s: 10 }));
      });
    });
    g.push(T(170, 20, l('noPos'), { s: 11, b: 1, w: 300 }), T(490, 20, l('withPos'), { s: 11, b: 1, w: 300 }));
    g.push(c.el('line', { x1: 330, y1: 10, x2: 330, y2: 200, 'class': 's-border' }));
    g.push(T(170, 140, l('same'), { s: 12, c: 't-neg', b: 1, w: 300 }), T(490, 140, l('diff'), { s: 12, c: 't-ok', b: 1, w: 300 }));
    g.push(T(170, 162, l('sameWhy'), { s: 10, c: 't-sec', w: 300 }), T(490, 162, l('diffWhy'), { s: 10, c: 't-sec', w: 300 }));
    return c.svg(660, 180, g);
  };

  F.towers = function (c) {
    var T = c.T, l = c.l, B = c.B, g = [];
    // encoder
    g.push(c.R(30, 60, 220, 170, 'k-data', { rx: 12 }), T(140, 50, l('enc'), { s: 12, b: 1, w: 220 }), T(40, 222, 'N ×', { a: 'start', s: 11, b: 1 }));
    g.push(B(60, 160, 160, 34, 'learn', l('selfBoth'), null, { s: 10 }), B(60, 100, 160, 34, 'learn', l('ffn'), null, { s: 10 }), c.A(140, 160, 140, 136));
    g.push(B(60, 250, 160, 30, 'data', l('inEn'), null, { s: 10 }), c.A(140, 250, 140, 196));
    // decoder
    g.push(c.R(380, 30, 240, 200, 'k-data', { rx: 12 }), T(384, 20, l('dec'), { a: 'start', s: 12, b: 1, w: 100 }), T(390, 222, 'N ×', { a: 'start', s: 11, b: 1 }));
    g.push(B(410, 170, 180, 30, 'learn', l('selfBack'), null, { s: 10 }), B(410, 118, 180, 30, 'learn', l('cross'), null, { s: 10 }), B(410, 66, 180, 30, 'learn', l('ffn'), null, { s: 10 }));
    g.push(c.A(500, 170, 500, 150), c.A(500, 118, 500, 98));
    g.push(B(410, 250, 180, 30, 'data', l('inFr'), null, { s: 10 }), c.A(500, 250, 500, 202));
    g.push(c.P('M220 117 C 300 117, 330 133, 408 133', { c: 's-accent', sw: 2.5, acc: 1 }), T(314, 108, l('crossArrow'), { s: 10, c: 't-accent', b: 1, w: 120 }));
    g.push(c.A(500, 30, 500, 6), T(510, 14, l('next'), { a: 'start', s: 10, c: 't-sec', w: 140 }));
    return c.svg(660, 290, g);
  };
  /* ===== figures redrawn against the source video (v2) ===== */
  // split a label into two lines when it would not fit (spaces for Latin text, half/half for CJK)
  function wrap2(c, x, y, str, o) {
    o = o || {}; var s = o.s || 12, w = o.w || 200, cjk = /[\u3000-\u9fff]/.test(str);
    var est = str.length * s * (cjk ? 1.0 : 0.55);
    if (est <= w) return c.T(x, y, str, o);
    var a, b;
    if (cjk) { var h = Math.ceil(str.length / 2); a = str.slice(0, h); b = str.slice(h); }
    else {
      var mid = str.length / 2, best = -1;
      for (var i = 0; i < str.length; i++) if (str[i] === ' ' && (best < 0 || Math.abs(i - mid) < Math.abs(best - mid))) best = i;
      if (best < 0) return c.T(x, y, str, o);
      a = str.slice(0, best); b = str.slice(best + 1);
    }
    var lh = s * 1.2;
    return [c.T(x, y - lh / 2, a, o), c.T(x, y + lh / 2, b, o)];
  }
  function rng(seed) { var v = seed; return function () { v = (v * 1103515245 + 12345) % 2147483648; return v / 2147483648; }; }
  function cross(c, x, y, r, cls) { return c.P('M' + (x - r) + ' ' + (y - r) + ' L' + (x + r) + ' ' + (y + r) + ' M' + (x + r) + ' ' + (y - r) + ' L' + (x - r) + ' ' + (y + r), { noHead: 1, c: cls || 's-neg', sw: 3 }); }

  F.mapQ = function (c) {
    var T = c.T, l = c.l, g = [];
    var names = ['perceptron', 'MLP', 'CNN', 'ResNet', l('emb'), 'RNN', 'LSTM', 'GRU', 'seq2seq', l('att'), l('self'), 'Transformer', 'BERT', 'GPT', l('moe'), 'Mamba'];
    function X(i) { return i < 8 ? 50 + i * 96 : 50 + (15 - i) * 96; }
    function Y(i) { return i < 8 ? 112 : 252; }
    g.push(c.P('M30 112 L760 112 C820 112 820 252 760 252 L30 252', { noHead: 1, c: 's-strong', sw: 3 }));
    var Q = [[0, 1, 'q1'], [2, 3, 'q2'], [4, 7, 'q3'], [8, 9, 'q4'], [10, 13, 'q5'], [14, 15, 'q6']];
    Q.forEach(function (q, k) {
      var xa = Math.min(X(q[0]), X(q[1])) - 44, xb = Math.max(X(q[0]), X(q[1])) + 44, top = k < 3;
      var y = top ? 26 : 166;
      g.push(c.R(xa, y, xb - xa, 44, 'k-data', { rx: 8 }), wrap2(c, (xa + xb) / 2, y + 26, l(q[2]), { s: 11, w: xb - xa - 12, b: 1 }));
    });
    names.forEach(function (n, i) {
      g.push(c.C(X(i), Y(i), 13, i < 8 ? 'k-hi' : 'k-amb', String(i + 1), { s: 11, b: 1 }));
      g.push(wrap2(c, X(i), Y(i) + 34, n, { s: 11, w: 90, c: 't-sec' }));
    });
    return c.svg(820, 300, g);
  };

  // AND, trained by gradient descent exactly as in the video (start 1, 0, 0; learning rate 1)
  function trainAnd() {
    var P4 = [[0, 0], [0, 1], [1, 0], [1, 1]], Y4 = [0, 0, 0, 1], w1 = 1, w2 = 0, b = 0, hist = [];
    for (var st = 0; st <= 100; st++) {
      var Ls = 0, m = 0, g1 = 0, g2 = 0, gb = 0;
      for (var i = 0; i < 4; i++) {
        var z = w1 * P4[i][0] + w2 * P4[i][1] + b, p = 1 / (1 + Math.exp(-z));
        Ls += -(Y4[i] * Math.log(p) + (1 - Y4[i]) * Math.log(1 - p)); if ((z > 0 ? 1 : 0) !== Y4[i]) m++;
        g1 += (p - Y4[i]) * P4[i][0]; g2 += (p - Y4[i]) * P4[i][1]; gb += p - Y4[i];
      }
      hist.push({ w1: w1, w2: w2, b: b, loss: Ls / 4, m: m });
      w1 -= g1 / 4; w2 -= g2 / 4; b -= gb / 4;
    }
    return hist;
  }
  F.andLine = function (c) {
    var T = c.T, l = c.l, d = c.d2, H = trainAnd(), S = [0, 1, 2, 4, 6, 9, 13, 20, 30, 52, 75, 100];
    var x0 = 70, y0 = 250, W = 200;
    function X(x) { return x0 + (x + 0.25) / 1.5 * W; }
    function Yc(y) { return y0 - (y + 0.25) / 1.5 * W; }
    var clip = c.uid + 'clip';
    var shade = c.el('polygon', { 'class': 'f-okdot', 'fill-opacity': 0.18, 'clip-path': 'url(#' + clip + ')' });
    var line = c.el('line', { 'class': 's-amb', 'stroke-width': 3, 'clip-path': 'url(#' + clip + ')' });
    var g = [c.el('clipPath', { id: clip }, c.el('rect', { x: X(-0.25), y: Yc(1.25), width: W, height: W })),
      c.R(X(-0.25), Yc(1.25), W, W, 'k-data', { rx: 4 }), shade, line,
      T(x0, 26, l('q'), { a: 'start', s: 13, b: 1, w: 300 })];
    [[0, 0], [0, 1], [1, 0]].forEach(function (p) { g.push(cross(c, X(p[0]), Yc(p[1]), 8)); });
    g.push(c.el('circle', { cx: X(1), cy: Yc(1), r: 10, 'class': 'f-okdot' }));
    g.push(T(X(0), y0 + 16, '0', { s: 10, c: 't-mute' }), T(X(1), y0 + 16, '1', { s: 10, c: 't-mute' }), T(x0 + W / 2, y0 + 30, 'x₁', { s: 12 }),
      T(x0 - 12, Yc(0) + 4, '0', { s: 10, c: 't-mute' }), T(x0 - 12, Yc(1) + 4, '1', { s: 10, c: 't-mute' }), T(x0 - 30, y0 - W / 2, 'x₂', { s: 12 }));
    var eq = T(310, 110, '', { a: 'start', s: 14, mono: 1, w: 330 }), stT = T(310, 150, '', { a: 'start', s: 14, b: 1, w: 330 }), mT = T(310, 178, '', { a: 'start', s: 14, w: 330 });
    g.push(eq, stT, mT, T(310, 230, l('line'), { a: 'start', s: 11, c: 't-sec', w: 330 }));
    var svg = c.svg(660, 290, g);
    function tick(k) {
      var s = S[k % S.length], h = H[s];
      // line w1*x + w2*y + b = 0 across a wide box
      var pts = [], a = h.w1, bb = h.w2, cc = h.b;
      if (Math.abs(bb) > 1e-6) { pts = [[-2, (-cc - a * -2) / bb], [3, (-cc - a * 3) / bb]]; } else { var xx = -cc / a; pts = [[xx, -2], [xx, 3]]; }
      line.setAttribute('x1', X(pts[0][0])); line.setAttribute('y1', Yc(pts[0][1])); line.setAttribute('x2', X(pts[1][0])); line.setAttribute('y2', Yc(pts[1][1]));
      // yes side: polygon of the big box clipped by the half-plane (sample corners)
      var box = [[-2, -2], [3, -2], [3, 3], [-2, 3]], poly = [];
      for (var i = 0; i < 4; i++) {
        var p = box[i], q = box[(i + 1) % 4], fp = a * p[0] + bb * p[1] + cc, fq = a * q[0] + bb * q[1] + cc;
        if (fp > 0) poly.push(p);
        if ((fp > 0) !== (fq > 0)) { var t = fp / (fp - fq); poly.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]); }
      }
      shade.setAttribute('points', poly.map(function (p) { return X(p[0]).toFixed(1) + ',' + Yc(p[1]).toFixed(1); }).join(' '));
      eq.textContent = d(h.w1) + '·x₁ ' + (h.w2 < 0 ? '− ' : '+ ') + d(Math.abs(h.w2)) + '·x₂ ' + (h.b < 0 ? '− ' : '+ ') + d(Math.abs(h.b)) + ' = 0';
      stT.textContent = l('step').replace('{s}', s) + ' · ' + l('loss').replace('{v}', d(h.loss));
      mT.textContent = l('mist').replace('{m}', h.m);
      mT.setAttribute('class', h.m ? 't-neg' : 't-ok');
      svg.setAttribute('data-fig-step', s + ',' + h.m);
    }
    return { svg: svg, tick: tick, frames: S.length };
  };

  F.actCurves = function (c) {
    var T = c.T, l = c.l, names = c.ui.labs.act.names, g = [];
    g.push(c.B(120, 10, 200, 46, 'data', l('wsum'), 'z = w₁x₁ + w₂x₂ + b', { s: 12, ss: 12 }), c.A(322, 33, 372, 33),
      c.B(374, 10, 150, 46, 'data', l('act'), 'f(z)', { s: 12, ss: 12 }), T(220, 70, l('lin'), { s: 11, c: 't-sec', w: 190 }), T(449, 70, l('nonlin'), { s: 11, c: 't-amb', w: 150 }));
    var fns = [['step', function (x) { return x > 0 ? 1 : 0; }, l('stepF'), l('r01')], ['sigmoid', function (x) { return 1 / (1 + Math.exp(-x)); }, '1 / (1 + e⁻ᶻ)', l('r0to1')],
      ['tanh', Math.tanh, 'tanh(z)', l('rm1')], ['relu', function (x) { return Math.max(0, x); }, 'max(0, z)', l('relu')]];
    fns.forEach(function (f, i) {
      var x0 = 10 + i * 158, w = 146, top = 86, hh = 150;
      function X(x) { return x0 + 10 + (x + 3) / 6 * (w - 20); }
      function Y(y) { return top + 36 + (2.4 - (y + 1.2)) / 3.6 * 80; }
      g.push(c.R(x0, top, w, hh, i === 0 ? 'k-amb' : 'k-data', { rx: 8 }));
      g.push(T(x0 + 10, top + 18, names[f[0]], { a: 'start', b: 1, w: 80 }));
      if (i === 0) g.push(T(x0 + w - 8, top + 18, l('perc'), { a: 'end', s: 10, c: 't-amb', w: 70 }));
      g.push(c.el('line', { x1: x0 + 10, x2: x0 + w - 10, y1: Y(0), y2: Y(0), 'class': 's-strong' }), c.el('line', { x1: X(0), x2: X(0), y1: top + 30, y2: top + 118, 'class': 's-strong' }));
      var pts = [];
      for (var k = 0; k <= 60; k++) { var x = -3 + k * 0.1, y = Math.min(2.4, f[1](x)); pts.push((k ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1)); }
      g.push(c.P(pts.join(' '), { noHead: 1, c: i === 3 ? 's-amb' : 's-ink', sw: 2.5 }));
      g.push(T(x0 + w / 2, top + 134, f[2], { s: 11, w: w - 8, mono: 1 }), T(x0 + w / 2, top + 147, f[3], { s: 10, c: 't-sec', w: w - 8 }));
    });
    return c.svg(640, 246, g);
  };

  F.backGraph = function (c) {
    var T = c.T, B = c.B, l = c.l, d = c.d2, g = [];
    g.push(c.A(40, 22, 330, 22, { c: 's-amb', sw: 2 }), T(185, 15, l('fwd'), { s: 11, c: 't-amb', b: 1, w: 260 }));
    var rows = [['x₁', 'w₁', 0.12, 60], ['', 'b', 0.37, 110], ['x₂', 'w₂', 0.06, 160]];
    rows.forEach(function (r) {
      if (r[0]) g.push(c.C(34, r[3], 15, 'k-blue', r[0], { s: 12 }), c.A(49, r[3], 76, r[3]));
      g.push(B(78, r[3] - 15, 56, 30, 'learn', r[1], null, { s: 13, b: 1 }), c.A(134, r[3], 232, 110 + (r[3] - 110) * 0.25));
      g.push(T(176, r[3] - 8 + (r[3] - 110) * 0.12, d(r[2]), { s: 11, b: 1, c: 't-neg' }));
    });
    g.push(c.C(250, 110, 18, 'k-op', 'Σ', { s: 16 }), c.A(268, 110, 300, 110), B(302, 88, 70, 44, 'amb', l('loss'), d(0.75), { s: 12, ss: 13 }), T(337, 150, l('err'), { s: 10, c: 't-sec', w: 90 }));
    g.push(c.A(330, 196, 40, 196, { c: 's-neg', sw: 2 }), T(185, 214, l('bwd'), { s: 11, c: 't-neg', b: 1, w: 290 }), T(296, 42, l('grad'), { s: 10, c: 't-neg', w: 110 }));
    g.push(B(400, 24, 104, 28, 'data', 'loss.backward()', null, { s: 11 }), B(512, 24, 92, 28, 'data', 'opt.step()', null, { s: 11 }));
    g.push(c.R(400, 62, 204, 150, 'k-amb', { rx: 10 }), T(502, 84, l('rule'), { s: 12, b: 1, w: 196 }), T(502, 104, l('lr'), { s: 11, c: 't-sec', w: 196 }), T(412, 128, l('first'), { a: 'start', s: 10, c: 't-sec', w: 190 }));
    [['w₁', '1', 0.88], ['w₂', '0', -0.06], ['b', '0', -0.37]].forEach(function (r, i) {
      var y = 152 + i * 20;
      g.push(T(420, y, r[0], { a: 'start', s: 12, b: 1 }), T(470, y, r[1], { a: 'end', s: 12, mono: 1 }), T(500, y, '→', { s: 12, c: 't-sec' }), T(560, y, d(r[2]), { a: 'end', s: 12, mono: 1, b: 1 }));
    });
    return c.svg(620, 224, g);
  };

  F.mlpXor = function (c) {
    var T = c.T, B = c.B, l = c.l, d = c.d2, g = [], hv = [1.00, -0.97, -0.91, -0.89];
    g.push(T(70, 22, l('inL'), { s: 11, c: 't-sec', w: 120 }), T(250, 22, l('hid'), { s: 11, c: 't-sec', w: 120 }), T(350, 22, l('act'), { s: 11, c: 't-sec', w: 110 }));
    var inY = [80, 200], hY = [46, 106, 166, 226];
    inY.forEach(function (y, i) { g.push(c.B(14, y - 12, 24, 24, 'blue', String(i), null, { s: 12 }), c.C(70, y, 20, 'k-blue', i ? 'x₂' : 'x₁', { s: 13 })); });
    hY.forEach(function (y, j) {
      inY.forEach(function (yy) { g.push(c.A(90, yy, 226, y, { c: 's-amb', sw: 1.6 })); });
      g.push(B(228, y - 16, 44, 32, 'learn', String(j + 1), null, { s: 13 }), c.A(272, y, 322, y), B(324, y - 13, 52, 26, 'op', 'tanh', null, { s: 11 }));
      g.push(T(350, y + 26, (hv[j] > 0 ? '+' : '') + d(hv[j]), { s: 11, b: 1, c: hv[j] > 0 ? 't-amb' : 't-sec' }), c.A(376, y, 470, 136, { c: 's-amb', sw: 1.6 }));
    });
    g.push(B(472, 116, 80, 40, 'learn', l('out'), null, { s: 12 }), c.A(552, 136, 600, 136), T(512, 176, l('one'), { s: 10, c: 't-sec', w: 110 }));
    g.push(T(70, 238, l('two'), { s: 10, c: 't-sec', w: 110 }), T(350, 266, l('four'), { s: 10, c: 't-sec', w: 140 }));
    g.push(T(470, 214, l('sum'), { a: 'start', s: 12, b: 1, c: 't-ok', w: 170 }));
    return c.svg(640, 280, g);
  };

  F.catRegion = function (c) {
    var T = c.T, l = c.l, g = [], R = rng(7);
    var x0 = 300, y0 = 30, W = 230;
    // cat-head silhouette in unit square coordinates (sketch of the video's shape)
    var head = [[0.18, 0.86], [0.22, 0.34], [0.36, 0.52], [0.64, 0.52], [0.78, 0.34], [0.82, 0.86], [0.70, 0.96], [0.30, 0.96]];
    function inside(px, py) { var o = false; for (var i = 0, j = head.length - 1; i < head.length; j = i++) { var xi = head[i][0], yi = head[i][1], xj = head[j][0], yj = head[j][1]; if (((yi > py) !== (yj > py)) && (px < (xj - xi) * (py - yi) / (yj - yi) + xi)) o = !o; } return o; }
    g.push(c.R(x0, y0, W, W, 'k-data', { rx: 4 }));
    for (var k = 0; k < 700; k++) { var px = R(), py = R(); g.push(c.el('circle', { cx: (x0 + px * W).toFixed(1), cy: (y0 + py * W).toFixed(1), r: 1.8, 'class': inside(px, py) ? 'f-okdot' : 'f-baddot', 'fill-opacity': 0.75 })); }
    g.push(c.el('polygon', { points: head.map(function (p) { return (x0 + p[0] * W).toFixed(1) + ',' + (y0 + p[1] * W).toFixed(1); }).join(' '), fill: 'none', 'class': 's-amb', 'stroke-width': 2.5 }));
    // the network: 2 -> 64 -> 64 -> 1
    var cols = [[40, 2], [110, 64], [180, 64], [250, 1]];
    cols.forEach(function (cl, i) {
      if (cl[1] > 2) { g.push(c.R(cl[0] - 6, 50, 12, 180, 'k-learn', { rx: 6 })); }
      else for (var j = 0; j < cl[1]; j++) g.push(c.C(cl[0], cl[1] === 1 ? 140 : 110 + j * 60, 8, 'k-blue'));
      g.push(T(cl[0], 252, String(cl[1]), { s: 11, b: 1 }));
      if (i) g.push(c.A(cols[i - 1][0] + 8, 140, cl[0] - 8, 140, { noHead: 1, c: 's-strong' }));
    });
    g.push(T(145, 22, l('net'), { s: 11, c: 't-sec', w: 260 }), T(x0 + W / 2, y0 + W + 22, l('pts'), { s: 11, c: 't-sec', w: 300 }));
    g.push(T(560, 110, c.d2(99.5, 1) + '%', { a: 'start', s: 22, b: 1, c: 't-ok' }), T(560, 130, l('right'), { a: 'start', s: 11, c: 't-sec', w: 140 }),
      T(560, 172, l('wrong'), { a: 'start', s: 12, b: 1, c: 't-neg', w: 140 }), T(560, 200, l('stepTxt'), { a: 'start', s: 11, c: 't-sec', w: 140 }));
    return c.svg(710, 296, g);
  };

  F.cnnPipe = function (c) {
    var T = c.T, l = c.l, g = [], nf = c.nf;
    function stack(x, y, w, h, n, cls) { var o = []; for (var k = n - 1; k >= 0; k--) o.push(c.R(x + k * 3, y - k * 3, w, h, cls, { rx: 2, sw: 1 })); return o; }
    // the step strip, as on screen
    var chips = [[l('conv'), 'learn', 62], ['ReLU', 'op', 52], [l('pool'), 'op', 52], ['×5', 'amb', 40], [l('flat'), 'op', 70], [l('fc'), 'learn', 120], [l('label'), 'data', 60]];
    var x = 16;
    chips.forEach(function (ch, i) {
      g.push(c.B(x, 14, ch[2], 24, ch[1], ch[0], null, { s: 11, rx: 12 }));
      if (i < chips.length - 1) g.push(c.A(x + ch[2] + 2, 26, x + ch[2] + 14, 26));
      x += ch[2] + 16;
    });
    g.push(c.el('path', { d: 'M16 44 L16 48 L196 48 L196 44', fill: 'none', 'class': 's-strong' }), T(106, 62, l('block'), { s: 10, c: 't-sec', w: 180 }));
    // what each step makes
    var y = 120;
    function cell(cx, top, lab1, lab2) { g.push(T(cx, top, lab1, { s: 10, b: 1, w: 92 }), T(cx, top + 13, lab2, { s: 9.5, c: 't-mute', mono: 1, w: 92 })); }
    g.push(c.R(16, 92, 56, 56, 'k-data', { rx: 3 }), T(44, 82, l('conv'), { s: 10, c: 't-teal', w: 60 }), cell(44, 166, '', '256 × 256'));
    g.push(c.A(74, y, 86, y), c.R(88, 92, 56, 56, 'k-data', { rx: 3 }), T(116, 82, 'ReLU', { s: 10, c: 't-pink' }), cell(116, 166, '', '256 × 256'));
    g.push(c.A(146, y, 158, y), c.R(160, 106, 28, 28, 'k-data', { rx: 3 }), T(174, 96, l('pool'), { s: 10, c: 't-pink', w: 50 }), cell(174, 166, '', '128 × 128'));
    var M = [[16, 128, 44], [32, 64, 36], [64, 32, 28], [128, 16, 22], [256, 8, 16]], mx = 206;
    M.forEach(function (m, i) {
      g.push(c.A(mx - 16, y, mx - 4, y), stack(mx, y - m[2] / 2 + 6, m[2], m[2], 4, i === 4 ? 'k-amb' : 'k-blue'));
      cell(mx + m[2] / 2 + 4, 166, l('maps').replace('{n}', m[0]), m[1] + ' × ' + m[1]);
      mx += m[2] + 40;
    });
    g.push(c.A(mx - 16, y, mx - 4, y), c.R(mx, 76, 12, 90, 'k-data', { rx: 3 }), T(mx + 6, 182, nf(16384), { s: 10, b: 1 }), T(mx + 6, 198, l('list'), { s: 10, c: 't-sec', w: 80 }));
    var fx = mx + 30;
    g.push(c.P('M' + (mx + 12) + ' 80 L' + (fx + 8) + ' 100 M' + (mx + 12) + ' 162 L' + (fx + 8) + ' 140', { noHead: 1, c: 's-strong' }));
    g.push(c.B(fx + 8, 88, 60, 64, 'learn', null), T(fx + 38, 80, l('fc'), { s: 10, c: 't-teal', w: 110 }), T(fx + 38, 168, l('labels').replace('{n}', nf(1000)), { s: 10, c: 't-sec', w: 110 }));
    g.push(c.A(fx + 70, y, fx + 88, y, { c: 's-amb', sw: 2 }), c.B(fx + 90, 98, 72, 44, 'amb', 'tabby', c.d2(0.63), { s: 13, ss: 11 }));
    return c.svg(fx + 172, 206, g);
  };

  F.hier = function (c) {
    var T = c.T, l = c.l, g = [], labs = ['edges', 'textures', 'parts', 'cat'], sz = ['56 × 56', '28 × 28', '14 × 14', '7 × 7'];
    labs.forEach(function (k, i) {
      var x = 20 + i * 158, w = 120;
      g.push(c.R(x, 20, w, 90, i === 2 ? 'k-amb' : 'k-data', { rx: 8 }));
      if (i === 0) for (var a = 0; a < 5; a++) g.push(c.el('line', { x1: x + 15 + a * 22, y1: 35, x2: x + 25 + a * 22, y2: 95, 'class': 's-ink', 'stroke-width': 2 }));
      if (i === 1) for (var b = 0; b < 30; b++) { var xx = x + 12 + (b % 10) * 10, yy = 34 + Math.floor(b / 10) * 22; g.push(c.P('M' + xx + ' ' + yy + ' q4 8 0 16', { noHead: 1, c: 's-ink', sw: 1.4 })); }
      if (i === 2) { g.push(c.el('ellipse', { cx: x + 38, cy: 65, rx: 16, ry: 10, 'class': 'f-ink' }), c.el('circle', { cx: x + 38, cy: 65, r: 5, 'class': 'f-c2' }), c.el('path', { d: 'M' + (x + 70) + ' 90 L' + (x + 88) + ' 36 L' + (x + 106) + ' 90 Z', 'class': 'f-c2' })); }
      if (i === 3) { var cx = x + 60; g.push(c.el('path', { d: 'M' + (cx - 30) + ' 60 L' + (cx - 26) + ' 30 L' + (cx - 8) + ' 46 Z M' + (cx + 30) + ' 60 L' + (cx + 26) + ' 30 L' + (cx + 8) + ' 46 Z', 'class': 'f-c2' }), c.el('ellipse', { cx: cx, cy: 70, rx: 34, ry: 28, 'class': 'f-c2' }), c.el('circle', { cx: cx - 12, cy: 64, r: 3.5, 'class': 'f-ink' }), c.el('circle', { cx: cx + 12, cy: 64, r: 3.5, 'class': 'f-ink' })); }
      g.push(T(x + w / 2, 130, l(k), { s: 12, b: 1, w: 150, c: i === 2 ? 't-amb' : 't-ink' }), T(x + w / 2, 146, sz[i], { s: 10, mono: 1, c: 't-mute' }));
      if (i < 3) g.push(c.A(x + w + 6, 65, x + 152, 65));
    });
    g.push(T(320, 172, l('wider'), { s: 11, c: 't-sec', w: 600 }));
    return c.svg(640, 182, g);
  };

  F.resBlock = function (c) {
    var T = c.T, l = c.l, B = c.B, g = [];
    function block(x0, zero) {
      var cx = x0 + 90;
      g.push(T(cx, 262, 'x', { s: 15, b: 1, mono: 1 }), c.A(cx, 248, cx, 196), c.el('circle', { cx: cx, cy: 222, r: 3.5, 'class': 'f-sec' }));
      g.push(B(cx - 60, 166, 120, 28, zero ? 'off' : 'learn', zero ? '0' : l('wl'), null, { s: 11 }), T(cx + 6, 154, 'ReLU', { a: 'start', s: 10, c: 't-mute' }), c.A(cx, 164, cx, 140, { noHead: 1 }));
      g.push(B(cx - 60, 110, 120, 28, zero ? 'off' : 'learn', zero ? '0' : l('wl'), null, { s: 11 }), c.A(cx, 108, cx, 84));
      g.push(c.C(cx, 72, 11, 'k-op', '+', { s: 14 }), c.A(cx, 61, cx, 40));
      g.push(c.P('M' + cx + ' 222 C ' + (cx + 90) + ' 222, ' + (cx + 90) + ' 72, ' + (cx + 13) + ' 72', { c: zero ? 's-ok' : 's-ink', sw: 2, dash: zero, acc: 0 }), T(cx + 16, 244, l('skip'), { a: 'start', s: 11, c: zero ? 't-ok' : 't-sec', w: 170 }));
    }
    block(60, false); block(350, true);
    g.push(T(150, 30, 'F(x) + x', { s: 15, b: 1, mono: 1 }), T(440, 30, '0 + x = x ✓', { s: 15, b: 1, mono: 1, c: 't-ok' }));
    g.push(c.el('path', { d: 'M82 112 L76 112 L76 192 L82 192', fill: 'none', 'class': 's-amb', 'stroke-width': 2 }),
      T(68, 144, 'F(x)', { a: 'end', s: 13, b: 1, c: 't-amb', mono: 1 }), T(68, 160, l('edit'), { a: 'end', s: 10.5, c: 't-amb', w: 66 }), T(68, 174, l('resid'), { a: 'end', s: 10.5, c: 't-amb', w: 66 }));
    g.push(T(362, 154, 'F(x) = 0', { a: 'end', s: 12, mono: 1 }));
    g.push(T(340, 290, l('zero'), { s: 12, w: 620 }));
    return c.svg(660, 300, g);
  };

  F.tokens = function (c) {
    var T = c.T, l = c.l, g = [], W = ['The', 'cat', 'sat', 'on', 'the', 'mat', '.'], ID = [464, 3797, 3332, 319, 262, 2603, 13];
    g.push(T(20, 44, l('tokens'), { a: 'start', s: 11, c: 't-sec', w: 70 }), T(20, 84, l('ids'), { a: 'start', s: 11, c: 't-sec', w: 70 }));
    W.forEach(function (w, i) {
      var x = 120 + i * 72;
      g.push(c.B(x - 26, 26, 52, 28, i === 1 ? 'amb' : 'data', w, null, { s: 13 }), T(x, 88, String(ID[i]), { s: 13, mono: 1, b: i === 1, c: i === 1 ? 't-amb' : 't-ink' }));
    });
    var x0 = 60, x1 = 600; function X(v) { return x0 + v / 50256 * (x1 - x0); }
    g.push(c.el('line', { x1: x0, x2: x1, y1: 160, y2: 160, 'class': 's-strong', 'stroke-width': 2 }), c.el('line', { x1: x0, x2: x0, y1: 154, y2: 166, 'class': 's-strong' }), c.el('line', { x1: x1, x2: x1, y1: 154, y2: 166, 'class': 's-strong' }));
    g.push(T(x0 - 8, 164, '0', { a: 'end', s: 10, c: 't-mute' }), T(x1 + 4, 192, l('all'), { a: 'end', s: 10, c: 't-mute', w: 160 }), T(x1 + 8, 166, c.nf(50256), { a: 'start', s: 10, c: 't-mute' }));
    [[1097, 'car', 182, 't-sec'], [3797, 'cat', 144, 't-amb'], [42143, 'kitten', 144, 't-sec']].forEach(function (p) {
      g.push(c.el('circle', { cx: X(p[0]), cy: 160, r: 4.5, 'class': p[1] === 'cat' ? 'f-c2' : 'f-sec' }), T(X(p[0]) + (p[1] === 'car' ? -4 : 0), p[2], p[1] + ' ' + p[0], { s: 11, a: p[1] === 'car' ? 'start' : 'middle', c: p[3], b: p[1] === 'cat' }));
    });
    g.push(c.P('M192 96 L' + X(3797) + ' 132', { noHead: 1, c: 's-amb', dash: 1 }));
    g.push(T(330, 216, l('note'), { s: 13, c: 't-neg', w: 560 }));
    return c.svg(680, 230, g);
  };

  F.embMap = function (c) {
    var T = c.T, l = c.l, d = c.d2, g = [];
    var rows = [['!', '−0.11 −0.04 0.03 0.13'], ['"', '0.04 −0.05 0.05 −0.10'], ['#', '−0.13 0.05 0.18 −0.09'], ['⋮', ''], ['rief', '−0.12 −0.16 −0.09 0.22'], ['cat', '0.01 0.04 0.16 −0.22'], ['esc', '0.01 −0.09 0.13 −0.20'], ['⋮', ''], ['gazed', '0.19 0.02 0.05 −0.01'], ['<|endoftext|>', '0.05 −0.03 0.05 −0.04']];
    g.push(c.R(20, 34, 250, 214, 'k-data', { rx: 6 }), T(145, 24, l('per'), { s: 11, b: 1, w: 240 }));
    rows.forEach(function (r, i) {
      var y = 54 + i * 20, cat = r[0] === 'cat';
      if (cat) g.push(c.R(24, y - 14, 242, 20, 'k-amb', { rx: 4 }));
      var nums = r[1].replace(/\./g, c.ui.dec || '.');
      g.push(T(110, y, r[0], { a: 'end', s: 11, b: cat, c: cat ? 't-ink' : 't-sec', w: 90, mono: 1 }), T(118, y, nums ? nums + ' …' : '', { a: 'start', s: 10.5, mono: 1, b: cat, c: cat ? 't-ink' : 't-sec', w: 145 }));
    });
    g.push(T(145, 266, l('rows'), { s: 10.5, c: 't-sec', w: 260 }));
    // the 2-D map of twelve rows (layout follows the video's map)
    var P = { rug: [560, 58], mat: [598, 78], car: [560, 118], truck: [578, 134], man: [568, 166], woman: [570, 180], king: [566, 214], queen: [568, 228], cat: [420, 168], dog: [444, 148], cats: [398, 182], kitten: [410, 200] };
    g.push(T(470, 24, l('map'), { s: 11, b: 1, w: 300 }));
    g.push(c.el('circle', { cx: 420, cy: 176, r: 46, 'class': 'f-c2', 'fill-opacity': 0.16 }), c.el('circle', { cx: 420, cy: 176, r: 46, fill: 'none', 'class': 's-amb', 'stroke-dasharray': '4 3' }));
    g.push(c.P('M282 154 C 330 150, 380 160, 414 168', { noHead: 1, c: 's-amb', dash: 1 }));
    g.push(c.el('line', { x1: P.cat[0], y1: P.cat[1], x2: P.mat[0], y2: P.mat[1], 'class': 's-strong', 'stroke-dasharray': '3 3' }));
    g.push(c.el('line', { x1: P.cat[0], y1: P.cat[1], x2: P.dog[0], y2: P.dog[1], 'class': 's-amb', 'stroke-width': 2 }));
    Object.keys(P).forEach(function (k) {
      var p = P[k], near = ['cat', 'dog', 'cats', 'kitten'].indexOf(k) >= 0, left = k === 'cats' || k === 'kitten' || k === 'mat';
      g.push(c.el('circle', { cx: p[0], cy: p[1], r: k === 'cat' ? 5 : 3.5, 'class': near ? 'f-c2' : 'f-sec' }), T(p[0] + (left ? -7 : 7), p[1] + 4, k === 'dog' ? 'dog ' + d(0.55) : k === 'mat' ? 'mat ' + d(0.26) : k, { a: left ? 'end' : 'start', s: 11, b: k === 'cat', c: near ? 't-amb' : 't-ink' }));
    });
    g.push(T(420, 238, l('near'), { s: 10.5, c: 't-amb', w: 130 }), T(470, 266, l('sim'), { s: 10.5, c: 't-sec', w: 300 }));
    return c.svg(640, 278, g);
  };

  F.kingQueen = function (c) {
    var T = c.T, l = c.l, d = c.d2, g = [];
    g.push(c.R(60, 30, 300, 220, 'k-data', { rx: 8 }), T(60, 20, l('slice'), { a: 'start', s: 11, c: 't-sec', w: 300 }));
    var K = [110, 60], M = [110, 220], Wn = [300, 220], S = [300, 60], Q = [250, 104];
    g.push(c.A(M[0] + 6, M[1], Wn[0] - 8, Wn[1], { c: 's-vio', sw: 2 }), T(205, 240, l('mf'), { s: 11, c: 't-vio', b: 1, w: 160 }));
    g.push(c.A(K[0] + 6, K[1], S[0] - 8, S[1], { c: 's-vio', sw: 2, dash: 1 }));
    g.push(cross(c, S[0], S[1], 6, 's-amb'), T(S[0] + 12, S[1] + 4, l('sum'), { a: 'start', s: 12, b: 1, c: 't-amb', w: 220 }));
    g.push(c.P('M' + S[0] + ' ' + S[1] + ' L' + (Q[0] + 6) + ' ' + (Q[1] - 6), { noHead: 1, c: 's-amb', dash: 1 }), c.el('circle', { cx: Q[0], cy: Q[1], r: 8, fill: 'none', 'class': 's-amb', 'stroke-width': 2 }), c.el('circle', { cx: Q[0], cy: Q[1], r: 3, 'class': 'f-ink' }));
    [[K, 'king', 'end'], [M, 'man', 'end'], [Wn, 'woman', 'start'], [Q, 'queen', 'end']].forEach(function (p) {
      g.push(c.el('circle', { cx: p[0][0], cy: p[0][1], r: 4, 'class': 'f-ink' }), T(p[0][0] + (p[2] === 'end' ? -10 : 10), p[0][1] + 4, p[1], { a: p[2], s: 13 }));
    });
    g.push(T(380, 150, l('q'), { a: 'start', s: 13, b: 1, w: 250 }), T(380, 172, 'queen ' + d(0.71), { a: 'start', s: 13, mono: 1, c: 't-amb', b: 1 }), T(380, 240, l('sketch'), { a: 'start', s: 10.5, c: 't-sec', w: 250 }));
    return c.svg(640, 262, g);
  };

  F.rnnUnroll = function (c) {
    var T = c.T, l = c.l, g = [], W = ['The', 'cat', 'sat', 'on', 'the', 'mat', '.'], NX = ['cat', 'sat', 'on', 'the', 'mat', '.', '…'], R = rng(3);
    W.forEach(function (w, i) {
      var x = 110 + i * 82;
      g.push(c.A(x + 32, 236, x + 32, 214), T(x + 32, 252, w, { s: 13, b: i === 1 }));
      g.push(c.B(x + 8, 184, 48, 28, 'learn', 'RNN', null, { s: 10.5 }));
      if (i) g.push(c.A(x - 26, 198, x + 6, 198));
      for (var k = 0; k < 10; k++) g.push(c.R(x + 25, 76 + k * 10, 14, 10, R() > 0.5 ? 'f-vio' : 'f-c2', { op: 0.35 + 0.6 * R() }));
      g.push(c.A(x + 32, 182, x + 32, 178, { noHead: 1 }), c.A(x + 32, 76, x + 32, 58));
      g.push(c.B(x + 6, 30, 52, 26, i === 4 ? 'amb' : 'data', NX[i], null, { s: 11.5 }));
    });
    g.push(T(100, 44, l('out'), { a: 'end', s: 10.5, c: 't-teal', w: 90 }), T(100, 120, l('mem'), { a: 'end', s: 10.5, c: 't-sec', w: 90 }), T(100, 202, l('same'), { a: 'end', s: 10.5, c: 't-sec', w: 90 }));
    g.push(T(110, 18, l('pred'), { a: 'start', s: 11, c: 't-sec', w: 560 }));
    g.push(T(400, 286, 'h ← tanh(x W + h U + b)', { s: 14, mono: 1, c: 't-blue', b: 1 }));
    return c.svg(700, 298, g);
  };

  // gradient sizes the video measured (word 50, 40, 20, 1); in-between bars are interpolated on the log scale
  var RNN_G = { 50: 2, 40: 1e-3, 20: 7e-9, 1: 8e-14 }, ATT_G = { 50: 1, 40: 5e-2, 20: 3e-2, 1: 8e-2 };
  function logInterp(K, n) { var ks = Object.keys(K).map(Number).sort(function (a, b) { return a - b; }); for (var i = 0; i < ks.length - 1; i++) if (n >= ks[i] && n <= ks[i + 1]) { var t = (n - ks[i]) / (ks[i + 1] - ks[i]); return Math.pow(10, Math.log10(K[ks[i]]) * (1 - t) + Math.log10(K[ks[i + 1]]) * t); } return K[ks[ks.length - 1]]; }
  F.rnnGrad = function (c) {
    var T = c.T, l = c.l, g = [], x0 = 110, x1 = 620, yb = 236, yt = 50;
    function Y(v) { return yb - (Math.log10(v) + 14) / 14.5 * (yb - yt); }
    [[0, l('t0')], [-3, l('t3')], [-6, l('t6')], [-9, l('t9')], [-12, l('t12')]].forEach(function (t) {
      g.push(c.el('line', { x1: x0, x2: x1, y1: Y(Math.pow(10, t[0])), y2: Y(Math.pow(10, t[0])), 'class': 's-subtle' }), T(x0 - 6, Y(Math.pow(10, t[0])) + 4, t[1], { a: 'end', s: 10, c: 't-mute', w: 96 }));
    });
    var bw = (x1 - x0) / 50;
    for (var n = 1; n <= 50; n++) {
      var v = logInterp(RNN_G, n), x = x0 + (n - 1) * bw;
      g.push(c.R(x + 1, Y(v), bw - 2, yb - Y(v), 'f-neg', { op: 0.25 + 0.7 * n / 50, rx: 1 }));
      if (n === 1 || n % 10 === 0) g.push(T(x + bw / 2, yb + 14, String(n), { s: 10, c: 't-mute' }));
    }
    g.push(T(x0 - 6, yb + 14, l('word'), { a: 'end', s: 10, c: 't-mute', w: 60 }), T(x0 - 6, 30, l('gl'), { a: 'end', s: 10, c: 't-mute', w: 90 }));
    g.push(T(x0 + 10, 70, l('title'), { a: 'start', s: 15, b: 1, c: 't-neg', w: 300 }));
    g.push(T(x1, Y(2) - 6, '2', { a: 'end', s: 12, b: 1 }));
    g.push(T(x0 + 39.5 * bw, Y(1e-3) - 12, l('v40'), { a: 'end', s: 11, w: 160 }), T(x0 + 19.5 * bw, Y(7e-9) - 12, l('v20'), { a: 'end', s: 11, w: 160 }));
    g.push(c.R(x0, 92, 150, 22, 'k-data', { rx: 4 }), T(x0 + 75, 107, l('v1'), { s: 10.5, c: 't-neg', w: 144 }), c.A(x0 + 8, 114, x0 + bw / 2, Y(8e-14) - 4, { noHead: 1, c: 's-neg' }));
    g.push(T(x1, yb + 34, l('chain'), { a: 'end', s: 11, c: 't-amb', w: 480 }));
    return c.svg(640, 282, g);
  };

  F.attGrad = function (c) {
    var T = c.T, l = c.l, g = [], x0 = 110, x1 = 560;
    function X(v) { return x0 + (Math.log10(v) + 14) / 14.5 * (x1 - x0); }
    function sci(v) { var e = Math.floor(Math.log10(v) + 1e-9), m = Math.round(v / Math.pow(10, e)); return m + 'e' + (e < 0 ? '−' : '+') + (Math.abs(e) < 10 ? '0' : '') + Math.abs(e); }
    g.push(T(x0, 22, l('title'), { a: 'start', s: 12, b: 1, w: 260 }), c.R(380, 12, 12, 12, 'f-neg', { rx: 2 }), T(398, 22, 'RNN', { a: 'start', s: 11 }), c.R(450, 12, 12, 12, 'f-okdot', { rx: 2 }), T(468, 22, l('att'), { a: 'start', s: 11, w: 120 }));
    [50, 40, 20, 1].forEach(function (n, i) {
      var y = 42 + i * 46;
      g.push(T(x0 - 10, y + 18, l('word').replace('{n}', n), { a: 'end', s: 11.5, b: 1, w: 90 }));
      g.push(c.R(x0, y, X(ATT_G[n]) - x0, 14, 'f-okdot', { rx: 2 }), T(X(ATT_G[n]) + 6, y + 11, sci(ATT_G[n]), { a: 'start', s: 10.5, mono: 1 }));
      g.push(c.R(x0, y + 17, Math.max(3, X(RNN_G[n]) - x0), 14, 'f-neg', { rx: 2 }), T(Math.max(x0 + 3, X(RNN_G[n])) + 6, y + 28, sci(RNN_G[n]), { a: 'start', s: 10.5, mono: 1, c: 't-neg' }));
    });
    [[-12, l('t12')], [-6, l('t6')], [0, '1']].forEach(function (t) { g.push(T(X(Math.pow(10, t[0])), 236, t[1], { s: 10, c: 't-mute', w: 90 }), c.el('line', { x1: X(Math.pow(10, t[0])), x2: X(Math.pow(10, t[0])), y1: 36, y2: 222, 'class': 's-subtle' })); });
    g.push(T(x0 - 10, 236, l('axis'), { a: 'end', s: 10, c: 't-mute', w: 90 }));
    g.push(T(x0, 262, l('note'), { a: 'start', s: 11, c: 't-amb', w: 520 }));
    var svg = c.svg(690, 272, g);
    return svg;
  };

  F.attAlign = function (c) {
    var T = c.T, l = c.l, d = c.d2, g = [];
    var EN = ['The', 'cat', 'sat', 'on', 'the', 'mat', '.', 'end'], FR = ['Le', 'chat', 'était', 'assis', 'sur', 'le', 'tapis', '.', 'end'];
    var TAPIS = [0, 0, 0, 0.01, 0.02, 0.75, 0.02, 0.20];
    // sketched rows (only chat→cat 0.70, assis→sat 0.48 and the tapis row are the video's numbers)
    var S = [[0.6, 0.1, 0.05, 0, 0, 0, 0, 0.25], [0.05, 0.70, 0.05, 0, 0, 0, 0, 0.2], [0.05, 0.25, 0.4, 0.05, 0, 0, 0, 0.25], [0, 0.1, 0.48, 0.1, 0, 0, 0, 0.3],
      [0, 0, 0.05, 0.55, 0.1, 0.05, 0, 0.25], [0, 0, 0, 0.1, 0.5, 0.1, 0, 0.3], TAPIS, [0, 0, 0, 0, 0, 0.1, 0.6, 0.3], [0, 0, 0, 0, 0, 0, 0.2, 0.8]];
    var gx = 92, gy = 70, cs = 26;
    g.push(T(gx + 4 * cs, 18, l('en'), { s: 11, c: 't-blue', w: 260 }));
    EN.forEach(function (w, j) { g.push(T(gx + j * cs + cs / 2, 38, w, { s: 11, b: 1, c: w === 'end' ? 't-mute' : 't-ink' }), c.R(gx + j * cs + 5, 44, cs - 10, 12, 'f-accent', { op: 0.55, rx: 2 })); });
    g.push(T(gx - 8, 54, l('mem'), { a: 'end', s: 10, c: 't-blue', w: 80 }));
    FR.forEach(function (w, i) {
      g.push(T(gx - 8, gy + i * cs + cs / 2 + 4, w, { a: 'end', s: 11.5, b: 1, c: i === 6 ? 't-amb' : 't-vio' }));
      S[i].forEach(function (v, j) {
        g.push(c.R(gx + j * cs + 1, gy + i * cs + 1, cs - 2, cs - 2, 'f-c2', { op: 0.08 + 0.92 * v, rx: 2 }));
      });
    });
    [[1, 1, 0.70], [3, 2, 0.48], [6, 5, 0.75]].forEach(function (p) { g.push(T(gx + p[1] * cs + cs / 2, gy + p[0] * cs + cs / 2 + 4, d(p[2]), { s: 9.5, b: 1, c: 't-darkink' })); });
    g.push(c.R(gx - 2, gy + 6 * cs - 2, 8 * cs + 4, cs + 4, null, { rx: 4, fill: 'none', stroke: 'currentColor', sw: 1.5 }));
    // the tapis row as bars
    var bx = 420;
    g.push(T(bx, 62, l('looks'), { a: 'start', s: 12, b: 1, w: 200 }));
    EN.forEach(function (w, j) {
      var y = 76 + j * 24;
      g.push(T(bx + 40, y + 12, w, { a: 'end', s: 11, c: 't-sec' }), c.R(bx + 48, y + 2, 150, 14, 'k-data', { rx: 2 }), c.R(bx + 48, y + 2, Math.max(1, 150 * TAPIS[j]), 14, 'f-c2', { rx: 2 }), T(bx + 204, y + 13, d(TAPIS[j]), { a: 'start', s: 10.5, mono: 1, b: TAPIS[j] > 0.5 }));
    });
    g.push(T(gx, gy + 9 * cs + 22, l('note'), { a: 'start', s: 10.5, c: 't-sec', w: 540 }));
    return c.svg(660, gy + 9 * cs + 32, g);
  };

  var SENT = ['The', 'cat', 'sat', 'on', 'the', 'mat', 'because', 'it', 'was', 'tired', '.'], QW = [0.06, 0.84, 0.02, 0.01, 0.01, 0.04, 0.01, 0.02];
  function sentX(i, step, x0, extra) { var x = x0, e = extra === undefined ? 18 : extra; for (var k = 0; k < i; k++) x += step + ((SENT[k].length > 4 ? 1 : 0) + (SENT[k + 1].length > 4 ? 1 : 0)) * e / 2; return x; }
  F.qkv = function (c) {
    var T = c.T, l = c.l, B = c.B, d = c.d2, g = [], x0 = 130, st = 58;
    var xs = SENT.map(function (w, i) { return sentX(i, st, x0); }), it = 7;
    SENT.forEach(function (w, i) {
      var x = xs[i], wd = w.length > 4 ? 64 : 46;
      if (i < it) g.push(c.P('M' + xs[it] + ' 118 Q ' + ((xs[it] + x) / 2) + ' ' + (118 - 20 - (it - i) * 9) + ' ' + x + ' 118', { noHead: 1, c: 's-amb', sw: 1 + QW[i] * 9, op: 0.3 + QW[i] }));
      g.push(B(x - wd / 2, 120, wd, 26, i === it || i === 1 ? 'amb' : 'data', w, null, { s: 12 }));
      if (i <= 9) {
        g.push(c.R(x - 15, 156, 30, 12, i === it ? 'k-amb' : 'k-off', { rx: 2 }), c.R(x - 15, 174, 30, 12, i === 1 ? 'k-learn' : 'k-off', { rx: 2 }), c.R(x - 15, 192, 30, 12, i === 1 ? 'k-vio' : 'k-off', { rx: 2 }));
      }
      if (i < it + 1) g.push(T(x, 226, d(QW[i]), { s: i === 1 ? 13 : 11, b: i === 1, c: i === 1 ? 't-amb' : 't-ink', mono: 1 }));
    });
    g.push(T(x0 - 50, 166, l('query'), { a: 'end', s: 11, c: 't-amb', w: 70 }), T(x0 - 50, 184, l('key'), { a: 'end', s: 11, c: 't-teal', w: 70 }), T(x0 - 50, 202, l('value'), { a: 'end', s: 11, c: 't-vio', w: 70 }), T(x0 - 50, 226, l('wt'), { a: 'end', s: 10, c: 't-sec', w: 76 }));
    g.push(T(xs[8] - 10, 226, l('all'), { a: 'start', s: 11, w: 160 }));
    g.push(T(20, 22, l('query') + ': ' + l('qTxt'), { a: 'start', s: 10.5, c: 't-amb', w: 400 }), T(20, 38, l('key') + ': ' + l('kTxt'), { a: 'start', s: 10.5, c: 't-teal', w: 400 }), T(20, 54, l('value') + ': ' + l('vTxt'), { a: 'start', s: 10.5, c: 't-vio', w: 400 }));
    g.push(c.R(470, 14, 320, 44, 'k-vio', { rx: 8 }), T(630, 32, l('mix'), { s: 11, b: 1, c: 't-vio', w: 300 }), T(630, 50, d(0.84) + ' cat + ' + d(0.06) + ' The + ' + d(0.04) + ' mat + ' + l('rest'), { s: 11, mono: 1, w: 310 }));
    return c.svg(800, 240, g);
  };

  F.heads = function (c) {
    var T = c.T, l = c.l, d = c.d2, g = [], x0 = 110, st = 46;
    var xs = SENT.map(function (w, i) { return sentX(i, st, x0, 14); });
    var H = [[3, 1, 0.84, l('h1')], [11, 6, 1.00, l('h2')], [4, 0, 0.81, l('h3')]];
    g.push(T(630, 18, l('block'), { a: 'end', s: 11, c: 't-sec', w: 200 }));
    H.forEach(function (h, k) {
      var y = 70 + k * 78;
      g.push(T(20, y + 4, l('head').replace('{n}', h[0]), { a: 'start', s: 12, b: 1, c: 't-amb', w: 80 }));
      SENT.forEach(function (w, i) {
        var wd = w.length > 4 ? 52 : 38, on = i === h[1] || i === 7;
        g.push(c.B(xs[i] - wd / 2, y - 10, wd, 22, on ? 'amb' : 'data', w, null, { s: 10.5 }));
        if (i < 7 && i !== h[1]) g.push(c.P('M' + xs[7] + ' ' + (y - 11) + ' Q ' + ((xs[7] + xs[i]) / 2) + ' ' + (y - 22 - (7 - i) * 3) + ' ' + xs[i] + ' ' + (y - 11), { noHead: 1, c: 's-strong', sw: 1, op: 0.6 }));
      });
      var tx = xs[h[1]];
      g.push(c.P('M' + xs[7] + ' ' + (y - 11) + ' Q ' + ((xs[7] + tx) / 2) + ' ' + (y - 34 - (7 - h[1]) * 4) + ' ' + tx + ' ' + (y - 11), { noHead: 1, c: 's-amb', sw: 4 }));
      g.push(T(tx, y + 26, d(h[2]), { s: 11, b: 1, c: 't-amb' }), T(630, y + 30, h[3], { a: 'end', s: 11, c: 't-sec', w: 220 }));
    });
    g.push(T(20, 288, l('concat'), { a: 'start', s: 11, c: 't-sec', w: 600 }));
    return c.svg(640, 298, g);
  };

  F.tfTower = function (c) {
    var T = c.T, l = c.l, B = c.B, g = [], cx = 250, W = ['The', 'cat', 'sat', 'on', 'the', 'mat', '.'];
    W.forEach(function (w, i) { var x = cx - 3 * 44 + i * 44; g.push(c.B(x - 19, 352, 38, 20, 'data', w, null, { s: 10 }), c.A(x, 350, x, 334)); });
    g.push(B(cx - 100, 306, 200, 26, 'learn', l('emb'), null, { s: 11 }), c.A(cx, 306, cx, 292));
    g.push(c.C(cx, 280, 10, 'k-op', '+', { s: 13 }), c.C(cx - 96, 280, 12, 'k-op', '∿', { s: 12 }), c.A(cx - 84, 280, cx - 12, 280), T(cx - 114, 284, l('pos'), { a: 'end', s: 10, c: 't-pink', w: 110 }));
    g.push(c.R(cx - 130, 64, 260, 206, 'k-data', { rx: 10 }), c.R(cx - 124, 70, 260, 206, null, { rx: 10, fill: 'none', stroke: 'currentColor', sw: 0.6 }));
    g.push(c.A(cx, 270, cx, 248), B(cx - 96, 222, 192, 26, 'learn', l('mha'), null, { s: 11 }), c.A(cx, 222, cx, 206), c.C(cx, 196, 9, 'k-op', '+', { s: 12 }));
    g.push(B(cx - 46, 168, 92, 18, 'data', l('norm'), null, { s: 10 }), c.A(cx, 187, cx, 186, { noHead: 1 }));
    g.push(c.A(cx, 168, cx, 152), B(cx - 96, 126, 192, 26, 'learn', l('ffn'), null, { s: 11 }), c.A(cx, 126, cx, 110), c.C(cx, 100, 9, 'k-op', '+', { s: 12 }));
    g.push(B(cx - 46, 72, 92, 18, 'data', l('norm'), null, { s: 10 }));
    g.push(c.P('M' + cx + ' 262 L' + (cx - 116) + ' 262 L' + (cx - 116) + ' 196 L' + (cx - 10) + ' 196', { c: 's-ok', sw: 1.8 }), T(cx - 120, 236, l('skip'), { a: 'end', s: 10, c: 't-ok', w: 60 }));
    g.push(c.P('M' + cx + ' 162 L' + (cx - 116) + ' 162 L' + (cx - 116) + ' 100 L' + (cx - 10) + ' 100', { c: 's-ok', sw: 1.8 }), T(cx - 120, 136, l('skip'), { a: 'end', s: 10, c: 't-ok', w: 60 }));
    g.push(T(cx + 150, 172, '× N', { a: 'start', s: 15, b: 1 }));
    g.push(c.A(cx, 72, cx, 52), B(cx - 60, 26, 120, 24, 'amb', l('lin'), null, { s: 11 }), c.A(cx, 26, cx, 18, { noHead: 1 }), B(cx - 40, 0, 80, 18, 'op', 'softmax', null, { s: 10 }));
    g.push(T(cx + 70, 12, l('out'), { a: 'start', s: 11, c: 't-sec', w: 230 }));
    return c.svg(560, 378, g);
  };


  F.threeWays = function (c) {
    var T = c.T, l = c.l, B = c.B, g = [];
    function col(x, title, sub, hi) { g.push(T(x, 22, title, { s: 15, b: 1, c: hi ? 't-amb' : 't-ink', w: 190 }), T(x, 40, sub, { s: 10.5, c: 't-sec', w: 190 })); }
    function stack(x, y, w, name, items) {
      g.push(c.R(x - w / 2, y, w, 24 + items.length * 26, 'k-data', { rx: 8 }), T(x, y + 16, name, { s: 11, b: 1, w: w - 8 }));
      items.forEach(function (it, i) { g.push(B(x - w / 2 + 6, y + 22 + i * 26, w - 12, 20, it[1] || 'learn', it[0], null, { s: 9.5 })); });
    }
    function words(x, y, W, hiK) {
      W.forEach(function (w, i) { var wd = Math.max(24, w.length * 6 + 10); g.push(c.B(x, y, wd, 22, i === hiK ? 'amb' : 'data', w, null, { s: 9 })); x += wd + 3; });
    }
    col(110, 'Transformer', l('tfSub')); col(330, 'BERT', l('bertSub')); col(550, 'GPT', l('gptSub'), true);
    stack(60, 96, 96, l('enc'), [[l('ffn')], [l('self')]]); stack(162, 70, 100, l('dec'), [[l('ffn')], [l('cross'), 'amb'], [l('self')]]);
    g.push(c.A(108, 144, 114, 128, { c: 's-amb', sw: 2 }));
    stack(330, 96, 140, l('enc'), [[l('ffn')], [l('self'), 'amb']]);
    stack(550, 70, 140, l('dec'), [[l('ffn')], [l('cross'), 'off'], [l('self'), 'amb']]);
    g.push(c.el('line', { x1: 492, y1: 128, x2: 608, y2: 112, 'class': 's-neg', 'stroke-width': 2 }));
    g.push(T(110, 200, l('crossTxt'), { s: 10.5, c: 't-amb', w: 205 }), T(330, 200, l('bothTxt'), { s: 10.5, c: 't-amb', w: 200 }), T(550, 200, l('backTxt'), { s: 10.5, c: 't-amb', w: 200 }));
    g.push(B(30, 230, 70, 22, 'data', 'English', null, { s: 10 }), c.A(102, 241, 118, 241), B(120, 230, 70, 22, 'data', 'French', null, { s: 10 }));
    words(234, 230, ['The', '[MASK]', 'sat', 'on', 'the', 'mat'], 1);
    words(466, 230, ['The', 'cat', 'sat', 'on', 'the', '?'], 5);
    g.push(T(330, 270, l('gameB'), { s: 10.5, c: 't-sec', w: 200 }), T(550, 270, l('gameG'), { s: 10.5, c: 't-sec', w: 200 }));
    g.push(T(110, 296, l('transl'), { s: 12, b: 1, w: 200 }), T(330, 296, l('under'), { s: 12, b: 1, w: 200 }), T(550, 296, l('write'), { s: 12, b: 1, c: 't-amb', w: 200 }));
    g.push(T(330, 314, l('uses'), { s: 10, c: 't-sec', w: 210 }));
    g.push(c.el('line', { x1: 220, x2: 220, y1: 10, y2: 316, 'class': 's-border' }), c.el('line', { x1: 440, x2: 440, y1: 10, y2: 316, 'class': 's-border' }));
    return c.svg(670, 324, g);
  };


  F.bertMask = function (c) {
    var T = c.T, l = c.l, d = c.d2, g = [];
    function sent(y, words, gap) {
      var xs = []; var x = 40;
      words.forEach(function (w, i) { var wd = Math.max(34, w.length * 8 + 14); xs.push(x + wd / 2); g.push(c.B(x, y, wd, 24, i === gap ? 'amb' : (i === words.length - 2 ? 'amb' : 'data'), w, null, { s: 11.5 })); x += wd + 6; });
      return xs;
    }
    var W1 = ['The', 'cat?', 'sat', 'on', 'the', 'mat', 'and', 'purred', '.'];
    var xs = sent(90, W1, 1), st = [0.35, 0, 0.3, 0.15, 0.2, 0.35, 0.3, 1, 0.2];
    W1.forEach(function (w, i) { if (i !== 1) g.push(c.P('M' + xs[i] + ' 88 Q ' + ((xs[i] + xs[1]) / 2) + ' ' + (88 - 14 - Math.abs(i - 1) * 7) + ' ' + xs[1] + ' 88', { noHead: 1, c: 's-amb', sw: 1 + st[i] * 4, op: 0.3 + st[i] * 0.7 })); });
    function bars(x, y, A) { A.forEach(function (a, i) { g.push(T(x - 6, y + 14 + i * 22, a[0], { a: 'end', s: 12 }), c.R(x, y + 3 + i * 22, 240 * a[1], 15, i ? 'f-accent' : 'f-c2', { rx: 2 }), T(x + 240 * a[1] + 6, y + 15 + i * 22, d(a[1]), { a: 'start', s: 12, mono: 1, b: !i })); }); }
    g.push(T(20, 22, l('top'), { a: 'start', s: 11, c: 't-sec', w: 600 }));
    g.push(T(40, 138, l('purred'), { a: 'start', s: 11, b: 1, w: 200 }), T(380, 138, l('barked'), { a: 'start', s: 11, b: 1, w: 200 }));
    bars(80, 144, [['cat', 0.35], ['dog', 0.17]]); bars(420, 144, [['dog', 0.55], ['cat', 0.06]]);
    g.push(T(20, 214, l('vocab'), { a: 'start', s: 10.5, c: 't-sec', w: 300 }), T(20, 234, l('both'), { a: 'start', s: 11, w: 620 }));
    return c.svg(660, 244, g);
  };

  F.bertHeads = function (c) {
    var T = c.T, l = c.l, d = c.d2, g = [];
    // left: sorting reviews
    g.push(T(20, 20, l('clsTitle'), { a: 'start', s: 13, b: 1, w: 280 }));
    var Wl = ['[CLS]', 'The', 'cat', 'hated', 'this', 'mat', '.'], x = 20;
    Wl.forEach(function (w, i) { var wd = w.length * 7 + 14; g.push(c.B(x, 236, wd, 22, i ? 'data' : 'amb', w, null, { s: 10 })); x += wd + 4; });
    g.push(T(36, 276, l('cls'), { s: 10, c: 't-amb', w: 80 }));
    g.push(c.R(20, 170, 280, 50, 'k-learn', { rx: 6 }), T(160, 200, l('blocks'), { s: 11, b: 1, w: 260 }));
    g.push(c.R(30, 118, 18, 50, 'k-amb', { rx: 3 }), T(56, 148, l('n768'), { a: 'start', s: 10, c: 't-sec', w: 80 }));
    g.push(c.B(20, 74, 90, 26, 'op', '768 → 2', null, { s: 11 }), T(65, 66, l('small'), { s: 10, c: 't-pink', w: 120 }));
    g.push(T(124, 76, l('neg'), { a: 'start', s: 10.5, c: 't-neg', w: 70 }), T(124, 98, l('pos'), { a: 'start', s: 10.5, c: 't-ok', w: 70 }));
    g.push(T(200, 52, 'hated', { s: 10, c: 't-sec' }), T(262, 52, 'loved', { s: 10, c: 't-sec' }));
    g.push(c.B(176, 62, 50, 18, 'neg', d(0.998, 3), null, { s: 10 }), c.B(238, 84, 50, 18, 'ok', d(0.999, 3), null, { s: 10 }));
    g.push(c.R(176, 84, 50, 18, 'k-off', { rx: 4 }), c.R(238, 62, 50, 18, 'k-off', { rx: 4 }));
    // right: answering questions
    var Wr = ['The', 'cat', 'sat', 'on', 'the', 'mat', 'because', 'it', 'was', 'tired', '.'], xr = 326, xs = [];
    g.push(T(330, 20, l('qaTitle'), { a: 'start', s: 13, b: 1, w: 300 }));
    Wr.forEach(function (w, i) { var wd = Math.max(20, w.length * 5.6 + 8); xs.push(xr + wd / 2); g.push(c.B(xr, 236, wd, 22, (i >= 3 && i <= 5) ? 'blue' : (i >= 7 && i <= 9) ? 'ok' : 'data', w, null, { s: 9 })); xr += wd + 3; });
    g.push(c.B(330, 150, xr - 333, 22, 'op', l('every'), null, { s: 10 }), c.R(330, 176, xr - 333, 52, 'k-learn', { rx: 6 }), T((330 + xr) / 2, 206, l('blocks'), { s: 11, b: 1, w: 300 }));
    // start/end bars for the two questions (only the winners are drawn)
    g.push(c.R(xs[3] - 4, 110, 8, 36, 'f-accent', { rx: 2 }), c.R(xs[5] - 4, 104, 8, 42, 'f-vio', { rx: 2 }), c.R(xs[7] - 4, 116, 8, 30, 'f-accent', { op: 0.5, rx: 2 }), c.R(xs[9] - 4, 110, 8, 36, 'f-vio', { op: 0.5, rx: 2 }));
    g.push(c.R(560, 40, 10, 10, 'f-accent', { rx: 2 }), T(574, 49, l('start'), { a: 'start', s: 10, w: 40 }), c.R(560, 56, 10, 10, 'f-vio', { rx: 2 }), T(574, 65, l('end'), { a: 'start', s: 10, w: 40 }));
    g.push(T(330, 46, l('qWhere'), { a: 'start', s: 11, c: 't-blue', b: 1, w: 220 }), T(330, 64, l('qWhy'), { a: 'start', s: 11, c: 't-ok', b: 1, w: 220 }));
    g.push(T((xs[3] + xs[5]) / 2, 276, 'where?', { s: 10, c: 't-blue' }), T((xs[7] + xs[9]) / 2, 276, 'why?', { s: 10, c: 't-ok' }));
    g.push(T(330, 90, l('span'), { a: 'start', s: 10.5, c: 't-sec', w: 300 }));
    return c.svg(660, 288, g);
  };

  F.gptGen = function (c) {
    var T = c.T, l = c.l, d = c.d2, g = [], prompt = ['The', 'cat', 'sat', 'on', 'the'], gen = ['floor', ',', 'and', 'the', 'cat', 'was', 'still', 'asleep'], pr = [0.08, 0.26, 0.05, 0.13, 0.08, 0.09, 0.04, 0.12];
    var boxes = [], all = prompt.concat(gen);
    all.forEach(function (w, i) {
      var x = 16 + i * 48, y = 138;
      var r = c.R(x, y, 44, 28, i < 5 ? 'k-data' : 'k-off', { rx: 6 }), t = T(x + 22, y + 18, w, { s: 10.5, w: 42 }), p = T(x + 22, y + 42, i < 5 ? '' : d(pr[i - 5]), { s: 9.5, c: 't-mute', mono: 1 });
      boxes.push([r, t, p]); g.push(r, t, p);
    });
    var top = [['floor', 0.076], ['bed', 0.065], ['couch', 0.054]];
    g.push(T(16, 20, l('guesses'), { a: 'start', s: 11, b: 1, w: 300 }));
    top.forEach(function (t, i) { g.push(T(76, 42 + i * 20, t[0], { a: 'end', s: 11 }), c.R(84, 30 + i * 20, t[1] * 2400, 14, i ? 'f-sec' : 'f-c2', { op: i ? 0.5 : 1, rx: 2 }), T(90 + t[1] * 2400, 42 + i * 20, d(t[1], 3), { a: 'start', s: 10.5, mono: 1 })); });
    g.push(T(76, 108, 'mat', { a: 'end', s: 11 }), c.R(84, 96, 0.004 * 2400, 14, 'f-neg', { rx: 2 }), T(100, 108, d(0.004, 3) + ', ' + l('rank'), { a: 'start', s: 10.5, mono: 1, c: 't-neg', w: 200 }));
    g.push(T(400, 30, l('greedy'), { a: 'start', s: 11, c: 't-sec', w: 250 }));
    var model = c.B(16, 196, 620, 28, 'learn', l('model'), null, { s: 11 });
    g.push(model);
    var arrowUp = c.el('line', { 'class': 's-amb', 'stroke-width': 2, 'marker-end': 'url(#' + c.uid + 'a)' });
    g.push(arrowUp);
    var stT = T(400, 60, '', { a: 'start', s: 11, b: 1, w: 250 }), note = T(16, 246, l('note'), { a: 'start', s: 11, c: 't-sec', w: 610 });
    g.push(stT, note);
    var svg = c.svg(660, 256, g);
    function tick(k) {
      var shown = Math.min(k % (gen.length + 2), gen.length);
      boxes.forEach(function (b, i) {
        var vis = i < 5 + shown;
        b[0].setAttribute('class', i < 5 ? 'k-data' : vis ? (i === 4 + shown ? 'k-amb' : 'k-learn') : 'k-off');
        b[1].setAttribute('visibility', vis ? 'visible' : 'hidden'); b[2].setAttribute('visibility', vis ? 'visible' : 'hidden');
      });
      var lx = 16 + (4 + shown) * 48 + 22;
      arrowUp.setAttribute('x1', lx); arrowUp.setAttribute('y1', 194); arrowUp.setAttribute('x2', lx); arrowUp.setAttribute('y2', 170);
      stT.textContent = shown ? l('step').replace('{n}', shown) : '';
      svg.setAttribute('data-fig-shown', String(shown));
    }
    return { svg: svg, tick: tick, frames: gen.length + 2 };
  };

  F.moeLayer = function (c) {
    var T = c.T, l = c.l, B = c.B, d = c.d2, g = [];
    var sc = [0.9, 0.25, 0.1, 0.3, 0.15, 0.35, 0.2, 0.85]; // illustrative router scores; the winners and their weights are the video's
    g.push(B(20, 110, 60, 36, 'amb', 'The', null, { s: 13 }), c.A(80, 128, 108, 128), B(110, 100, 80, 56, 'data', l('router'), null, { s: 12 }));
    for (var k = 0; k < 8; k++) {
      var y = 14 + k * 30, win = k === 0 || k === 7;
      g.push(c.R(206, y + 6, sc[k] * 70, 14, win ? 'f-c2' : 'f-sec', { op: win ? 0.9 : 0.35, rx: 2 }));
      g.push(c.A(190, 128, 296, y + 13, { c: win ? 's-amb' : 's-border', sw: win ? 2 : 1, noHead: !win }));
      g.push(B(300, y, 110, 26, win ? 'amb' : 'learn', l('expert').replace('{n}', k), null, { s: 10 }));
      if (win) g.push(c.A(410, y + 13, 470, 128, { c: 's-amb', sw: 2 }), T(424, y + (k ? 30 : 4), d(k ? 0.48 : 0.52), { a: 'start', s: 12, b: 1, c: 't-amb' }));
    }
    g.push(c.C(486, 128, 16, 'k-op', '+', { s: 15 }), c.A(502, 128, 532, 128), B(534, 108, 96, 40, 'data', l('out'), null, { s: 11 }));
    g.push(T(241, 268, l('scores'), { s: 10, c: 't-sec', w: 120 }), T(560, 168, l('weighted'), { s: 10, c: 't-sec', w: 150 }));
    return c.svg(640, 278, g);
  };

  F.kvGrow = function (c) {
    var T = c.T, l = c.l, nf = c.nf, g = [], steps = [2, 5, 9, 44, 145, 472, 1000], mx = 18432 * 1000;
    g.push(T(20, 24, l('gpt'), { a: 'start', s: 12, b: 1, c: 't-blue', w: 300 }), T(20, 154, l('mamba'), { a: 'start', s: 12, b: 1, c: 't-vio', w: 300 }));
    g.push(c.R(20, 34, 600, 40, 'k-off', { rx: 6 }), c.R(20, 164, 600, 40, 'k-off', { rx: 6 }));
    var bar = c.R(20, 34, 0, 40, 'f-accent', { rx: 6 }), box = c.R(20, 164, 600 * 737280 / mx, 40, 'f-vio', { rx: 6 });
    g.push(bar, box, c.el('line', { x1: 20 + 600 * 184320 / mx, x2: 20 + 600 * 184320 / mx, y1: 30, y2: 78, 'class': 's-ink', 'stroke-dasharray': '2 2' }), T(26 + 600 * 184320 / mx, 92, l('mark').replace('{v}', nf(184320)), { a: 'start', s: 10, c: 't-sec', w: 200 }));
    var tG = T(20, 116, '', { a: 'start', s: 12, mono: 1, w: 600 }), tM = T(20, 226, '', { a: 'start', s: 12, mono: 1, w: 600 }), tT = T(620, 24, '', { a: 'end', s: 12, b: 1 });
    g.push(tG, tM, tT, T(20, 250, l('note'), { a: 'start', s: 10, c: 't-mute', w: 600 }));
    var svg = c.svg(640, 260, g);
    function tick(k) {
      var n = steps[k % steps.length], gv = 18432 * n;
      bar.setAttribute('width', Math.max(2, 600 * gv / mx));
      tG.textContent = l('gptVal').replace('{n}', nf(n)).replace('{v}', nf(gv));
      tM.textContent = l('mambaVal').replace('{v}', nf(737280));
      tT.textContent = l('tokens').replace('{n}', nf(n));
      svg.setAttribute('data-fig-tokens', String(n));
    }
    return { svg: svg, tick: tick, frames: steps.length };
  };

  F.mambaBlock = function (c) {
    var T = c.T, l = c.l, B = c.B, g = [];
    g.push(T(24, 124, 'x', { s: 16, b: 1, mono: 1, c: 't-blue' }), c.A(34, 120, 70, 120, { noHead: 1, c: 's-blue' }), c.el('circle', { cx: 70, cy: 120, r: 3.5, 'class': 'f-accent' }));
    g.push(c.P('M70 120 L70 44 L96 44', { c: 's-blue' }), c.P('M70 120 L96 120', { c: 's-blue' }));
    g.push(B(98, 30, 70, 28, 'learn', l('lin'), null, { s: 11 }), c.A(168, 44, 250, 44), B(252, 32, 52, 24, 'op', 'SiLU', null, { s: 10 }), T(278, 76, l('gate'), { s: 10.5, c: 't-sec', w: 170 }));
    g.push(B(98, 106, 70, 28, 'learn', l('lin'), null, { s: 11 }), c.A(168, 120, 188, 120), B(190, 106, 70, 28, 'amb', l('conv'), null, { s: 11 }), T(225, 98, l('conv4'), { s: 10, c: 't-amb', w: 110 }));
    g.push(c.A(260, 120, 280, 120), B(282, 108, 50, 24, 'op', 'SiLU', null, { s: 10 }), c.A(332, 120, 352, 120), B(354, 100, 130, 40, 'amb', l('mem'), null, { s: 11.5, b: 1 }));
    g.push(c.A(484, 120, 512, 120), c.C(524, 120, 11, 'k-op', '×', { s: 13 }), c.P('M304 44 L524 44 L524 108', {}), T(540, 80, l('pass'), { a: 'start', s: 10.5, c: 't-sec', w: 100 }));
    g.push(c.A(535, 120, 560, 120), B(562, 106, 60, 28, 'learn', l('lin'), null, { s: 11 }), c.A(622, 120, 640, 120), T(648, 124, 'y', { s: 16, b: 1, mono: 1 }));
    g.push(c.R(88, 14, 548, 140, null, { rx: 10, fill: 'none', stroke: 'currentColor', sw: 0.6 }), T(630, 30, '× 24', { a: 'end', s: 12, b: 1 }));
    // inside the memory
    g.push(T(354, 168, l('memSub'), { a: 'start', s: 11, c: 't-sec', w: 300 }), T(354, 186, l('per'), { a: 'start', s: 10.5, c: 't-mute', w: 300 }));
    g.push(T(110, 176, l('keep'), { a: 'start', s: 10.5, c: 't-sec', w: 220 }));
    [[0.5, l('fade')], [1.0, l('stay')]].forEach(function (k, i) {
      var y = 190 + i * 24, x = 150;
      g.push(T(x - 8, y + 11, c.d2(k[0], 1), { a: 'end', s: 11, b: 1 }));
      for (var j = 0; j < 6; j++) g.push(c.R(x + j * 22, y, 18, 14, 'f-okdot', { op: Math.pow(k[0], j) * 0.85 + 0.08, rx: 2 }));
      g.push(T(x + 138, y + 11, k[1], { a: 'start', s: 10.5, c: i ? 't-ok' : 't-neg', w: 90 }));
    });
    return c.svg(680, 246, g);
  };

  F.jamba = function (c) {
    var T = c.T, l = c.l, g = [];
    // one Jamba block, top to bottom as in the paper's Figure 1 (the video shows it at 72:20)
    var L8 = ['mmoe', 'mamba', 'mmoe', 'att', 'mmoe', 'mamba', 'mmoe', 'mamba'];
    L8.forEach(function (k, i) { var y = 20 + i * 28; g.push(c.B(40, y, 200, 24, k === 'att' ? 'blue' : k === 'mmoe' ? 'neg' : 'ok', l(k), null, { s: 10.5, rx: 4 })); });
    g.push(c.P('M250 20 L262 20 L262 240 L250 240', { noHead: 1, c: 's-strong' }), T(272, 112, l('ratio'), { a: 'start', s: 13, b: 1, mono: 1, w: 340 }), T(272, 134, l('order'), { a: 'start', s: 10.5, c: 't-mute', w: 340 }));
    g.push(c.B(272, 156, 170, 28, 'data', l('ctx'), null, { s: 10.5 }));
    g.push(c.P('M246 118 L262 118', { noHead: 1, c: 's-blue', dash: 1 }));
    g.push(T(20, 266, l('note'), { a: 'start', s: 11, c: 't-sec', w: 600 }));
    return c.svg(640, 276, g);
  };

  F.ideas = function (c) {
    var T = c.T, l = c.l, g = [];
    var COLS = [['i1', 'd1', [[2, 'MLP'], [3, 'CNN'], [4, 'ResNet'], [6, 'RNN'], ['…', '']]], ['i2', 'd2', [[3, 'CNN'], [4, 'ResNet']]], ['i3', 'd3', [[4, 'ResNet'], [12, 'Transformer'], [13, 'BERT'], [14, 'GPT'], [15, 'moe']]],
      ['i4', 'd4', [[9, 'seq2seq'], [12, 'Transformer']]], ['i5', 'd5', [[6, 'RNN'], [7, 'LSTM'], [8, 'GRU'], [16, 'Mamba']]], ['i6', 'd6', [[10, 'att'], [11, 'self'], [12, 'Transformer'], [13, 'BERT'], [14, 'GPT'], [15, 'moe']]]];
    COLS.forEach(function (col, i) {
      var x = 14 + i * 126, cx = x + 58;
      g.push(wrap2(c, cx, 26, l(col[0]), { s: 12, b: 1, w: 116 }), wrap2(c, cx, 66, l(col[1]), { s: 10, c: 't-sec', w: 116 }));
      g.push(c.el('line', { x1: x, x2: x + 116, y1: 88, y2: 88, 'class': 's-strong', 'stroke-width': 2 }), T(cx, 104, l('ex'), { s: 10, c: 't-mute', w: 110 }));
      col[2].forEach(function (a, j) {
        var y = 126 + j * 26, name = a[1] === 'moe' || a[1] === 'att' || a[1] === 'self' ? l(a[1]) : a[1];
        if (a[0] === '…') { g.push(T(x + 20, y + 4, '•••', { a: 'start', s: 14, c: 't-amb' })); return; }
        g.push(c.C(x + 14, y, 10, 'k-amb', String(a[0]), { s: 9.5, b: 1 }), T(x + 30, y + 4, name, { a: 'start', s: 10.5, w: 84 }));
      });
    });
    return c.svg(770, 290, g);
  };

  F.lstmCell = function (c) {
    var T = c.T, l = c.l, B = c.B, g = [];
    // long-term memory c: straight green line along the top (as in the video at 35:12)
    g.push(T(26, 36, 'c', { s: 15, b: 1, mono: 1, c: 't-ok' }), c.A(38, 40, 620, 40, { c: 's-ok', sw: 3.5, noHead: 1 }), T(632, 44, 'c', { s: 15, b: 1, mono: 1, c: 't-ok', a: 'start' }));
    g.push(T(40, 20, l('long'), { a: 'start', s: 11, c: 't-ok', b: 1, w: 260 }));
    g.push(c.C(180, 40, 12, 'k-op', '×'), c.C(330, 40, 12, 'k-op', '+'));
    g.push(c.R(80, 58, 480, 144, null, { rx: 12, fill: 'none', stroke: 'currentColor', sw: 0.5 }));
    var L4 = [[140, 'σ', l('f')], [250, 'σ', l('i')], [342, 'tanh', l('c')], [470, 'σ', l('o')]];
    L4.forEach(function (q) { g.push(B(q[0] - 4, 140, 82, 44, 'learn', q[1], q[2], { s: 13 })); });
    // short-term memory h: blue line along the bottom, x (the word) joins from below
    g.push(T(26, 234, 'h', { s: 15, b: 1, mono: 1, c: 't-blue' }), c.P('M38 230 L520 230', { noHead: 1, c: 's-blue', sw: 2.2 }), T(40, 222, l('short'), { a: 'start', s: 10.5, c: 't-blue', w: 160 }));
    g.push(c.A(110, 276, 110, 234, { c: 's-blue' }), T(118, 286, 'x', { s: 14, b: 1, mono: 1, c: 't-blue', a: 'start' }), T(132, 286, l('word'), { s: 10.5, c: 't-sec', a: 'start', w: 120 }));
    L4.forEach(function (q) { g.push(c.A(q[0] + 37, 230, q[0] + 37, 186, { c: 's-blue' })); });
    g.push(c.A(177, 140, 180, 54));
    g.push(c.C(330, 100, 12, 'k-op', '×'), c.A(287, 140, 320, 110), c.A(379, 140, 340, 110), c.A(330, 88, 330, 54));
    g.push(c.P('M590 40 L590 84', { noHead: 1, c: 's-ok', sw: 2 }), c.C(590, 98, 14, 'k-op', 'tanh', { s: 9 }));
    g.push(c.C(590, 160, 12, 'k-op', '×'), c.A(590, 112, 590, 146), c.A(552, 162, 576, 160));
    g.push(c.P('M590 172 L590 230 L640 230', { c: 's-blue', sw: 2.2 }), T(650, 234, 'h', { s: 15, b: 1, mono: 1, c: 't-blue', a: 'start' }));
    return c.svg(690, 296, g);
  };

  F.gruCell = function (c) {
    var T = c.T, l = c.l, B = c.B, g = [];
    // GRU (video 38:10): one memory h; reset, new guess, update gate; h ← (1 − z)·h + z·ĥ
    g.push(T(24, 70, 'h', { s: 15, b: 1, mono: 1, c: 't-teal' }), T(24, 34, l('one'), { a: 'start', s: 11, c: 't-teal', b: 1, w: 140 }), c.A(36, 50, 600, 50, { c: 's-teal', sw: 3.2, noHead: 1 }), T(612, 55, 'h', { s: 15, b: 1, mono: 1, c: 't-teal', a: 'start' }));
    g.push(c.R(70, 64, 470, 170, null, { rx: 12, fill: 'none', stroke: 'currentColor', sw: 0.5 }));
    g.push(c.C(470, 50, 12, 'k-op', '+'), c.C(420, 50, 12, 'k-op', '×'), c.C(420, 92, 10, 'k-op', '1−', { s: 9 }), c.A(420, 82, 420, 64));
    g.push(B(110, 154, 70, 40, 'learn', 'σ', l('r'), { s: 13 }), B(230, 154, 80, 40, 'learn', 'tanh', l('cand'), { s: 13 }), B(380, 154, 80, 40, 'amb', 'σ', l('z'), { s: 13, b: 1 }));
    g.push(c.C(170, 110, 11, 'k-op', '×'), c.P('M90 50 L90 110 L158 110', { c: 's-teal' }), c.A(145, 154, 164, 120), c.P('M181 110 L270 110 L270 152', {}));
    g.push(c.C(470, 120, 11, 'k-op', '×'), c.P('M310 174 L340 174 L340 120 L458 120', {}), c.A(470, 108, 470, 64), c.P('M420 154 L420 104', {}), c.P('M440 154 L466 132', {}));
    g.push(T(474, 160, l('blend'), { a: 'start', s: 10.5, c: 't-amb', w: 150 }));
    g.push(c.P('M40 214 L420 214', { noHead: 1, c: 's-blue', sw: 2 }), c.A(130, 270, 130, 218, { c: 's-blue' }), T(140, 282, 'x', { s: 14, b: 1, mono: 1, c: 't-blue', a: 'start' }), T(154, 282, l('word'), { s: 10.5, c: 't-sec', a: 'start', w: 100 }));
    g.push(c.A(145, 214, 145, 196, { c: 's-blue' }), c.A(270, 214, 270, 196, { c: 's-blue' }), c.A(420, 214, 420, 196, { c: 's-blue' }));
    g.push(T(560, 214, 'h ← (1 − z)·h + z·ĥ', { s: 12, mono: 1, w: 180 }));
    return c.svg(680, 292, g);
  };
  /* ===== Q6: bigger and longer ===== */
  F.mixtral = function (c) {
    var T = c.T, l = c.l, g = [], d = c.d2;
    function pair(y, title, a, b, la, lb, unit) {
      g.push(T(20, y, title, { a: 'start', s: 12, b: 1, w: 600 }));
      g.push(c.R(20, y + 10, 560, 20, 'f-sec', { op: 0.35, rx: 3 }), T(590, y + 25, la + ' ' + unit, { a: 'start', s: 11, b: 1 }));
      g.push(c.R(20, y + 36, 560 * b / a, 20, 'f-accent', { rx: 3 }), T(28 + 560 * b / a, y + 51, lb + ' ' + unit, { a: 'start', s: 11, b: 1 }));
    }
    pair(24, l('mix'), 47, 13, '47', '13', l('bn'));
    pair(110, l('code'), 37.8, 9.4, d(37.8, 1), d(9.4, 1), l('mn'));
    g.push(T(20, 190, l('legend'), { a: 'start', s: 11, c: 't-sec', w: 640 }));
    return c.svg(680, 200, g);
  };

  /* ===== Summary ===== */
  F.journey = function (c) {
    var T = c.T, l = c.l, g = [], nf = c.nf;
    var P = [['MLP', l('mlp')], ['CNN', l('cnn')], [l('embName'), l('emb')], ['GPT-2', l('gpt')]];
    P.forEach(function (p, i) {
      var x = 14 + i * 162, w = 150;
      g.push(c.R(x, 30, w, 130, 'k-data', { rx: 10 }), T(x + w / 2, 22, p[0], { s: 12, b: 1, w: w }));
      if (i === 0) { for (var k = 0; k < 6; k++) g.push(T(x + 12, 52 + k * 15, ['198', '137', '71', '…', '…', '…'][k], { a: 'start', s: 10, mono: 1, c: 't-mute' })); g.push(T(x + 100, 96, nf(196608), { s: 12, b: 1 })); }
      if (i === 1) { for (var a = 0; a < 5; a++) for (var b = 0; b < 5; b++) { var v = (b === 0 ? 2 : b === 4 ? -2 : 0); g.push(c.R(x + 14 + b * 14, 44 + a * 14, 13, 13, v > 0 ? 'f-accent' : v < 0 ? 'f-neg' : 'f-off', { op: v ? 0.7 : 1 })); } g.push(T(x + 118, 96, 'tabby', { s: 12, b: 1 })); }
      if (i === 2) { g.push(T(x + w / 2, 70, 'cat → 3797', { s: 12, b: 1, mono: 1 })); for (var q = 0; q < 8; q++) g.push(c.R(x + 15 + q * 15, 86, 13, 16, 'f-accent', { op: 0.2 + 0.08 * ((q * 5) % 9), rx: 2 })); g.push(T(x + w / 2, 120, '768', { s: 10, c: 't-sec' })); }
      if (i === 3) { g.push(T(x + 10, 60, '“The cat sat on the”', { a: 'start', s: 10, w: 130 }), T(x + 10, 84, '→ floor and the cat', { a: 'start', s: 10, b: 1, w: 130 }), T(x + 10, 100, 'was still asleep', { a: 'start', s: 10, b: 1, w: 130 })); }
      g.push(T(x + w / 2, 178, p[1], { s: 10, c: 't-sec', w: w }));
      if (i < 3) g.push(c.A(x + w + 1, 95, x + w + 11, 95));
    });
    return c.svg(660, 190, g);
  };
})();
