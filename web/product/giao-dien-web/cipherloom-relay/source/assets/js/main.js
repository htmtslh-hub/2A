(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('has-js');

  var navToggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('navigation');
  var motionBtn = document.getElementById('motionToggleBtn');
  var cycleBtn = document.getElementById('cycle-mode-btn');
  var modeSwitcher = document.getElementById('mode-switcher');
  var entropyPanel = document.getElementById('entropy-panel');
  var exportBtn = document.getElementById('export-proto-btn');
  var packetDot = document.getElementById('packet-dot');
  var packetRing = document.getElementById('packet-ring');
  var relaySvg = document.getElementById('relay-svg');
  var relayPath = document.getElementById('relay-path-main');
  var relayStatus = document.getElementById('relay-status');

  if (navToggle) navToggle.hidden = false;
  if (motionBtn) motionBtn.hidden = false;
  if (cycleBtn) cycleBtn.hidden = false;
  if (modeSwitcher) modeSwitcher.hidden = false;
  if (entropyPanel) entropyPanel.hidden = false;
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

  /* --- Four privacy protocol modes (edit specs here) --- */
  var PROTOCOL_MODES = {
    whisper: {
      tag: 'Protocol 01 / 04 · Ephemeral Key Exchange',
      verb: 'Whisper',
      name: 'Whisper Chat',
      summary: 'Cipherloom Relay demonstrates a calm, zero-tracking interface for encrypted messaging, vault sealing, multi-hop routing and offline signing.',
      cipher: 'X25519',
      cipherFull: 'X25519 + ChaCha20',
      hops: '3-HOP RELAY',
      rtt: '42 ms (demo)',
      fp: 'FINGERPRINT · 8F4C-29A1-E30B (ILLUSTRATIVE)',
      stroke: '#7be3bc'
    },
    vault: {
      tag: 'Protocol 02 / 04 · Sealed Local Storage',
      verb: 'Seal',
      name: 'Sealed Vault',
      summary: 'Lock sensitive project records under client-side Argon2id derivation so storage snapshots remain opaque outside your machine.',
      cipher: 'AES-GCM',
      cipherFull: 'Argon2id + AES-256-GCM',
      hops: '0-HOP LOCAL',
      rtt: '6 ms (demo)',
      fp: 'FINGERPRINT · 3B90-77C4-D12E (ILLUSTRATIVE)',
      stroke: '#d8e874'
    },
    onion: {
      tag: 'Protocol 03 / 04 · Layered Blind Routing',
      verb: 'Route',
      name: 'Onion Route',
      summary: 'Wrap requests inside nested relay envelopes so each intermediate node learns only its immediate neighbour hop.',
      cipher: 'NOISE',
      cipherFull: 'Noise IK + 3-Hop Onion',
      hops: '3-LAYER MIX',
      rtt: '118 ms (demo)',
      fp: 'FINGERPRINT · A61D-44F2-908C (ILLUSTRATIVE)',
      stroke: '#6cd4e0'
    },
    sign: {
      tag: 'Protocol 04 / 04 · Deterministic Signatures',
      verb: 'Verify',
      name: 'Local Sign',
      summary: 'Sign release checksums and configuration manifests offline using Ed25519 keys without exposing private seeds to a remote server.',
      cipher: 'ED25519',
      cipherFull: 'Ed25519 Detached Sig',
      hops: 'AIR-GAPPED',
      rtt: '2 ms (demo)',
      fp: 'FINGERPRINT · C05E-18B9-54FA (ILLUSTRATIVE)',
      stroke: '#f2c16b'
    }
  };

  var ENTROPY_PRESETS = {
    pin: { bits: '19.9 bits', space: '1.0 × 10⁶ combinations', tier: 'Weak — screen lock only' },
    words4: { bits: '51.7 bits', space: '3.6 × 10¹⁵ combinations', tier: 'Moderate — rate-limited login' },
    words6: { bits: '77.5 bits', space: '2.2 × 10²³ combinations', tier: 'Strong vault phrase' },
    ascii20: { bits: '131.4 bits', space: '3.5 × 10³⁹ combinations', tier: 'High-entropy master key' }
  };

  var modeOrder = ['whisper', 'vault', 'onion', 'sign'];
  var activeMode = 'whisper';
  var motionPaused = false;
  var rafId = 0;

  function cancelPulse() {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  function placePacket(progress) {
    var x = 128 + (512 - 128) * progress;
    var y = 114 - Math.sin(progress * Math.PI * 2) * 32;
    if (packetDot) {
      packetDot.setAttribute('cx', x.toFixed(1));
      packetDot.setAttribute('cy', y.toFixed(1));
    }
    if (packetRing) {
      packetRing.setAttribute('cx', x.toFixed(1));
      packetRing.setAttribute('cy', y.toFixed(1));
    }
  }

  function firePacketPulse(durationMs) {
    cancelPulse();
    if (motionPaused || document.hidden) {
      placePacket(1);
      return;
    }
    var start = performance.now();
    var dur = Math.max(300, durationMs || 1100);

    function step(now) {
      if (motionPaused || document.hidden) {
        rafId = 0;
        return;
      }
      var t = Math.min(1, (now - start) / dur);
      var eased = 1 - Math.pow(1 - t, 3);
      placePacket(eased);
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

  function selectMode(key) {
    if (!PROTOCOL_MODES[key]) return;
    activeMode = key;
    var m = PROTOCOL_MODES[key];

    setText('mode-tag', m.tag);
    setText('hero-verb', m.verb);
    setText('mode-summary', m.summary);
    setText('svg-cipher', m.cipher);
    setText('svg-hops', m.hops);
    setText('svg-key-fp', m.fp);
    setText('spec-rtt', m.rtt);
    setText('spec-cipher', m.cipherFull);

    if (relayPath) relayPath.setAttribute('stroke', m.stroke);
    if (relayStatus) relayStatus.textContent = m.name + ' active · ' + m.cipherFull + ' · ' + m.rtt;
    if (relaySvg) {
      relaySvg.setAttribute(
        'aria-label',
        'Cipherloom Relay encrypted 3-node switchboard routing ' + m.name + ' packets with ' + m.cipher
      );
    }

    Array.prototype.forEach.call(document.querySelectorAll('.mode-tab'), function (btn) {
      var on = btn.getAttribute('data-mode') === key;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });

    firePacketPulse(1050);
  }

  function selectPreset(key) {
    var p = ENTROPY_PRESETS[key];
    if (!p) return;
    setText('ent-bits', p.bits);
    setText('ent-space', p.space);
    setText('ent-tier', p.tier);
    Array.prototype.forEach.call(document.querySelectorAll('.preset-btn'), function (btn) {
      var on = btn.getAttribute('data-preset') === key;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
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

  if (relaySvg && 'IntersectionObserver' in window) {
    var relayIo = new IntersectionObserver(function (entries) {
      if (entries[0] && !entries[0].isIntersecting) cancelPulse();
    });
    relayIo.observe(relaySvg);
  }

  Array.prototype.forEach.call(document.querySelectorAll('.mode-tab'), function (btn) {
    btn.addEventListener('click', function () {
      selectMode(btn.getAttribute('data-mode'));
    });
  });

  if (cycleBtn) {
    cycleBtn.addEventListener('click', function () {
      var idx = modeOrder.indexOf(activeMode);
      selectMode(modeOrder[(idx + 1) % modeOrder.length]);
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll('.preset-btn'), function (btn) {
    btn.addEventListener('click', function () {
      selectPreset(btn.getAttribute('data-preset'));
    });
  });

  if (exportBtn) {
    exportBtn.addEventListener('click', function () {
      var m = PROTOCOL_MODES[activeMode];
      var txt = [
        'CIPHERLOOM RELAY — ILLUSTRATIVE PROTOCOL BRIEF',
        'Mode: ' + m.name,
        'Cipher: ' + m.cipherFull,
        'Routing: ' + m.hops,
        'Illustrative RTT: ' + m.rtt,
        'Contact (demo): security@cipherloom.example'
      ].join('\n');
      var blob = new Blob([txt], { type: 'text/plain;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'cipherloom-' + activeMode + '-brief.txt';
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    });
  }

  /* --- Initial welcoming packet pulse (finite 1.2s) --- */
  firePacketPulse(1200);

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
