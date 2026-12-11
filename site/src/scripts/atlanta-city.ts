// @ts-nocheck
/* Atlanta section: a floating 3D geometric city drawn on a 2D canvas (isometric projection, painter's order).
   It builds up from the ground as you scroll through the pinned section, then runs: cars, clouds, a Ferris wheel,
   a helicopter circling the towers. Drag to turn. Still image for reduced motion. Design: docs/design-system.md tokens,
   read from the CSS custom properties on .atl (light + dark in the component styles). Saved design variants: animations/atlanta-city/. */
(function () {
  var sec0 = document.querySelector('.atl');
  if (!sec0) return;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, root = document.documentElement, TAU = Math.PI * 2;
  function rng(s) { return function () { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; }; }
  function rgb(h) { h = h.replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&'); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
  function mix(a, b, t) { return 'rgb(' + Math.round(a[0] + (b[0] - a[0]) * t) + ',' + Math.round(a[1] + (b[1] - a[1]) * t) + ',' + Math.round(a[2] + (b[2] - a[2]) * t) + ')'; }
  function hash(a, b, c, d) { var h = (a * 374761393 + b * 668265263 + c * 2147483647 + d * 1274126177) >>> 0; h = ((h ^ (h >>> 13)) * 1274126177) >>> 0; return (h >>> 0) / 4294967296; }

  // ================= the city builder: one function, four moods =================
  function buildCity(v) {
    var R = rng({ a: 31, b: 31, c: 77, d: 19 }[v]), NB = 7, PITCH = 3, HALF = 7.9, K = 1.5, groups = [], slabs = [], cars = [], boats = [], lamps = [], extras = {}, tid = 0;
    function bc(i) { return (i - 3) * PITCH; }
    function tier(cx, cz, n, hw, y0, y1, o) { o = o || {}; var k = n === 4 ? 1.4142 : 1, top = o.top == null ? 1 : o.top;
      return { id: ++tid, cx: cx, cz: cz, n: n, r0: hw * k, r1: hw * k * top, y0: y0, y1: y1, kind: o.kind || '', win: o.win !== false && y1 - y0 > .7 && !/^(tree|trunk|roof)$/.test(o.kind || '') ? 1 : 0, floors: o.floors, cols: o.cols }; }
    function add(cx, cz, tiers, top, extra) { var g = { cx: cx, cz: cz, t: tiers, top: top }; if (extra) for (var k in extra) g[k] = extra[k]; groups.push(g); return g; }
    function roofStuff(t, cx, cz, hw, h) {
      var r = R();
      if (h > 1.4 && r < .45) t.push(tier(cx + (R() - .5) * hw * .4, cz + (R() - .5) * hw * .4, 4, hw * .2, h, h + .16, { win: false }));
      else if (h > 1.8 && r < .65) t.push(tier(cx, cz, 12, hw * .22, h, h + .3, { win: false, top: .85 }), tier(cx, cz, 12, hw * .26, h + .3, h + .36, { win: false, top: .3 }));   // water tank
      else if (h > 2.2 && r < .85) t.push(tier(cx, cz, 4, .03, h, h + .9 + R() * .5, { win: false }));                                                              // antenna
    }
    function tree(x, z, big) { var s = (big ? .2 : .15) + R() * .05, th = (big ? .5 : .34) + R() * .16;
      add(x, z, [tier(x, z, 4, .035, 0, .14, { kind: 'trunk', win: false }), tier(x, z, 12, s, .12, th, { kind: 'tree', top: .12, win: false })], th); }
    function building(cx, cz, hw, h, style) {
      var t = [], r = R();
      if (style === 'house') { var ww = hw * .82; t.push(tier(cx, cz, 4, ww, 0, Math.min(h, .7), { win: false })); t.push(tier(cx, cz, 4, ww * 1.12, Math.min(h, .7), Math.min(h, .7) + ww * .9, { kind: 'roof', top: 0 })); add(cx, cz, t, Math.min(h, .7) + ww * .9); return; }
      if (r < .5) t.push(tier(cx, cz, 4, hw, 0, h));
      else if (r < .7) { t.push(tier(cx, cz, 4, hw, 0, h * .62)); t.push(tier(cx, cz, 4, hw * .66, h * .62, h)); }
      else if (r < .82) t.push(tier(cx, cz, 12, hw * .95, 0, h));
      else if (r < .92) { t.push(tier(cx, cz, 4, hw, 0, h * .7)); t.push(tier(cx, cz, 4, hw, h * .7, h, { top: .45 })); }
      else { t.push(tier(cx, cz, 4, hw, 0, h * .35)); t.push(tier(cx, cz, 4, hw * .6, h * .35, h)); }
      roofStuff(t, cx, cz, hw, h); add(cx, cz, t, h);
    }
    var Lm = {}, parks = [], river = -1;
    if (v === 'c') { river = 3; Lm = { clock: [4, 2], church: [1, 2], tower1: [5, 5], tower2: [5, 4], pond: [[1, 4], [1, 5]] }; parks = [[1, 4], [1, 5], [2, 5]]; }
    else Lm = { wheel: [2, 3], green: [1, 3], glass: [2, 2], crown: [3, 1], slabA: [4, 1], slabB: [3, 2], dark: [5, 1], office: [5, 3], glassBox: [4, 4], pav: [2, 5], arena: [5, 5] }, parks = [[1, 4], [2, 4], [1, 5]];
    function isPark(i, j) { return parks.some(function (p) { return p[0] === i && p[1] === j; }); }
    function isL(i, j) { return Object.keys(Lm).some(function (k) { var q = Lm[k]; if (k === 'pond') return q.some(function (p) { return p[0] === i && p[1] === j; }); return q[0] === i && q[1] === j; }); }
    // ground blocks and the low-rise fabric
    for (var i = 1; i < NB - 1; i++) for (var j = 1; j < NB - 1; j++) {
      var bx = bc(i), bz = bc(j), dn = Math.hypot(i - 3, j - 3) / 4.2, core = Math.max(0, 1 - dn), park = isPark(i, j);
      slabs.push({ x: bx, z: bz, park: park, pond: v === 'c' && Lm.pond.some(function (p) { return p[0] === i && p[1] === j; }) });
      if (park) { for (var k = 0; k < 9; k++) tree(bx + (R() - .5) * 1.9, bz + (R() - .5) * 1.9, R() < .4); continue; }
      if (isL(i, j)) continue;
      var lot, q = R(), s = 1.0;
      if (q < .32) lot = [[0, 0, s * .9]]; else if (q < .6) lot = [[-.5, 0, s * .45], [.5, 0, s * .45]]; else if (q < .8) lot = [[0, -.5, s * .45], [0, .5, s * .45]]; else lot = [[-.5, -.5, s * .44], [.5, -.5, s * .44], [-.5, .5, s * .44], [.5, .5, s * .44]];
      lot.forEach(function (l) {
        var ox = bx + l[0], oz = bz + l[1];
        if (v === 'c') { var hs = R() < .72; building(ox, oz, l[2], hs ? .5 + R() * .3 : .6 + R() * .9 + core * core * 1.2, hs ? 'house' : ''); if (R() < .5) tree(ox + (R() - .5) * 1.0, oz + .85 * (R() < .5 ? 1 : -1), false); }
        else building(ox, oz, l[2], .35 + R() * .75 + core * core * (R() * (v === 'a' || v === 'd' ? 2.6 : 1.8) + (v === 'a' || v === 'd' ? 1.2 : .8)));
      });
      if (v !== 'c' && R() < .5) { tree(bx - 1.05, bz + (R() - .5) * 1.5, false); tree(bx + 1.05, bz + (R() - .5) * 1.5, false); }
    }
    // landmarks
    var x, z, c;
    if (v === 'c') {
      c = Lm.clock; x = bc(c[0]); z = bc(c[1]); add(x, z, [tier(x, z, 4, .62, 0, 3.0, { kind: 'acc', floors: 12 }), tier(x, z, 4, .7, 3.0, 3.25, { kind: 'acc', win: false }), tier(x, z, 4, .5, 3.25, 4.0, { kind: 'roof', top: 0 })], 4);
      c = Lm.church; x = bc(c[0]); z = bc(c[1]); add(x, z, [tier(x, z, 4, .8, 0, 1.0), tier(x, z, 4, .88, 1.0, 1.7, { kind: 'roof', top: 0 })], 1.7); add(x + .9, z - .9, [tier(x + .9, z - .9, 4, .3, 0, 2.2, { floors: 8 }), tier(x + .9, z - .9, 4, .34, 2.2, 3.0, { kind: 'roof', top: 0 })], 3);
      c = Lm.tower1; x = bc(c[0]); z = bc(c[1]); add(x, z, [tier(x, z, 4, .8, 0, 3.4, { kind: 'glass', floors: 14 }), tier(x, z, 4, .4, 3.4, 3.7, { kind: 'glass', win: false })], 3.7);
      c = Lm.tower2; x = bc(c[0]); z = bc(c[1]); add(x, z, [tier(x, z, 12, .7, 0, 2.7, { floors: 10 }), tier(x, z, 12, .5, 2.7, 2.95, { win: false })], 2.95);
    } else {
      c = Lm.glass; x = bc(c[0]); z = bc(c[1]);
      var ht = v === 'd' ? 9.4 : 8.4;
      add(x, z, [tier(x, z, 4, .95, 0, .7, { kind: 'acc' }), tier(x, z, 12, .66, .7, ht - 1.9, { kind: 'acc', floors: 26 }), tier(x, z, 12, .5, ht - 1.9, ht - 1.45, { kind: 'acc', win: false }), tier(x, z, 12, .06, ht - 1.45, ht, { kind: 'acc', top: .3, win: false })], ht, { towerTop: ht, tx: x, tz: z });
      extras.tower = { x: x, z: z, h: ht };
      c = Lm.crown; x = bc(c[0]); z = bc(c[1]); add(x, z, [tier(x, z, 4, .8, 0, 4.2, { floors: 22 }), tier(x, z, 4, .64, 4.2, 5.2), tier(x, z, 4, .46, 5.2, 5.9), tier(x, z, 4, .3, 5.9, 6.9, { top: 0, win: false })], 6.9); extras.crown = { x: x, z: z, h: 6.9 };
      c = Lm.green; x = bc(c[0]); z = bc(c[1]); add(x, z, [tier(x, z, 4, .85, 0, 3.6, { floors: 16 }), tier(x, z, 4, .68, 3.6, 4.3), tier(x, z, 4, .62, 4.3, 5.1, { kind: 'teal', top: .25, win: false })], 5.1);
      c = Lm.slabA; x = bc(c[0]); z = bc(c[1]); add(x, z, [tier(x, z, 4, .55, 0, 5.5, { floors: 24 }), tier(x, z, 4, .3, 5.5, 5.7, { win: false })], 5.7);
      c = Lm.slabB; x = bc(c[0]) + .3; z = bc(c[1]) - .2; add(x, z, [tier(x, z, 4, .8, 0, 2.4, { floors: 10 }), tier(x, z, 4, .5, 2.4, 3.1)], 3.1);
      c = Lm.dark; x = bc(c[0]); z = bc(c[1]); add(x, z, [tier(x, z, 4, .95, 0, 4.4, { kind: 'slate', floors: 18 }), tier(x, z, 4, .4, 4.4, 4.7, { kind: 'slate', win: false })], 4.7);
      c = Lm.office; x = bc(c[0]); z = bc(c[1]); add(x, z, [tier(x, z, 4, .9, 0, 2.6, { floors: 11 }), tier(x, z, 4, .6, 2.6, 2.9)], 2.9);
      c = Lm.glassBox; x = bc(c[0]); z = bc(c[1]); add(x, z, [tier(x, z, 4, .95, 0, 1.3, { kind: 'glass', floors: 5 }), tier(x, z, 4, .6, 1.3, 1.6)], 1.6);
      c = Lm.pav; x = bc(c[0]); z = bc(c[1]); add(x, z, [tier(x, z, 4, .7, 0, .7), tier(x, z, 4, .8, .7, .82, { win: false })], .82);
      c = Lm.arena; x = bc(c[0]); z = bc(c[1]); add(x, z, [tier(x, z, 12, 1.05, 0, .9, { top: .92, win: false, kind: 'slate' }), tier(x, z, 12, .98, .9, 1.25, { top: .35, win: false })], 1.25);
      c = Lm.wheel; x = bc(c[0]); z = bc(c[1]); add(x - .6, z + 1.0, [tier(x - .6, z + 1.0, 4, .6, 0, .55)], .55); add(x, z, [], 3.6, { wheel: { x: x, z: z, hub: 2.1, r: 1.7 } });
    }
    // lamps along the pavements
    if (v === 'b' || v === 'd') { for (var li = 1; li < NB - 1; li++) for (var lj = 1; lj < NB - 1; lj++) [[-1.18, -1.18], [1.18, 1.18], [-1.18, 1.18], [1.18, -1.18]].forEach(function (o) { if (R() < .55) lamps.push({ x: bc(li) + o[0], z: bc(lj) + o[1] }); }); }
    // cars and boats
    var nCars = v === 'c' ? 16 : 24;
    for (var cI = 0; cI < nCars; cI++) { var road = 1 + Math.floor(R() * 6); if (v === 'c' && road === 3) continue; var dir = R() < .5 ? 1 : -1; cars.push({ road: (road - 3.5) * PITCH, axis: R() < .5 ? 'x' : 'z', dir: dir, off: dir * .16, v: .55 + R() * .5, p0: R() * HALF * 2, col: R() < .3 ? 'acc' : R() < .55 ? 'white' : 'dark' }); }
    if (v === 'c') for (var bI = 0; bI < 4; bI++) boats.push({ z0: R() * HALF * 2, v: .35 + R() * .3, dir: bI % 2 ? 1 : -1, off: (bI % 2 ? .25 : -.25), col: bI % 2 ? 0 : 1 });
    groups.forEach(function (g) { if (g.wheel) { g.top *= K; return; } g.t.forEach(function (t) { if (t.kind === 'tree' || t.kind === 'trunk') return; t.y0 *= K; t.y1 *= K; if (t.floors) t.floors = Math.round(t.floors * 1.3); }); g.top *= K; });
    if (extras.tower) extras.tower.h *= K; if (extras.crown) extras.crown.h *= K;
    return { groups: groups, slabs: slabs, cars: cars, boats: boats, lamps: lamps, extras: extras, river: river, HALF: HALF, PITCH: PITCH, NB: NB, bc: bc, tier: tier };
  }

  // ================= drawing =================
  function make(sec) {
    var v = sec.dataset.v, stage = sec.querySelector('.atl__stage'), cv = stage.querySelector('canvas'), ctx = cv.getContext('2d'), city = buildCity(v), TT = city.tier;
    var HALF = city.HALF, PITCH = city.PITCH, R = rng(900 + v.charCodeAt(0));
    var prog = reduce ? 1 : 0, track = sec.parentElement, dang = 0, drag = false, lx = 0, W = 0, H = 0, dpr = 1, sc = 20, cx0 = 0, cy0 = 0, T0 = performance.now(), C = {}, cA = 1, sA = 0, bob = 0, vis = true, trail = [];
    var KIND = { acc: ['acc', 'accd'], teal: ['teal', 'teald'], slate: ['slate', 'slated'], glass: ['glass', 'glassd'], tree: ['treel', 'treed'], trunk: ['trunk', 'trunk'], roof: ['roof', 'roofd'] };
    var cs = getComputedStyle(stage);
    function tk(n) { return cs.getPropertyValue(n).trim(); }
    function readTokens() {
      ['ground', 'road', 'lane', 'walk', 'wl', 'wd', 'top', 'park', 'treel', 'treed', 'trunk', 'acc', 'accd', 'teal', 'teald', 'slate', 'slated', 'glass', 'glassd', 'slab', 'slabd', 'ring', 'water', 'waterd', 'roof', 'roofd'].forEach(function (k) { var t = tk('--c-' + k); if (t) { C[k] = t; C[k + 'R'] = rgb(t); } });
      C.win = tk('--c-win'); C.lit = tk('--c-lit').split('|').filter(Boolean); C.litp = parseFloat(tk('--c-litp')) || 0; C.edge = tk('--c-edge'); C.lamp = tk('--c-lamp'); C.rim = tk('--c-rim');
      C.cb = tk('--cloud'); C.cs = tk('--cloud-shade'); C.ca = tk('--cloud-a'); C.plane = 'rgb(' + tk('--plane') + ')'; C.trail = tk('--contrail'); C.shadow = tk('--shadow');
    }
    function ease(x) { x = Math.max(0, Math.min(1, x)); return 1 - Math.pow(1 - x, 3); }
    function setProg() { if (reduce) { prog = 1; return; } var rc = track.getBoundingClientRect(), range = Math.max(1, rc.height - sec.offsetHeight); prog = Math.max(0, Math.min(1, -rc.top / (range * .82))); }
    var hintEl = sec.querySelector('[data-hint]');
    function hintText() { if (hintEl) hintEl.textContent = prog > .97 ? 'Drag to turn' : 'Scroll to build · drag to turn'; }
    addEventListener('scroll', function () { setProg(); hintText(); }, { passive: true }); addEventListener('resize', setProg);
    function size() {
      dpr = Math.min(2, devicePixelRatio || 1); W = stage.clientWidth; H = stage.clientHeight; cv.width = W * dpr; cv.height = H * dpr;
      var wide = W > H * 1.2, L = sec.dataset.l, desk = sec.clientWidth > 860; sc = Math.min(H * (wide ? .038 : .032), W * (wide ? .024 : .034)); cx0 = wide ? W * .64 : W / 2; cy0 = H * (wide ? .6 : .62);
      if (desk && L === 'b') { sc = Math.min(H * .026, W * .017); cx0 = W / 2; cy0 = H * .74; }
      if (desk && L === 'c') { sc = Math.min(H * .04, W * .024); cx0 = W * .6; cy0 = H * .64; }
      if (desk && L === 'e') { sc = Math.min(H * .036, W * .022); cx0 = W / 2; cy0 = H * .68; }
      if (desk && L === 'f') { sc = Math.min(H * .032, W * .02); cx0 = W / 2; cy0 = H * .64; }
      if (desk && L === 'd') { sc = Math.min(H * .034, W * .034); cx0 = W / 2; cy0 = H * .64; }
       draw(performance.now());
    }
    function P(x, y, z) { var xr = x * cA - z * sA, zr = x * sA + z * cA; return [cx0 + (xr - zr) * .866 * sc, cy0 + bob + (xr + zr) * .5 * sc - y * sc * .86]; }
    function poly(pts, fill, stroke, lw) { ctx.beginPath(); for (var i = 0; i < pts.length; i++) i ? ctx.lineTo(pts[i][0], pts[i][1]) : ctx.moveTo(pts[i][0], pts[i][1]); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1; ctx.stroke(); } }
    function bil(a, b, c, d, u, w) { var x1 = a[0] + (b[0] - a[0]) * u, y1 = a[1] + (b[1] - a[1]) * u, x2 = d[0] + (c[0] - d[0]) * u, y2 = d[1] + (c[1] - d[1]) * u; return [x1 + (x2 - x1) * w, y1 + (y2 - y1) * w]; }
    function drawTier(t, carCol, g) {
      g = g == null ? 1 : g; if (g <= .005) return;
      var n = t.n, off = n === 4 ? Math.PI / 4 : 0, lk = KIND[t.kind], lightC = lk ? C[lk[0] + 'R'] : C.wlR, darkC = lk ? C[lk[1] + 'R'] : C.wdR;
      if (carCol) { lightC = carCol[0]; darkC = carCol[1]; }
      var bot = [], top = [];
      for (var k = 0; k < n; k++) { var a = off + TAU * k / n; bot.push(P(t.cx + t.r0 * Math.cos(a), t.y0 * g, t.cz + t.r0 * Math.sin(a))); top.push(P(t.cx + t.r1 * Math.cos(a), t.y1 * g, t.cz + t.r1 * Math.sin(a))); }
      for (var f = 0; f < n; f++) {
        var f2 = (f + 1) % n, am = off + TAU * (f + .5) / n, nx0 = Math.cos(am), nz0 = Math.sin(am), nx = nx0 * cA - nz0 * sA, nz = nx0 * sA + nz0 * cA;
        if (nx + nz <= .02) continue;
        var face = [bot[f], bot[f2], top[f2], top[f]];
        poly(face, mix(darkC, lightC, .5 + .5 * (nx - nz) / 1.4142), C.edge ? C.edge : null, .9);
        if (t.win && sc > 7 && g > .9) {
          var fl = t.floors || Math.min(14, Math.floor((t.y1 - t.y0) * 3.4)), cols = t.cols || (n === 4 ? Math.max(2, Math.min(7, Math.round(t.r0 * 1.4142 * 2 * 2.2))) : 3);
          ctx.beginPath();
          for (var q = 1; q < fl; q++) { var u = q / fl; ctx.moveTo(bot[f][0] + (top[f][0] - bot[f][0]) * u, bot[f][1] + (top[f][1] - bot[f][1]) * u); ctx.lineTo(bot[f2][0] + (top[f2][0] - bot[f2][0]) * u, bot[f2][1] + (top[f2][1] - bot[f2][1]) * u); }
          ctx.strokeStyle = C.win; ctx.lineWidth = 1; ctx.stroke();
          if (C.litp > 0 && n === 4) { // lit windows, each cell decided by a stable hash so it never flickers
            var byCol = {}; 
            for (var fi = 0; fi < fl; fi++) for (var ci = 0; ci < cols; ci++) {
              var hh = hash(t.id, f, ci, fi); if (hh > C.litp) continue; var ck = C.lit[Math.floor(hh / C.litp * C.lit.length) % C.lit.length];
              var p1 = bil(bot[f], bot[f2], top[f2], top[f], (ci + .22) / cols, (fi + .25) / fl), p2 = bil(bot[f], bot[f2], top[f2], top[f], (ci + .78) / cols, (fi + .25) / fl), p3 = bil(bot[f], bot[f2], top[f2], top[f], (ci + .78) / cols, (fi + .7) / fl), p4 = bil(bot[f], bot[f2], top[f2], top[f], (ci + .22) / cols, (fi + .7) / fl);
              (byCol[ck] = byCol[ck] || []).push([p1, p2, p3, p4]);
            }
            Object.keys(byCol).forEach(function (col) { ctx.beginPath(); byCol[col].forEach(function (qd) { ctx.moveTo(qd[0][0], qd[0][1]); ctx.lineTo(qd[1][0], qd[1][1]); ctx.lineTo(qd[2][0], qd[2][1]); ctx.lineTo(qd[3][0], qd[3][1]); ctx.closePath(); }); ctx.fillStyle = col; ctx.globalAlpha = .9; ctx.fill(); ctx.globalAlpha = 1; });
          }
        }
      }
      if (t.r1 > .001) poly(top, lk ? mix(lightC, [255, 255, 255], t.kind === 'roof' ? .08 : .22) : (carCol ? mix(lightC, lightC, 0) : C.top), C.edge ? C.edge : null, .9);
    }
    function drawWheel(w, tm) {
      var steps = 60, i, A = tm * .14;
      function wp(a, rad) { return P(w.x + Math.cos(a) * rad, w.hub + Math.sin(a) * rad, w.z); }
      ctx.strokeStyle = C.ring; ctx.lineWidth = Math.max(1.5, sc * .09); ctx.lineCap = 'round';
      [-.9, .9].forEach(function (l) { var a = P(w.x + l, 0, w.z), b = P(w.x, w.hub, w.z); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); });
      ctx.beginPath(); for (i = 0; i <= steps; i++) { var p = wp(i / steps * TAU, w.r); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke();
      ctx.beginPath(); for (i = 0; i <= steps; i++) { var p2 = wp(i / steps * TAU, w.r * .6); i ? ctx.lineTo(p2[0], p2[1]) : ctx.moveTo(p2[0], p2[1]); } ctx.lineWidth = Math.max(1, sc * .05); ctx.globalAlpha = .6; ctx.stroke(); ctx.globalAlpha = 1;
      ctx.lineWidth = Math.max(1, sc * .04); ctx.globalAlpha = .75; ctx.beginPath(); for (i = 0; i < 16; i++) { var a2 = A + i / 16 * TAU, p3 = wp(a2, w.r), h = P(w.x, w.hub, w.z); ctx.moveTo(h[0], h[1]); ctx.lineTo(p3[0], p3[1]); } ctx.stroke(); ctx.globalAlpha = 1;
      for (i = 0; i < 16; i++) { var ga = A + i / 16 * TAU, gp = wp(ga, w.r), gy = P(w.x + Math.cos(ga) * w.r, w.hub + Math.sin(ga) * w.r - .22, w.z); ctx.beginPath(); ctx.arc(gp[0], (gp[1] + gy[1]) / 2, Math.max(2, sc * .13), 0, TAU); ctx.fillStyle = i % 4 === 0 ? C.acc : C.top; ctx.fill(); ctx.strokeStyle = C.ring; ctx.lineWidth = 1; ctx.stroke(); }
      var h2 = P(w.x, w.hub, w.z); ctx.beginPath(); ctx.arc(h2[0], h2[1], Math.max(2.5, sc * .15), 0, TAU); ctx.fillStyle = C.ring; ctx.fill();
    }
    function island() {
      var g = HALF + 1.0, gb = g - 1.6, dep = -2.6, top = [[-g, -g], [g, -g], [g, g], [-g, g]], bot = [[-gb, -gb], [gb, -gb], [gb, gb], [-gb, gb]], nrm = [[0, -1], [1, 0], [0, 1], [-1, 0]];
      for (var f = 0; f < 4; f++) {
        var nx = nrm[f][0] * cA - nrm[f][1] * sA, nz = nrm[f][0] * sA + nrm[f][1] * cA; if (nx + nz <= .02) continue; var f2 = (f + 1) % 4;
        var face = [P(top[f][0], 0, top[f][1]), P(top[f2][0], 0, top[f2][1]), P(bot[f2][0], dep, bot[f2][1]), P(bot[f][0], dep, bot[f][1])];
        var gr = ctx.createLinearGradient(0, face[0][1], 0, face[3][1] + 2); gr.addColorStop(0, mix(C.slabdR, C.slabR, .35 + .4 * (nx - nz + 1.4) / 2.8)); gr.addColorStop(1, mix(C.slabdR, C.slabdR, 0));
        poly(face, gr, null);
        ctx.strokeStyle = C.rim; ctx.globalAlpha = .85; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(face[0][0], face[0][1]); ctx.lineTo(face[1][0], face[1][1]); ctx.stroke(); ctx.globalAlpha = 1;
      }
    }
    // sky bits
    function cloud(s, a, seed) { var r = rng(seed), n = 6, p = [], i; for (i = 0; i < n; i++) p.push({ dx: (i / (n - 1) - .5) * .8 + (r() - .5) * .1, dy: (r() - .5) * .2 - Math.sin(i / (n - 1) * Math.PI) * .12, rr: .16 + r() * .1 + Math.sin(i / (n - 1) * Math.PI) * .1 }); return { s: s, a: a, puffs: p, x: 0, y: 0 }; }
    function drawCloud(cl) {
      var A = parseFloat(C.ca) * cl.a;
      cl.puffs.forEach(function (p) { var px = cl.x + p.dx * cl.s, py = cl.y + p.dy * cl.s, rr = p.rr * cl.s, g = ctx.createRadialGradient(px, py + rr * .35, rr * .1, px, py + rr * .35, rr * 1.05); g.addColorStop(0, 'rgba(' + C.cs + ',' + (A * .55) + ')'); g.addColorStop(1, 'rgba(' + C.cs + ',0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(px, py + rr * .35, rr * 1.05, 0, TAU); ctx.fill(); });
      cl.puffs.forEach(function (p) { var px = cl.x + p.dx * cl.s, py = cl.y + p.dy * cl.s, rr = p.rr * cl.s, g = ctx.createRadialGradient(px - rr * .2, py - rr * .3, rr * .1, px, py, rr); g.addColorStop(0, 'rgba(' + C.cb + ',' + A + ')'); g.addColorStop(.7, 'rgba(' + C.cb + ',' + (A * .75) + ')'); g.addColorStop(1, 'rgba(' + C.cb + ',0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(px, py, rr, 0, TAU); ctx.fill(); });
    }
    var backC = [], frontC = [], q2; for (q2 = 0; q2 < 7; q2++) backC.push({ cl: cloud(150 + R() * 130, .5 + R() * .4, 100 + q2), fx: R(), fy: .04 + R() * .55, v: 5 + R() * 8 }); for (q2 = 0; q2 < 3; q2++) frontC.push({ cl: cloud(240 + R() * 140, .2, 200 + q2), fx: R(), fy: .84 + R() * .12, v: 9 + R() * 7 });
    function plane(x, y, ang, s, t) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); ctx.fillStyle = C.plane;
      ctx.beginPath(); ctx.moveTo(24, 0); ctx.quadraticCurveTo(26, -3.4, 18, -3.8); ctx.lineTo(-20, -3.2); ctx.quadraticCurveTo(-26, -2, -26, 0); ctx.quadraticCurveTo(-26, 2, -20, 3.2); ctx.lineTo(18, 3.8); ctx.quadraticCurveTo(26, 3.4, 24, 0); ctx.fill();
      ctx.beginPath(); ctx.moveTo(6, -3); ctx.lineTo(-8, -22); ctx.lineTo(-13, -22); ctx.lineTo(-7, -3); ctx.fill(); ctx.beginPath(); ctx.moveTo(6, 3); ctx.lineTo(-8, 22); ctx.lineTo(-13, 22); ctx.lineTo(-7, 3); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-18, -2.6); ctx.lineTo(-25, -10); ctx.lineTo(-27.5, -10); ctx.lineTo(-24, -2.6); ctx.fill(); ctx.beginPath(); ctx.moveTo(-18, 2.6); ctx.lineTo(-25, 10); ctx.lineTo(-27.5, 10); ctx.lineTo(-24, 2.6); ctx.fill();
      var bl = Math.sin(t * 7) > .6 ? 1 : .15; ctx.fillStyle = 'rgba(255,70,70,' + bl + ')'; ctx.beginPath(); ctx.arc(-11, -22, 1.6, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(70,255,140,' + bl + ')'; ctx.beginPath(); ctx.arc(-11, 22, 1.6, 0, TAU); ctx.fill(); ctx.restore();
    }
    function drawHeli(h, tm) {
      var p = P(h.x, h.y, h.z), p2 = P(h.x2, h.y, h.z2), dir = p2[0] >= p[0] ? 1 : -1, s = Math.max(.75, sc / 20) * (1 + h.d * .022), ra = tm * 48, pl = 'rgb(' + tk('--plane') + ')';
      ctx.save(); ctx.translate(p[0], p[1]); ctx.scale(dir * s, s); ctx.rotate(.07);
      // tail boom, fin
      ctx.fillStyle = pl; ctx.beginPath(); ctx.moveTo(-8, -3.5); ctx.lineTo(-31, -3); ctx.lineTo(-31, -1); ctx.lineTo(-8, 3); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-26, -2.5); ctx.lineTo(-33, -11); ctx.lineTo(-29.5, -11); ctx.lineTo(-23, -2.5); ctx.closePath(); ctx.fill();
      // body
      ctx.beginPath(); ctx.ellipse(0, 0, 13.5, 7.6, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = C.accR ? 'rgb(' + C.accR.join(',') + ')' : '#468CD7'; ctx.beginPath(); ctx.ellipse(-1, 3.4, 12, 2.2, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(165,201,225,.95)'; ctx.beginPath(); ctx.ellipse(6.5, -1.6, 6.2, 4.6, -.12, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.ellipse(8.2, -3.2, 2.6, 1.3, -.4, 0, TAU); ctx.fill();
      // skids
      ctx.strokeStyle = pl; ctx.lineWidth = 1.6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-10, 11); ctx.lineTo(11, 11); ctx.moveTo(-6, 6.6); ctx.lineTo(-6, 11); ctx.moveTo(6, 6.8); ctx.lineTo(6, 11); ctx.stroke();
      // mast and main rotor
      ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, -7); ctx.lineTo(0, -11); ctx.stroke();
      ctx.fillStyle = 'rgba(' + tk('--plane') + ',.13)'; ctx.beginPath(); ctx.ellipse(0, -11, 30, 3.4, 0, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(' + tk('--plane') + ',.8)'; ctx.lineWidth = 1.7; ctx.beginPath(); ctx.moveTo(-30 * Math.cos(ra), -11 - 3.4 * Math.sin(ra)); ctx.lineTo(30 * Math.cos(ra), -11 + 3.4 * Math.sin(ra)); ctx.moveTo(-30 * Math.sin(ra), -11 + 3.4 * Math.cos(ra)); ctx.lineTo(30 * Math.sin(ra), -11 - 3.4 * Math.cos(ra)); ctx.stroke();
      // tail rotor
      ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-31.5, -8 - 4.5 * Math.cos(ra * 1.3)); ctx.lineTo(-31.5, -8 + 4.5 * Math.cos(ra * 1.3)); ctx.stroke();
      // lights
      ctx.fillStyle = 'rgba(255,70,70,' + (Math.sin(tm * 6) > .2 ? 1 : .2) + ')'; ctx.beginPath(); ctx.arc(-31, -10.5, 1.3, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,' + (Math.sin(tm * 6 + 3) > .85 ? 1 : 0) + ')'; ctx.beginPath(); ctx.arc(0, 8, 1.6, 0, TAU); ctx.fill();
      ctx.restore();
    }
    var balloons = [{ x: .2, y: .55, c: '#f0805a', s: 1, v: .004 }, { x: .5, y: .8, c: '#f4c542', s: .8, v: .006 }, { x: .78, y: .4, c: '#6aa0ff', s: .9, v: .005 }];
    function balloon(b, t) { var bx = ((b.x + t * .006) % 1.2 - .1) * W, by = (b.y - ((t * b.v) % .9) * .4 + Math.sin(t * .7 + b.x * 9) * .01) * H, r = 14 * b.s * Math.max(1, sc / 22);
      ctx.save(); ctx.translate(bx, by); ctx.strokeStyle = 'rgba(80,60,40,.6)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-r * .55, r * .8); ctx.lineTo(-r * .3, r * 1.9); ctx.moveTo(r * .55, r * .8); ctx.lineTo(r * .3, r * 1.9); ctx.stroke(); ctx.fillStyle = '#7a5a3a'; ctx.fillRect(-r * .35, r * 1.9, r * .7, r * .45);
      var g = ctx.createRadialGradient(-r * .3, -r * .3, r * .1, 0, 0, r * 1.1); g.addColorStop(0, '#fff'); g.addColorStop(.25, b.c); g.addColorStop(1, b.c); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, r, r * 1.15, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.ellipse(0, 0, r * .45, r * 1.15, 0, 0, TAU); ctx.stroke(); ctx.restore(); }

    function draw(now) {
      readTokens(); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      var tm = reduce ? 6 : (now - T0) / 1000, ang = dang + (reduce ? 0 : Math.sin(tm * .12) * .3); cA = Math.cos(ang); sA = Math.sin(ang); var ia = ease(prog / .22); bob = (reduce ? 0 : Math.sin(tm * .9) * 7 * ia) + (1 - ia) * sc * 3;
      backC.forEach(function (o) { o.cl.x = ((o.fx * (W + 600) + tm * o.v) % (W + 600)) - 300; o.cl.y = o.fy * H; drawCloud(o.cl); });
      if (v === 'c') balloons.forEach(function (b) { balloon(b, tm); });
      
      // searchlights (night)
      if (v === 'd') { ctx.save(); ctx.globalCompositeOperation = 'lighter'; [city.extras.tower, city.extras.crown].forEach(function (e, k) { if (!e) return; var p = P(e.x, e.h, e.z), sw = Math.sin(tm * .7 + k * 2) * .6, len = H * .75, x2 = p[0] + Math.sin(sw) * len * .7, y2 = p[1] - Math.cos(sw) * len, wd = 26;
        var g = ctx.createLinearGradient(p[0], p[1], x2, y2); g.addColorStop(0, k ? 'rgba(255,79,216,.45)' : 'rgba(54,224,255,.45)'); g.addColorStop(1, 'rgba(54,224,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(p[0] - 2, p[1]); ctx.lineTo(p[0] + 2, p[1]); ctx.lineTo(x2 + wd, y2); ctx.lineTo(x2 - wd, y2); ctx.fill(); }); ctx.restore(); }
      // shadow under the island
      var sb = bob; bob = 0; var sp = P(0, -2.6, 0); bob = sb; var shr = sc * 7, scy = sp[1] + sc * 2.4, gsh = ctx.createRadialGradient(sp[0], scy, 0, sp[0], scy, shr); gsh.addColorStop(0, 'rgba(' + C.shadow + ',.32)'); gsh.addColorStop(1, 'rgba(' + C.shadow + ',0)');
      ctx.save(); ctx.translate(0, scy); ctx.scale(1, .22); ctx.translate(0, -scy); ctx.fillStyle = gsh; ctx.beginPath(); ctx.arc(sp[0], scy, shr, 0, TAU); ctx.fill(); ctx.restore();
      ctx.globalAlpha = ia; island();
      var g2 = HALF + 1.0; poly([P(-g2, 0, -g2), P(g2, 0, -g2), P(g2, 0, g2), P(-g2, 0, g2)], C.ground, null);
      poly([P(-HALF, 0, -HALF), P(HALF, 0, -HALF), P(HALF, 0, HALF), P(-HALF, 0, HALF)], C.road, null);
      city.slabs.forEach(function (s) { var h = 1.15; poly([P(s.x - h, 0, s.z - h), P(s.x + h, 0, s.z - h), P(s.x + h, 0, s.z + h), P(s.x - h, 0, s.z + h)], s.park ? C.park : C.walk, null); if (s.pond) { var c = P(s.x, 0, s.z); ctx.fillStyle = C.water; ctx.beginPath(); ctx.ellipse(c[0], c[1], sc * 1.1, sc * .55, 0, 0, TAU); ctx.fill(); } });
      ctx.save(); ctx.setLineDash([sc * .32, sc * .28]); ctx.strokeStyle = C.lane; ctx.lineWidth = Math.max(1, sc * .07);
      for (var r = 1; r < 7; r++) { if (city.river === r - 0 && v === 'c') continue; var rc = (r - 3.5) * PITCH, a1 = P(rc, 0, -HALF), b1 = P(rc, 0, HALF), c1 = P(-HALF, 0, rc), d1 = P(HALF, 0, rc); ctx.beginPath(); if (!(v === 'c' && r === 3)) { ctx.moveTo(a1[0], a1[1]); ctx.lineTo(b1[0], b1[1]); } ctx.moveTo(c1[0], c1[1]); ctx.lineTo(d1[0], d1[1]); ctx.stroke(); }
      ctx.restore();
      if (v === 'c') { // river with bridges
        var rx = (3 - 3.5) * PITCH, wd = .85; poly([P(rx - wd, 0, -HALF), P(rx + wd, 0, -HALF), P(rx + wd, 0, HALF), P(rx - wd, 0, HALF)], C.water, null);
        ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1; ctx.beginPath(); for (var w1 = 0; w1 < 26; w1++) { var wz = ((w1 * 1.7 + tm * .6) % (HALF * 2)) - HALF, wo = ((w1 * 37) % 10 - 5) * .1; var q1 = P(rx + wo, 0, wz), q3 = P(rx + wo, 0, wz + .5); ctx.moveTo(q1[0], q1[1]); ctx.lineTo(q3[0], q3[1]); } ctx.stroke();
        for (var br = 1; br < 7; br++) { var bz = (br - 3.5) * PITCH; poly([P(rx - wd - .15, .06, bz - .42), P(rx + wd + .15, .06, bz - .42), P(rx + wd + .15, .06, bz + .42), P(rx - wd - .15, .06, bz + .42)], C.road, C.walk, 1.5); }
      }
      ctx.globalAlpha = 1;
      // standing things back to front
      var maxTop = 1; city.groups.forEach(function (gr) { maxTop = Math.max(maxTop, gr.top); });
      city.groups.forEach(function (gr, gi) { var dl = .5 * Math.pow(gr.top / maxTop, .8) + .1 * hash(gi, 7, 3, 1); gr.g = ease((prog - .14 - dl * .6) / .3); });
      var carA = Math.max(0, Math.min(1, (prog - .82) / .18));
      var items = city.groups.map(function (gr) { return { d: (gr.cx * cA - gr.cz * sA) + (gr.cx * sA + gr.cz * cA), gr: gr }; });
      city.cars.forEach(function (cr) { var along = ((cr.p0 + cr.dir * cr.v * tm) % (HALF * 2) + HALF * 2) % (HALF * 2) - HALF, x = cr.axis === 'x' ? along : cr.road + cr.off, z = cr.axis === 'x' ? cr.road + cr.off : along;
        var t = TT(x, z, 4, .09, 0, .1, { win: false }); t.car = cr.col === 'acc' ? [C.accR, C.accdR] : cr.col === 'dark' ? [[60, 70, 84], [28, 34, 42]] : [[250, 250, 252], [200, 205, 212]];
        if (v === 'd') { var bx = cr.axis === 'x' ? x - cr.dir * 1.3 : x, bz = cr.axis === 'x' ? z : z - cr.dir * 1.3, p0 = P(x, .08, z), p1 = P(bx, .08, bz), gl = ctx.createLinearGradient(p0[0], p0[1], p1[0], p1[1]); gl.addColorStop(0, cr.col === 'acc' ? 'rgba(255,79,216,.8)' : 'rgba(54,224,255,.8)'); gl.addColorStop(1, 'rgba(54,224,255,0)'); ctx.strokeStyle = gl; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke(); }
        if (carA > 0) items.push({ d: (x * cA - z * sA) + (x * sA + z * cA), a: carA, gr: { cx: x, cz: z, t: [t], top: .1 } }); });
      city.boats.forEach(function (b) { var rx = (3 - 3.5) * PITCH, z = ((b.z0 + b.dir * b.v * tm) % (HALF * 2) + HALF * 2) % (HALF * 2) - HALF, x = rx + b.off, t = TT(x, z, 4, .17, 0, .16, { win: false }); t.car = b.col ? [[250, 250, 252], [200, 205, 212]] : [[240, 128, 90], [196, 85, 58]];
        var cab = TT(x, z, 4, .09, .16, .3, { win: false }); cab.car = [[250, 250, 252], [200, 205, 212]]; if (carA > 0) items.push({ d: (x * cA - z * sA) + (x * sA + z * cA), a: carA, gr: { cx: x, cz: z, t: [t, cab], top: .3 } }); });
      var heliA = reduce ? 0 : Math.max(0, Math.min(1, (prog - .86) / .12));
      if (heliA > 0) { var hr = 10.6, ha = tm * .5, hx = Math.cos(ha) * hr, hz = Math.sin(ha) * hr, hy = 8.6 + Math.sin(tm * .8) * .8, hx2 = Math.cos(ha + .04) * hr, hz2 = Math.sin(ha + .04) * hr, hd = (hx * cA - hz * sA) + (hx * sA + hz * cA);
        items.push({ d: hd, a: heliA, heli: { x: hx, y: hy, z: hz, x2: hx2, z2: hz2, d: hd } }); }
      if (v === 'd' && city.extras.tower) { var e = city.extras.tower; items.push({ d: (e.x * cA - e.z * sA) + (e.x * sA + e.z * cA) + .01, gr: { cx: e.x, cz: e.z, t: [], top: e.h, orbit: e } }); }
      items.sort(function (p, q) { return p.d - q.d; });
      items.forEach(function (it) {
        ctx.globalAlpha = it.a == null ? 1 : it.a;
        if (it.heli) { drawHeli(it.heli, tm); ctx.globalAlpha = 1; return; }
        if (it.gr.wheel) { ctx.globalAlpha = it.gr.g; if (it.gr.g > .02) drawWheel(it.gr.wheel, tm); }
        else if (it.gr.orbit) { var e = it.gr.orbit, oy = e.h - 2.6 + Math.sin(tm * .8) * .25, pts = []; ctx.strokeStyle = C.ring; ctx.lineWidth = 2; ctx.beginPath(); for (var k = 0; k <= 48; k++) { var an2 = k / 48 * TAU, pp = P(e.x + Math.cos(an2) * 1.6, oy, e.z + Math.sin(an2) * 1.6); k ? ctx.lineTo(pp[0], pp[1]) : ctx.moveTo(pp[0], pp[1]); } ctx.stroke();
          for (var s2 = 0; s2 < 2; s2++) { var a3 = tm * 1.1 + s2 * Math.PI, sp2 = P(e.x + Math.cos(a3) * 1.6, oy, e.z + Math.sin(a3) * 1.6); ctx.beginPath(); ctx.arc(sp2[0], sp2[1], Math.max(3, sc * .2), 0, TAU); ctx.fillStyle = s2 ? '#ff4fd8' : '#36e0ff'; ctx.fill(); } }
        else it.gr.t.forEach(function (t) { drawTier(t, t.car, t.car ? 1 : it.gr.g); });
        ctx.globalAlpha = 1;
      });
      // lamps glow
      if (city.lamps.length && C.lamp) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; city.lamps.forEach(function (l, k) { var p0 = P(l.x, 0, l.z), p1 = P(l.x, .55, l.z), fl = .8 + .2 * Math.sin(tm * 2 + k); ctx.strokeStyle = C.lamp; ctx.globalAlpha = .55; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke(); ctx.globalAlpha = 1; var rad = sc * (.55 + .1 * fl), g = ctx.createRadialGradient(p1[0], p1[1], 0, p1[0], p1[1], rad); g.addColorStop(0, C.lamp); g.addColorStop(1, 'rgba(255,200,100,0)'); ctx.globalAlpha = .75 * fl; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p1[0], p1[1], rad, 0, TAU); ctx.fill(); ctx.globalAlpha = 1; }); ctx.restore(); }
      // blinking aviation light on the tallest tower
      if (prog > .95 && city.extras.tower && (v === 'a' || v === 'b' || v === 'd')) { var te = city.extras.tower, tp = P(te.x, te.h, te.z); ctx.beginPath(); ctx.arc(tp[0], tp[1], Math.max(2, sc * .1), 0, TAU); ctx.fillStyle = 'rgba(255,70,70,' + (Math.sin(tm * 3) > 0 ? 1 : .15) + ')'; ctx.fill(); }
      frontC.forEach(function (o) { o.cl.x = ((o.fx * (W + 800) + tm * o.v) % (W + 800)) - 400; o.cl.y = o.fy * H; drawCloud(o.cl); });
    }
    stage.addEventListener('pointerdown', function (e) { drag = true; lx = e.clientX; stage.setPointerCapture(e.pointerId); });
    stage.addEventListener('pointermove', function (e) { if (!drag) return; dang += (e.clientX - lx) * .008; lx = e.clientX; if (reduce) draw(performance.now()); });
    ['pointerup', 'pointercancel'].forEach(function (nm) { stage.addEventListener(nm, function () { drag = false; }); });
    new MutationObserver(function () { size(); }).observe(sec, { attributes: true, attributeFilter: ['data-l'] }); setProg(); new ResizeObserver(size).observe(stage); size();
    new IntersectionObserver(function (e) { vis = e[0].isIntersecting; }).observe(stage);
    if (!reduce) requestAnimationFrame(function tick(now) { if (vis) draw(now); requestAnimationFrame(tick); });
    new MutationObserver(function () { draw(performance.now()); }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  }
  make(sec0);
})();
