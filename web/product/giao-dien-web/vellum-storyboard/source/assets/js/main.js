(function () {
  "use strict";

  document.documentElement.classList.add("js-ready");

  var MOTION_PRESETS = [
    {
      code: "01",
      name: "Diagonal Drift",
      formula: "cubic-bezier(0.22, 1.00, 0.36, 1.00)",
      cp: [0.22, 1.0, 0.36, 1.0],
      grid: { x: 0, y: 0, rot: -14, scale: 1.0 },
      focusScale: 1.04,
      focusY: -6,
      note: "Shears the nine-card field along a 14-degree diagonal while lifting the focal chapter card."
    },
    {
      code: "02",
      name: "Accordion Fold",
      formula: "cubic-bezier(0.32, 0.72, 0.00, 1.00)",
      cp: [0.32, 0.72, 0.0, 1.0],
      grid: { x: -16, y: 12, rot: -7, scale: 0.95 },
      focusScale: 1.08,
      focusY: -12,
      note: "Tightens outer storyboard columns inward so sequential chapters read like folded gallery plates."
    },
    {
      code: "03",
      name: "Pinch Zoom",
      formula: "cubic-bezier(0.16, 1.00, 0.30, 1.00)",
      cp: [0.16, 1.0, 0.3, 1.0],
      grid: { x: 10, y: -14, rot: -18, scale: 1.07 },
      focusScale: 1.12,
      focusY: -14,
      note: "Pushes the diagonal grid gently forward to spotlight headline artwork without layout shift."
    },
    {
      code: "04",
      name: "Curtain Wipe",
      formula: "cubic-bezier(0.45, 0.05, 0.55, 0.95)",
      cp: [0.45, 0.05, 0.55, 0.95],
      grid: { x: 18, y: 8, rot: -4, scale: 0.98 },
      focusScale: 1.02,
      focusY: 0,
      note: "Levels the tilted deck toward crisp reading alignment for closing credits and pricing calls."
    }
  ];

  var motionPaused = false;
  var activePreset = 0;
  var activeDuration = 440;
  var stageRaf = 0;

  var pose = {
    x: 0,
    y: 0,
    rot: -14,
    scale: 1.0,
    focusScale: 1.04,
    focusY: -6
  };

  var menuBtn = document.getElementById("vsMenuBtn");
  var navLinks = document.getElementById("vsNavLinks");
  var motionBtn = document.getElementById("motionToggleBtn");
  var nextBtn = document.getElementById("vsNextPresetBtn");
  var presetBtns = document.querySelectorAll("[data-preset]");
  var durBtns = document.querySelectorAll("[data-dur]");
  var jumpBtns = document.querySelectorAll("[data-jump-preset]");
  var shotInputs = document.querySelectorAll("[data-shot]");
  var exportBtn = document.getElementById("vsExportShotBtn");

  var gridEl = document.getElementById("vsDiagonalGrid");
  var tile4El = document.getElementById("vsTile4");
  var matrixStatusEl = document.getElementById("vsMatrixStatus");
  var presetNameEl = document.getElementById("vsPresetName");
  var formulaEl = document.getElementById("vsCurveFormula");
  var curvePathEl = document.getElementById("vsCurvePath");
  var curveDotEl = document.getElementById("vsCurveDot");
  var curveCapEl = document.getElementById("vsCurveCap");
  var shotSummaryEl = document.getElementById("vsShotSummary");
  var statusEl = document.getElementById("vsStatusMsg");

  function bezierPoint(t, p1x, p1y, p2x, p2y) {
    var u = 1 - t;
    var tt = t * t;
    var uu = u * u;
    var ttt = tt * t;
    var x = 3 * uu * t * p1x + 3 * u * tt * p2x + ttt;
    var y = 3 * uu * t * p1y + 3 * u * tt * p2y + ttt;
    return { x: x, y: y };
  }

  function applyStagePose() {
    if (gridEl) {
      gridEl.setAttribute(
        "transform",
        "translate(" +
          pose.x.toFixed(1) +
          ", " +
          pose.y.toFixed(1) +
          ") rotate(" +
          pose.rot.toFixed(2) +
          " 270 230) scale(" +
          pose.scale.toFixed(3) +
          ")"
      );
    }
    if (tile4El) {
      tile4El.setAttribute(
        "transform",
        "translate(188, " + (158 + pose.focusY).toFixed(1) + ") scale(" + pose.focusScale.toFixed(3) + ")"
      );
    }
  }

  function drawCurve(cp, tDot) {
    var x0 = 28;
    var y0 = 98;
    var w = 324;
    var h = 76;
    var c1x = x0 + cp[0] * w;
    var c1y = y0 - cp[1] * h;
    var c2x = x0 + cp[2] * w;
    var c2y = y0 - cp[3] * h;
    if (curvePathEl) {
      curvePathEl.setAttribute(
        "d",
        "M " + x0 + " " + y0 + " C " + c1x.toFixed(1) + " " + c1y.toFixed(1) + ", " + c2x.toFixed(1) + " " + c2y.toFixed(1) + ", " + (x0 + w) + " " + (y0 - h)
      );
    }
    if (curveDotEl) {
      var pt = bezierPoint(tDot, cp[0], cp[1], cp[2], cp[3]);
      curveDotEl.setAttribute("cx", (x0 + pt.x * w).toFixed(1));
      curveDotEl.setAttribute("cy", (y0 - pt.y * h).toFixed(1));
    }
  }

  function updateShotSummary() {
    var count = 0;
    var seconds = 0;
    for (var i = 0; i < shotInputs.length; i += 1) {
      if (shotInputs[i].checked) {
        count += 1;
        seconds += Number(shotInputs[i].getAttribute("data-sec") || "0");
      }
    }
    if (shotSummaryEl) {
      shotSummaryEl.textContent =
        "Sequence ready: " +
        count +
        " chapters · " +
        seconds +
        " s total runtime · Active preset: " +
        MOTION_PRESETS[activePreset].name +
        " (" +
        activeDuration +
        " ms).";
    }
  }

  function selectPreset(index, animate) {
    activePreset = ((index % MOTION_PRESETS.length) + MOTION_PRESETS.length) % MOTION_PRESETS.length;
    var item = MOTION_PRESETS[activePreset];

    for (var i = 0; i < presetBtns.length; i += 1) {
      var on = i === activePreset;
      presetBtns[i].classList.toggle("is-active", on);
      presetBtns[i].setAttribute("aria-pressed", String(on));
    }

    if (presetNameEl) presetNameEl.textContent = item.name;
    if (formulaEl) formulaEl.textContent = item.formula;
    if (curveCapEl) curveCapEl.textContent = item.note;
    if (matrixStatusEl) {
      matrixStatusEl.textContent =
        "PRESET " + item.code + " · " + item.name.toUpperCase() + " · " + activeDuration + " MS";
    }
    updateShotSummary();

    if (stageRaf) {
      window.cancelAnimationFrame(stageRaf);
      stageRaf = 0;
    }

    if (!animate || motionPaused) {
      pose.x = item.grid.x;
      pose.y = item.grid.y;
      pose.rot = item.grid.rot;
      pose.scale = item.grid.scale;
      pose.focusScale = item.focusScale;
      pose.focusY = item.focusY;
      applyStagePose();
      drawCurve(item.cp, 1);
      return;
    }

    var start = {
      x: pose.x,
      y: pose.y,
      rot: pose.rot,
      scale: pose.scale,
      focusScale: pose.focusScale,
      focusY: pose.focusY
    };
    var t0 = performance.now();
    var dur = activeDuration;

    function tick(now) {
      var p = Math.min(1, (now - t0) / dur);
      var eased = bezierPoint(p, item.cp[0], item.cp[1], item.cp[2], item.cp[3]).y;
      pose.x = start.x + (item.grid.x - start.x) * eased;
      pose.y = start.y + (item.grid.y - start.y) * eased;
      pose.rot = start.rot + (item.grid.rot - start.rot) * eased;
      pose.scale = start.scale + (item.grid.scale - start.scale) * eased;
      pose.focusScale = start.focusScale + (item.focusScale - start.focusScale) * eased;
      pose.focusY = start.focusY + (item.focusY - start.focusY) * eased;
      applyStagePose();
      drawCurve(item.cp, p);

      if (p < 1 && !motionPaused) {
        stageRaf = window.requestAnimationFrame(tick);
      } else {
        stageRaf = 0;
        pose.x = item.grid.x;
        pose.y = item.grid.y;
        pose.rot = item.grid.rot;
        pose.scale = item.grid.scale;
        pose.focusScale = item.focusScale;
        pose.focusY = item.focusY;
        applyStagePose();
        drawCurve(item.cp, 1);
      }
    }

    stageRaf = window.requestAnimationFrame(tick);
  }

  function syncMenu() {
    if (!navLinks || !menuBtn) return;
    if (window.innerWidth > 820) {
      navLinks.classList.remove("is-closed");
      menuBtn.setAttribute("aria-expanded", "false");
    } else if (menuBtn.getAttribute("aria-expanded") !== "true") {
      navLinks.classList.add("is-closed");
    }
  }

  function closeMenu(focusBtn) {
    if (!navLinks || !menuBtn) return;
    if (window.innerWidth <= 820) {
      navLinks.classList.add("is-closed");
      menuBtn.setAttribute("aria-expanded", "false");
      if (focusBtn) menuBtn.focus();
    }
  }

  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
      var open = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!open));
      navLinks.classList.toggle("is-closed", open);
    });

    navLinks.addEventListener("click", function (ev) {
      if (ev.target && ev.target.tagName === "A") {
        closeMenu(false);
      }
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") {
        closeMenu(true);
      }
    });
  }

  if (motionBtn) {
    motionBtn.addEventListener("click", function () {
      motionPaused = !motionPaused;
      document.documentElement.classList.toggle("motion-paused", motionPaused);
      motionBtn.setAttribute("aria-pressed", String(motionPaused));
      motionBtn.textContent = motionPaused ? "Resume motion" : "Pause motion";
      if (motionPaused && stageRaf) {
        window.cancelAnimationFrame(stageRaf);
        stageRaf = 0;
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      selectPreset(activePreset + 1, true);
    });
  }

  for (var i = 0; i < presetBtns.length; i += 1) {
    (function (idx) {
      presetBtns[idx].addEventListener("click", function () {
        selectPreset(idx, true);
      });
    })(i);
  }

  for (var d = 0; d < durBtns.length; d += 1) {
    (function (btn) {
      btn.addEventListener("click", function () {
        activeDuration = Number(btn.getAttribute("data-dur") || "440");
        for (var k = 0; k < durBtns.length; k += 1) {
          var on = durBtns[k] === btn;
          durBtns[k].classList.toggle("is-active", on);
          durBtns[k].setAttribute("aria-pressed", String(on));
        }
        selectPreset(activePreset, true);
      });
    })(durBtns[d]);
  }

  for (var j = 0; j < jumpBtns.length; j += 1) {
    (function (btn) {
      btn.addEventListener("click", function () {
        var idx = Number(btn.getAttribute("data-jump-preset") || "0");
        selectPreset(idx, true);
        var st = document.getElementById("stage");
        if (st && st.scrollIntoView) {
          st.scrollIntoView({ behavior: motionPaused ? "auto" : "smooth", block: "start" });
        }
      });
    })(jumpBtns[j]);
  }

  for (var c = 0; c < shotInputs.length; c += 1) {
    shotInputs[c].addEventListener("change", updateShotSummary);
  }

  if (exportBtn) {
    exportBtn.addEventListener("click", function () {
      var selected = [];
      var totalSeconds = 0;
      for (var n = 0; n < shotInputs.length; n += 1) {
        if (shotInputs[n].checked) {
          var sec = Number(shotInputs[n].getAttribute("data-sec") || "0");
          totalSeconds += sec;
          selected.push({ chapter: shotInputs[n].getAttribute("data-shot"), durationSeconds: sec });
        }
      }
      var preset = MOTION_PRESETS[activePreset];
      var doc = {
        kit: "Vellum Storyboard (Demo)",
        contact: "hello@vellumstoryboard.example",
        preset: { name: preset.name, easing: preset.formula, durationMs: activeDuration },
        totalSeconds: totalSeconds,
        chapters: selected
      };
      var blob = new Blob([JSON.stringify(doc, null, 2)], { type: "application/json;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "vellum-storyboard-shotlist.json";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      if (statusEl) {
        statusEl.textContent = "Saved local shot-list JSON: vellum-storyboard-shotlist.json";
      }
    });
  }

  window.addEventListener("resize", syncMenu);
  syncMenu();
  updateShotSummary();

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      for (var n = 0; n < entries.length; n += 1) {
        if (entries[n].isIntersecting) {
          entries[n].target.classList.add("vs-inview");
          io.unobserve(entries[n].target);
        }
      }
    }, { threshold: 0.12 });
    var specs = document.querySelectorAll(".vs-spec");
    for (var sp = 0; sp < specs.length; sp += 1) io.observe(specs[sp]);
  }

  // Brief finite entrance glide on load (default ON per 05/10/2026 motion rule)
  pose.x = -24;
  pose.y = 18;
  pose.rot = -19;
  pose.scale = 0.94;
  pose.focusScale = 0.98;
  pose.focusY = 8;
  applyStagePose();
  selectPreset(0, true);
})();
