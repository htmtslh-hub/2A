(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js-ready");

  function byId(id) {
    return document.getElementById(id);
  }

  var FIELD_TAKES = [
    {
      name: "01 · Fjord Dawn Impulse",
      shortName: "Fjord Dawn Impulse",
      meta: "RT60 1.42s · -14.2 dBFS",
      decay: 1.42,
      duration: "04:18",
      note: "Open water reflection captured at dawn over basalt shelves.",
      coord: "N60.391 · E05.322 · Fjord",
      pin: [72, 54],
      playX: 120,
      angle: 0,
      bars: [48, 76, 108, 68, 120, 88, 112, 60, 116, 84, 124, 72, 100, 64, 88, 44]
    },
    {
      name: "02 · Timber Hall Resonance",
      shortName: "Timber Hall Resonance",
      meta: "RT60 0.88s · -11.6 dBFS",
      decay: 0.88,
      duration: "03:44",
      note: "Warm mid-band bloom inside a slatted Douglas fir chamber.",
      coord: "N60.384 · E05.331 · Timber Hall",
      pin: [158, 96],
      playX: 224,
      angle: 90,
      bars: [34, 62, 92, 118, 98, 128, 104, 76, 94, 122, 106, 78, 102, 116, 68, 36]
    },
    {
      name: "03 · Rain Atrium Diffusion",
      shortName: "Rain Atrium Diffusion",
      meta: "RT60 1.95s · -16.8 dBFS",
      decay: 1.95,
      duration: "05:12",
      note: "Skylight rainfall diffused across stone arches and cedar louvres.",
      coord: "N60.412 · E05.308 · Rain Atrium",
      pin: [238, 58],
      playX: 348,
      angle: 180,
      bars: [62, 88, 68, 96, 72, 108, 120, 86, 114, 78, 124, 102, 116, 82, 98, 56]
    },
    {
      name: "04 · Harbor Fog Horn Study",
      shortName: "Harbor Fog Horn Study",
      meta: "RT60 2.34s · -9.4 dBFS",
      decay: 2.34,
      duration: "06:05",
      note: "Deep 110 Hz maritime swell decaying over mist and pilings.",
      coord: "N60.371 · E05.349 · Harbor",
      pin: [302, 108],
      playX: 462,
      angle: 270,
      bars: [122, 130, 112, 96, 82, 68, 58, 66, 48, 72, 54, 62, 46, 52, 38, 28]
    }
  ];

  var METHOD_STEPS = [
    {
      title: "01 · Site Listening & Baseline",
      body: "Record ambient floor noise, HVAC hum and structural flutter across twenty-four room points.",
      progress: 25
    },
    {
      title: "02 · Impulse Mapping & Scope",
      body: "Swept sine impulses set reverberation targets per octave band before architectural drawing.",
      progress: 50
    },
    {
      title: "03 · Timber Geometry & Modelling",
      body: "Slat depth, mineral wool backing and ceiling angles are verified before workshop joinery.",
      progress: 75
    },
    {
      title: "04 · On-Site Calibration & Handover",
      body: "Final tuning checks RT60 across seating rows and delivers a room maintenance archive.",
      progress: 100
    }
  ];

  var paused = false;
  var activeTake = 0;
  var activeStep = 0;
  var activeRoom = "Concert Room";
  var waveRaf = 0;
  var stepRaf = 0;
  var curBars = FIELD_TAKES[0].bars.slice();
  var curPlayX = FIELD_TAKES[0].playX;
  var curPin = FIELD_TAKES[0].pin.slice();
  var curAngle = 0;
  var curProg = 25;

  var menuBtn = byId("fnMenuBtn");
  var navList = byId("fnNavList");
  var motionBtn = byId("motionToggleBtn");
  var takeBtns = document.querySelectorAll("[data-take]");
  var stepBtns = document.querySelectorAll("[data-step]");
  var roomBtns = document.querySelectorAll("[data-room]");
  var barRects = document.querySelectorAll("#fnBarsGroup rect");

  function ease(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function renderWave(bars, px, mx, my, ang) {
    barRects.forEach(function (rect, i) {
      var h = Math.max(18, Math.round(bars[i] || 24));
      rect.setAttribute("y", String(Math.round(88 - h / 2)));
      rect.setAttribute("height", String(h));
    });
    byId("fnPlayhead").setAttribute("x1", px.toFixed(1));
    byId("fnPlayhead").setAttribute("x2", px.toFixed(1));
    byId("fnPlayDot").setAttribute("cx", px.toFixed(1));
    byId("fnMapPin").setAttribute("transform", "translate(" + mx.toFixed(1) + ", " + my.toFixed(1) + ")");
    byId("fnReelHub").setAttribute("transform", "rotate(" + ang.toFixed(1) + " 56 56)");
  }

  function syncBrief() {
    byId("fnBriefSummary").textContent =
      "Selected brief: " + activeRoom + " · Take: " + FIELD_TAKES[activeTake].shortName +
      " · Method: " + METHOD_STEPS[activeStep].title + ".";
  }

  function selectTake(idx, animate) {
    activeTake = (idx + FIELD_TAKES.length) % FIELD_TAKES.length;
    var t = FIELD_TAKES[activeTake];

    takeBtns.forEach(function (btn, i) {
      btn.classList.toggle("is-active", i === activeTake);
      btn.setAttribute("aria-pressed", String(i === activeTake));
    });

    byId("fnTakeTitle").textContent = t.name;
    byId("fnTakeMeta").textContent = t.meta;
    byId("fnTapeName").textContent = t.shortName;
    byId("fnTapeNote").textContent = t.note;
    byId("fnTapeDur").textContent = t.duration;
    byId("fnDecayMeter").value = t.decay;
    byId("fnMapCoord").textContent = t.coord;
    syncBrief();

    if (waveRaf) cancelAnimationFrame(waveRaf);
    waveRaf = 0;

    if (!animate || paused) {
      curBars = t.bars.slice();
      curPlayX = t.playX;
      curPin = t.pin.slice();
      curAngle = t.angle;
      renderWave(curBars, curPlayX, curPin[0], curPin[1], curAngle);
      return;
    }

    var sBars = curBars.slice();
    var sPx = curPlayX;
    var sPin = curPin.slice();
    var sAng = curAngle;
    var tAng = sAng + 120;
    var t0 = performance.now();

    function tick(now) {
      var p = Math.min(1, (now - t0) / 500);
      var e = ease(p);
      curBars = t.bars.map(function (v, i) { return sBars[i] + (v - sBars[i]) * e; });
      curPlayX = sPx + (t.playX - sPx) * e;
      curPin = [sPin[0] + (t.pin[0] - sPin[0]) * e, sPin[1] + (t.pin[1] - sPin[1]) * e];
      curAngle = sAng + (tAng - sAng) * e;
      renderWave(curBars, curPlayX, curPin[0], curPin[1], curAngle);
      if (p < 1 && !paused) {
        waveRaf = requestAnimationFrame(tick);
      } else {
        waveRaf = 0;
        curBars = t.bars.slice();
        curPlayX = t.playX;
        curPin = t.pin.slice();
        curAngle = tAng % 360;
        renderWave(curBars, curPlayX, curPin[0], curPin[1], curAngle);
      }
    }
    waveRaf = requestAnimationFrame(tick);
  }

  function selectStep(idx, animate) {
    activeStep = (idx + METHOD_STEPS.length) % METHOD_STEPS.length;
    var item = METHOD_STEPS[activeStep];
    var bar = byId("fnStepBar");

    stepBtns.forEach(function (btn, i) {
      btn.classList.toggle("is-active", i === activeStep);
      btn.setAttribute("aria-selected", String(i === activeStep));
    });
    byId("fnStepTitle").textContent = item.title;
    byId("fnStepBody").textContent = item.body;
    syncBrief();

    if (stepRaf) cancelAnimationFrame(stepRaf);
    stepRaf = 0;

    if (!animate || paused) {
      curProg = item.progress;
      bar.style.width = curProg + "%";
      return;
    }

    var fromW = curProg;
    var t0 = performance.now();
    function tickStep(now) {
      var p = Math.min(1, (now - t0) / 340);
      curProg = fromW + (item.progress - fromW) * ease(p);
      bar.style.width = curProg.toFixed(1) + "%";
      if (p < 1 && !paused) {
        stepRaf = requestAnimationFrame(tickStep);
      } else {
        stepRaf = 0;
        curProg = item.progress;
        bar.style.width = curProg + "%";
      }
    }
    stepRaf = requestAnimationFrame(tickStep);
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
    if (paused) {
      if (waveRaf) cancelAnimationFrame(waveRaf);
      if (stepRaf) cancelAnimationFrame(stepRaf);
      waveRaf = 0;
      stepRaf = 0;
    }
  });

  byId("fnNextTakeBtn").addEventListener("click", function () {
    selectTake(activeTake + 1, true);
  });

  takeBtns.forEach(function (btn, i) {
    btn.addEventListener("click", function () { selectTake(i, true); });
  });

  stepBtns.forEach(function (btn, i) {
    btn.addEventListener("click", function () { selectStep(i, true); });
  });

  roomBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeRoom = btn.getAttribute("data-room") || "Concert Room";
      roomBtns.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      syncBrief();
    });
  });

  byId("fnDownloadBriefBtn").addEventListener("click", function () {
    var t = FIELD_TAKES[activeTake];
    var txt = [
      "ALDER FIELDNOTES — LOCAL BRIEF (DEMO)",
      "Typology: " + activeRoom,
      "Take: " + t.name + " (" + t.meta + ")",
      "Station: " + t.coord,
      "Method: " + METHOD_STEPS[activeStep].title,
      "Contact: soren@alderfieldnotes.example"
    ].join("\n");
    var url = URL.createObjectURL(new Blob([txt], { type: "text/plain;charset=utf-8" }));
    var a = document.createElement("a");
    a.href = url;
    a.download = "alder-fieldnotes-brief.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    byId("fnStatusMsg").textContent = "Saved local brief: alder-fieldnotes-brief.txt";
  });

  window.addEventListener("resize", syncMenu);
  syncMenu();
  selectStep(0, false);

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("fn-inview");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".fn-tile").forEach(function (el) { io.observe(el); });
  }

  // Brief finite entrance sweep on load (enabled by default per 05/10/2026 motion rule)
  curBars = FIELD_TAKES[0].bars.map(function () { return 24; });
  curPlayX = 48;
  renderWave(curBars, curPlayX, curPin[0], curPin[1], 0);
  selectTake(0, true);
})();
