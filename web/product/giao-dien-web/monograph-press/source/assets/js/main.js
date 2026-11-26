(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js-ready");

  function byId(id) {
    return document.getElementById(id);
  }

  var CLAUSES = [
    {
      roman: "I",
      num: "01",
      title: "Quiet Defaults",
      status: "PROOF I · QUIET DEFAULTS · ZERO UNSOLICITED POPUPS",
      body: "Every screen opens ready for work: zero notification badges demanding attention, zero modal overlays blocking reading, and honest labels on every control.",
      rule: "Design benchmark: Zero unsolicited modals on initial load.",
      x: 140
    },
    {
      roman: "II",
      num: "02",
      title: "Clear Typography",
      status: "PROOF II · CLEAR TYPOGRAPHY · VERIFIED CONTRAST",
      body: "Hierarchy relies on measured proportion, readable line lengths, and verified colour contrast rather than decorative noise or translucent text overlays.",
      rule: "Design benchmark: >= 4.5:1 text contrast on every surface.",
      x: 264
    },
    {
      roman: "III",
      num: "03",
      title: "Local First",
      status: "PROOF III · LOCAL FIRST · WORKS OFFLINE OVER FILE://",
      body: "Documents stay self-contained without third-party scripts or hidden telemetry, allowing teams to inspect, archive, and publish on any static server.",
      rule: "Design benchmark: Zero external requests at runtime.",
      x: 388
    },
    {
      roman: "IV",
      num: "04",
      title: "Durable Custody",
      status: "PROOF IV · DURABLE CUSTODY · PLAIN UTF-8 SOURCE",
      body: "Unminified HTML, CSS, and vanilla JavaScript ensure future maintainers can read and revise every rule without deciphering opaque build artifacts.",
      rule: "Design benchmark: Six human-readable files under 20 KiB zipped.",
      x: 512
    }
  ];

  var state = { idx: 0, paused: false, curX: 140, rafId: 0 };

  var carriage = byId("mpTypeCarriage");
  var menuBtn = byId("mpMenuBtn");
  var navList = byId("mpNavList");
  var motionBtn = byId("motionToggleBtn");
  var tabBtns = document.querySelectorAll("[data-clause]");

  function ease(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function setCarriage(x) {
    state.curX = x;
    carriage.setAttribute("transform", "translate(" + x.toFixed(1) + ", 126)");
  }

  function syncClause() {
    var c = CLAUSES[state.idx];
    byId("mpClauseTitle").textContent = "Clause " + c.roman + " · " + c.title;
    byId("mpClauseIndex").textContent = "CLAUSE " + c.num + " / 04";
    byId("mpSvgStatus").textContent = c.status;
    byId("mpActiveHeading").textContent = "Clause " + c.roman + " — " + c.title;
    byId("mpActiveBody").textContent = c.body;
    byId("mpActiveRule").textContent = c.rule;
    var pct = (state.idx + 1) * 25;
    byId("mpReadPct").textContent = pct + "%";
    var prog = byId("mpProgress");
    prog.value = state.idx + 1;
    prog.textContent = (state.idx + 1) + " of 4";
  }

  function selectClause(i, animate) {
    state.idx = (i + CLAUSES.length) % CLAUSES.length;
    var c = CLAUSES[state.idx];
    tabBtns.forEach(function (b, k) {
      var on = k === state.idx;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    syncClause();

    if (state.rafId) cancelAnimationFrame(state.rafId);
    state.rafId = 0;

    if (!animate || state.paused) {
      setCarriage(c.x);
      return;
    }

    var x0 = state.curX;
    var dx = c.x - x0;
    var t0 = performance.now();
    function tick(now) {
      var p = Math.min(1, (now - t0) / 440);
      var k = ease(p);
      setCarriage(x0 + dx * k + (Math.abs(dx) < 1 ? Math.sin(p * Math.PI) * 12 : 0));
      if (p < 1 && !state.paused) {
        state.rafId = requestAnimationFrame(tick);
      } else {
        state.rafId = 0;
        setCarriage(c.x);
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
      setCarriage(CLAUSES[state.idx].x);
    }
  });

  byId("mpNextBtn").addEventListener("click", function () { selectClause(state.idx + 1, true); });
  tabBtns.forEach(function (b) {
    b.addEventListener("click", function () { selectClause(Number(b.getAttribute("data-clause") || "0"), true); });
  });

  byId("mpDownloadBtn").addEventListener("click", function () {
    var lines = [
      "MONOGRAPH PRESS — CALM SOFTWARE CHARTER (DEMO)",
      ""
    ].concat(CLAUSES.map(function (c) {
      return "Clause " + c.roman + " (" + c.title + "): " + c.body + "\n  -> " + c.rule;
    })).concat(["", "Contact: press@monographpress.example"]).join("\n");
    var fname = "monograph-press-charter.txt";
    var url = URL.createObjectURL(new Blob([lines], { type: "text/plain;charset=utf-8" }));
    var a = document.createElement("a");
    a.href = url;
    a.download = fname;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    byId("mpStatus").textContent = "Saved local charter copy: " + fname;
  });

  window.addEventListener("resize", syncMenu);
  syncMenu();

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("mp-inview");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".mp-reveal").forEach(function (el) { io.observe(el); });
  }

  selectClause(0, true);
})();
