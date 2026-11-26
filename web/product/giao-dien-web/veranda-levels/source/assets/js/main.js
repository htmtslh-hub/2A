(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('has-js');

  var navToggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('navigation');
  var motionBtn = document.getElementById('motionToggleBtn');
  var pickerPanel = document.getElementById('picker-panel');
  var nextBtn = document.getElementById('next-floor-btn');
  var exportBtn = document.getElementById('export-brief-btn');
  var slider = document.getElementById('floor-range');
  var rangeBadge = document.getElementById('range-badge');
  var datumMarker = document.getElementById('datum-marker');
  var datumCode = document.getElementById('datum-code');
  var sunMarker = document.getElementById('sun-marker');
  var solarShadow = document.getElementById('solar-shadow');
  var solarCaption = document.getElementById('solar-caption');
  var readout = document.getElementById('elevation-readout');
  var elevSvg = document.getElementById('elevation-svg');

  if (navToggle) navToggle.hidden = false;
  if (motionBtn) motionBtn.hidden = false;
  if (pickerPanel) pickerPanel.hidden = false;
  if (nextBtn) nextBtn.hidden = false;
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

  /* --- Six residence floor specifications (replace demo figures here) --- */
  var FLOOR_DATA = {
    1: { name: 'Level 01 · Courtyard Podium', m2: 112, deck: 36, ceiling: '3.60 m', rooms: '2 Bedrooms + Atelier', price: '[YOUR PRICE] · Demo $680k', y: 356 },
    2: { name: 'Level 02 · Elm Courtyard', m2: 124, deck: 22, ceiling: '3.05 m', rooms: '2 Bedrooms', price: '[YOUR PRICE] · Demo $740k', y: 313 },
    3: { name: 'Level 03 · Cedar Loggia', m2: 134, deck: 24, ceiling: '3.05 m', rooms: '3 Bedrooms', price: '[YOUR PRICE] · Demo $835k', y: 271 },
    4: { name: 'Level 04 · Garden Terrace', m2: 142, deck: 28, ceiling: '3.15 m', rooms: '3 Bedrooms', price: '[YOUR PRICE] · Demo $940k', y: 229 },
    5: { name: 'Level 05 · Canopy Corner', m2: 156, deck: 34, ceiling: '3.25 m', rooms: '3 Bedrooms + Study', price: '[YOUR PRICE] · Demo $1.12M', y: 187 },
    6: { name: 'Level 06 · Timber Penthouse', m2: 178, deck: 48, ceiling: '3.55 m', rooms: '4 Bedrooms + Roof Deck', price: '[YOUR PRICE] · Demo $1.48M', y: 145 }
  };

  var SOLAR_MODES = {
    east: { label: '08:30 East Sunrise', caption: '08:30 EAST SUNRISE · MORNING LOGGIA LIGHT', sx: 96, sy: 124, shadow: '118,378 342,378 416,394 156,394' },
    noon: { label: '12:30 Noon Zenith', caption: '12:30 NOON ZENITH · SOUTH COURTYARD', sx: 230, sy: 83, shadow: '118,378 342,378 358,394 102,394' },
    west: { label: '16:30 West Terrace', caption: '16:30 WEST TERRACE · WARM LIMESTONE GLOW', sx: 364, sy: 124, shadow: '118,378 342,378 304,394 48,394' }
  };

  var activeFloor = 4;
  var activeSun = 'noon';
  var activeUnit = 'metric';
  var motionPaused = false;
  var curDatumY = 229;
  var curSunX = 230;
  var curSunY = 83;
  var rafId = 0;

  function cancelAnim() {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  function paintSvgPositions(dy, sx, sy) {
    curDatumY = dy;
    curSunX = sx;
    curSunY = sy;
    if (datumMarker) datumMarker.setAttribute('transform', 'translate(0 ' + dy.toFixed(1) + ')');
    if (sunMarker) sunMarker.setAttribute('transform', 'translate(' + sx.toFixed(1) + ' ' + sy.toFixed(1) + ')');
  }

  function animateTo(targetY, targetSx, targetSy, durationMs) {
    cancelAnim();
    if (motionPaused || document.hidden) {
      paintSvgPositions(targetY, targetSx, targetSy);
      return;
    }
    var startY = curDatumY;
    var startSx = curSunX;
    var startSy = curSunY;
    var startTime = performance.now();
    var dur = Math.max(200, durationMs || 620);

    function step(now) {
      if (motionPaused || document.hidden) {
        rafId = 0;
        return;
      }
      var t = Math.min(1, (now - startTime) / dur);
      var eased = 1 - Math.pow(1 - t, 3);
      var ny = startY + (targetY - startY) * eased;
      var nsx = startSx + (targetSx - startSx) * eased;
      var nsy = startSy + (targetSy - startSy) * eased;
      paintSvgPositions(ny, nsx, nsy);
      if (t < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        rafId = 0;
      }
    }
    rafId = window.requestAnimationFrame(step);
  }

  function formatArea(m2, deck) {
    if (activeUnit === 'imperial') {
      return Math.round(m2 * 10.764).toLocaleString('en-US') + ' sq ft + ' + Math.round(deck * 10.764) + ' sq ft deck';
    }
    return m2 + ' m² + ' + deck + ' m² deck';
  }

  function setText(id, val) {
    var el = document.getElementById(id);
    if (el) el.textContent = val;
  }

  function renderState(durationMs) {
    var f = FLOOR_DATA[activeFloor];
    var s = SOLAR_MODES[activeSun];

    for (var lvl = 1; lvl <= 6; lvl++) {
      var group = document.getElementById('floor-' + lvl);
      if (!group) continue;
      var rects = group.querySelectorAll('rect');
      var isSelected = lvl === activeFloor;
      if (rects[0]) {
        rects[0].setAttribute('fill', isSelected ? '#a83e1c' : (lvl === 1 ? '#e0d9cb' : '#fcfaf5'));
      }
      for (var r = 1; r < rects.length; r++) {
        if (lvl === 1) continue;
        rects[r].setAttribute('fill', isSelected ? '#f7e6dc' : '#d5ded9');
      }
    }

    if (datumCode) datumCode.textContent = 'LVL 0' + activeFloor;
    if (solarShadow) solarShadow.setAttribute('points', s.shadow);
    if (solarCaption) solarCaption.textContent = s.caption;
    if (slider) slider.value = String(activeFloor);
    if (rangeBadge) rangeBadge.textContent = 'Level 0' + activeFloor;

    setText('out-name', f.name);
    setText('out-area', formatArea(f.m2, f.deck));
    setText('out-plan', f.ceiling + ' · ' + f.rooms);
    setText('out-price', f.price);

    var shortArea = activeUnit === 'imperial'
      ? Math.round(f.m2 * 10.764).toLocaleString('en-US') + ' sq ft'
      : f.m2 + ' m²';
    if (readout) readout.textContent = f.name + ' · ' + shortArea + ' · ' + s.label;
    if (elevSvg) {
      elevSvg.setAttribute(
        'aria-label',
        'Veranda Levels six-tier timber and limestone building cross-section highlighting ' + f.name + ' at ' + s.label
      );
    }

    Array.prototype.forEach.call(document.querySelectorAll('.lvl-btn'), function (btn) {
      var on = Number(btn.getAttribute('data-floor')) === activeFloor;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    Array.prototype.forEach.call(document.querySelectorAll('.tool-btn'), function (btn) {
      var on = btn.getAttribute('data-sun') === activeSun;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    Array.prototype.forEach.call(document.querySelectorAll('.unit-btn'), function (btn) {
      var on = btn.getAttribute('data-unit') === activeUnit;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });

    animateTo(f.y, s.sx, s.sy, durationMs || 620);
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

  if (elevSvg && 'IntersectionObserver' in window) {
    var elevIo = new IntersectionObserver(function (entries) {
      if (entries[0] && !entries[0].isIntersecting) cancelAnim();
    });
    elevIo.observe(elevSvg);
  }

  if (slider) {
    slider.addEventListener('input', function () {
      activeFloor = Number(slider.value) || 4;
      renderState(340);
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll('.lvl-btn'), function (btn) {
    btn.addEventListener('click', function () {
      activeFloor = Number(btn.getAttribute('data-floor') || 4);
      renderState(600);
    });
  });

  Array.prototype.forEach.call(document.querySelectorAll('.tool-btn'), function (btn) {
    btn.addEventListener('click', function () {
      activeSun = btn.getAttribute('data-sun') || 'noon';
      renderState(680);
    });
  });

  Array.prototype.forEach.call(document.querySelectorAll('.unit-btn'), function (btn) {
    btn.addEventListener('click', function () {
      activeUnit = btn.getAttribute('data-unit') || 'metric';
      renderState(220);
    });
  });

  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      activeFloor = activeFloor >= 6 ? 1 : activeFloor + 1;
      var sunCycle = ['east', 'noon', 'west'];
      activeSun = sunCycle[(sunCycle.indexOf(activeSun) + 1) % sunCycle.length];
      renderState(740);
    });
  }

  if (exportBtn) {
    exportBtn.addEventListener('click', function () {
      var f = FLOOR_DATA[activeFloor];
      var s = SOLAR_MODES[activeSun];
      var lines = [
        'VERANDA LEVELS — ILLUSTRATIVE FLOOR BRIEF',
        'Residence: ' + f.name,
        'Area: ' + formatArea(f.m2, f.deck),
        'Ceiling & Plan: ' + f.ceiling + ' / ' + f.rooms,
        'Solar Preset: ' + s.label,
        'Guide Figure (Demo): ' + f.price,
        'Viewing Desk (Demo): viewing@verandalevels.example'
      ].join('\n');
      var blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'veranda-level-0' + activeFloor + '-brief.txt';
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    });
  }

  /* --- Initial welcoming elevation & sun sweep (finite 1.2s) --- */
  paintSvgPositions(313, 130, 108);
  renderState(1200);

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
