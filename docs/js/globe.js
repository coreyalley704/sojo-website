/* SOJO outreach: spinning globe (PC Dec 25 12:47pm). Uses d3-geo + topojson, data in world-110m.js. */
(function () {
  var wrap = document.querySelector('.gl-wrap'), svg = wrap && wrap.querySelector('.gl-svg');
  if (!svg || !window.d3 || !d3.geoOrthographic || !window.topojson || !window.SOJO_WORLD) return;
  var NS = 'http://www.w3.org/2000/svg', R = 286;
  var HOME = [-80.58, 35.41];
  var P = window.SOJO_PLACES || [];
  var HI = window.SOJO_HI || {};
  var proj = d3.geoOrthographic().scale(R).translate([300, 300]).clipAngle(90).precision(.4).rotate([20, -12]);
  var path = d3.geoPath(proj);
  var countries = topojson.feature(SOJO_WORLD, SOJO_WORLD.objects.countries).features;
  var grat = d3.geoGraticule().step([20, 20])();
  function el(t, a, p) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); (p || svg).appendChild(e); return e; }
  while (svg.firstChild) svg.removeChild(svg.firstChild);
  svg.setAttribute('viewBox', '0 0 600 640');
  var defs = el('defs', {});
  defs.innerHTML = '<radialGradient id="glsh2" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#FFFCFA" stop-opacity=".55"/><stop offset=".55" stop-color="#FFFCFA" stop-opacity="0"/><stop offset="1" stop-color="#302E2A" stop-opacity=".28"/></radialGradient>';
  el('ellipse', { cx: 300, cy: 612, rx: 210, ry: 14, fill: '#302E2A', opacity: '.12' });
  el('circle', { cx: 300, cy: 300, r: R + 10, fill: 'none', stroke: '#D0E2DC', 'stroke-width': 6, opacity: '.6' });
  el('circle', { cx: 300, cy: 300, r: R, fill: '#D0E2DC' });
  var gGrat = el('path', { fill: 'none', stroke: '#FFFCFA', 'stroke-width': '.8', opacity: '.7' });
  var gLand = el('path', { fill: '#A6A98E', stroke: '#FFFCFA', 'stroke-width': '.4' });
  var hiEls = [];
  countries.forEach(function (f) { var k = HI[f.properties.name]; if (k) hiEls.push([el('path', { 'class': 'gl-c', 'data-p': k }), f]); });
  var others = { type: 'FeatureCollection', features: countries.filter(function (f) { return !HI[f.properties.name]; }) };
  var arcs = P.map(function (p) {
    var it = d3.geoInterpolate(HOME, p.ll), c = [];
    for (var i = 0; i <= 80; i++) c.push(it(i / 80));
    return [el('path', { 'class': 'gl-arc', 'data-p': p.k }), { type: 'LineString', coordinates: c }];
  });
  el('circle', { cx: 300, cy: 300, r: R, fill: 'url(#glsh2)', 'pointer-events': 'none' });
  var home = el('g', { 'class': 'gl-pin gl-homepin', 'data-p': 'home', tabindex: 0, role: 'button', 'aria-label': 'SOJO Church, Concord, North Carolina' });
  var hd = el('circle', { r: 9, fill: '#EDCD96', stroke: '#302E2A', 'stroke-width': 2 }, home);
  var ht = el('text', { 'class': 'gl-lbl', 'text-anchor': 'middle' }, home); ht.textContent = 'SOJO';
  var pins = P.map(function (p) {
    var g = el('g', { 'class': 'gl-pin', 'data-p': p.k, tabindex: 0, role: 'button', 'aria-label': p.name });
    el('circle', { r: 16, fill: 'transparent' }, g); el('circle', { 'class': 'gl-dot', r: 7 }, g); el('circle', { 'class': 'gl-pulse', r: 7 }, g);
    var t = el('text', { 'class': 'gl-lbl', 'data-p': p.k }, g); t.textContent = p.name;
    return [g, t, p];
  });
  el('circle', { cx: 300, cy: 300, r: R, fill: 'none', stroke: '#302E2A', 'stroke-width': 1.5, 'pointer-events': 'none' });
  var calls = {}; wrap.querySelectorAll('.gl-call').forEach(function (c) { calls[c.getAttribute('data-p')] = c; });
  var picked = null;
  function vis(ll) { var r = proj.rotate(); return d3.geoDistance(ll, [-r[0], -r[1]]) < Math.PI / 2 - .02; }
  function place(g, ll) { var xy = proj(ll), v = vis(ll); g.setAttribute('transform', 'translate(' + xy[0].toFixed(1) + ' ' + xy[1].toFixed(1) + ')'); g.style.display = v ? '' : 'none'; return [xy, v]; }
  function render() {
    gGrat.setAttribute('d', path(grat) || ''); gLand.setAttribute('d', path(others) || '');
    hiEls.forEach(function (h) { h[0].setAttribute('d', path(h[1]) || ''); });
    arcs.forEach(function (a) { a[0].setAttribute('d', path(a[1]) || ''); });
    place(home, HOME); ht.setAttribute('y', -16);
    pins.forEach(function (q) { var r = place(q[0], q[2].ll); var left = r[0][0] > 430; q[1].setAttribute('x', left ? -12 : 12); q[1].setAttribute('y', 4); q[1].setAttribute('text-anchor', left ? 'end' : 'start'); });
    for (var k in calls) {
      var ll = k === 'home' ? HOME : (P.filter(function (p) { return p.k === k; })[0] || {}).ll;
      if (!ll) continue;
      var xy = proj(ll), c = calls[k], v = vis(ll);
      c.style.left = (xy[0] / 600 * 100) + '%'; c.style.top = (xy[1] / 640 * 100) + '%';
      c.classList.toggle('gl-call-l', xy[0] > 372);
      c.style.visibility = v ? '' : 'hidden';
    }
  }
  // spin, drag and turn-to-place
  var spin = true, last = 0, anim = null, dragging = null, reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function tick(t) {
    if (anim) {
      var f = Math.min(1, (t - anim.t0) / 1100), e = f < .5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2;
      proj.rotate([anim.a[0] + (anim.b[0] - anim.a[0]) * e, anim.a[1] + (anim.b[1] - anim.a[1]) * e]); render();
      if (f >= 1) anim = null;
    } else if (spin && !dragging && !reduce && t - last > 30) {
      var r = proj.rotate(); proj.rotate([r[0] + .12, r[1]]); render(); last = t;
    }
    requestAnimationFrame(tick);
  }
  window.glTurnTo = function (k) {
    var ll = k === 'home' ? HOME : (P.filter(function (p) { return p.k === k; })[0] || {}).ll; if (!ll) return;
    var r = proj.rotate(), to = [-ll[0], -Math.max(-35, Math.min(35, ll[1])) * .8];
    var d = ((to[0] - r[0]) % 360 + 540) % 360 - 180;
    spin = false; anim = { t0: performance.now(), a: [r[0], r[1]], b: [r[0] + d, to[1]] };
    clearTimeout(window.glResume); window.glResume = setTimeout(function () { spin = true; }, 9000);
  };
  svg.addEventListener('pointerdown', function (e) {
    if (e.target.closest && e.target.closest('.gl-pin')) return;
    dragging = { x: e.clientX, y: e.clientY, r: proj.rotate() }; spin = false; svg.setPointerCapture(e.pointerId);
  });
  svg.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var s = 600 / svg.getBoundingClientRect().width * .3;
    proj.rotate([dragging.r[0] + (e.clientX - dragging.x) * s, Math.max(-50, Math.min(50, dragging.r[1] - (e.clientY - dragging.y) * s))]); render();
  });
  function endDrag() { if (dragging) { dragging = null; clearTimeout(window.glResume); window.glResume = setTimeout(function () { spin = true; }, 6000); } }
  svg.addEventListener('pointerup', endDrag); svg.addEventListener('pointercancel', endDrag);
  svg.style.touchAction = 'pan-y'; svg.style.cursor = 'grab';
  render(); requestAnimationFrame(tick);
  if (window.glPickNow) window.glPickNow();
})();
