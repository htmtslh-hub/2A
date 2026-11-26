(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('has-js');

  var navToggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('navigation');
  var motionBtn = document.getElementById('motionToggleBtn');
  var allocControls = document.getElementById('alloc-controls');
  var cycleBtn = document.getElementById('cycle-sleeve-btn');
  var exportBtn = document.getElementById('export-memo-btn');
  var prismEl = document.getElementById('prism-emblem');
  var ladderSvg = document.getElementById('ladder-svg');
  var statusEl = document.getElementById('ladder-status');
  var tbody = document.getElementById('bucket-tbody');

  if (navToggle) navToggle.hidden = false;
  if (motionBtn) motionBtn.hidden = false;
  if (allocControls) allocControls.hidden = false;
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

  /* --- Four illustrative treasury sleeves (replace demo figures here) --- */
  var SLEEVE_MODELS = {
    tbill: { name: '30-Day T-Bill Core', tag: 'T-BILL CORE', apy: 4.65, wam: 34, weights: [40, 45, 10, 5], angle: 0 },
    balanced: { name: 'Balanced Sovereign', tag: 'BALANCED', apy: 4.85, wam: 68, weights: [25, 30, 30, 15], angle: 90 },
    duration: { name: 'Duration Ladder', tag: 'DURATION', apy: 5.05, wam: 106, weights: [15, 20, 30, 35], angle: 180 },
    buffer: { name: 'Liquidity Buffer', tag: 'LIQUIDITY', apy: 4.35, wam: 14, weights: [70, 20, 8, 2], angle: 270 }
  };

  var BUCKET_META = [
    { name: 'T+0 Overnight', inst: 'Treasury Repo / Cash' },
    { name: '30-Day T-Bill', inst: 'Short Sovereign Bill' },
    { name: '90-Day T-Bill', inst: 'Quarterly Bill Ladder' },
    { name: '180-Day T-Bill', inst: 'Semi-Annual Sleeve' }
  ];

  var sleeveOrder = ['tbill', 'balanced', 'duration', 'buffer'];
  var activeSleeve = 'tbill';
  var activeCapital = 1000000;
  var motionPaused = false;
  var curWeights = [40, 45, 10, 5];
  var curAngle = 0;
  var rafId = 0;

  function cancelAnim() {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  function paintLadder(weights, angle) {
    curWeights = weights.slice();
    curAngle = angle;
    var baseY = 218;
    var maxH = 148;
    for (var i = 0; i < 4; i++) {
      var w = Math.max(2, weights[i]);
      var h = (w / 75) * maxH;
      var y = baseY - h;
      var bar = document.getElementById('bar-' + i);
      var lbl = document.getElementById('pct-' + i);
      if (bar) {
        bar.setAttribute('y', y.toFixed(1));
        bar.setAttribute('height', h.toFixed(1));
      }
      if (lbl) {
        lbl.setAttribute('y', (y - 8).toFixed(1));
        lbl.textContent = Math.round(weights[i]) + '%';
      }
    }
    if (prismEl) {
      prismEl.setAttribute('transform', 'translate(86 132) rotate(' + angle.toFixed(1) + ')');
    }
  }

  function animateTo(targetWeights, targetAngle, durationMs) {
    cancelAnim();
    if (motionPaused || document.hidden) {
      paintLadder(targetWeights, targetAngle);
      return;
    }
    var startW = curWeights.slice();
    var startA = curAngle;
    var startTime = performance.now();
    var dur = Math.max(240, durationMs || 700);

    function step(now) {
      if (motionPaused || document.hidden) {
        rafId = 0;
        return;
      }
      var t = Math.min(1, (now - startTime) / dur);
      var eased = 1 - Math.pow(1 - t, 3);
      var nextW = [];
      for (var i = 0; i < 4; i++) {
        nextW.push(startW[i] + (targetWeights[i] - startW[i]) * eased);
      }
      paintLadder(nextW, startA + (targetAngle - startA) * eased);
      if (t < 1) {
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

  function rebuildTable(s) {
    if (!tbody) return;
    tbody.innerHTML = '';
    for (var i = 0; i < 4; i++) {
      var principal = Math.round(activeCapital * (s.weights[i] / 100));
      var qtr = Math.round((principal * (s.apy / 100)) / 4);
      var tr = document.createElement('tr');
      var th = document.createElement('th');
      th.setAttribute('scope', 'row');
      th.textContent = BUCKET_META[i].name;
      tr.appendChild(th);
      [BUCKET_META[i].inst, s.weights[i] + '%', '$' + principal.toLocaleString('en-US'), '$' + qtr.toLocaleString('en-US')].forEach(function (cell) {
        var td = document.createElement('td');
        td.textContent = cell;
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    }
  }

  function renderView(durationMs) {
    var s = SLEEVE_MODELS[activeSleeve];
    var qtr = Math.round((activeCapital * (s.apy / 100)) / 4);
    var capLabel = '$' + activeCapital.toLocaleString('en-US');

    setText('svg-prism-tag', s.tag);
    setText('svg-wam-tag', 'WAM ' + s.wam + ' DAYS');
    setText('out-apy', s.apy.toFixed(2) + '%');
    setText('out-wam', s.wam + ' days');
    setText('out-qtr', '$' + qtr.toLocaleString('en-US'));
    rebuildTable(s);

    if (statusEl) {
      statusEl.textContent = s.name + ' · ' + capLabel + ' illustrative reserve · ' + s.apy.toFixed(2) + '% demo yield';
    }
    if (ladderSvg) {
      ladderSvg.setAttribute(
        'aria-label',
        'Quartz Treasury four-bucket maturity ladder chart and faceted prism showing ' + s.name + ' sleeve'
      );
    }

    Array.prototype.forEach.call(document.querySelectorAll('.sleeve-btn'), function (btn) {
      var on = btn.getAttribute('data-sleeve') === activeSleeve;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    Array.prototype.forEach.call(document.querySelectorAll('.cap-btn'), function (btn) {
      var on = Number(btn.getAttribute('data-cap')) === activeCapital;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });

    animateTo(s.weights, s.angle, durationMs || 720);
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

  if (ladderSvg && 'IntersectionObserver' in window) {
    var ladIo = new IntersectionObserver(function (entries) {
      if (entries[0] && !entries[0].isIntersecting) cancelAnim();
    });
    ladIo.observe(ladderSvg);
  }

  Array.prototype.forEach.call(document.querySelectorAll('.sleeve-btn'), function (btn) {
    btn.addEventListener('click', function () {
      activeSleeve = btn.getAttribute('data-sleeve') || 'tbill';
      renderView(720);
    });
  });

  Array.prototype.forEach.call(document.querySelectorAll('.cap-btn'), function (btn) {
    btn.addEventListener('click', function () {
      activeCapital = Number(btn.getAttribute('data-cap') || 1000000);
      renderView(320);
    });
  });

  if (cycleBtn) {
    cycleBtn.addEventListener('click', function () {
      var idx = sleeveOrder.indexOf(activeSleeve);
      activeSleeve = sleeveOrder[(idx + 1) % sleeveOrder.length];
      renderView(780);
    });
  }

  if (exportBtn) {
    exportBtn.addEventListener('click', function () {
      var s = SLEEVE_MODELS[activeSleeve];
      var payload = {
        template: 'Quartz Treasury (fictional demo)',
        sleeve: s.name,
        illustrativeReserveUsd: activeCapital,
        demoAnnualizedRatePct: s.apy,
        weightedAvgMaturityDays: s.wam,
        bucketsPct: { T0: s.weights[0], D30: s.weights[1], D90: s.weights[2], D180: s.weights[3] },
        disclaimer: 'Illustrative demo calculation only. Not investment advice.'
      };
      var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'quartz-' + activeSleeve + '-memo.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    });
  }

  /* --- Initial welcoming prism & maturity ladder settle (finite 1.15s) --- */
  paintLadder([18, 22, 20, 12], -45);
  renderView(1150);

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
