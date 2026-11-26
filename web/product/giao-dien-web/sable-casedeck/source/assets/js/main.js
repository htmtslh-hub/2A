(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js-ready");

  function byId(id) {
    return document.getElementById(id);
  }

  var CASE_DECK = [
    {
      code: "01",
      title: "Kestrel Field Meter",
      discipline: "Hardware",
      year: "2026",
      material: "Anodised 6061 Aluminium",
      envelope: "118 × 68 × 21 mm",
      run: "1,200 numbered units",
      deliverables: "CAD tooling, finish spec, dieline",
      summary: "Pocket environmental meter in bead-blasted 6061 aluminium with tactile recessed switches."
    },
    {
      code: "02",
      title: "Ochre Vessel Carton",
      discipline: "Packaging",
      year: "2026",
      material: "Molded Cotton-Rag Pulp",
      envelope: "196 × 196 × 240 mm",
      run: "4,500 pressed cartons",
      deliverables: "Zero-glue fold, embossing die, drop log",
      summary: "Interlocking pulp cradle protecting heavy stoneware vessels through freight without foam."
    },
    {
      code: "03",
      title: "Ferry Pier Wayfinder",
      discipline: "Wayfinding",
      year: "2025",
      material: "Vitreous Enamel Steel",
      envelope: "420 × 1,860 × 48 mm",
      run: "38 coastal totems",
      deliverables: "Legibility audit, enamel spec, anchors",
      summary: "High-contrast harbour directional pylons built for salt fog visibility and fast timetable swaps."
    },
    {
      code: "04",
      title: "Tactile Loom Dial",
      discipline: "Hardware",
      year: "2025",
      material: "Knurled Naval Brass",
      envelope: "Ø 74 × 32 mm",
      run: "650 calibrated dials",
      deliverables: "64-detent encoder, brass finish, fixture",
      summary: "Weighted rotary desktop controller with crisp magnetic detents for textile jacquard stepping."
    },
    {
      code: "05",
      title: "Monograph Box 09",
      discipline: "Editorial",
      year: "2026",
      material: "Bookcloth & Millboard",
      envelope: "240 × 310 × 28 mm",
      run: "800 archival editions",
      deliverables: "Signature grid, clamshell pattern, foil",
      summary: "Archival exhibition monograph collecting joinery blueprints inside a raw linen clamshell."
    }
  ];

  var SLOTS = [
    { x: 86, y: 24, s: 0.84, op: 0.72 },
    { x: 74, y: 54, s: 0.88, op: 0.80 },
    { x: 62, y: 84, s: 0.92, op: 0.88 },
    { x: 50, y: 116, s: 0.96, op: 0.94 },
    { x: 36, y: 154, s: 1.0, op: 1.0 }
  ];

  var paused = false;
  var activeIndex = 0;
  var activeFilter = "All";
  var deckRaf = 0;

  var svgEl = byId("cdStackSvg");
  var readoutEl = byId("cdSvgReadout");
  var plateEls = [0, 1, 2, 3, 4].map(function (n) { return byId("cdPlate" + n); });
  var poses = CASE_DECK.map(function (_, i) {
    var s = slotFor(i, 0);
    return { x: s.x, y: s.y, s: s.s, op: s.op };
  });

  var menuBtn = byId("cdMenuBtn");
  var navList = byId("cdNavList");
  var motionBtn = byId("motionToggleBtn");
  var caseBtns = document.querySelectorAll("[data-case]");
  var filterBtns = document.querySelectorAll("[data-filter]");
  var rows = document.querySelectorAll("#cdTableBody tr");

  function ease(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function slotFor(plateIdx, frontIdx) {
    var dist = (plateIdx - frontIdx + CASE_DECK.length) % CASE_DECK.length;
    return SLOTS[CASE_DECK.length - 1 - dist];
  }

  function drawPoses() {
    plateEls.forEach(function (el, i) {
      if (!el) return;
      var p = poses[i];
      el.setAttribute("transform", "translate(" + p.x.toFixed(1) + ", " + p.y.toFixed(1) + ") scale(" + p.s.toFixed(3) + ")");
      el.setAttribute("opacity", p.op.toFixed(2));
    });
  }

  function reorderZ(frontIdx) {
    var order = CASE_DECK.map(function (_, i) {
      return { i: i, rank: CASE_DECK.length - 1 - ((i - frontIdx + CASE_DECK.length) % CASE_DECK.length) };
    }).sort(function (a, b) { return a.rank - b.rank; });
    order.forEach(function (o) {
      if (plateEls[o.i] && readoutEl) svgEl.insertBefore(plateEls[o.i], readoutEl);
    });
  }

  function selectCase(idx, animate) {
    activeIndex = (idx + CASE_DECK.length) % CASE_DECK.length;
    var item = CASE_DECK[activeIndex];

    caseBtns.forEach(function (b, i) {
      b.classList.toggle("is-active", i === activeIndex);
      b.setAttribute("aria-pressed", String(i === activeIndex));
    });
    rows.forEach(function (r, i) { r.classList.toggle("is-selected", i === activeIndex); });

    byId("cdCaseDisc").textContent = item.discipline + " · " + item.year;
    byId("cdCaseTitle").textContent = item.title;
    byId("cdCaseSummary").textContent = item.summary;
    byId("cdCaseMat").textContent = item.material;
    byId("cdCaseDim").textContent = item.envelope;
    byId("cdCaseRun").textContent = item.run;
    byId("cdCaseDeliv").textContent = item.deliverables;
    readoutEl.textContent = "PLATE " + item.code + " · " + item.title.toUpperCase() + " · " + item.discipline.toUpperCase();
    byId("cdExportPreview").textContent =
      "Active plate queued for local export: " + item.code + " · " + item.title +
      " (" + item.discipline + ", " + item.year + "). Illustrative demo works.";

    reorderZ(activeIndex);
    var targets = CASE_DECK.map(function (_, i) { return slotFor(i, activeIndex); });

    if (deckRaf) cancelAnimationFrame(deckRaf);
    deckRaf = 0;

    if (!animate || paused) {
      poses = targets.map(function (t) { return { x: t.x, y: t.y, s: t.s, op: t.op }; });
      drawPoses();
      return;
    }

    var starts = poses.map(function (p) { return { x: p.x, y: p.y, s: p.s, op: p.op }; });
    var t0 = performance.now();
    function tick(now) {
      var p = Math.min(1, (now - t0) / 480);
      var e = ease(p);
      var lift = Math.sin(p * Math.PI) * 14;
      poses.forEach(function (cur, k) {
        cur.x = starts[k].x + (targets[k].x - starts[k].x) * e;
        cur.y = starts[k].y + (targets[k].y - starts[k].y) * e - (k === activeIndex ? lift : 0);
        cur.s = starts[k].s + (targets[k].s - starts[k].s) * e;
        cur.op = starts[k].op + (targets[k].op - starts[k].op) * e;
      });
      drawPoses();
      if (p < 1 && !paused) {
        deckRaf = requestAnimationFrame(tick);
      } else {
        deckRaf = 0;
        poses = targets.map(function (t) { return { x: t.x, y: t.y, s: t.s, op: t.op }; });
        drawPoses();
      }
    }
    deckRaf = requestAnimationFrame(tick);
  }

  function applyFilter(disc) {
    activeFilter = disc;
    var shown = 0;
    var first = -1;
    filterBtns.forEach(function (b) {
      var on = b.getAttribute("data-filter") === disc;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    rows.forEach(function (row, i) {
      var show = disc === "All" || row.getAttribute("data-disc") === disc;
      row.classList.toggle("is-hidden", !show);
      if (show) {
        shown += 1;
        if (first === -1) first = i;
      }
    });
    byId("cdFilterCount").textContent = "Showing " + shown + " of " + CASE_DECK.length + " works";
    if (first !== -1 && disc !== "All") selectCase(first, true);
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
    if (paused && deckRaf) {
      cancelAnimationFrame(deckRaf);
      deckRaf = 0;
    }
  });

  byId("cdNextBtn").addEventListener("click", function () {
    selectCase(activeIndex + 1, true);
  });

  caseBtns.forEach(function (btn, i) {
    btn.addEventListener("click", function () { selectCase(i, true); });
  });

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () { applyFilter(btn.getAttribute("data-filter") || "All"); });
  });

  document.querySelectorAll("[data-select-row]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      selectCase(Number(btn.getAttribute("data-select-row") || "0"), true);
      byId("deck").scrollIntoView({ behavior: paused ? "auto" : "smooth", block: "start" });
    });
  });

  byId("cdExportJsonBtn").addEventListener("click", function () {
    var item = CASE_DECK[activeIndex];
    var data = { studio: "Sable CaseDeck (Demo)", contact: "studio@sablecasedeck.example", filter: activeFilter, plate: item };
    var url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json;charset=utf-8" }));
    var a = document.createElement("a");
    a.href = url;
    a.download = "sable-casedeck-plate-" + item.code + ".json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    byId("cdStatusMsg").textContent = "Saved local JSON: sable-casedeck-plate-" + item.code + ".json";
  });

  window.addEventListener("resize", syncMenu);
  syncMenu();

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("cd-inview");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".cd-pillar").forEach(function (el) { io.observe(el); });
  }

  // Brief finite stack settle animation on load (default ON per 05/10/2026 motion rule)
  poses.forEach(function (p) { p.y += 24; p.s *= 0.94; });
  drawPoses();
  selectCase(0, true);
})();
