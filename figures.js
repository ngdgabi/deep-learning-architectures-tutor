/* Figures reconstructed from the video narration (inline SVG). MIT License.
 * Each figure: DL_FIGS.render(id, number, locale) -> <figure>. Labels come from locale.figs[id].l,
 * caption/explanation from locale.figs[id].cap / .ex. Animated figures get a play/pause button. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var F = {};
  // lesson id -> [[figure id, slot]] ; slot 'bN' = after body paragraph N, 'pN' = after bullet N
  var PLACE = {
    bev: [['key', 'b1']],
    perc: [['percDiag', 'b1']],
    akt: [['actCurves', 'b0']],
    back: [['backGraph', 'b1'], ['lossCurve', 'b2']],
    xor: [['xorLines', 'b0']],
    pix: [['pixGrid', 'b0'], ['flatten', 'b2'], ['shift', 'b3']],
    cnn: [['convSlide', 'b1'], ['cnnPipe', 'p1'], ['hier', 'p2']],
    res: [['resBlock', 'b2'], ['vanish', 'b3']],
    emb: [['tokens', 'b0'], ['embMap', 'b2']],
    rnn: [['rnnUnroll', 'b2'], ['rnnGrad', 'p0']],
    lstm: [['lstmCell', 'b2'], ['gruCell', 'b5']],
    s2s: [['s2sFig', 'b1'], ['sentSpace', 'p1']],
    att: [['attAlign', 'b0'], ['attStep', 'b2'], ['bleuLen', 'p3']],
    self: [['qkv', 'b3'], ['selfMatrix', 'p0'], ['heads', 'p1']],
    tf: [['parallel', 'b0'], ['posEnc', 'b2'], ['towers', 'p1']],
    bert: [['bertMask', 'b1'], ['bertHeads', 'p2']],
    gpt: [['gptGen', 'b1']],
    moe: [['moeLayer', 'b1'], ['mixtral', 'p2']],
    mamba: [['kvGrow', 'b0'], ['mambaBlock', 'b2'], ['jamba', 'b3']],
    osszeg: [['journey', 'b0']]
  };
  // 'illus' = illustrative values/shapes, 'calc' = computed by this app from the video's numbers
  var FLAGS = { lossCurve: 'calc', pixGrid: 'illus', shift: 'illus', convSlide: 'illus', vanish: 'illus', embMap: 'illus',
    sentSpace: 'illus', attAlign: 'illus', attStep: 'illus', bleuLen: 'illus', selfMatrix: 'illus', bertMask: 'illus', moeLayer: 'illus', kvGrow: 'calc', rnnGrad: 'approx' };
  var ANIM = { xorLines: 1, convSlide: 1, vanish: 1, parallel: 1, gptGen: 1, kvGrow: 1 };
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
    var tags = [hel('span', 'fig-tag', U.recon)];
    if (FLAGS[id]) tags.push(hel('span', 'fig-tag ' + FLAGS[id], U[FLAGS[id]]));
    var cap = hel('figcaption', null, [hel('div', 'fig-cap', [hel('b', null, U.label.replace('{n}', num) + ' '), fl.cap]), hel('div', 'fig-tags', tags), hel('p', 'fig-ex', fl.ex)]);
    var fig = hel('figure', 'fig', [media]);
    fig.id = 'fig-' + id; fig.setAttribute('data-fig', id);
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

  window.DL_FIGS = { draw: F, render: render, afterRender: afterRender, placements: placements, all: all, flags: FLAGS, anim: ANIM };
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

  F.actCurves = function (c) {
    var T = c.T, names = c.ui.labs.act.names, g = [];
    var fns = [['step', function (x) { return x > 0 ? 1 : 0; }, '0 / 1'], ['sigmoid', function (x) { return 1 / (1 + Math.exp(-x)); }, '0 … 1'],
      ['tanh', Math.tanh, '−1 … 1'], ['relu', function (x) { return Math.max(0, x); }, 'max(0, x)']];
    fns.forEach(function (f, i) {
      var x0 = 10 + i * 158, w = 146, top = 30, hh = 110;
      function X(x) { return x0 + (x + 4) / 8 * w; }
      function Y(y) { return top + hh - (y + 1.2) / 3.4 * hh; }
      g.push(c.R(x0, top, w, hh, 'k-data', { rx: 8 }));
      g.push(c.el('line', { x1: x0, x2: x0 + w, y1: Y(0), y2: Y(0), 'class': 's-strong' }), c.el('line', { x1: X(0), x2: X(0), y1: top, y2: top + hh, 'class': 's-strong' }));
      var pts = [];
      for (var k = 0; k <= 80; k++) { var x = -4 + k * 0.1, y = Math.min(2.2, f[1](x)); pts.push((k ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1)); }
      g.push(c.P(pts.join(' '), { noHead: 1, c: 's-accent', sw: 2.5 }));
      g.push(T(x0 + w / 2, 20, names[f[0]], { b: 1, w: w }), T(x0 + w / 2, 160, f[2], { s: 11, c: 't-sec', w: w }));
    });
    return c.svg(640, 170, g);
  };

  F.backGraph = function (c) {
    var T = c.T, B = c.B, l = c.l, d = c.d2;
    var g = [
      T(20, 18, l('fwd'), { a: 'start', s: 11, c: 't-sec', w: 300 }),
      B(20, 30, 70, 30, 'learn', 'w₁ = 1'), B(20, 70, 70, 30, 'learn', 'w₂ = 0'), B(20, 110, 70, 30, 'learn', 'b = 0'),
      B(130, 62, 70, 46, 'op', 'Σ', 'x·w + b'), B(240, 62, 70, 46, 'op', 'σ', l('sig')), B(350, 62, 110, 46, 'op', l('loss'), 'BCE = ' + d(0.75)),
      c.A(90, 45, 128, 78), c.A(90, 85, 128, 85), c.A(90, 125, 128, 95), c.A(200, 85, 238, 85), c.A(310, 85, 348, 85),
      c.P('M405 112 C405 170 300 175 260 175', { c: 's-accent', dash: 1, acc: 1 }),
      c.P('M260 175 C200 175 160 172 110 160', { c: 's-accent', dash: 1, acc: 1 }),
      c.P('M120 165 C100 160 98 150 92 142', { c: 's-accent', dash: 1, acc: 1 }),
      T(300, 196, l('bwd'), { s: 11, c: 't-sec', w: 300 }),
      B(490, 30, 140, 70, 'data', l('grad'), 'w₁, w₂, b'),
      B(490, 118, 140, 70, 'hi', 'w₁: 1 → ' + d(0.88), l('lr')),
      T(560, 212, l('update'), { s: 11, c: 't-sec', w: 180, mono: 1 })
    ];
    return c.svg(640, 222, g);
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
  var FILT = [[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]];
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
    g.push(T(279, 60, l('filter'), { s: 11, c: 't-sec', w: 130 }));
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

  F.cnnPipe = function (c) {
    var T = c.T, l = c.l, g = [], nf = c.nf;
    function stack(x, y, w, h, n, cls) { var o = []; for (var k = n - 1; k >= 0; k--) o.push(c.R(x + k * 4, y - k * 4, w, h, cls, { rx: 2, sw: 1 })); return o; }
    g.push(stack(10, 60, 70, 70, 3, 'k-data'), T(50, 156, '3 × 256 × 256', { s: 10, mono: 1, w: 90 }), T(50, 170, l('photo'), { s: 10, c: 't-sec', w: 90 }));
    g.push(c.A(100, 95, 120, 95));
    g.push(c.B(122, 52, 78, 86, 'learn', l('conv'), '3×3, 16', { s: 11 }));
    g.push(c.A(200, 95, 214, 95), c.B(216, 72, 50, 46, 'op', 'ReLU', null, { s: 11 }));
    g.push(c.A(266, 95, 280, 95), stack(282, 64, 56, 56, 5, 'k-data'), T(318, 156, '16 × 256 × 256', { s: 10, mono: 1, w: 90 }));
    g.push(c.A(360, 95, 374, 95), c.B(376, 72, 60, 46, 'op', 'max pool', '2×2', { s: 10 }));
    g.push(c.A(436, 95, 450, 95), stack(452, 78, 34, 34, 5, 'k-data'), T(474, 156, '16 × 128 × 128', { s: 10, mono: 1, w: 90 }));
    g.push(T(522, 100, '⋯', { s: 20, c: 't-sec' }), T(522, 186, l('repeat'), { s: 10, c: 't-sec', w: 120 }));
    g.push(stack(546, 88, 16, 16, 7, 'k-data'), T(570, 156, '256 × 8 × 8', { s: 10, mono: 1, w: 80 }));
    g.push(c.A(600, 95, 612, 95));
    g.push(c.B(614, 40, 26, 110, 'data', null), T(627, 172, nf(16384), { s: 10, b: 1 }), T(627, 186, l('flat'), { s: 10, c: 't-sec', w: 70 }));
    g.push(c.A(640, 95, 654, 95), c.B(656, 66, 64, 58, 'learn', 'MLP', null, { s: 12 }), c.T(688, 58, l('fc'), { s: 10, c: 't-sec', w: 110 }));
    g.push(c.A(720, 95, 734, 95), c.B(736, 66, 74, 58, 'hi', 'tabby', c.d2(0.63), { s: 12 }));
    return c.svg(820, 196, g);
  };

  F.hier = function (c) {
    var T = c.T, l = c.l, g = [], labs = ['edges', 'textures', 'parts', 'cat'];
    labs.forEach(function (k, i) {
      var x = 20 + i * 158, w = 120;
      g.push(c.R(x, 20, w, 90, 'k-data', { rx: 8 }));
      if (i === 0) for (var a = 0; a < 5; a++) g.push(c.el('line', { x1: x + 15 + a * 22, y1: 35, x2: x + 25 + a * 22, y2: 95, 'class': 's-ink', 'stroke-width': 2 }));
      if (i === 1) for (var b = 0; b < 30; b++) { var xx = x + 12 + (b % 10) * 10, yy = 34 + Math.floor(b / 10) * 22; g.push(c.P('M' + xx + ' ' + yy + ' q4 8 0 16', { noHead: 1, c: 's-ink', sw: 1.4 })); }
      if (i === 2) { g.push(c.el('ellipse', { cx: x + 38, cy: 65, rx: 16, ry: 10, 'class': 'f-ink' }), c.el('circle', { cx: x + 38, cy: 65, r: 5, 'class': 'f-c2' }), c.el('path', { d: 'M' + (x + 70) + ' 90 L' + (x + 88) + ' 36 L' + (x + 106) + ' 90 Z', 'class': 'f-c2' })); }
      if (i === 3) { var cx = x + 60; g.push(c.el('path', { d: 'M' + (cx - 30) + ' 60 L' + (cx - 26) + ' 30 L' + (cx - 8) + ' 46 Z M' + (cx + 30) + ' 60 L' + (cx + 26) + ' 30 L' + (cx + 8) + ' 46 Z', 'class': 'f-c2' }), c.el('ellipse', { cx: cx, cy: 70, rx: 34, ry: 28, 'class': 'f-c2' }), c.el('circle', { cx: cx - 12, cy: 64, r: 3.5, 'class': 'f-ink' }), c.el('circle', { cx: cx + 12, cy: 64, r: 3.5, 'class': 'f-ink' })); }
      g.push(T(x + w / 2, 130, l(k), { s: 12, b: 1, w: 150 }));
      if (i < 3) g.push(c.A(x + w + 6, 65, x + 152, 65));
    });
    g.push(T(320, 158, l('wider'), { s: 11, c: 't-sec', w: 600 }));
    return c.svg(640, 168, g);
  };

  F.resBlock = function (c) {
    var T = c.T, l = c.l, B = c.B;
    var g = [
      c.C(40, 120, 20, 'k-data', 'x'), c.A(60, 120, 108, 120),
      B(110, 98, 110, 44, 'learn', l('wl')), c.A(220, 120, 248, 120), B(250, 98, 70, 44, 'op', 'ReLU'), c.A(320, 120, 348, 120),
      B(350, 98, 110, 44, 'learn', l('wl')), c.A(460, 120, 496, 120),
      c.C(515, 120, 18, 'k-op', '+', { s: 18 }), c.A(533, 120, 568, 120), B(570, 100, 64, 40, 'hi', 'f(x) + x', null, { s: 11 }),
      c.P('M48 100 C 60 30, 480 30, 510 100', { c: 's-accent', sw: 2.5, acc: 1 }),
      T(280, 40, l('skip'), { s: 12, c: 't-accent', b: 1, w: 360 }),
      T(285, 170, 'f(x)', { s: 13, b: 1, mono: 1 }),
      c.el('path', { d: 'M110 154 L110 160 L460 160 L460 154', fill: 'none', 'class': 's-strong' }),
      T(320, 200, l('zero'), { s: 12, w: 600 })
    ];
    return c.svg(640, 214, g);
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
  /* ===== Q3: reading a sentence ===== */
  F.tokens = function (c) {
    var T = c.T, l = c.l, g = [], W = ['the', 'cat', 'sat', 'on', 'the', 'mat'];
    g.push(T(20, 26, l('text'), { a: 'start', s: 11, c: 't-sec', w: 120 }), c.B(130, 8, 360, 30, 'data', '“the cat sat on the mat”', null, { s: 12 }));
    g.push(T(20, 86, l('tokens'), { a: 'start', s: 11, c: 't-sec', w: 110 }), T(20, 146, l('ids'), { a: 'start', s: 11, c: 't-sec', w: 110 }));
    W.forEach(function (w, i) {
      var x = 130 + i * 62, hi = w === 'cat';
      g.push(c.A(310, 40, x + 27, 66, { c: 's-border' }));
      g.push(c.B(x, 68, 54, 30, hi ? 'hi' : 'data', w, null, { s: 12 }));
      g.push(c.A(x + 27, 98, x + 27, 126));
      g.push(c.B(x, 128, 54, 30, hi ? 'hi' : 'data', hi ? '3797' : '…', null, { s: 12 }));
    });
    g.push(T(20, 190, l('note'), { a: 'start', s: 11, c: 't-sec', w: 600 }));
    return c.svg(640, 200, g);
  };

  F.embMap = function (c) {
    var T = c.T, l = c.l, d = c.d2, g = [];
    // illustrative positions on a flat slice; only the two similarity values are from the video's code
    var P = { cat: [210, 120], cats: [175, 92], kitten: [240, 78], dog: [292, 150], mat: [430, 70], car: [520, 190] };
    g.push(c.R(20, 20, 600, 200, 'k-data', { rx: 10 }));
    g.push(c.el('circle', { cx: 225, cy: 112, r: 92, fill: 'none', 'class': 's-accent', 'stroke-dasharray': '5 4' }));
    g.push(c.el('line', { x1: P.cat[0], y1: P.cat[1], x2: P.dog[0], y2: P.dog[1], 'class': 's-accent', 'stroke-width': 2 }), T((P.cat[0] + P.dog[0]) / 2 + 4, (P.cat[1] + P.dog[1]) / 2 + 18, d(0.55), { s: 11, b: 1, c: 't-accent' }));
    g.push(c.el('line', { x1: P.cat[0], y1: P.cat[1], x2: P.mat[0], y2: P.mat[1], 'class': 's-strong', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }), T((P.cat[0] + P.mat[0]) / 2, (P.cat[1] + P.mat[1]) / 2 - 8, d(0.26), { s: 11, b: 1, c: 't-sec' }));
    Object.keys(P).forEach(function (k) {
      var p = P[k], main = k === 'cat';
      g.push(c.el('circle', { cx: p[0], cy: p[1], r: main ? 7 : 5, 'class': main ? 'f-accent' : 'f-sec' }), (k === 'cat' ? T(p[0] - 12, p[1] + 16, k, { a: 'end', s: 13, b: 1 }) : T(p[0] + 10, p[1] + 4, k, { a: 'start', s: 12 })));
    });
    g.push(T(225, 214, l('near'), { s: 11, c: 't-accent', w: 220 }));
    g.push(T(610, 40, l('sim'), { a: 'end', s: 11, c: 't-sec', w: 260 }));
    return c.svg(640, 232, g);
  };

  F.rnnUnroll = function (c) {
    var T = c.T, l = c.l, g = [], W = ['the', 'cat', 'sat', 'on', 'the', 'mat'], NX = ['cat', 'sat', 'on', 'the', 'mat', '.'];
    g.push(c.C(26, 120, 18, 'k-data', 'H₀', { s: 11 }));
    W.forEach(function (w, i) {
      var x = 70 + i * 100;
      g.push(c.A(i ? x - 28 : 44, 120, x - 2, 120));
      g.push(c.B(x, 96, 72, 48, 'learn', l('cell'), 'W, U', { s: 11 }));
      g.push(T(x + 36, 196, w, { s: 13, b: 1 }), c.A(x + 36, 182, x + 36, 146));
      g.push(T(x + 86, 112, 'H' + '₁₂₃₄₅₆'[i], { s: 10, c: 't-sec' }));
      g.push(c.A(x + 36, 96, x + 36, 62));
      g.push(c.B(x + 6, 30, 60, 30, i === 4 ? 'hi' : 'data', NX[i], null, { s: 12 }));
    });
    g.push(T(20, 20, l('pred'), { a: 'start', s: 11, c: 't-sec', w: 400 }));
    g.push(T(640, 228, l('note'), { a: 'end', s: 11, c: 't-sec', w: 600 }));
    return c.svg(680, 238, g);
  };

  F.rnnGrad = function (c) {
    var T = c.T, l = c.l, g = [];
    // values as narrated: word 50 ~2, word 40 ~1e-3, word 20 ~a few 1e-9, word 1 < 1e-13
    var D = [['50', 2, l('v50')], ['40', 1e-3, l('v40')], ['20', 3e-9, l('v20')], ['1', 1e-13, l('v1')]];
    var x0 = 90, x1 = 610;
    function X(v) { return x0 + (Math.log(v) / Math.LN10 + 14) / 15 * (x1 - x0); }
    [-14, -12, -9, -6, -3, 0].forEach(function (e) {
      g.push(c.el('line', { x1: X(Math.pow(10, e)), x2: X(Math.pow(10, e)), y1: 20, y2: 196, 'class': 's-subtle' }));
      g.push(T(X(Math.pow(10, e)), 212, '10' + (e === 0 ? '⁰' : '⁻' + String(-e).split('').map(function (ch) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+ch]; }).join('')), { s: 10, c: 't-mute' }));
    });
    D.forEach(function (r, i) {
      var y = 30 + i * 42;
      g.push(T(x0 - 8, y + 16, l('word').replace('{n}', r[0]), { a: 'end', s: 11, w: 80 }));
      g.push(c.R(x0, y, Math.max(2, X(r[1]) - x0), 24, 'f-accent', { op: 0.35 + 0.15 * (3 - i), rx: 3 }));
      g.push(T(Math.max(X(r[1]), x0) + 8, y + 16, r[2], { a: 'start', s: 11, b: 1, w: 220 }));
    });
    g.push(T(x1, 232, l('axis'), { a: 'end', s: 11, c: 't-sec', w: 520 }));
    return c.svg(640, 242, g);
  };

  F.lstmCell = function (c) {
    var T = c.T, l = c.l, B = c.B, g = [];
    // long-term line
    g.push(T(20, 30, 'C', { s: 13, b: 1 }), c.A(34, 40, 610, 40, { c: 's-accent', sw: 3, acc: 1 }), T(620, 30, 'C', { s: 13, b: 1, a: 'end' }));
    g.push(T(320, 22, l('long'), { s: 11, c: 't-accent', b: 1, w: 300 }));
    g.push(c.C(180, 40, 14, 'k-op', '×'), c.C(330, 40, 14, 'k-op', '+'));
    // four learned layers
    var L4 = [[140, 'σ', l('f')], [250, 'σ', l('i')], [342, 'tanh', l('c')], [470, 'σ', l('o')]];
    L4.forEach(function (q) { g.push(B(q[0] - 4, 146, 82, 44, 'learn', q[1], q[2], { s: 13 })); });
    // input bus
    g.push(c.P('M30 240 L560 240', { noHead: 1, c: 's-sec', sw: 2 }), T(20, 236, 'H', { s: 12, b: 1, a: 'end' }), T(20, 258, 'X', { s: 12, b: 1, a: 'end' }), c.P('M24 254 L40 254 L40 242', { noHead: 1, c: 's-sec' }));
    L4.forEach(function (q) { g.push(c.A(q[0] + 37, 240, q[0] + 37, 192)); });
    g.push(c.A(177, 146, 180, 56));
    g.push(c.C(330, 100, 13, 'k-op', '×'), c.A(287, 146, 320, 110), c.A(379, 146, 340, 110), c.A(330, 87, 330, 56));
    // output
    g.push(c.P('M560 40 L560 92', { noHead: 1, c: 's-accent', sw: 2 }), B(530, 92, 60, 30, 'op', 'tanh', null, { s: 11 }));
    g.push(c.C(560, 160, 13, 'k-op', '×'), c.A(560, 122, 560, 146), c.A(550, 168, 548, 166));
    g.push(c.A(573, 160, 640, 160), T(650, 164, 'H', { s: 13, b: 1, a: 'start' }), T(580, 150, l('short'), { s: 10, c: 't-sec', a: 'start', w: 112 }));
    return c.svg(700, 270, g);
  };

  F.gruCell = function (c) {
    var T = c.T, l = c.l, B = c.B, g = [];
    g.push(T(20, 44, 'H', { s: 13, b: 1 }), c.A(34, 40, 600, 40, { c: 's-accent', sw: 3, acc: 1 }), T(612, 44, 'H', { s: 13, b: 1, a: 'start' }));
    g.push(c.C(420, 40, 16, 'k-op', '⊕', { s: 14 }), T(420, 18, l('blend'), { s: 11, c: 't-accent', b: 1, w: 380 }));
    g.push(B(94, 136, 96, 44, 'learn', 'σ  Z', l('z'), { s: 13 }));
    g.push(B(224, 136, 96, 44, 'learn', 'σ  R', l('r'), { s: 13 }));
    g.push(B(364, 136, 116, 44, 'learn', 'tanh', l('cand'), { s: 13 }));
    g.push(c.P('M30 226 L480 226', { noHead: 1, c: 's-sec', sw: 2 }), T(22, 230, 'X', { s: 12, b: 1, a: 'end' }));
    g.push(c.A(142, 226, 142, 180), c.A(272, 226, 272, 180), c.A(422, 226, 422, 180));
    g.push(c.P('M60 40 L60 110 L330 110', { noHead: 1, c: 's-sec', dash: 1 }), c.C(340, 110, 11, 'k-op', '×', { s: 11 }), c.A(314, 136, 332, 118), c.A(351, 112, 392, 136));
    g.push(c.P('M142 136 L142 70 L404 46', { c: 's-sec' }), c.P('M422 136 L422 58', { c: 's-sec' }));
    g.push(T(520, 120, '(1 − Z)·H + Z·H̃', { s: 12, mono: 1, w: 200 }));
    return c.svg(640, 240, g);
  };
  /* ===== Q4: sentence to sentence ===== */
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

  F.attAlign = function (c) {
    var T = c.T, l = c.l, d = c.d2, g = [];
    var E = ['The', 'cat', 'sat', 'on', 'the', 'mat', '.'], Fr = ['le', 'chat', 'est', 'assis', 'sur', 'le', 'tapis'];
    // strong links described in the narration; numbers only where the video gives them (Marian)
    var strong = { 'chat|cat': d(0.70), 'tapis|mat': d(0.75), 'assis|sat': '' };
    var x0 = 110, y0 = 70, cs = 44;
    E.forEach(function (w, j) { g.push(T(x0 + j * cs + cs / 2, y0 - 10, w, { s: 12, w: cs })); });
    Fr.forEach(function (w, i) {
      g.push(T(x0 - 10, y0 + i * 30 + 20, w, { a: 'end', s: 12, w: 90 }));
      E.forEach(function (e, j) {
        var key = w + '|' + e, st = key in strong, diag = Math.abs(i - j) <= 0 && !st;
        g.push(c.R(x0 + j * cs, y0 + i * 30, cs - 3, 27, st ? 'f-accent' : 'f-accent', { op: st ? 0.9 : diag ? 0.22 : 0.06, rx: 3 }));
        if (st && strong[key]) g.push(T(x0 + j * cs + cs / 2 - 1, y0 + i * 30 + 18, strong[key], { s: 11, b: 1, c: 't-on' }));
      });
    });
    g.push(T(x0 + 3.5 * cs, 28, l('en'), { s: 11, c: 't-sec', w: 320 }), T(20, y0 + 230, l('fr'), { a: 'start', s: 11, c: 't-sec', w: 600 }));
    g.push(T(450, 110, l('k1'), { a: 'start', s: 11, w: 180 }), T(450, 130, l('k2'), { a: 'start', s: 11, w: 180 }), T(450, 150, l('k3'), { a: 'start', s: 11, c: 't-sec', w: 180 }));
    return c.svg(640, 312, g);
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
  var IT = ['The', 'cat', 'sat', 'on', 'the', 'mat', 'because', 'it'];
  F.qkv = function (c) {
    var T = c.T, l = c.l, B = c.B, d = c.d2, g = [];
    var xs = IT.map(function (w, i) { return 40 + i * 76; });
    IT.forEach(function (w, i) {
      var x = xs[i], cat = w === 'cat', it = w === 'it';
      g.push(B(x - 30, 150, 60, 30, it ? 'hi' : 'data', w, null, { s: 12 }));
      if (!it) g.push(B(x - 30, 190, 60, 24, cat ? 'learn' : 'data', cat ? l('kCat') : 'K', null, { s: 10 }));
      if (!it) g.push(c.P('M' + xs[7] + ' 150 Q ' + ((xs[7] + x) / 2) + ' ' + (150 - 30 - (7 - i) * 9) + ' ' + x + ' 152', { noHead: 1, c: 's-accent', sw: cat ? 5 : 1, op: cat ? 1 : 0.35 }));
    });
    g.push(T((xs[1] + xs[7]) / 2, 64, d(0.84), { s: 13, b: 1, c: 't-accent' }), T((xs[1] + xs[7]) / 2, 80, l('wt'), { s: 10, c: 't-sec', w: 260 }));
    g.push(B(xs[7] - 70, 236, 140, 40, 'learn', 'Q', l('qTxt'), { s: 12, ss: 10 }), c.A(xs[7], 236, xs[7], 182));
    g.push(B(xs[1] - 80, 236, 160, 40, 'learn', 'V', l('vTxt'), { s: 12, ss: 10 }), c.A(xs[1], 216, xs[1], 234, { noHead: 1 }));
    g.push(T(20, 22, l('legend'), { a: 'start', s: 11, c: 't-sec', w: 600 }));
    g.push(T(20, 300, l('sum'), { a: 'start', s: 11, c: 't-sec', w: 600 }));
    return c.svg(640, 310, g);
  };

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

  F.heads = function (c) {
    var T = c.T, l = c.l, g = [], xs = IT.map(function (w, i) { return 40 + i * 76; });
    var H = [[1, 's-accent', l('h1'), 't-accent'], [6, 's-neg', l('h2'), 't-neg'], [0, 's-c2', l('h3'), 't-c2']];
    IT.forEach(function (w, i) { g.push(c.B(xs[i] - 30, 110, 60, 30, w === 'it' ? 'hi' : 'data', w, null, { s: 12 })); });
    H.forEach(function (h, k) {
      var tx = xs[h[0]], up = k !== 1;
      var y = up ? 108 : 142, ctrl = up ? 108 - 40 - (7 - h[0]) * 8 : 142 + 46;
      g.push(c.P('M' + xs[7] + ' ' + y + ' Q ' + ((xs[7] + tx) / 2) + ' ' + ctrl + ' ' + tx + ' ' + y, { c: h[1], sw: 3 }));
      g.push(c.R(20 + k * 205, 214, 14, 14, h[1].replace('s-', 'f-'), { rx: 3 }), T(40 + k * 205, 226, l('head').replace('{n}', k + 1) + ': ' + h[2], { a: 'start', s: 11, w: 180 }));
    });
    g.push(T(20, 22, l('top'), { a: 'start', s: 11, c: 't-sec', w: 600 }), T(20, 252, l('concat'), { a: 'start', s: 11, c: 't-sec', w: 600 }));
    return c.svg(640, 262, g);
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

  F.bertMask = function (c) {
    var T = c.T, l = c.l, g = [], W = ['The', '[MASK]', 'sat', 'on', 'the', 'mat', 'and', 'purred'], xs = W.map(function (w, i) { return 46 + i * 78; });
    var strength = [0.35, 0, 0.3, 0.15, 0.2, 0.35, 0.3, 1]; // illustrative, brightest from the last word
    W.forEach(function (w, i) {
      g.push(c.B(xs[i] - 34, 110, 68, 30, i === 1 ? 'hi' : 'data', w, null, { s: 11 }));
      if (i !== 1) g.push(c.P('M' + xs[i] + ' 108 Q ' + ((xs[i] + xs[1]) / 2) + ' ' + (108 - 20 - Math.abs(i - 1) * 9) + ' ' + xs[1] + ' 108', { c: 's-accent', sw: 1 + strength[i] * 4, op: 0.3 + strength[i] * 0.7, noHead: 1 }));
    });
    g.push(c.A(xs[1], 140, xs[1], 166), c.B(xs[1] - 60, 168, 120, 50, 'learn', '1. cat', '2. dog', { s: 13, ss: 12 }));
    g.push(T(240, 186, l('guess'), { a: 'start', s: 11, c: 't-sec', w: 380 }), T(240, 204, l('both'), { a: 'start', s: 11, c: 't-sec', w: 380 }));
    g.push(T(20, 22, l('top'), { a: 'start', s: 11, c: 't-sec', w: 600 }));
    return c.svg(660, 228, g);
  };

  F.bertHeads = function (c) {
    var T = c.T, l = c.l, B = c.B, g = [];
    g.push(T(160, 20, l('clsTitle'), { s: 12, b: 1, w: 300 }));
    ['[CLS]', 'The', 'cat', 'loved', '…'].forEach(function (w, i) { g.push(B(20 + i * 56, 200, 52, 26, i ? 'data' : 'hi', w, null, { s: 10 })); });
    g.push(B(20, 140, 276, 40, 'learn', 'BERT', l('blocks'), { s: 12, ss: 10 }), c.A(150, 198, 150, 182));
    g.push(c.A(46, 140, 46, 112), B(20, 82, 52, 28, 'data', '768', null, { s: 10 }), c.A(72, 96, 100, 96), B(102, 80, 84, 32, 'learn', l('small'), null, { s: 10 }));
    g.push(c.A(186, 96, 206, 96), B(208, 64, 88, 28, 'data', l('neg'), null, { s: 10 }), B(208, 98, 88, 28, 'hi', l('pos'), null, { s: 10 }));
    g.push(c.el('line', { x1: 320, y1: 10, x2: 320, y2: 240, 'class': 's-border' }));
    g.push(T(490, 20, l('qaTitle'), { s: 12, b: 1, w: 320 }), T(340, 46, l('q'), { a: 'start', s: 11, w: 300 }));
    var P = ['The', 'cat', 'sat', 'on', 'the', 'mat', 'because', 'it', 'was', 'tired'];
    var x = 340, y = 80;
    P.forEach(function (w, i) {
      var wd = 14 + w.length * 7.2;
      if (x + wd > 640) { x = 340; y += 60; }
      var ans = i >= 7;
      g.push(B(x, y, wd, 26, ans ? 'hi' : 'data', w, null, { s: 11 }));
      if (i === 7) g.push(T(x + wd / 2, y - 6, l('start'), { s: 10, c: 't-accent', b: 1 }));
      if (i === 9) g.push(T(x + wd / 2, y + 40, l('end'), { s: 10, c: 't-accent', b: 1 }));
      x += wd + 6;
    });
    g.push(T(490, 228, l('span'), { s: 10, c: 't-sec', w: 300 }));
    return c.svg(660, 246, g);
  };

  F.gptGen = function (c) {
    var T = c.T, l = c.l, g = [], prompt = ['the', 'cat', 'sat', 'on', 'the'], gen = ['floor', 'and', 'the', 'cat', 'was', 'still', 'asleep', '.'];
    var boxes = [], all = prompt.concat(gen);
    all.forEach(function (w, i) {
      var x = 16 + i * 48, y = 70;
      var r = c.R(x, y, 44, 30, i < 5 ? 'k-data' : 'k-off', { rx: 6 }), t = T(x + 22, y + 19, w, { s: 10, w: 42 });
      boxes.push([r, t]); g.push(r, t);
    });
    var model = c.B(16, 140, 620, 34, 'learn', l('model'), null, { s: 11 });
    g.push(model);
    var arrowUp = c.el('line', { 'class': 's-accent', 'stroke-width': 2, 'marker-end': 'url(#' + c.uid + 'b)' });
    g.push(arrowUp);
    var top = T(16, 30, '', { a: 'start', s: 11, w: 610 }), note = T(16, 200, l('note'), { a: 'start', s: 11, c: 't-sec', w: 610 });
    g.push(top, note);
    var svg = c.svg(660, 212, g);
    function tick(k) {
      var p = k % (gen.length + 2); // number of generated words shown
      var shown = Math.min(p, gen.length);
      boxes.forEach(function (b, i) {
        var vis = i < 5 + shown;
        b[0].setAttribute('class', i < 5 ? 'k-data' : vis ? (i === 4 + shown ? 'k-hi' : 'k-learn') : 'k-off');
        b[1].setAttribute('visibility', vis ? 'visible' : 'hidden');
        b[1].setAttribute('class', i === 4 + shown && i >= 5 ? 't-on bold' : 't-ink');
      });
      var last = 4 + shown, lx = 16 + last * 48 + 22;
      arrowUp.setAttribute('x1', lx); arrowUp.setAttribute('y1', 138); arrowUp.setAttribute('x2', lx); arrowUp.setAttribute('y2', 104);
      top.textContent = shown === 0 ? l('first') : l('step').replace('{n}', shown);
      svg.setAttribute('data-fig-shown', String(shown));
    }
    return { svg: svg, tick: tick, frames: gen.length + 2 };
  };
  /* ===== Q6: bigger and longer ===== */
  F.moeLayer = function (c) {
    var T = c.T, l = c.l, B = c.B, g = [];
    var sc = [0.9, 0.25, 0.1, 0.3, 0.15, 0.35, 0.2, 0.75]; // illustrative router scores, experts 0 and 7 win (as for "the" in the video)
    g.push(B(20, 110, 60, 36, 'hi', 'the', null, { s: 13 }), c.A(80, 128, 108, 128), B(110, 100, 80, 56, 'learn', l('router'), null, { s: 12 }));
    for (var k = 0; k < 8; k++) {
      var y = 14 + k * 30, win = k === 0 || k === 7;
      g.push(c.R(206, y + 6, sc[k] * 70, 14, win ? 'f-accent' : 'f-sec', { op: win ? 0.9 : 0.35, rx: 2 }));
      g.push(c.A(190, 128, 296, y + 13, { c: win ? 's-accent' : 's-border', sw: win ? 2 : 1, noHead: !win }));
      g.push(B(300, y, 110, 26, win ? 'learn' : 'off', l('expert').replace('{n}', k), null, { s: 10 }));
      if (win) g.push(c.A(410, y + 13, 468, 128, { c: 's-accent', sw: 2 }));
    }
    g.push(c.C(486, 128, 18, 'k-op', 'Σ', { s: 15 }), c.A(504, 128, 532, 128), B(534, 108, 96, 40, 'data', l('out'), null, { s: 11 }));
    g.push(T(241, 268, l('scores'), { s: 10, c: 't-sec', w: 120 }), T(486, 168, l('weighted'), { s: 10, c: 't-sec', w: 150 }));
    return c.svg(640, 278, g);
  };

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

  F.kvGrow = function (c) {
    var T = c.T, l = c.l, nf = c.nf, g = [], steps = [10, 20, 40, 80, 160, 320, 640, 1000], mx = 18432 * 1000;
    g.push(T(20, 24, l('gpt'), { a: 'start', s: 12, b: 1, w: 300 }), T(20, 134, l('mamba'), { a: 'start', s: 12, b: 1, w: 300 }));
    g.push(c.R(20, 34, 600, 40, 'k-off', { rx: 6 }), c.R(20, 144, 600, 40, 'k-off', { rx: 6 }));
    var bar = c.R(20, 34, 0, 40, 'f-accent', { rx: 6 }), box = c.R(20, 144, 600 * 737280 / mx, 40, 'f-c2', { rx: 6 });
    g.push(bar, box);
    var tG = T(20, 96, '', { a: 'start', s: 12, mono: 1, w: 600 }), tM = T(20, 206, '', { a: 'start', s: 12, mono: 1, w: 600 }), tT = T(620, 24, '', { a: 'end', s: 12, b: 1 });
    g.push(tG, tM, tT, T(20, 230, l('note'), { a: 'start', s: 10, c: 't-mute', w: 600 }));
    var svg = c.svg(640, 240, g);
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
    g.push(B(20, 110, 50, 36, 'data', 'X', null, { s: 13 }), c.C(100, 128, 5, 'f-sec'));
    g.push(c.A(70, 128, 95, 128, { noHead: 1 }), c.P('M100 128 L100 60 L128 60', {}), c.P('M100 128 L100 200 L128 200', {}));
    g.push(B(130, 40, 110, 40, 'learn', l('conv'), l('conv4'), { s: 11, ss: 9 }), c.A(240, 60, 268, 60));
    g.push(B(270, 30, 170, 60, 'learn', l('mem'), l('memSub'), { s: 11, ss: 9 }));
    g.push(B(130, 180, 110, 40, 'learn', l('gate'), null, { s: 11 }), c.P('M240 200 L480 200 L480 82', {}));
    g.push(c.A(440, 60, 466, 60), c.C(480, 60, 14, 'k-op', '×'), c.A(494, 60, 530, 60), B(532, 40, 90, 40, 'hi', l('out'), null, { s: 11 }));
    // keep dial
    g.push(T(355, 118, l('keep'), { s: 10, c: 't-sec', w: 200 }));
    [[0.5, l('fade')], [1.0, l('stay')]].forEach(function (k, i) {
      var y = 132 + i * 22, x = 290;
      g.push(T(x - 6, y + 10, c.d2(k[0], 1), { a: 'end', s: 10, b: 1 }));
      for (var j = 0; j < 6; j++) g.push(c.R(x + j * 20, y, 16, 12, 'f-accent', { op: Math.pow(k[0], j) * 0.85 + 0.05, rx: 2 }));
      g.push(T(x + 126, y + 10, k[1], { a: 'start', s: 10, c: 't-sec', w: 110 }));
    });
    return c.svg(640, 234, g);
  };

  F.jamba = function (c) {
    var T = c.T, l = c.l, g = [];
    for (var k = 0; k < 8; k++) {
      var att = k === 4, y = 20 + k * 26;
      g.push(c.B(40, y, 200, 22, att ? 'hi' : 'learn', att ? l('att') : l('mamba'), null, { s: 10, rx: 4 }));
    }
    g.push(c.P('M250 20 L262 20 L262 226 L250 226', { noHead: 1, c: 's-strong' }), T(272, 110, l('ratio'), { a: 'start', s: 12, b: 1, w: 340 }), T(272, 130, l('order'), { a: 'start', s: 10, c: 't-mute', w: 340 }));
    g.push(c.B(272, 150, 160, 28, 'op', l('moe'), null, { s: 10 }), c.B(446, 150, 170, 28, 'data', l('ctx'), null, { s: 10 }));
    g.push(T(20, 248, l('note'), { a: 'start', s: 11, c: 't-sec', w: 600 }));
    return c.svg(640, 258, g);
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
