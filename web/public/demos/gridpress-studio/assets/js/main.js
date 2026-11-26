(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js-ready");

  function byId(id) {
    return document.getElementById(id);
  }

  var TILES = [
    { code: "01", name: "Launch Manifesto Card", short: "LAUNCH MANIFESTO", pos: [30, 28], copy: "Lead announcement frame pairing a cobalt ink ground with a high-contrast headline block and vermilion registration accent." },
    { code: "02", name: "Founder Essay Header", short: "FOUNDER ESSAY", pos: [248, 28], copy: "Graphite editorial cover designed for long-form newsletter issues and structured product essays." },
    { code: "03", name: "Benchmark Data Chart", short: "BENCHMARK CHART", pos: [466, 28], copy: "Clean archival paper card highlighting four quarterly bar columns with clear numeric pacing." },
    { code: "04", name: "Community Event Poster", short: "EVENT POSTER", pos: [30, 196], copy: "High-visibility vermilion proof poster engineered for workshop announcements and live talks." },
    { code: "05", name: "Product Release Note", short: "RELEASE NOTE", pos: [248, 196], copy: "Structured changelog summary tile showing version title, concise bullet overview and primary link pill." },
    { code: "06", name: "Quarterly Metric Card", short: "QUARTERLY METRIC", pos: [466, 196], copy: "Deep spruce visual summary frame displaying milestone trajectory lines for stakeholder digests." }
  ];

  var RATIOS = {
    "1:1": { label: "1:1 Square", dims: "1080 × 1080 px", margin: "64 px" },
    "4:5": { label: "4:5 Portrait", dims: "1080 × 1350 px", margin: "72 px" },
    "16:9": { label: "16:9 Wide", dims: "1920 × 1080 px", margin: "80 px" }
  };

  var paused = false;
  var activeTile = 0;
  var activeRatio = "1:1";
  var curX = 30;
  var curY = 28;
  var loupeRaf = 0;

  var frameEl = byId("gpFocusFrame");
  var menuBtn = byId("gpMenuBtn");
  var navList = byId("gpNavList");
  var motionBtn = byId("motionToggleBtn");
  var tileBtns = document.querySelectorAll("[data-tile]");
  var ratioBtns = document.querySelectorAll("[data-ratio]");
  var tRows = document.querySelectorAll("[data-trow]");

  function ease(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function syncLabels() {
    var t = TILES[activeTile];
    var r = RATIOS[activeRatio];
    byId("gpTileTitle").textContent = t.code + " · " + t.name;
    byId("gpCardHead").textContent = t.name;
    byId("gpCardCopy").textContent = t.copy;
    byId("gpRatioTag").textContent = "RATIO " + activeRatio + " · " + r.dims.toUpperCase();
    byId("gpSvgStatus").textContent =
      "PROOF " + t.code + " / 06 · " + t.short + " · " + r.label.toUpperCase() + " · SAFE MARGIN " + r.margin.toUpperCase();
    byId("gpBriefSummary").textContent =
      "Active tile: " + t.code + " " + t.name + " · Format: " + r.label + " (" + r.dims + ") · proofs@gridpressstudio.example.";

    tRows.forEach(function (row, idx) {
      row.classList.toggle("is-active", idx === activeTile);
      var cells = row.querySelectorAll("td");
      if (cells[3]) cells[3].textContent = r.dims;
      if (cells[4]) cells[4].textContent = r.margin;
    });
  }

  function setFrame(x, y) {
    curX = x;
    curY = y;
    frameEl.setAttribute("transform", "translate(" + x.toFixed(1) + ", " + y.toFixed(1) + ")");
  }

  function selectTile(idx, animate) {
    activeTile = (idx + TILES.length) % TILES.length;
    var t = TILES[activeTile];
    tileBtns.forEach(function (b, i) {
      var on = i === activeTile;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    syncLabels();

    if (loupeRaf) cancelAnimationFrame(loupeRaf);
    loupeRaf = 0;

    if (!animate || paused) {
      setFrame(t.pos[0], t.pos[1]);
      return;
    }

    var x0 = curX;
    var y0 = curY;
    var dx = t.pos[0] - x0;
    var dy = t.pos[1] - y0;
    var t0 = performance.now();

    function tick(now) {
      var p = Math.min(1, (now - t0) / 450);
      var e = ease(p);
      setFrame(x0 + dx * e + (Math.abs(dx) < 1 && Math.abs(dy) < 1 ? Math.sin(p * Math.PI) * 14 : 0), y0 + dy * e);
      if (p < 1 && !paused) {
        loupeRaf = requestAnimationFrame(tick);
      } else {
        loupeRaf = 0;
        setFrame(t.pos[0], t.pos[1]);
      }
    }
    loupeRaf = requestAnimationFrame(tick);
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
    if (paused && loupeRaf) {
      cancelAnimationFrame(loupeRaf);
      loupeRaf = 0;
    }
  });

  byId("gpNextTileBtn").addEventListener("click", function () { selectTile(activeTile + 1, true); });

  tileBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      selectTile(Number(b.getAttribute("data-tile") || "0"), true);
    });
  });

  ratioBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      var r = b.getAttribute("data-ratio") || "1:1";
      if (!RATIOS[r]) return;
      activeRatio = r;
      ratioBtns.forEach(function (el) {
        var on = el === b;
        el.classList.toggle("is-active", on);
        el.setAttribute("aria-pressed", String(on));
      });
      syncLabels();
    });
  });

  byId("gpDownloadBtn").addEventListener("click", function () {
    var t = TILES[activeTile];
    var r = RATIOS[activeRatio];
    var payload = {
      template: "Gridpress Studio (Demo)",
      activeTile: t.code + " " + t.name,
      ratio: activeRatio,
      dimensions: r.dims,
      safeMargin: r.margin,
      contact: "proofs@gridpressstudio.example"
    };
    var url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" }));
    var a = document.createElement("a");
    a.href = url;
    a.download = "gridpress-campaign-" + t.code + "-" + activeRatio.replace(":", "x") + ".json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    byId("gpStatusMsg").textContent = "Saved local campaign brief: gridpress-campaign-" + t.code + "-" + activeRatio.replace(":", "x") + ".json";
  });

  window.addEventListener("resize", syncMenu);
  syncMenu();

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("gp-inview");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".gp-rule").forEach(function (el) { io.observe(el); });
  }

  selectTile(0, true);
})();
