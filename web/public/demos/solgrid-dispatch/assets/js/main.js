(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('has-js');

  var navToggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('navigation');
  var motionBtn = document.getElementById('motionToggleBtn');
  var controls = document.getElementById('scenario-controls');

  if (navToggle) navToggle.hidden = false;
  if (motionBtn) motionBtn.hidden = false;
  if (controls) controls.hidden = false;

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

  /* --- Microgrid profiles & illustrative balance model --- */
  var SCENARIOS = {
    midday: { name: 'Midday Solar Peak', code: 'SOLAR PEAK', solarFactor: 0.95, soc: 78, loadScale: 1.0, note: 'charging rack above reserve floor.' },
    peak: { name: 'Evening Tariff Surge', code: 'PEAK SHAVE', solarFactor: 0.24, soc: 56, loadScale: 1.35, note: 'discharging rack to offset evening peak import.' },
    cloudy: { name: 'Cloudy Reserve', code: 'CLOUD HOLD', solarFactor: 0.42, soc: 64, loadScale: 0.92, note: 'holding battery charge for cloud transients.' },
    island: { name: 'Night Islanding', code: 'OFF-GRID', solarFactor: 0.0, soc: 44, loadScale: 0.65, note: 'supplying critical loads solely from storage.' }
  };

  var state = { mode: 'midday', pvKw: 12, reserve: 25 };
  var motionPaused = false;
  var rafId = 0;

  var svgEl = document.getElementById('microgrid-svg');
  var pulsePv = document.getElementById('pulse-pv');
  var pulseBat = document.getElementById('pulse-bat');

  function cancelFlow() {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  function pulseBusbars(durationMs) {
    cancelFlow();
    if (motionPaused || document.hidden || !pulsePv || !pulseBat) return;
    var start = performance.now();
    var dur = durationMs || 1500;
    var activeSolar = SCENARIOS[state.mode].solarFactor > 0.05;

    function step(now) {
      if (motionPaused || document.hidden) {
        rafId = 0;
        return;
      }
      var t = Math.min(1, (now - start) / dur);
      var phase = (t * 2) % 1;
      var pvX = activeSolar ? 196 + phase * 64 : 196;
      var batX = state.mode === 'midday' || state.mode === 'cloudy' ? 380 + phase * 64 : 444 - phase * 64;
      pulsePv.setAttribute('cx', pvX.toFixed(1));
      pulsePv.setAttribute('opacity', activeSolar ? '1' : '0.25');
      pulseBat.setAttribute('cx', batX.toFixed(1));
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
      if (motionPaused) cancelFlow();
    });
  }

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) cancelFlow();
  });

  if (svgEl && 'IntersectionObserver' in window) {
    var ioVis = new IntersectionObserver(function (entries) {
      if (entries[0] && !entries[0].isIntersecting) cancelFlow();
    });
    ioVis.observe(svgEl);
  }

  function computeRows() {
    var sc = SCENARIOS[state.mode];
    var scale = state.pvKw / 12;
    var base = [
      { label: '06:00–10:00 · Dawn', gen: 12.4 * scale * (0.5 + sc.solarFactor * 0.5), load: 9.6 * sc.loadScale },
      { label: '10:00–15:00 · Midday', gen: 31.2 * scale * Math.max(0.25, sc.solarFactor), load: 14.0 * sc.loadScale },
      { label: '15:00–21:00 · Peak', gen: 6.8 * scale * Math.max(0.15, sc.solarFactor), load: 19.2 * sc.loadScale },
      { label: '21:00–06:00 · Night', gen: 0.0, load: 8.4 * sc.loadScale }
    ];
    var usableCap = 24 * (1 - state.reserve / 100);
    return base.map(function (row) {
      var diff = row.gen - row.load;
      var bat = Math.max(-usableCap * 0.65, Math.min(usableCap * 0.7, diff * 0.8));
      var grid = -(diff - bat);
      return {
        label: row.label,
        gen: row.gen.toFixed(1) + ' kWh',
        load: row.load.toFixed(1) + ' kWh',
        bat: (bat >= 0 ? '+' : '−') + Math.abs(bat).toFixed(1) + ' kWh',
        grid: Math.abs(grid) < 0.05 ? '0.0 kWh' : (grid < 0 ? '−' + Math.abs(grid).toFixed(1) + ' kWh export' : '+' + grid.toFixed(1) + ' kWh import')
      };
    });
  }

  function renderAll(animate) {
    var sc = SCENARIOS[state.mode];
    var liveSolar = (state.pvKw * sc.solarFactor).toFixed(1);
    var soc = Math.max(state.reserve, Math.min(96, sc.soc + Math.round((state.pvKw - 12) * 0.8)));
    var selfPct = Math.max(48, Math.min(98, Math.round(78 + (100 - state.reserve) * 0.14 - (state.pvKw - 12) * 0.6)));

    var set = function (id, txt) {
      var el = document.getElementById(id);
      if (el) el.textContent = txt;
    };
    set('kpi-solar', liveSolar + ' kW');
    set('kpi-soc', soc + '% SoC');
    set('kpi-self', selfPct + '%');
    set('pv-out', state.pvKw + ' kW');
    set('res-out', state.reserve + '%');
    set('svg-pv-readout', liveSolar + ' kW');
    set('svg-bat-readout', soc + '% SoC');
    set('svg-mode-code', sc.code);
    set('schematic-status', sc.name + ' · ' + state.pvKw + ' kW array ' + sc.note + ' Reserve floor ' + state.reserve + '%.');

    var litCells = Math.max(1, Math.min(6, Math.round((soc / 100) * 6)));
    for (var i = 0; i < 6; i++) {
      var cell = document.getElementById('cell-' + i);
      if (!cell) continue;
      if (i < litCells) {
        cell.setAttribute('fill', i === 0 ? '#e4912f' : '#6ad4cd');
        cell.setAttribute('opacity', '1');
      } else {
        cell.setAttribute('fill', '#332b25');
        cell.setAttribute('opacity', '0.55');
      }
    }

    var tbody = document.getElementById('ledger-body');
    var rows = computeRows();
    if (tbody) {
      tbody.innerHTML = '';
      rows.forEach(function (r) {
        var tr = document.createElement('tr');
        var th = document.createElement('th');
        th.setAttribute('scope', 'row');
        th.textContent = r.label;
        tr.appendChild(th);
        [r.gen, r.load, r.bat, r.grid].forEach(function (val) {
          var td = document.createElement('td');
          td.textContent = val;
          tr.appendChild(td);
        });
        tbody.appendChild(tr);
      });
    }

    if (svgEl) {
      svgEl.setAttribute('aria-label', 'Solgrid Dispatch schematic: ' + state.pvKw + ' kW array at ' + liveSolar + ' kW, ' + soc + ' percent battery state, mode ' + sc.name);
    }
    if (animate) pulseBusbars(1400);
  }

  var modeBtns = Array.prototype.slice.call(document.querySelectorAll('.mode-btn'));
  modeBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.mode = btn.getAttribute('data-mode') || 'midday';
      modeBtns.forEach(function (other) {
        var on = other === btn;
        other.classList.toggle('is-active', on);
        other.setAttribute('aria-pressed', String(on));
      });
      renderAll(true);
    });
  });

  function bindStep(id, fn) {
    var btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', function () { fn(); renderAll(true); });
  }
  bindStep('pv-minus', function () { state.pvKw = Math.max(4, state.pvKw - 2); });
  bindStep('pv-plus', function () { state.pvKw = Math.min(24, state.pvKw + 2); });
  bindStep('res-minus', function () { state.reserve = Math.max(15, state.reserve - 5); });
  bindStep('res-plus', function () { state.reserve = Math.min(60, state.reserve + 5); });

  var resetBtn = document.getElementById('reset-sim-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      state = { mode: 'midday', pvKw: 12, reserve: 25 };
      modeBtns.forEach(function (btn) {
        var on = btn.getAttribute('data-mode') === 'midday';
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-pressed', String(on));
      });
      renderAll(true);
    });
  }

  var exportBtn = document.getElementById('export-json-btn');
  if (exportBtn) {
    exportBtn.addEventListener('click', function () {
      var payload = {
        template: 'Solgrid Dispatch (illustrative local model)',
        scenario: SCENARIOS[state.mode].name,
        pvCapacityKw: state.pvKw,
        reserveFloorPct: state.reserve,
        windows: computeRows()
      };
      var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'solgrid-' + state.mode + '-' + state.pvKw + 'kw.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    });
  }

  renderAll(true);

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
