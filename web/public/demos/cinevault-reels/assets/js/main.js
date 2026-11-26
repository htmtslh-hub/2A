(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('has-js');

  var navToggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('navigation');
  var motionBtn = document.getElementById('motionToggleBtn');
  var nextBtn = document.getElementById('next-reel-btn');
  var apertureBar = document.getElementById('aperture-bar');
  var reelStrip = document.getElementById('reel-strip');
  var exportBtn = document.getElementById('export-cue-btn');
  var spoolLeft = document.getElementById('spool-left');
  var spoolRight = document.getElementById('spool-right');
  var gateScene = document.getElementById('gate-scene');
  var gateHorizon = document.getElementById('gate-horizon');
  var gateLamp = document.getElementById('gate-lamp');
  var matteTop = document.getElementById('matte-top');
  var matteBot = document.getElementById('matte-bot');
  var gateLabel = document.getElementById('svg-gate-label');
  var deckStatus = document.getElementById('deck-status');
  var projectorSvg = document.getElementById('projector-svg');

  if (navToggle) navToggle.hidden = false;
  if (motionBtn) motionBtn.hidden = false;
  if (nextBtn) nextBtn.hidden = false;
  if (apertureBar) apertureBar.hidden = false;
  if (reelStrip) reelStrip.hidden = false;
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

  /* --- Archival film reel dataset (edit films here) --- */
  var REEL_ARCHIVE = [
    {
      kicker: 'Reel 01 / 04 · 35mm Color · 2026',
      title: 'Saltwater Nocturne',
      logline: 'A tidal keeper records foghorn echoes along an abandoned breakwater before the winter ferry closes.',
      director: 'Maren Lindholm',
      dp: 'Tomasz Kurek, 35mm',
      runtime: '18 min · Optical Mono',
      note: 'Shot on tungsten 35mm stock at dusk without artificial key light and struck from camera negative.',
      meta: '500T 35mm · 1.85:1 · Print 03/08 (demo)',
      sky: '#253b4a',
      ground: '#121e28',
      lamp: '#f3c86d',
      lampX: '272'
    },
    {
      kicker: 'Reel 02 / 04 · 16mm B&W · 2025',
      title: 'Glass Foundry',
      logline: 'Three night-shift glassblowers shape observatory lenses inside a brick furnace hall slated for closure.',
      director: 'Hana Novakova',
      dp: 'Lukas Benes, 16mm',
      runtime: '24 min · Magnetic Stereo',
      note: 'Hand-processed silver gelatin workprint capturing crucible light and rhythmic blowpipe choreography.',
      meta: 'Double-X 16mm · 1.37:1 · Print 02/05 (demo)',
      sky: '#3b241d',
      ground: '#1c120f',
      lamp: '#f5947e',
      lampX: '214'
    },
    {
      kicker: 'Reel 03 / 04 · 35mm Scope · 2025',
      title: 'Monsoon Express',
      logline: 'An overnight mail coach crosses river trestles while a retired conductor maps every station bell by ear.',
      director: 'Arjun Deshmukh',
      dp: 'Rina Sato, Anamorphic',
      runtime: '14 min · Dolby Optical',
      note: 'Filmed aboard a decommissioned postal coach with 40mm anamorphic glass and bogie contact mics.',
      meta: '250D 35mm · 2.39:1 · Print 05/10 (demo)',
      sky: '#203730',
      ground: '#101d18',
      lamp: '#e3c278',
      lampX: '240'
    },
    {
      kicker: 'Reel 04 / 04 · Super 16 · 2024',
      title: 'Quiet Meridian',
      logline: 'Two horologists calibrate a harbour clock tower ahead of the autumn equinox meridian transit.',
      director: 'Celine Moreau',
      dp: 'Owen Gallagher, Super 16',
      runtime: '31 min · Optical Mono',
      note: 'Locked-off tripod frames trace pendulum arcs, brass gear trains and chalk notes across four rainy days.',
      meta: '50D Super 16 · 1.85:1 · Print 01/06 (demo)',
      sky: '#322b3d',
      ground: '#18141f',
      lamp: '#f6d88b',
      lampX: '286'
    }
  ];

  var MATTE_PRESETS = {
    137: { label: '1.37 Academy', bar: 2 },
    185: { label: '1.85 Flat', bar: 8 },
    239: { label: '2.39 Scope', bar: 17 }
  };

  var activeIdx = 0;
  var activeMatte = '185';
  var motionPaused = false;
  var spoolAngle = 0;
  var rafId = 0;

  function cancelSpools() {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  function paintSpools(deg) {
    spoolAngle = deg;
    if (spoolLeft) spoolLeft.setAttribute('transform', 'rotate(' + deg.toFixed(1) + ' 132 110)');
    if (spoolRight) spoolRight.setAttribute('transform', 'rotate(' + (deg * 1.15 + 24).toFixed(1) + ' 348 110)');
  }

  function spinSpools(deltaDeg, durationMs) {
    cancelSpools();
    if (motionPaused || document.hidden) {
      paintSpools(spoolAngle + deltaDeg);
      return;
    }
    var startAngle = spoolAngle;
    var startTime = performance.now();
    var dur = Math.max(240, durationMs || 900);

    function step(now) {
      if (motionPaused || document.hidden) {
        rafId = 0;
        return;
      }
      var t = Math.min(1, (now - startTime) / dur);
      var eased = 1 - Math.pow(1 - t, 3);
      paintSpools(startAngle + deltaDeg * eased);
      if (t < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        rafId = 0;
      }
    }
    rafId = window.requestAnimationFrame(step);
  }

  function setText(id, text) {
    var el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function updateStatus() {
    var reel = REEL_ARCHIVE[activeIdx];
    var m = MATTE_PRESETS[activeMatte];
    if (deckStatus) {
      deckStatus.textContent = 'Reel 0' + (activeIdx + 1) + ' · ' + reel.title + ' loaded · ' + m.label + ' matte active';
    }
    if (gateLabel) gateLabel.textContent = 'GATE ' + m.label.toUpperCase() + ' · 24 FPS';
    if (projectorSvg) {
      projectorSvg.setAttribute(
        'aria-label',
        'Cinevault Archive twin-spool 35mm cinema projector loaded with ' + reel.title + ' at ' + m.label + ' aperture'
      );
    }
  }

  function applyMatte(code) {
    if (!MATTE_PRESETS[code]) return;
    activeMatte = code;
    var bar = MATTE_PRESETS[code].bar;
    if (matteTop) matteTop.setAttribute('height', String(bar));
    if (matteBot) {
      matteBot.setAttribute('y', String(292 - bar));
      matteBot.setAttribute('height', String(bar));
    }
    Array.prototype.forEach.call(document.querySelectorAll('.matte-btn'), function (btn) {
      var on = btn.getAttribute('data-matte') === code;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    updateStatus();
  }

  function loadReel(idx) {
    activeIdx = ((idx % REEL_ARCHIVE.length) + REEL_ARCHIVE.length) % REEL_ARCHIVE.length;
    var r = REEL_ARCHIVE[activeIdx];

    setText('reel-kicker', r.kicker);
    setText('reel-title', r.title);
    setText('reel-logline', r.logline);
    setText('credit-director', r.director);
    setText('credit-dp', r.dp);
    setText('credit-runtime', r.runtime);

    var brief = document.getElementById('reel-brief');
    if (brief) {
      brief.innerHTML = '';
      var p1 = document.createElement('p');
      var st = document.createElement('strong');
      st.textContent = 'Curator note: ';
      p1.appendChild(st);
      p1.appendChild(document.createTextNode(r.note));
      var p2 = document.createElement('p');
      p2.className = 'brief-meta';
      p2.textContent = r.meta;
      brief.appendChild(p1);
      brief.appendChild(p2);
    }

    if (gateScene) gateScene.setAttribute('fill', r.sky);
    if (gateHorizon) gateHorizon.setAttribute('fill', r.ground);
    if (gateLamp) {
      gateLamp.setAttribute('fill', r.lamp);
      gateLamp.setAttribute('cx', r.lampX);
    }

    Array.prototype.forEach.call(document.querySelectorAll('.reel-tab'), function (btn) {
      var on = Number(btn.getAttribute('data-reel')) === activeIdx;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });

    updateStatus();
    spinSpools(210, 960);
  }

  if (motionBtn) {
    motionBtn.addEventListener('click', function () {
      motionPaused = !motionPaused;
      root.dataset.motion = motionPaused ? 'paused' : 'on';
      motionBtn.setAttribute('aria-pressed', String(motionPaused));
      motionBtn.textContent = motionPaused ? 'Resume motion' : 'Pause motion';
      if (motionPaused) cancelSpools();
    });
  }

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) cancelSpools();
  });

  if (projectorSvg && 'IntersectionObserver' in window) {
    var deckIo = new IntersectionObserver(function (entries) {
      if (entries[0] && !entries[0].isIntersecting) cancelSpools();
    });
    deckIo.observe(projectorSvg);
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      loadReel(activeIdx + 1);
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll('.reel-tab'), function (btn) {
    btn.addEventListener('click', function () {
      loadReel(Number(btn.getAttribute('data-reel') || 0));
    });
  });

  Array.prototype.forEach.call(document.querySelectorAll('.matte-btn'), function (btn) {
    btn.addEventListener('click', function () {
      applyMatte(btn.getAttribute('data-matte'));
      spinSpools(90, 520);
    });
  });

  if (exportBtn) {
    exportBtn.addEventListener('click', function () {
      var r = REEL_ARCHIVE[activeIdx];
      var payload = {
        archive: 'Cinevault Archive (fictional demo)',
        reelIndex: activeIdx + 1,
        title: r.title,
        director: r.director,
        cinematography: r.dp,
        runtime: r.runtime,
        apertureMatte: MATTE_PRESETS[activeMatte].label,
        notes: r.meta
      };
      var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'cinevault-reel-0' + (activeIdx + 1) + '-cue.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    });
  }

  /* --- Initial welcoming spool spin (finite 1.3s) --- */
  spinSpools(180, 1300);

  /* --- Safe below-the-fold scroll reveal --- */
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
