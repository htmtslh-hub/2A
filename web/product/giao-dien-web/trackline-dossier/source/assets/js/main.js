(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('has-js');

  var navToggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('navigation');
  var motionBtn = document.getElementById('motionToggleBtn');
  var nextBtn = document.getElementById('next-event-btn');
  var eventTabs = document.getElementById('event-tabs');
  var exportBtn = document.getElementById('export-card-btn');
  var runnerDot = document.getElementById('runner-dot');
  var chronoHand = document.getElementById('chrono-hand');
  var trackSvg = document.getElementById('track-svg');
  var ovalStatus = document.getElementById('oval-status');

  if (navToggle) navToggle.hidden = false;
  if (motionBtn) motionBtn.hidden = false;
  if (nextBtn) nextBtn.hidden = false;
  if (eventTabs) eventTabs.hidden = false;
  if (exportBtn) exportBtn.hidden = false;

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

  /* --- Race distance telemetry dataset (replace demo marks here) --- */
  var EVENT_PROFILES = {
    400: {
      label: '400m Sprint',
      pb: '47.14',
      sub: '47.1 s / 400m · 214 spm cadence (demo)',
      laps: '1.00 LAP · 47.1S',
      split: '47.1 s',
      cadence: '214 spm',
      stride: '2.36 m',
      kick: '24.2 s',
      angle: 280
    },
    800: {
      label: '800m Middle',
      pb: '1:45.88',
      sub: '52.9 s / 400m avg · 202 spm cadence (demo)',
      laps: '2.00 LAPS · 52.9S',
      split: '52.9 s',
      cadence: '202 spm',
      stride: '2.26 m',
      kick: '25.6 s',
      angle: 315
    },
    1500: {
      label: '1500m Metric Mile',
      pb: '3:36.42',
      sub: '57.7 s / 400m avg · 192 spm cadence (demo)',
      laps: '3.75 LAPS · 57.7S',
      split: '57.7 s',
      cadence: '192 spm',
      stride: '2.18 m',
      kick: '26.4 s',
      angle: 210
    },
    5000: {
      label: '5000m Tempo',
      pb: '13:24.10',
      sub: '64.3 s / 400m avg · 184 spm cadence (demo)',
      laps: '12.5 LAPS · 64.3S',
      split: '64.3 s',
      cadence: '184 spm',
      stride: '2.01 m',
      kick: '28.1 s',
      angle: 145
    }
  };

  var eventOrder = ['400', '800', '1500', '5000'];
  var activeEv = '1500';
  var motionPaused = false;
  var curAngle = 210;
  var curTrackT = 0.2;
  var rafId = 0;

  function cancelAnim() {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  /* Map normalized progress [0..1] onto the 400m stadium oval perimeter */
  function pointOnOval(t) {
    var u = ((t % 1) + 1) % 1;
    var theta = -Math.PI / 2 + u * Math.PI * 2;
    var x = 188 + Math.cos(theta) * 144;
    var y = 130 + Math.sin(theta) * 78;
    return { x: x, y: y };
  }

  function paintTrack(t, deg) {
    curTrackT = t;
    curAngle = deg;
    var pt = pointOnOval(t);
    if (runnerDot) runnerDot.setAttribute('transform', 'translate(' + pt.x.toFixed(1) + ' ' + pt.y.toFixed(1) + ')');
    if (chronoHand) chronoHand.setAttribute('transform', 'rotate(' + deg.toFixed(1) + ')');
  }

  function animateTelemetry(targetAngle, durationMs) {
    cancelAnim();
    var targetT = curTrackT + 0.65;
    if (motionPaused || document.hidden) {
      paintTrack(targetT, targetAngle);
      return;
    }
    var startT = curTrackT;
    var startAngle = curAngle;
    var start = performance.now();
    var dur = Math.max(280, durationMs || 1000);

    function step(now) {
      if (motionPaused || document.hidden) {
        rafId = 0;
        return;
      }
      var p = Math.min(1, (now - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      paintTrack(startT + (targetT - startT) * eased, startAngle + (targetAngle - startAngle) * eased);
      if (p < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        rafId = 0;
      }
    }
    rafId = window.requestAnimationFrame(step);
  }

  function setText(id, val) {
    var el = document.getElementById(id);
    if (el) el.textContent = val;
  }

  function selectEvent(code) {
    if (!EVENT_PROFILES[code]) return;
    activeEv = code;
    var e = EVENT_PROFILES[code];

    setText('pb-event-label', e.label);
    setText('pb-time', e.pb);
    setText('pb-sub', e.sub);
    setText('svg-lap-text', e.laps);
    setText('svg-chrono-val', e.pb);
    setText('st-split', e.split);
    setText('st-cadence', e.cadence);
    setText('st-stride', e.stride);
    setText('st-kick', e.kick);

    if (ovalStatus) ovalStatus.textContent = e.label + ' · ' + e.pb + ' PB · ' + e.split + ' per 400m · ' + e.stride + ' stride';
    if (trackSvg) {
      trackSvg.setAttribute(
        'aria-label',
        'Trackline Dossier 400m blue running track oval and chronometer dial displaying ' + e.label + ' split pace'
      );
    }

    Array.prototype.forEach.call(document.querySelectorAll('.ev-btn'), function (btn) {
      var on = btn.getAttribute('data-event') === code;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });

    animateTelemetry(e.angle, 950);
  }

  if (motionBtn) {
    motionBtn.addEventListener('click', function () {
      motionPaused = !motionPaused;
      root.dataset.motion = motionPaused ? 'paused' : 'on';
      motionBtn.setAttribute('aria-pressed', String(motionPaused));
      motionBtn.textContent = motionPaused ? 'Resume motion' : 'Pause motion';
      if (motionPaused) cancelAnim();
    });
  }

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) cancelAnim();
  });

  if (trackSvg && 'IntersectionObserver' in window) {
    var trackIo = new IntersectionObserver(function (entries) {
      if (entries[0] && !entries[0].isIntersecting) cancelAnim();
    });
    trackIo.observe(trackSvg);
  }

  Array.prototype.forEach.call(document.querySelectorAll('.ev-btn'), function (btn) {
    btn.addEventListener('click', function () {
      selectEvent(btn.getAttribute('data-event'));
    });
  });

  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      var idx = eventOrder.indexOf(activeEv);
      selectEvent(eventOrder[(idx + 1) % eventOrder.length]);
    });
  }

  if (exportBtn) {
    exportBtn.addEventListener('click', function () {
      var e = EVENT_PROFILES[activeEv];
      var payload = {
        athlete: 'Sora Takahashi (fictional demo)',
        event: e.label,
        personalBest: e.pb,
        average400mSplit: e.split,
        cadence: e.cadence,
        strideLength: e.stride,
        closing200m: e.kick,
        pressContact: 'press@trackline.example'
      };
      var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'trackline-' + activeEv + 'm-card.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    });
  }

  /* --- Initial welcoming oval & chronometer sweep (finite 1.2s) --- */
  paintTrack(0, 60);
  animateTelemetry(210, 1200);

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
