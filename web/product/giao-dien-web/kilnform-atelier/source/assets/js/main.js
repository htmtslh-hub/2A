(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('has-js');

  var navToggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('navigation');
  var motionBtn = document.getElementById('motionToggleBtn');
  var controls = document.getElementById('vessel-controls');
  var exportBar = document.getElementById('export-bar');

  if (navToggle) navToggle.hidden = false;
  if (motionBtn) motionBtn.hidden = false;
  if (controls) controls.hidden = false;
  if (exportBar) exportBar.hidden = false;

  /* --- Mobile menu --- */
  var mq = window.matchMedia('(max-width: 860px)');
  function closeMenu(returnFocus) {
    if (!navToggle || !nav) return;
    nav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    if (returnFocus) navToggle.focus();
  }
  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      var open = navToggle.getAttribute('aria-expanded') === 'true';
      nav.classList.toggle('is-open', !open);
      navToggle.setAttribute('aria-expanded', String(!open));
    });
    nav.addEventListener('click', function (e) {
      if (e.target && e.target.closest('a') && mq.matches) closeMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) closeMenu(true);
    });
    var syncBp = function () {
      if (!mq.matches) closeMenu(false);
    };
    if (mq.addEventListener) mq.addEventListener('change', syncBp);
    window.addEventListener('resize', syncBp);
  }

  /* --- Ceramic specimen catalog (4 vessels × 4 mineral glazes × 3 scales) --- */
  var VESSELS = {
    amphora: {
      name: 'Amphora Tall',
      height: 310,
      rim: 146,
      weight: 1420,
      path: 'M190 78 L266 78 L254 114 C300 144 312 222 290 296 C276 340 262 362 258 370 L198 370 C194 362 180 340 166 296 C144 222 156 144 202 114 Z',
      drip: 'M192 80 L264 80 L256 112 C240 124 232 108 220 128 C208 112 200 120 198 110 Z',
      hl: 'M188 148 C176 196 176 248 190 296',
      rimCx: 228, rimCy: 78, rimRx: 38, rimRy: 7
    },
    bowl: {
      name: 'Fluted Bowl',
      height: 145,
      rim: 248,
      weight: 980,
      path: 'M116 206 L340 206 C336 276 306 334 268 358 L262 370 L194 370 L188 358 C150 334 120 276 116 206 Z',
      drip: 'M118 208 L338 208 C332 238 308 228 286 246 C262 226 232 248 204 232 C176 248 148 232 124 236 Z',
      hl: 'M144 236 C152 282 172 320 200 344',
      rimCx: 228, rimCy: 206, rimRx: 112, rimRy: 12
    },
    carafe: {
      name: 'Tapered Carafe',
      height: 280,
      rim: 92,
      weight: 1160,
      path: 'M200 94 L256 94 L252 178 C274 224 282 292 272 356 L266 370 L190 370 L184 356 C174 292 182 224 204 178 Z',
      drip: 'M202 96 L254 96 L252 138 C240 150 228 134 216 154 C208 140 204 146 203 136 Z',
      hl: 'M206 184 C196 238 196 292 204 344',
      rimCx: 228, rimCy: 94, rimRx: 28, rimRy: 6
    },
    pitcher: {
      name: 'Ash Pitcher',
      height: 245,
      rim: 132,
      weight: 1290,
      path: 'M176 116 L262 116 L258 152 C292 176 306 236 292 310 C282 346 270 362 264 370 L188 370 C180 356 164 318 164 252 C164 198 182 162 192 148 L170 124 Z',
      drip: 'M178 118 L260 118 L256 150 C240 164 226 146 210 166 C198 150 188 156 184 146 Z',
      hl: 'M184 186 C176 232 178 282 192 332',
      rimCx: 220, rimCy: 116, rimRx: 42, rimRy: 7
    }
  };

  var GLAZES = {
    oxblood: { name: 'Oxblood Clay', c1: '#c95b3c', c2: '#9e381b', c3: '#5a1e0e', drip: '#f2dcc6', rim: '#44180d', cone: 'Cone 10 · 1260 °C', body: 'Iron-flecked buff' },
    celadon: { name: 'Moss Celadon', c1: '#6e9c84', c2: '#2d634c', c3: '#16382a', drip: '#dfe9dc', rim: '#122c21', cone: 'Cone 10 · 1255 °C', body: 'Porcelain grog' },
    ochre: { name: 'Ochre Ash', c1: '#d9a452', c2: '#a86e24', c3: '#613c10', drip: '#f6ebd2', rim: '#4a2d0b', cone: 'Cone 6 · 1220 °C', body: 'Warm stoneware' },
    basalt: { name: 'Basalt Iron', c1: '#596066', c2: '#33393f', c3: '#181c20', drip: '#d6cfc4', rim: '#111417', cone: 'Cone 10 · 1265 °C', body: 'Dark manganese clay' }
  };

  var SCALES = {
    studio: { name: 'Studio', mult: 0.78, shrink: '11.0% stoneware' },
    table: { name: 'Table', mult: 1.0, shrink: '11.5% stoneware' },
    gallery: { name: 'Gallery', mult: 1.28, shrink: '12.2% grogged clay' }
  };

  var state = { vessel: 'amphora', glaze: 'oxblood', scale: 'table' };
  var motionPaused = false;
  var rafId = 0;

  var svgEl = document.getElementById('vessel-svg');
  var groupEl = document.getElementById('vessel-group');
  var silEl = document.getElementById('vessel-silhouette');
  var dripEl = document.getElementById('vessel-drip');
  var hlEl = document.getElementById('vessel-highlight');
  var rimEl = document.getElementById('vessel-rim');
  var s1 = document.getElementById('grad-stop-1');
  var s2 = document.getElementById('grad-stop-2');
  var s3 = document.getElementById('grad-stop-3');
  var d1 = document.getElementById('drip-stop-1');
  var d2 = document.getElementById('drip-stop-2');
  var rulerTop = document.getElementById('ruler-top');
  var caption = document.getElementById('vessel-caption');

  function cancelPulse() {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    if (groupEl) {
      groupEl.style.opacity = '1';
      groupEl.style.transform = '';
    }
  }

  function animateSpecimenSwap() {
    cancelPulse();
    if (!groupEl || motionPaused || document.hidden) return;
    var start = performance.now();
    var dur = 360;
    function step(now) {
      if (motionPaused || document.hidden) {
        cancelPulse();
        return;
      }
      var t = Math.min(1, (now - start) / dur);
      var eased = 1 - Math.pow(1 - t, 3);
      groupEl.style.opacity = (0.45 + 0.55 * eased).toFixed(3);
      groupEl.style.transform = 'translateY(' + ((1 - eased) * 10).toFixed(1) + 'px)';
      if (t < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        rafId = 0;
        groupEl.style.opacity = '1';
        groupEl.style.transform = '';
      }
    }
    rafId = window.requestAnimationFrame(step);
  }

  if (motionBtn) {
    motionBtn.addEventListener('click', function () {
      motionPaused = !motionPaused;
      root.dataset.motion = motionPaused ? 'paused' : 'on';
      motionBtn.setAttribute('aria-pressed', String(motionPaused));
      motionBtn.textContent = motionPaused ? 'Resume motion' : 'Pause motion';
      if (motionPaused) cancelPulse();
    });
  }

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) cancelPulse();
  });

  if (svgEl && 'IntersectionObserver' in window) {
    var visIo = new IntersectionObserver(function (entries) {
      if (entries[0] && !entries[0].isIntersecting) cancelPulse();
    });
    visIo.observe(svgEl);
  }

  function renderSpecimen(animate) {
    var v = VESSELS[state.vessel];
    var g = GLAZES[state.glaze];
    var sc = SCALES[state.scale];
    var hMm = Math.round(v.height * sc.mult);
    var rMm = Math.round(v.rim * sc.mult);
    var wGrams = Math.round(v.weight * Math.pow(sc.mult, 2.2));

    if (silEl) silEl.setAttribute('d', v.path);
    if (dripEl) dripEl.setAttribute('d', v.drip);
    if (hlEl) hlEl.setAttribute('d', v.hl);
    if (rimEl) {
      rimEl.setAttribute('cx', String(v.rimCx));
      rimEl.setAttribute('cy', String(v.rimCy));
      rimEl.setAttribute('rx', String(v.rimRx));
      rimEl.setAttribute('ry', String(v.rimRy));
      rimEl.setAttribute('fill', g.rim);
    }
    if (s1) s1.setAttribute('stop-color', g.c1);
    if (s2) s2.setAttribute('stop-color', g.c2);
    if (s3) s3.setAttribute('stop-color', g.c3);
    if (d1) d1.setAttribute('stop-color', g.drip);
    if (d2) d2.setAttribute('stop-color', g.c1);
    if (rulerTop) rulerTop.textContent = hMm + ' mm';

    var setTxt = function (id, txt) {
      var el = document.getElementById(id);
      if (el) el.textContent = txt;
    };
    setTxt('spec-height', hMm + ' mm');
    setTxt('spec-rim', rMm + ' mm');
    setTxt('spec-weight', wGrams.toLocaleString('en-US') + ' g');
    setTxt('spec-cone', g.cone);
    setTxt('spec-shrink', sc.shrink);
    setTxt('spec-body', g.body);

    var summary = v.name + ' · ' + g.name + ' glaze · ' + sc.name + ' scale (' + hMm + ' mm × ' + rMm + ' mm)';
    if (caption) caption.textContent = summary;
    if (svgEl) svgEl.setAttribute('aria-label', 'Kilnform Atelier stoneware specimen: ' + summary);

    if (animate) animateSpecimenSwap();
  }

  function wireGroup(attr, key) {
    var btns = Array.prototype.slice.call(document.querySelectorAll('[' + attr + ']'));
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state[key] = btn.getAttribute(attr);
        btns.forEach(function (other) {
          var active = other === btn;
          other.classList.toggle('is-selected', active);
          other.setAttribute('aria-pressed', String(active));
        });
        renderSpecimen(true);
      });
    });
  }

  wireGroup('data-vessel', 'vessel');
  wireGroup('data-glaze', 'glaze');
  wireGroup('data-scale', 'scale');
  renderSpecimen(true);

  function downloadBlob(filename, content, mime) {
    var blob = new Blob([content], { type: mime });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  var txtBtn = document.getElementById('export-txt-btn');
  if (txtBtn) {
    txtBtn.addEventListener('click', function () {
      var v = VESSELS[state.vessel];
      var g = GLAZES[state.glaze];
      var sc = SCALES[state.scale];
      var text = [
        'Kilnform Atelier — Illustrative Stoneware Specimen',
        'Vessel: ' + v.name,
        'Glaze: ' + g.name,
        'Scale: ' + sc.name,
        'Fired height: ' + Math.round(v.height * sc.mult) + ' mm',
        'Rim diameter: ' + Math.round(v.rim * sc.mult) + ' mm',
        'Estimated weight: ' + Math.round(v.weight * Math.pow(sc.mult, 2.2)) + ' g',
        'Kiln cycle: ' + g.cone,
        'Clay body: ' + g.body + ' (' + sc.shrink + ')',
        'Note: Illustrative demo estimate; verify shrinkage on studio test tiles.'
      ].join('\n');
      downloadBlob('kilnform-' + state.vessel + '-' + state.glaze + '.txt', text, 'text/plain;charset=utf-8');
    });
  }

  var svgBtn = document.getElementById('export-svg-btn');
  if (svgBtn && svgEl) {
    svgBtn.addEventListener('click', function () {
      var markup = '<?xml version="1.0" encoding="UTF-8"?>\n' + svgEl.outerHTML;
      downloadBlob('kilnform-' + state.vessel + '-' + state.glaze + '.svg', markup, 'image/svg+xml;charset=utf-8');
    });
  }

  /* --- Below-the-fold scroll reveal with initial-viewport guard --- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  if (reveals.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.remove('is-pending');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05 });

    reveals.forEach(function (el) {
      if (el.getBoundingClientRect().top >= window.innerHeight * 0.98) {
        el.classList.add('is-pending');
        io.observe(el);
      }
    });
  }
})();
