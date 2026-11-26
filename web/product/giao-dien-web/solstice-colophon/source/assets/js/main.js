(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js-ready");

  function byId(id) {
    return document.getElementById(id);
  }

  var STUDIO_OFFICES = [
    { code: "01", city: "Lisbon Studio", tz: "UTC+00", clock: "UTC+00 · 09:00 – 18:00 · Architecture & Print", summary: "Lisbon handles architectural signage systems, exhibition identity and tactile print supervision across Western Europe.", pos: [120, 117] },
    { code: "02", city: "Zurich Studio", tz: "UTC+01", clock: "UTC+01 · 08:30 – 17:30 · Systems & Type", summary: "Zurich leads typographic systems, grid engineering and bilingual design tokens for industrial and cultural clients.", pos: [294, 100] },
    { code: "03", city: "Kyoto Studio", tz: "UTC+09", clock: "UTC+09 · 09:30 – 18:30 · Packaging & Craft", summary: "Kyoto oversees paper mills, folding structures and quiet digital flagships tailored for regional makers.", pos: [468, 100] },
    { code: "04", city: "Montreal Studio", tz: "UTC-05", clock: "UTC-05 · 09:00 – 17:30 · Static Web Systems", summary: "Montreal builds resilient offline-first web portals, accessibility audits and editorial documentation suites.", pos: [642, 117] }
  ];

  var paused = false;
  var activeIdx = 0;
  var arcRaf = 0;
  var curPos = STUDIO_OFFICES[0].pos.slice();

  var ringEl = byId("sfAstrolabe");
  var menuBtn = byId("sfMenuBtn");
  var navList = byId("sfNavList");
  var motionBtn = byId("motionToggleBtn");
  var officeBtns = document.querySelectorAll("[data-office]");

  function ease(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function setRing(x, y) {
    ringEl.setAttribute("transform", "translate(" + x.toFixed(1) + ", " + y.toFixed(1) + ")");
  }

  function selectOffice(idx, animate) {
    activeIdx = (idx + STUDIO_OFFICES.length) % STUDIO_OFFICES.length;
    var o = STUDIO_OFFICES[activeIdx];

    officeBtns.forEach(function (b, i) {
      b.classList.toggle("is-active", i === activeIdx);
      b.setAttribute("aria-pressed", String(i === activeIdx));
    });
    byId("sfOfficeName").textContent = o.code + " · " + o.city;
    byId("sfOfficeClock").textContent = o.clock;
    byId("sfOfficeSummary").textContent = o.summary;
    byId("sfDeskPreview").textContent = "Active desk selected: " + o.city + " (" + o.tz + ") · hello@solsticefoundry.example.";

    if (arcRaf) cancelAnimationFrame(arcRaf);
    arcRaf = 0;

    if (!animate || paused) {
      curPos = o.pos.slice();
      setRing(curPos[0], curPos[1]);
      return;
    }

    var start = curPos.slice();
    var t0 = performance.now();
    function tick(now) {
      var p = Math.min(1, (now - t0) / 480);
      var e = ease(p);
      var archLift = Math.sin(p * Math.PI) * 14;
      curPos = [start[0] + (o.pos[0] - start[0]) * e, start[1] + (o.pos[1] - start[1]) * e - archLift];
      setRing(curPos[0], curPos[1]);
      if (p < 1 && !paused) {
        arcRaf = requestAnimationFrame(tick);
      } else {
        arcRaf = 0;
        curPos = o.pos.slice();
        setRing(curPos[0], curPos[1]);
      }
    }
    arcRaf = requestAnimationFrame(tick);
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
    if (paused && arcRaf) {
      cancelAnimationFrame(arcRaf);
      arcRaf = 0;
    }
  });

  byId("sfNextDeskBtn").addEventListener("click", function () {
    selectOffice(activeIdx + 1, true);
  });

  officeBtns.forEach(function (b, i) {
    b.addEventListener("click", function () { selectOffice(i, true); });
  });

  byId("sfExportCardBtn").addEventListener("click", function () {
    var o = STUDIO_OFFICES[activeIdx];
    var txt = [
      "SOLSTICE COLOPHON — STUDIO CONTACT CARD (DEMO)",
      "Desk: " + o.city + " (" + o.tz + ")",
      "Hours: " + o.clock,
      "Focus: " + o.summary,
      "Email: hello@solsticefoundry.example"
    ].join("\n");
    var url = URL.createObjectURL(new Blob([txt], { type: "text/plain;charset=utf-8" }));
    var a = document.createElement("a");
    a.href = url;
    a.download = "solstice-" + o.city.toLowerCase().replace(/\s+/g, "-") + ".txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    byId("sfStatusMsg").textContent = "Saved studio card: solstice-" + o.city.toLowerCase().replace(/\s+/g, "-") + ".txt";
  });

  window.addEventListener("resize", syncMenu);
  syncMenu();

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("sf-inview");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".sf-scope").forEach(function (el) { io.observe(el); });
  }

  // Brief finite entrance glide on load (default ON per 05/10/2026 motion rule)
  curPos = [48, 134];
  setRing(curPos[0], curPos[1]);
  selectOffice(0, true);
})();
