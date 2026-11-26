(function () {
  "use strict";

  var docEl = document.documentElement;
  docEl.classList.add("js-ready");

  function byId(id) {
    return document.getElementById(id);
  }

  var REGIONS = {
    zurich: { code: "ZRH", label: "Zurich · CH-04", endpoint: "ch04.relay.aegismesh.example:51820", entry: "YYZ", x: 122, y: 124, baseRtt: 14, fileSlug: "zurich-ch04", hopPath: "M 122 296 L 270 210 L 122 124" },
    reykjavik: { code: "REK", label: "Reykjavik · IS-02", endpoint: "is02.relay.aegismesh.example:51820", entry: "ZRH", x: 418, y: 124, baseRtt: 22, fileSlug: "reykjavik-is02", hopPath: "M 122 124 L 270 210 L 418 124" },
    tokyo: { code: "TYO", label: "Tokyo · JP-09", endpoint: "jp09.relay.aegismesh.example:51820", entry: "REK", x: 418, y: 296, baseRtt: 36, fileSlug: "tokyo-jp09", hopPath: "M 418 124 L 270 210 L 418 296" },
    toronto: { code: "YYZ", label: "Toronto · CA-07", endpoint: "ca07.relay.aegismesh.example:51820", entry: "TYO", x: 122, y: 296, baseRtt: 26, fileSlug: "toronto-ca07", hopPath: "M 418 296 L 270 210 L 122 296" }
  };

  var REGION_ORDER = ["zurich", "reykjavik", "tokyo", "toronto"];

  var CIPHERS = {
    chacha: { name: "ChaCha20-Poly1305", rttDelta: 0, overhead: 3.1, score: 90, rekey: "Every 120 s" },
    aes: { name: "AES-256-GCM", rttDelta: 2, overhead: 2.8, score: 88, rekey: "Every 120 s" },
    xchacha: { name: "XChaCha20-Poly1305 + PQ PSK", rttDelta: 3, overhead: 3.9, score: 94, rekey: "Every 90 s" }
  };

  var state = {
    region: "zurich",
    cipher: "chacha",
    doubleHop: true,
    killSwitch: true,
    motionPaused: false,
    ringX: 122,
    ringY: 124,
    rafId: null
  };

  var menuToggle = byId("amMenuToggle");
  var navList = byId("amNavList");
  var motionBtn = byId("motionToggleBtn");
  var relayRing = byId("amRelayRing");
  var regionSelect = byId("amRegionSelect");
  var cipherSelect = byId("amCipherSelect");
  var doubleHopBox = byId("amDoubleHop");
  var killSwitchBox = byId("amKillSwitch");
  var confFilename = byId("amConfFilename");
  var confPreview = byId("amConfPreview");
  var statusEl = byId("amActionStatus");
  var pills = Array.prototype.slice.call(document.querySelectorAll(".am-pill"));

  function setNavOpen(open) {
    if (!menuToggle || !navList) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    navList.classList.toggle("is-closed", !open);
  }

  function syncMenu() {
    if (!menuToggle || !navList) return;
    if (window.innerWidth > 820) {
      navList.classList.remove("is-closed");
      menuToggle.setAttribute("aria-expanded", "false");
    } else if (menuToggle.getAttribute("aria-expanded") !== "true") {
      navList.classList.add("is-closed");
    }
  }

  if (menuToggle && navList) {
    syncMenu();
    window.addEventListener("resize", syncMenu);
    menuToggle.addEventListener("click", function () {
      setNavOpen(menuToggle.getAttribute("aria-expanded") !== "true");
    });
    navList.addEventListener("click", function (ev) {
      if (ev.target && ev.target.tagName === "A") setNavOpen(false);
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setNavOpen(false);
        menuToggle.focus();
      }
    });
  }

  function animateRingTo(targetX, targetY) {
    if (!relayRing) return;
    if (state.rafId !== null) {
      window.cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
    if (state.motionPaused) {
      state.ringX = targetX;
      state.ringY = targetY;
      relayRing.setAttribute("transform", "translate(" + targetX + ", " + targetY + ")");
      return;
    }
    var x0 = state.ringX;
    var y0 = state.ringY;
    var t0 = null;
    function step(ts) {
      if (t0 === null) t0 = ts;
      var p = Math.min(1, (ts - t0) / 420);
      var k = 1 - Math.pow(1 - p, 3);
      state.ringX = x0 + (targetX - x0) * k;
      state.ringY = y0 + (targetY - y0) * k;
      relayRing.setAttribute("transform", "translate(" + state.ringX.toFixed(2) + ", " + state.ringY.toFixed(2) + ")");
      state.rafId = p < 1 ? window.requestAnimationFrame(step) : null;
    }
    state.rafId = window.requestAnimationFrame(step);
  }

  function buildConfigText(reg, cip, rtt, score) {
    return [
      "# Aegis Mesh — Sample WireGuard Profile (Demo Only)",
      "# Jurisdiction: " + reg.label + " | " + cip.name + " (" + score + "/100)",
      "",
      "[Interface]",
      "PrivateKey = REPLACE_WITH_LOCAL_PRIVATE_KEY",
      "Address = 10.64.0.14/32, fd00:ae15::14/128",
      "DNS = 10.64.0.1",
      "MTU = " + (state.doubleHop ? "1380" : "1420"),
      state.killSwitch ? "PostUp = nft add table inet aegis_killswitch" : "# Kill-switch off (demo)",
      "",
      "[Peer]",
      "PublicKey = DEMO_PUBKEY_" + reg.code + "_RAM_NODE_01",
      state.cipher === "xchacha" ? "PresharedKey = DEMO_PQ_HYBRID_PSK" : "# PresharedKey = optional",
      "AllowedIPs = 0.0.0.0/0, ::/0",
      "Endpoint = " + reg.endpoint,
      "PersistentKeepalive = 25",
      "# Median RTT: " + rtt + " ms | Entry: " + (state.doubleHop ? reg.entry : "Direct")
    ].join("\n");
  }

  function render() {
    var reg = REGIONS[state.region] || REGIONS.zurich;
    var cip = CIPHERS[state.cipher] || CIPHERS.chacha;
    var rtt = reg.baseRtt + cip.rttDelta + (state.doubleHop ? 4 : 0);
    var overhead = (cip.overhead + (state.doubleHop ? 1.0 : 0)).toFixed(1) + "%";
    var score = Math.min(100, cip.score + (state.doubleHop ? 4 : 0) + (state.killSwitch ? 2 : 0));

    byId("amActiveExit").textContent = reg.label;
    byId("amHeroRtt").textContent = rtt + " ms";
    byId("amHeroRekey").textContent = cip.rekey;
    byId("amHopPath").setAttribute("d", reg.hopPath);
    byId("amStageCaption").textContent =
      (state.doubleHop ? "Entry bridge " + reg.entry + " → Core Vault → " : "Direct Core Vault → ") +
      "Exit " + reg.label + " (" + cip.name + ")";

    byId("amLatencyOut").textContent = rtt + " ms";
    byId("amOverheadOut").textContent = overhead;
    var meter = byId("amStrengthMeter");
    meter.value = score;
    meter.textContent = score + "%";
    byId("amStrengthText").textContent = score + " / 100";

    if (regionSelect && regionSelect.value !== state.region) regionSelect.value = state.region;
    pills.forEach(function (btn) {
      var active = btn.getAttribute("data-region") === state.region;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    confFilename.textContent = "aegis-" + reg.fileSlug + ".conf.txt";
    confPreview.textContent = buildConfigText(reg, cip, rtt, score);
    animateRingTo(reg.x, reg.y);
  }

  byId("amNextRelayBtn").addEventListener("click", function () {
    var idx = REGION_ORDER.indexOf(state.region);
    state.region = REGION_ORDER[(idx + 1) % REGION_ORDER.length];
    render();
  });

  pills.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var r = btn.getAttribute("data-region");
      if (r && REGIONS[r]) { state.region = r; render(); }
    });
  });

  regionSelect.addEventListener("change", function () {
    if (REGIONS[regionSelect.value]) { state.region = regionSelect.value; render(); }
  });
  cipherSelect.addEventListener("change", function () {
    if (CIPHERS[cipherSelect.value]) { state.cipher = cipherSelect.value; render(); }
  });
  doubleHopBox.addEventListener("change", function () { state.doubleHop = Boolean(doubleHopBox.checked); render(); });
  killSwitchBox.addEventListener("change", function () { state.killSwitch = Boolean(killSwitchBox.checked); render(); });

  motionBtn.addEventListener("click", function () {
    state.motionPaused = !state.motionPaused;
    docEl.classList.toggle("motion-paused", state.motionPaused);
    motionBtn.setAttribute("aria-pressed", String(state.motionPaused));
    motionBtn.textContent = state.motionPaused ? "Motion: Paused" : "Motion: On";
    if (state.motionPaused && state.rafId !== null) {
      window.cancelAnimationFrame(state.rafId);
      state.rafId = null;
      var reg = REGIONS[state.region] || REGIONS.zurich;
      state.ringX = reg.x;
      state.ringY = reg.y;
      relayRing.setAttribute("transform", "translate(" + reg.x + ", " + reg.y + ")");
    }
  });

  byId("amDownloadBtn").addEventListener("click", function () {
    var filename = confFilename.textContent;
    var blob = new Blob([confPreview.textContent], { type: "text/plain;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 250);
    statusEl.textContent = "Saved " + filename + " locally.";
  });

  byId("amCopyBtn").addEventListener("click", function () {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(confPreview.textContent).then(function () {
        statusEl.textContent = "Sample profile copied to clipboard.";
      }).catch(function () {
        statusEl.textContent = "Clipboard unavailable — use Download .txt profile.";
      });
    } else {
      statusEl.textContent = "Clipboard unavailable — use Download .txt profile.";
    }
  });

  var reveals = Array.prototype.slice.call(document.querySelectorAll(".am-reveal"));
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  render();
})();
