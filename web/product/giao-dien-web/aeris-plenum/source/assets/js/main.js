(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js-ready");

  function byId(id) {
    return document.getElementById(id);
  }

  var MODES = [
    { code: "01", name: "Whisper Night", dba: "18 dBA", cadr: 140, watts: 6, life: "14 months", x: 348, wave: "M 52 141 C 170 120, 290 162, 410 141 C 510 124, 595 148, 666 141" },
    { code: "02", name: "Study Balance", dba: "24 dBA", cadr: 260, watts: 14, life: "12 months", x: 436, wave: "M 52 141 C 170 108, 290 174, 410 141 C 510 112, 595 156, 666 141" },
    { code: "03", name: "Studio Active", dba: "31 dBA", cadr: 390, watts: 27, life: "10 months", x: 524, wave: "M 52 141 C 170 96, 290 186, 410 141 C 510 100, 595 166, 666 141" },
    { code: "04", name: "Rapid Purge", dba: "42 dBA", cadr: 540, watts: 48, life: "8 months", x: 612, wave: "M 52 141 C 170 84, 290 198, 410 141 C 510 88, 595 178, 666 141" }
  ];

  var state = { mode: 0, paused: false, curX: 348, rafId: 0 };

  var shuttle = byId("apFlowCartridge");
  var menuBtn = byId("apMenuBtn");
  var navList = byId("apNavList");
  var motionBtn = byId("motionToggleBtn");
  var modeBtns = document.querySelectorAll("[data-mode]");
  var roomRows = document.querySelectorAll("#apRoomBody tr");

  function ease(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function setShuttle(x) {
    state.curX = x;
    shuttle.setAttribute("transform", "translate(" + x.toFixed(1) + ", 141)");
  }

  function syncData() {
    var m = MODES[state.mode];
    byId("apModeTitle").textContent = "Stage " + m.code + " · " + m.name;
    byId("apModeStat").textContent = m.dba + " · " + m.cadr + " m³/h · " + m.watts + " W";
    byId("apNoiseDd").textContent = m.dba;
    byId("apCadrDd").textContent = m.cadr + " m³/h";
    byId("apWattDd").textContent = m.watts + " W";
    byId("apLifeDd").textContent = m.life;
    byId("apStreamPath").setAttribute("d", m.wave);
    byId("apSvgStatus").textContent =
      "STAGE " + m.code + " · " + m.name.toUpperCase() + " · " + m.cadr + " M³/H · LAMINAR FLOW LOCKED";
    byId("apSpecSummary").textContent =
      "Active stage: " + m.code + " " + m.name + " · " + m.dba + " · " + m.cadr + " m³/h · " + m.watts + " W · labs@aerisplenum.example.";

    roomRows.forEach(function (tr) {
      var area = Number(tr.getAttribute("data-area") || "32");
      var vol = area * 2.5;
      var ach = m.cadr / vol;
      var clearMin = Math.round((4.6 / ach) * 60);
      var cells = tr.querySelectorAll("td");
      if (cells[2]) cells[2].textContent = ach.toFixed(1) + " ACH";
      if (cells[3]) cells[3].textContent = clearMin + " min";
      if (cells[4]) cells[4].textContent = m.watts + " W";
    });
  }

  function selectMode(idx, animate) {
    state.mode = (idx + MODES.length) % MODES.length;
    var m = MODES[state.mode];
    modeBtns.forEach(function (b, i) {
      var on = i === state.mode;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    syncData();

    if (state.rafId) cancelAnimationFrame(state.rafId);
    state.rafId = 0;

    if (!animate || state.paused) {
      setShuttle(m.x);
      return;
    }

    var x0 = state.curX;
    var dx = m.x - x0;
    var t0 = performance.now();
    function tick(now) {
      var p = Math.min(1, (now - t0) / 440);
      var k = ease(p);
      setShuttle(x0 + dx * k + (Math.abs(dx) < 1 ? Math.sin(p * Math.PI) * 14 : 0));
      if (p < 1 && !state.paused) {
        state.rafId = requestAnimationFrame(tick);
      } else {
        state.rafId = 0;
        setShuttle(m.x);
      }
    }
    state.rafId = requestAnimationFrame(tick);
  }

  function syncMenu() {
    if (window.innerWidth > 820) {
      navList.classList.remove("is-closed");
      menuBtn.setAttribute("aria-expanded", "false");
    } else if (menuBtn.getAttribute("aria-expanded") !== "true") {
      navList.classList.add("is-closed");
    }
  }

  menuBtn.addEventListener("click", function () {
    var open = menuBtn.getAttribute("aria-expanded") === "true";
    menuBtn.setAttribute("aria-expanded", String(!open));
    navList.classList.toggle("is-closed", open);
  });
  navList.addEventListener("click", function (ev) {
    if (ev.target && ev.target.tagName === "A" && window.innerWidth <= 820) {
      navList.classList.add("is-closed");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") {
      navList.classList.add("is-closed");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.focus();
    }
  });

  motionBtn.addEventListener("click", function () {
    state.paused = !state.paused;
    root.classList.toggle("motion-paused", state.paused);
    motionBtn.setAttribute("aria-pressed", String(state.paused));
    motionBtn.textContent = state.paused ? "Resume motion" : "Pause motion";
    if (state.paused && state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = 0;
      setShuttle(MODES[state.mode].x);
    }
  });

  byId("apNextBtn").addEventListener("click", function () { selectMode(state.mode + 1, true); });
  modeBtns.forEach(function (b) {
    b.addEventListener("click", function () { selectMode(Number(b.getAttribute("data-mode") || "0"), true); });
  });

  byId("apDownloadBtn").addEventListener("click", function () {
    var m = MODES[state.mode];
    var payload = {
      model: "Aeris Plenum AP-04 (Demo)",
      stage: m.code + " " + m.name,
      noiseFloor: m.dba,
      cadrM3PerHour: m.cadr,
      powerWatts: m.watts,
      mediaLifespan: m.life,
      contact: "labs@aerisplenum.example"
    };
    var fname = "aeris-plenum-stage-" + m.code + ".json";
    var url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" }));
    var a = document.createElement("a");
    a.href = url;
    a.download = fname;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    byId("apStatus").textContent = "Saved local spec sheet: " + fname;
  });

  window.addEventListener("resize", syncMenu);
  syncMenu();

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("ap-inview");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".ap-reveal").forEach(function (el) { io.observe(el); });
  }

  selectMode(0, true);
})();
