(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('has-js');

  var navToggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('navigation');
  var motionBtn = document.getElementById('motionToggleBtn');
  var bearingBar = document.getElementById('bearing-bar');
  var decoderPanel = document.getElementById('decoder-panel');
  var beamRotor = document.getElementById('beam-rotor');
  var readout = document.getElementById('beacon-readout');
  var pathInput = document.getElementById('path-input');
  var matchBtn = document.getElementById('match-btn');
  var copyBtn = document.getElementById('copy-note-btn');
  var matchResult = document.getElementById('match-result');
  var lighthouseSvg = document.getElementById('lighthouse-svg');

  if (navToggle) navToggle.hidden = false;
  if (motionBtn) motionBtn.hidden = false;
  if (bearingBar) bearingBar.hidden = false;
  if (decoderPanel) decoderPanel.hidden = false;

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

  /* --- Finite RAF beacon sweep (default ON, pauses cleanly on demand) --- */
  var motionPaused = false;
  var currentAngle = -18;
  var rafId = 0;

  function cancelBeam() {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  function setBeamAngle(deg) {
    currentAngle = deg;
    if (beamRotor) beamRotor.setAttribute('transform', 'rotate(' + deg.toFixed(1) + ' 210 144)');
  }

  function sweepBeamTo(targetDeg, durationMs) {
    cancelBeam();
    if (motionPaused || document.hidden) {
      setBeamAngle(targetDeg);
      return;
    }
    var startAngle = currentAngle;
    var delta = targetDeg - startAngle;
    var startTime = performance.now();
    var dur = Math.max(180, durationMs || 680);

    function step(now) {
      if (motionPaused || document.hidden) {
        rafId = 0;
        return;
      }
      var t = Math.min(1, (now - startTime) / dur);
      var eased = 1 - Math.pow(1 - t, 3);
      setBeamAngle(startAngle + delta * eased);
      if (t < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        rafId = 0;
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
      if (motionPaused) cancelBeam();
    });
  }

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) cancelBeam();
  });

  if (lighthouseSvg && 'IntersectionObserver' in window) {
    var beamIo = new IntersectionObserver(function (entries) {
      if (entries[0] && !entries[0].isIntersecting) cancelBeam();
    });
    beamIo.observe(lighthouseSvg);
  }

  /* --- Initial welcoming lighthouse sweep (finite 1.4s sweep, stops cleanly) --- */
  sweepBeamTo(12, 1400);

  /* --- Bearing selector buttons --- */
  var bearingLabels = {
    0: { text: 'Bearing 000° North · Active target: Main Harbor', angle: -90 },
    90: { text: 'Bearing 090° East · Active target: Documentation Shelf', angle: 0 },
    180: { text: 'Bearing 180° South · Active target: Service Status Log', angle: 90 },
    270: { text: 'Bearing 270° West · Active target: Signal Desk', angle: 180 }
  };

  if (bearingBar) {
    var btns = Array.prototype.slice.call(bearingBar.querySelectorAll('.bearing-btn'));
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var deg = Number(btn.getAttribute('data-bearing') || 0);
        btns.forEach(function (other) {
          var active = other === btn;
          other.classList.toggle('is-active', active);
          other.setAttribute('aria-pressed', String(active));
        });
        var info = bearingLabels[deg] || bearingLabels[0];
        if (readout) readout.textContent = info.text;
        sweepBeamTo(info.angle, 640);
      });
    });
  }

  /* --- Local broken-path route matcher --- */
  var ROUTE_TABLE = [
    { keys: ['doc', 'guide', 'api', 'manual', 'start', 'help'], name: 'Documentation Shelf', deg: '090° East', angle: 0, href: '#chart-docs' },
    { keys: ['pric', 'plan', 'bill', 'licen', 'tier', 'quote'], name: 'Plans & Licensing', deg: '315° North-West', angle: -135, href: '#chart-pricing' },
    { keys: ['status', 'uptime', 'outage', 'log', 'maint'], name: 'Service Status Log', deg: '180° South', angle: 90, href: '#chart-status' },
    { keys: ['support', 'contact', 'desk', 'email', 'ticket'], name: 'Signal Desk', deg: '270° West', angle: 180, href: '#contact-station' }
  ];

  function resolvePath(raw) {
    var clean = String(raw || '').trim().toLowerCase();
    for (var i = 0; i < ROUTE_TABLE.length; i++) {
      var r = ROUTE_TABLE[i];
      for (var k = 0; k < r.keys.length; k++) {
        if (clean.indexOf(r.keys[k]) !== -1) return r;
      }
    }
    return { name: 'Main Harbor', deg: '000° North', angle: -90, href: '#chart-home' };
  }

  function renderMatch(raw) {
    var clean = String(raw || '').trim() || '/';
    var found = resolvePath(clean);
    if (matchResult) {
      matchResult.innerHTML = '';
      var strong = document.createElement('strong');
      strong.textContent = 'Suggested chart: ' + found.name;
      var span = document.createElement('span');
      span.textContent = 'Bearing ' + found.deg + ' · Local match for "' + clean.slice(0, 64) + '".';
      var link = document.createElement('a');
      link.className = 'match-link';
      link.href = found.href;
      link.textContent = 'Jump to ' + found.name;
      matchResult.appendChild(strong);
      matchResult.appendChild(span);
      matchResult.appendChild(link);
    }
    if (readout) readout.textContent = 'Bearing ' + found.deg + ' · Matched: ' + found.name;
    sweepBeamTo(found.angle, 640);
  }

  if (matchBtn && pathInput) {
    matchBtn.addEventListener('click', function () {
      renderMatch(pathInput.value);
    });
    pathInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        renderMatch(pathInput.value);
      }
    });
  }

  var chips = document.querySelectorAll('.chip-btn');
  Array.prototype.forEach.call(chips, function (chip) {
    chip.addEventListener('click', function () {
      var sample = chip.getAttribute('data-sample') || '/';
      if (pathInput) pathInput.value = sample;
      renderMatch(sample);
    });
  });

  if (copyBtn && pathInput) {
    copyBtn.addEventListener('click', function () {
      var found = resolvePath(pathInput.value);
      var note = '404 recovery check | Path: ' + (pathInput.value.trim() || '/') + ' | Suggested: ' + found.name + ' (' + found.deg + ')';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(note).then(function () {
          copyBtn.textContent = 'Copied';
          window.setTimeout(function () { copyBtn.textContent = 'Copy log'; }, 1600);
        }).catch(function () {
          copyBtn.textContent = 'Ready';
        });
      } else {
        copyBtn.textContent = 'Ready';
      }
    });
  }

  /* --- Safe below-the-fold scroll reveal (zero initial-viewport hiding) --- */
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
      var rect = el.getBoundingClientRect();
      if (rect.top >= window.innerHeight * 0.98) {
        el.classList.add('is-pending');
        io.observe(el);
      }
    });
  }
})();
