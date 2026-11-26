(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('has-js');

  var navToggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('navigation');
  var motionBtn = document.getElementById('motionToggleBtn');
  var motifDeck = document.getElementById('motif-deck');
  var cycleBtn = document.getElementById('cycle-weave-btn');
  var downloadBtn = document.getElementById('download-spec-btn');
  var svgEl = document.getElementById('tapestry-svg');
  var clothBody = document.getElementById('cloth-body');
  var bandA = document.getElementById('weave-band-a');
  var bandB = document.getElementById('weave-band-b');
  var bandC = document.getElementById('weave-band-c');
  var dowelBar = document.getElementById('dowel-bar');
  var caption = document.getElementById('tapestry-caption');

  if (navToggle) navToggle.hidden = false;
  if (motionBtn) motionBtn.hidden = false;
  if (motifDeck) motifDeck.hidden = false;
  if (cycleBtn) cycleBtn.hidden = false;
  if (downloadBtn) downloadBtn.hidden = false;

  /* --- Mobile menu with Escape & breakpoint reset --- */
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

  /* --- Loom weave catalog (edit or expand motifs here) --- */
  var WEAVE_MOTIFS = {
    chevron: {
      name: 'Saffron Chevron',
      warp: '18 ends / cm',
      fiber: 'Belgian linen & raw wool',
      dye: 'Fermented indigo & weld',
      size: '140 × 195 cm',
      nrc: 'NRC 0.62 (illustrative)',
      base: '#1d2d4a',
      a: '#e6a732',
      b: '#d96b52',
      c: '#f2ece0',
      curve: 20
    },
    bauhaus: {
      name: 'Indigo Bauhaus',
      warp: '22 ends / cm',
      fiber: 'Double-plied worsted wool',
      dye: 'Deep woad & walnut husk',
      size: '150 × 210 cm',
      nrc: 'NRC 0.68 (illustrative)',
      base: '#122238',
      a: '#59a6b5',
      b: '#e6a732',
      c: '#e9e1d2',
      curve: 0
    },
    lattice: {
      name: 'Madder Lattice',
      warp: '16 ends / cm',
      fiber: 'Hand-spun hemp & cotton',
      dye: 'Madder root & iron water',
      size: '135 × 185 cm',
      nrc: 'NRC 0.58 (illustrative)',
      base: '#2b1f29',
      a: '#d96b52',
      b: '#f2c464',
      c: '#8aa5b8',
      curve: -18
    },
    horizon: {
      name: 'Ochre Horizon',
      warp: '20 ends / cm',
      fiber: 'Boucle merino & flax',
      dye: 'Goldenrod & cutch bark',
      size: '165 × 205 cm',
      nrc: 'NRC 0.65 (illustrative)',
      base: '#222d29',
      a: '#d89b3c',
      b: '#5c8f7d',
      c: '#f0e7d8',
      curve: 12
    }
  };

  var motifOrder = ['chevron', 'bauhaus', 'lattice', 'horizon'];
  var activeKey = 'chevron';
  var motionPaused = false;
  var rafId = 0;
  var swayVal = 0;

  function cancelSpring() {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  function renderClothGeometry(sway) {
    swayVal = sway;
    var m = WEAVE_MOTIFS[activeKey];
    var bx = 220 + sway;
    var leftCtrl = 108 + sway * 0.45;
    var rightCtrl = 332 + sway * 0.45;
    var botY = 332 + Math.abs(sway) * 0.16;
    var sag = 344 + Math.abs(sway) * 0.22;

    if (clothBody) {
      clothBody.setAttribute(
        'd',
        'M108 60 L332 60 Q' + rightCtrl.toFixed(1) + ' 195 ' + (332 + sway * 0.55).toFixed(1) + ' ' + botY.toFixed(1) +
        ' Q' + bx.toFixed(1) + ' ' + sag.toFixed(1) + ' ' + (108 + sway * 0.55).toFixed(1) + ' ' + botY.toFixed(1) +
        ' Q' + leftCtrl.toFixed(1) + ' 195 108 60 Z'
      );
      clothBody.setAttribute('fill', m.base);
    }
    if (bandA) {
      var cA = m.curve + sway * 0.35;
      bandA.setAttribute(
        'd',
        'M' + (120 + sway * 0.18).toFixed(1) + ' 104 Q' + (220 + sway * 0.5).toFixed(1) + ' ' + (104 + cA).toFixed(1) +
        ' ' + (320 + sway * 0.18).toFixed(1) + ' 104 L' + (320 + sway * 0.28).toFixed(1) + ' 156 Q' +
        (220 + sway * 0.55).toFixed(1) + ' ' + (156 + cA).toFixed(1) + ' ' + (120 + sway * 0.28).toFixed(1) + ' 156 Z'
      );
      bandA.setAttribute('fill', m.a);
    }
    if (bandB) {
      var cB = -m.curve + sway * 0.45;
      bandB.setAttribute(
        'd',
        'M' + (120 + sway * 0.32).toFixed(1) + ' 184 Q' + (220 + sway * 0.7).toFixed(1) + ' ' + (184 + cB).toFixed(1) +
        ' ' + (320 + sway * 0.32).toFixed(1) + ' 184 L' + (320 + sway * 0.42).toFixed(1) + ' 236 Q' +
        (220 + sway * 0.75).toFixed(1) + ' ' + (236 + cB).toFixed(1) + ' ' + (120 + sway * 0.42).toFixed(1) + ' 236 Z'
      );
      bandB.setAttribute('fill', m.b);
    }
    if (bandC) {
      var cC = m.curve * 0.7 + sway * 0.5;
      bandC.setAttribute(
        'd',
        'M' + (120 + sway * 0.45).toFixed(1) + ' 262 Q' + (220 + sway * 0.8).toFixed(1) + ' ' + (262 + cC).toFixed(1) +
        ' ' + (320 + sway * 0.45).toFixed(1) + ' 262 L' + (320 + sway * 0.52).toFixed(1) + ' 306 Q' +
        (220 + sway * 0.85).toFixed(1) + ' ' + (306 + cC).toFixed(1) + ' ' + (120 + sway * 0.52).toFixed(1) + ' 306 Z'
      );
      bandC.setAttribute('fill', m.c);
    }
    if (dowelBar) {
      var tilt = (sway * 0.08).toFixed(2);
      dowelBar.setAttribute('transform', 'rotate(' + tilt + ' 220 54)');
    }
  }

  function triggerDrapeImpulse(impulse) {
    cancelSpring();
    if (motionPaused || document.hidden || impulse === 0) {
      renderClothGeometry(0);
      return;
    }
    var startTime = performance.now();
    var duration = 1250;

    function tick(now) {
      if (motionPaused || document.hidden) {
        rafId = 0;
        return;
      }
      var t = Math.min(1, (now - startTime) / duration);
      var damped = impulse * Math.exp(-4.2 * t) * Math.cos(10.5 * t);
      renderClothGeometry(t >= 1 ? 0 : damped);
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    }
    rafId = window.requestAnimationFrame(tick);
  }

  function setText(id, val) {
    var el = document.getElementById(id);
    if (el) el.textContent = val;
  }

  function applyMotif(key, impulse) {
    if (!WEAVE_MOTIFS[key]) return;
    activeKey = key;
    var m = WEAVE_MOTIFS[key];

    var btns = document.querySelectorAll('.pill-btn');
    Array.prototype.forEach.call(btns, function (btn) {
      var on = btn.getAttribute('data-motif') === key;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });

    setText('spec-motif', m.name);
    setText('spec-warp', m.warp);
    setText('spec-fiber', m.fiber);
    setText('spec-dye', m.dye);
    setText('spec-size', m.size);
    setText('spec-nrc', m.nrc);

    if (caption) caption.textContent = m.name + ' · ' + m.warp + ' · ' + m.size;
    if (svgEl) {
      svgEl.setAttribute(
        'aria-label',
        'Loomfield Studio suspended Jacquard tapestry in ' + m.name + ' weave hanging from a turned brass loom dowel'
      );
    }

    renderClothGeometry(swayVal);
    triggerDrapeImpulse(impulse === undefined ? 24 : impulse);
  }

  if (motionBtn) {
    motionBtn.addEventListener('click', function () {
      motionPaused = !motionPaused;
      root.dataset.motion = motionPaused ? 'paused' : 'on';
      motionBtn.setAttribute('aria-pressed', String(motionPaused));
      motionBtn.textContent = motionPaused ? 'Resume motion' : 'Pause motion';
      if (motionPaused) {
        cancelSpring();
        renderClothGeometry(0);
      }
    });
  }

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) cancelSpring();
  });

  if (svgEl && 'IntersectionObserver' in window) {
    var loomIo = new IntersectionObserver(function (entries) {
      if (entries[0] && !entries[0].isIntersecting) cancelSpring();
    });
    loomIo.observe(svgEl);
  }

  Array.prototype.forEach.call(document.querySelectorAll('.pill-btn'), function (btn) {
    btn.addEventListener('click', function () {
      applyMotif(btn.getAttribute('data-motif'), 26);
    });
  });

  Array.prototype.forEach.call(document.querySelectorAll('.nudge-btn'), function (btn) {
    btn.addEventListener('click', function () {
      var imp = Number(btn.getAttribute('data-impulse') || 0);
      triggerDrapeImpulse(imp);
      if (caption) {
        var m = WEAVE_MOTIFS[activeKey];
        caption.textContent = imp === 0
          ? m.name + ' · Settled taut on brass dowel'
          : m.name + ' · Damped spring drape (' + (imp < 0 ? 'left tug' : 'center billow') + ')';
      }
    });
  });

  if (cycleBtn) {
    cycleBtn.addEventListener('click', function () {
      var idx = motifOrder.indexOf(activeKey);
      var nextKey = motifOrder[(idx + 1) % motifOrder.length];
      applyMotif(nextKey, 30);
    });
  }

  if (svgEl) {
    svgEl.addEventListener('click', function () {
      triggerDrapeImpulse(swayVal >= 0 ? -28 : 28);
    });
  }

  if (downloadBtn) {
    downloadBtn.addEventListener('click', function () {
      var m = WEAVE_MOTIFS[activeKey];
      var txt = [
        'LOOMFIELD STUDIO — ILLUSTRATIVE WEAVE SPECIFICATION',
        'Motif: ' + m.name,
        'Warp Density: ' + m.warp,
        'Fiber: ' + m.fiber,
        'Natural Dye Bath: ' + m.dye,
        'Panel Dimensions: ' + m.size,
        'Acoustic Estimate: ' + m.nrc,
        'Contact (demo): loom@loomfield.example'
      ].join('\n');
      var blob = new Blob([txt], { type: 'text/plain;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'loomfield-' + activeKey + '-spec.txt';
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    });
  }

  /* --- Initial welcoming damped tapestry settle (finite 1.25s) --- */
  triggerDrapeImpulse(22);

  /* --- Below-the-fold scroll reveal --- */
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
