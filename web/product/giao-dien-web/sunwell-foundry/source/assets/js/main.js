(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js-ready");

  function byId(id) {
    return document.getElementById(id);
  }

  var WORKS = [
    { code: "01", name: "Glass Pavilion", aperture: "24%", baseLux: 620, x: 135, y: 195, beam: "220,68 310,68 235,278 95,278" },
    { code: "02", name: "Tidal Soundroom", aperture: "18%", baseLux: 480, x: 245, y: 168, beam: "240,68 335,68 320,278 180,278" },
    { code: "03", name: "Stone Kinetic Wall", aperture: "31%", baseLux: 760, x: 355, y: 182, beam: "260,68 360,68 430,278 290,278" },
    { code: "04", name: "Solstice Atrium", aperture: "28%", baseLux: 690, x: 465, y: 158, beam: "285,68 380,68 525,278 395,278" }
  ];

  var GLAZING = {
    clear: { label: "Low-iron clear glass", factor: 1.0, glareBase: 76 },
    fritted: { label: "Ceramic fritted glass", factor: 0.78, glareBase: 88 },
    alabaster: { label: "Honed alabaster baffle", factor: 0.62, glareBase: 94 }
  };

  var state = { work: 0, angle: 45, glaze: "clear", paused: false, curX: 135, curY: 195, rafId: 0 };

  var prismEl = byId("swPrismNode");
  var menuBtn = byId("swMenuBtn");
  var navList = byId("swNavList");
  var motionBtn = byId("motionToggleBtn");
  var workBtns = document.querySelectorAll("[data-work]");

  function ease(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function setPrism(x, y) {
    state.curX = x;
    state.curY = y;
    prismEl.setAttribute("transform", "translate(" + x.toFixed(1) + ", " + y.toFixed(1) + ")");
  }

  function renderMetrics() {
    var w = WORKS[state.work];
    var g = GLAZING[state.glaze] || GLAZING.clear;
    var angleMul = 0.55 + (state.angle / 75) * 0.65;
    var lux = Math.round(w.baseLux * g.factor * angleMul);
    var glare = Math.min(99, Math.max(48, Math.round(g.glareBase + (60 - Math.abs(45 - state.angle)) * 0.14)));

    byId("swSiteName").textContent = w.code + " · " + w.name;
    byId("swApertureVal").textContent = w.aperture;
    byId("swLuxHero").textContent = lux + " lx";
    byId("swAngleOut").textContent = state.angle + "°";
    byId("swLuxOut").textContent = lux + " lx";
    byId("swGlareOut").textContent = glare + " / 100";
    var m = byId("swBalanceMeter");
    m.value = glare;
    m.textContent = glare + "%";

    byId("swSunBeam").setAttribute("points", w.beam);
    byId("swSvgLabel").textContent =
      "COMMISSION " + w.code + " · " + w.name.toUpperCase() + " · " + state.angle + "° ALTITUDE · " + lux + " LX";
    byId("swBriefPre").textContent = [
      "SUNWELL FOUNDRY — DAYLIGHT STUDY BRIEF (DEMO)",
      "Commission : " + w.code + " " + w.name,
      "Aperture   : " + w.aperture + " roof lightwell",
      "Altitude   : " + state.angle + " deg solar angle",
      "Glazing    : " + g.label,
      "Illuminance: " + lux + " lx (Glare index " + glare + "/100)",
      "Contact    : studio@sunwellfoundry.example"
    ].join("\n");
  }

  function selectWork(idx, animate) {
    state.work = (idx + WORKS.length) % WORKS.length;
    var w = WORKS[state.work];
    workBtns.forEach(function (b, i) {
      var on = i === state.work;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    renderMetrics();

    if (state.rafId) cancelAnimationFrame(state.rafId);
    state.rafId = 0;

    if (!animate || state.paused) {
      setPrism(w.x, w.y);
      return;
    }

    var x0 = state.curX;
    var y0 = state.curY;
    var dx = w.x - x0;
    var dy = w.y - y0;
    var t0 = performance.now();
    function tick(now) {
      var p = Math.min(1, (now - t0) / 440);
      var k = ease(p);
      setPrism(x0 + dx * k + (Math.abs(dx) < 1 ? Math.sin(p * Math.PI) * 12 : 0), y0 + dy * k);
      if (p < 1 && !state.paused) {
        state.rafId = requestAnimationFrame(tick);
      } else {
        state.rafId = 0;
        setPrism(w.x, w.y);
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
      var w = WORKS[state.work];
      setPrism(w.x, w.y);
    }
  });

  byId("swNextBtn").addEventListener("click", function () { selectWork(state.work + 1, true); });
  workBtns.forEach(function (b) {
    b.addEventListener("click", function () { selectWork(Number(b.getAttribute("data-work") || "0"), true); });
  });
  byId("swAngleRange").addEventListener("input", function (ev) {
    state.angle = Number(ev.target.value || "45");
    renderMetrics();
  });
  byId("swGlazeSelect").addEventListener("change", function (ev) {
    state.glaze = ev.target.value;
    renderMetrics();
  });

  byId("swDownloadBtn").addEventListener("click", function () {
    var w = WORKS[state.work];
    var fname = "sunwell-study-" + w.code + ".txt";
    var url = URL.createObjectURL(new Blob([byId("swBriefPre").textContent], { type: "text/plain;charset=utf-8" }));
    var a = document.createElement("a");
    a.href = url;
    a.download = fname;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    byId("swStatus").textContent = "Saved local daylight study: " + fname;
  });

  window.addEventListener("resize", syncMenu);
  syncMenu();

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("sw-inview");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".sw-reveal").forEach(function (el) { io.observe(el); });
  }

  selectWork(0, true);
})();
