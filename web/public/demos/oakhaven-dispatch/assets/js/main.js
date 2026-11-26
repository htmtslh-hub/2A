(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js-ready");

  function byId(id) {
    return document.getElementById(id);
  }

  var DISPATCH_ZONES = [
    { code: "01", name: "01 · North Signal Yard", short: "SIGNAL YARD", eta: "ETA 45 min · Track Block A", win: "45 MIN WINDOW", pos: [114, 186] },
    { code: "02", name: "02 · River Bridge Span", short: "BRIDGE SPAN", eta: "ETA 60 min · Pier Inspection", win: "60 MIN WINDOW", pos: [276, 52] },
    { code: "03", name: "03 · Traction Substation", short: "SUBSTATION", eta: "ETA 35 min · Isolation Permit", win: "35 MIN WINDOW", pos: [456, 56] },
    { code: "04", name: "04 · West Rolling Depot", short: "ROLLING DEPOT", eta: "ETA 50 min · Pit Bay 4", win: "50 MIN WINDOW", pos: [484, 184] }
  ];

  var paused = false;
  var activeZone = 0;
  var crewSize = 8;
  var shiftHours = 8;
  var mapRaf = 0;
  var curPos = DISPATCH_ZONES[0].pos.slice();

  var menuBtn = byId("odMenuBtn");
  var navList = byId("odNavList");
  var motionBtn = byId("motionToggleBtn");
  var zoneBtns = document.querySelectorAll("[data-zone]");
  var crewBtns = document.querySelectorAll("[data-crew]");
  var hourBtns = document.querySelectorAll("[data-hours]");
  var marker = byId("odUnitMarker");

  function ease(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function setMarker(x, y) {
    marker.setAttribute("transform", "translate(" + x.toFixed(1) + ", " + y.toFixed(1) + ")");
  }

  function updateRoster() {
    var lead = Math.max(1, Math.round(crewSize / 4));
    var sig = Math.max(1, Math.round(crewSize * 0.375));
    var trk = Math.max(1, Math.round(crewSize * 0.25));
    var lko = Math.max(1, crewSize - lead - sig - trk);
    var map = { lead: lead, sig: sig, trk: trk, lko: lko };
    Object.keys(map).forEach(function (k) {
      var cEl = document.querySelector('[data-role-count="' + k + '"]');
      var hEl = document.querySelector('[data-role-hrs="' + k + '"]');
      if (cEl) cEl.textContent = String(map[k]);
      if (hEl) hEl.textContent = map[k] * shiftHours + " h";
    });
    var total = crewSize * shiftHours;
    byId("odTotalHours").textContent = total + " hrs";
    byId("odLeadRatio").textContent = "1 : " + Math.max(2, Math.round(crewSize / lead));
    var shiftLabel = shiftHours === 8 ? "Day 8h" : shiftHours === 10 ? "Night 10h" : "Possession 12h";
    byId("odCallSummary").textContent =
      "Queued demo sheet: " + DISPATCH_ZONES[activeZone].name + " · " + crewSize +
      " specialists · " + shiftLabel + " shift (" + total + " total roster hours).";
  }

  function selectZone(idx, animate) {
    activeZone = (idx + DISPATCH_ZONES.length) % DISPATCH_ZONES.length;
    var z = DISPATCH_ZONES[activeZone];

    zoneBtns.forEach(function (b, i) {
      b.classList.toggle("is-active", i === activeZone);
      b.setAttribute("aria-pressed", String(i === activeZone));
    });
    byId("odZoneTitle").textContent = z.name;
    byId("odZoneEta").textContent = z.eta;
    byId("odSvgStatus").textContent = "UNIT " + z.code + " · " + z.short + " · " + z.win;
    updateRoster();

    if (mapRaf) cancelAnimationFrame(mapRaf);
    mapRaf = 0;

    if (!animate || paused) {
      curPos = z.pos.slice();
      setMarker(curPos[0], curPos[1]);
      return;
    }

    var sPos = curPos.slice();
    var t0 = performance.now();
    function tick(now) {
      var p = Math.min(1, (now - t0) / 480);
      var e = ease(p);
      curPos = [sPos[0] + (z.pos[0] - sPos[0]) * e, sPos[1] + (z.pos[1] - sPos[1]) * e];
      setMarker(curPos[0], curPos[1]);
      if (p < 1 && !paused) {
        mapRaf = requestAnimationFrame(tick);
      } else {
        mapRaf = 0;
        curPos = z.pos.slice();
        setMarker(curPos[0], curPos[1]);
      }
    }
    mapRaf = requestAnimationFrame(tick);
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
    if (paused && mapRaf) {
      cancelAnimationFrame(mapRaf);
      mapRaf = 0;
    }
  });

  byId("odNextZoneBtn").addEventListener("click", function () {
    selectZone(activeZone + 1, true);
  });

  zoneBtns.forEach(function (b, i) {
    b.addEventListener("click", function () { selectZone(i, true); });
  });

  crewBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      crewSize = Number(b.getAttribute("data-crew") || "8");
      crewBtns.forEach(function (x) {
        x.classList.toggle("is-active", x === b);
        x.setAttribute("aria-pressed", String(x === b));
      });
      updateRoster();
    });
  });

  hourBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      shiftHours = Number(b.getAttribute("data-hours") || "8");
      hourBtns.forEach(function (x) {
        x.classList.toggle("is-active", x === b);
        x.setAttribute("aria-pressed", String(x === b));
      });
      updateRoster();
    });
  });

  byId("odDownloadBtn").addEventListener("click", function () {
    var z = DISPATCH_ZONES[activeZone];
    var txt = [
      "OAKHAVEN DISPATCH — LOCAL CALLOUT SHEET (DEMO)",
      "Zone: " + z.name + " (" + z.eta + ")",
      "Crew headcount: " + crewSize + " specialists",
      "Shift window: " + shiftHours + " hours (" + (crewSize * shiftHours) + " total man-hours)",
      "Contact: ops@oakhavendispatch.example"
    ].join("\n");
    var url = URL.createObjectURL(new Blob([txt], { type: "text/plain;charset=utf-8" }));
    var a = document.createElement("a");
    a.href = url;
    a.download = "oakhaven-callout-" + z.code + ".txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    byId("odStatusMsg").textContent = "Saved local callout sheet: oakhaven-callout-" + z.code + ".txt";
  });

  window.addEventListener("resize", syncMenu);
  syncMenu();

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("od-inview");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".od-card").forEach(function (el) { io.observe(el); });
  }

  // Brief finite entrance pulse on load (enabled by default per 05/10/2026 motion rule)
  curPos = [48, 222];
  setMarker(curPos[0], curPos[1]);
  selectZone(0, true);
})();
