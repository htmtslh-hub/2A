(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js-ready");

  function byId(id) {
    return document.getElementById(id);
  }

  var MODES = [
    { code: "01", name: "Sleep Recovery", metric: "91 / 100 · DEEP 1h 54m", rate: "250 HZ", angle: 0 },
    { code: "02", name: "Resting HRV", metric: "74 ms · +6% BASELINE", rate: "250 HZ", angle: 90 },
    { code: "03", name: "Skin Temp", metric: "-0.1°C · STEADY", rate: "1 MIN AVG", angle: 180 },
    { code: "04", name: "Breath Cadence", metric: "13.2 RPM · CALM", rate: "100 HZ", angle: 270 }
  ];

  var paused = false;
  var activeMode = 0;
  var currentAngle = 0;
  var dialRaf = 0;

  var dialEl = byId("cwSensorDial");
  var menuBtn = byId("cwMenuBtn");
  var navList = byId("cwNavList");
  var motionBtn = byId("motionToggleBtn");
  var modeBtns = document.querySelectorAll("[data-mode]");
  var sleepRange = byId("cwSleepRange");
  var strainRange = byId("cwStrainRange");

  function ease(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function computeReadiness() {
    var sleep = parseFloat(sleepRange.value || "7.8");
    var strain = parseInt(strainRange.value || "11", 10);
    var score = Math.round(Math.max(42, Math.min(99, 44 + sleep * 7.4 - strain * 1.45)));
    byId("cwSleepVal").textContent = sleep.toFixed(1) + " h";
    byId("cwStrainVal").textContent = strain + " / 20";
    byId("cwReadinessScore").textContent = String(score);
    var band = score >= 85
      ? "Peak Recovery — Ready for high-output threshold work."
      : score >= 70
        ? "Steady Baseline — Balanced aerobic load recommended."
        : "Rest Priority — Emphasise mobility and early sleep window.";
    byId("cwReadinessBand").textContent = band;
    var m = MODES[activeMode];
    byId("cwExportSummary").textContent =
      "Selected channel: " + m.name + " · Simulated readiness: " + score + " / 100 · Contact hello@caliperinstrument.example.";
    return { sleep: sleep, strain: strain, score: score, band: band };
  }

  function setDial(deg) {
    currentAngle = deg;
    var norm = ((Math.round(deg) % 360) + 360) % 360;
    var pad = String(norm).padStart(3, "0");
    dialEl.setAttribute("transform", "translate(360, 160) rotate(" + deg.toFixed(1) + ")");
    var m = MODES[activeMode];
    byId("cwSvgReadout").textContent =
      "CHANNEL " + m.code + " · " + m.name.toUpperCase() + " · SAMPLE " + m.rate + " · AZIMUTH " + pad + "°";
  }

  function selectMode(idx, animate) {
    activeMode = (idx + MODES.length) % MODES.length;
    var m = MODES[activeMode];
    byId("cwModeLabel").textContent = m.code + " · " + m.name;
    byId("cwModeMetric").textContent = m.metric;
    modeBtns.forEach(function (b, i) {
      var on = i === activeMode;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    computeReadiness();

    if (dialRaf) cancelAnimationFrame(dialRaf);
    dialRaf = 0;

    var target = m.angle;
    if (!animate || paused) {
      setDial(target);
      return;
    }

    var start = currentAngle;
    var delta = target - start;
    if (delta < -180) delta += 360;
    if (delta > 180) delta -= 360;
    if (Math.abs(delta) < 1) delta = 28;
    var t0 = performance.now();

    function tick(now) {
      var p = Math.min(1, (now - t0) / 480);
      setDial(start + delta * ease(p));
      if (p < 1 && !paused) {
        dialRaf = requestAnimationFrame(tick);
      } else {
        dialRaf = 0;
        setDial(target);
      }
    }
    dialRaf = requestAnimationFrame(tick);
  }

  function syncMenu() {
    if (window.innerWidth > 820) {
      navList.classList.remove("is-closed");
      menuBtn.setAttribute("aria-expanded", "false");
    } else if (menuBtn.getAttribute("aria-expanded") !== "true") {
      navList.classList.add("is-closed");
    }
  }

  function closeMenu(refocus) {
    if (window.innerWidth <= 820) {
      navList.classList.add("is-closed");
      menuBtn.setAttribute("aria-expanded", "false");
      if (refocus) menuBtn.focus();
    }
  }

  menuBtn.addEventListener("click", function () {
    var open = menuBtn.getAttribute("aria-expanded") === "true";
    menuBtn.setAttribute("aria-expanded", String(!open));
    navList.classList.toggle("is-closed", open);
  });

  navList.addEventListener("click", function (ev) {
    if (ev.target && ev.target.tagName === "A") closeMenu(false);
  });

  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") closeMenu(true);
  });

  motionBtn.addEventListener("click", function () {
    paused = !paused;
    root.classList.toggle("motion-paused", paused);
    motionBtn.setAttribute("aria-pressed", String(paused));
    motionBtn.textContent = paused ? "Resume motion" : "Pause motion";
    if (paused && dialRaf) {
      cancelAnimationFrame(dialRaf);
      dialRaf = 0;
    }
  });

  byId("cwNextModeBtn").addEventListener("click", function () {
    selectMode(activeMode + 1, true);
  });

  modeBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      selectMode(Number(b.getAttribute("data-mode") || "0"), true);
    });
  });

  sleepRange.addEventListener("input", computeReadiness);
  strainRange.addEventListener("input", computeReadiness);

  byId("cwDownloadBtn").addEventListener("click", function () {
    var m = MODES[activeMode];
    var sim = computeReadiness();
    var body = [
      "CALIPER WRIST — HARDWARE SPEC CARD (DEMO)",
      "Active sensor channel: " + m.code + " " + m.name + " (" + m.metric + ")",
      "Simulated sleep: " + sim.sleep.toFixed(1) + " h | Strain: " + sim.strain + "/20",
      "Illustrative readiness score: " + sim.score + "/100 (" + sim.band + ")",
      "Contact: hello@caliperinstrument.example"
    ].join("\n");
    var url = URL.createObjectURL(new Blob([body], { type: "text/plain;charset=utf-8" }));
    var a = document.createElement("a");
    a.href = url;
    a.download = "caliper-wrist-spec-" + m.code + ".txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    byId("cwStatusMsg").textContent = "Saved local spec card: caliper-wrist-spec-" + m.code + ".txt";
  });

  window.addEventListener("resize", syncMenu);
  syncMenu();

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("cw-inview");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".cw-card").forEach(function (el) { io.observe(el); });
  }

  selectMode(0, true);
})();
