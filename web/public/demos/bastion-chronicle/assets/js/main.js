(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js-ready");

  function byId(id) {
    return document.getElementById(id);
  }

  var CHRONICLE_ACTS = [
    { num: "I", title: "Act I · The Iron Span", year: "YEAR 412 · NORTH GORGE", angle: 0, beamShift: 0, text: "“Before the first toll bell rang in the North Gorge, masons anchored six riveted arches directly into granite frost-line.”", src: "— Folio I, Mason’s Ledger (Fictional Demo Copy)" },
    { num: "II", title: "Act II · Fog Watch", year: "YEAR 438 · WATCHTOWER EAST", angle: 72, beamShift: 44, text: "“Three shuttered green lamps answered across the valley whenever autumn fog swallowed the lower timber road.”", src: "— Folio II, Lantern Warden’s Log (Fictional Demo Copy)" },
    { num: "III", title: "Act III · Bell Foundry", year: "YEAR 465 · SOUTH KILN", angle: 144, beamShift: -44, text: "“Bronze bells cast from salvaged rivets carried clear notes six kilometres down the frozen river bend.”", src: "— Folio III, Foundry Inventory (Fictional Demo Copy)" },
    { num: "IV", title: "Act IV · Winter Siege", year: "YEAR 491 · HIGH CAUSEWAY", angle: 216, beamShift: 68, text: "“For forty nights of sleet the bridge held every grain sled without losing a single parapet stone.”", src: "— Folio IV, Pass Warden’s Chronicle (Fictional Demo Copy)" },
    { num: "V", title: "Act V · The Open Pass", year: "YEAR 514 · SPRING THAW", angle: 288, beamShift: -24, text: "“When the timber shutters opened at thaw, cartographers charted a clear trade route across all five alpine valleys.”", src: "— Folio V, Charter of Ironbridge (Fictional Demo Copy)" }
  ];

  var paused = false;
  var activeAct = 0;
  var curAngle = 0;
  var curBeam = 0;
  var wheelRaf = 0;

  var wheelEl = byId("bcCrestWheel");
  var beaconEl = byId("bcBeacon");
  var menuBtn = byId("bcMenuBtn");
  var navMenu = byId("bcNavMenu");
  var motionBtn = byId("motionToggleBtn");
  var actBtns = document.querySelectorAll("[data-act]");
  var readChecks = document.querySelectorAll("[data-read]");

  function ease(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function applyPlate(ang, shift) {
    wheelEl.setAttribute("transform", "translate(340, 118) rotate(" + ang.toFixed(1) + ")");
    var lx = (184 + shift).toFixed(1);
    var rx = (496 + shift).toFixed(1);
    beaconEl.setAttribute("points", "340,84 " + lx + ",24 " + rx + ",24");
  }

  function syncProgress() {
    var done = 0;
    readChecks.forEach(function (c) { if (c.checked) done += 1; });
    var prog = byId("bcProgress");
    prog.value = done;
    prog.textContent = done + " of 5";
    byId("bcProgCount").textContent = done + " / 5 read";
    byId("bcExportSummary").textContent =
      "Active chapter: " + CHRONICLE_ACTS[activeAct].title + " · Chapters marked read: " + done + " / 5.";
  }

  function selectAct(idx, animate) {
    activeAct = (idx + CHRONICLE_ACTS.length) % CHRONICLE_ACTS.length;
    var act = CHRONICLE_ACTS[activeAct];

    actBtns.forEach(function (b, i) {
      b.classList.toggle("is-active", i === activeAct);
      b.setAttribute("aria-pressed", String(i === activeAct));
    });
    byId("bcActHeading").textContent = act.title;
    byId("bcActYear").textContent = act.year;
    byId("bcExcerptText").textContent = act.text;
    byId("bcExcerptFoot").textContent = act.src;
    byId("bcSvgStatus").textContent =
      "ACT " + act.num + " · " + act.title.split(" · ")[1].toUpperCase() + " · AZIMUTH " + String(act.angle).padStart(3, "0") + "°";
    syncProgress();

    if (wheelRaf) cancelAnimationFrame(wheelRaf);
    wheelRaf = 0;

    if (!animate || paused) {
      curAngle = act.angle;
      curBeam = act.beamShift;
      applyPlate(curAngle, curBeam);
      return;
    }

    var sAng = curAngle;
    var sBeam = curBeam;
    var t0 = performance.now();
    function tick(now) {
      var p = Math.min(1, (now - t0) / 520);
      var e = ease(p);
      curAngle = sAng + (act.angle - sAng) * e;
      curBeam = sBeam + (act.beamShift - sBeam) * e;
      applyPlate(curAngle, curBeam);
      if (p < 1 && !paused) {
        wheelRaf = requestAnimationFrame(tick);
      } else {
        wheelRaf = 0;
        curAngle = act.angle;
        curBeam = act.beamShift;
        applyPlate(curAngle, curBeam);
      }
    }
    wheelRaf = requestAnimationFrame(tick);
  }

  function syncMenu() {
    if (window.innerWidth > 820) {
      navMenu.classList.remove("is-closed");
      menuBtn.setAttribute("aria-expanded", "false");
    } else if (menuBtn.getAttribute("aria-expanded") !== "true") {
      navMenu.classList.add("is-closed");
    }
  }

  function closeMenu(refocus) {
    if (window.innerWidth <= 820) {
      navMenu.classList.add("is-closed");
      menuBtn.setAttribute("aria-expanded", "false");
      if (refocus) menuBtn.focus();
    }
  }

  menuBtn.addEventListener("click", function () {
    var open = menuBtn.getAttribute("aria-expanded") === "true";
    menuBtn.setAttribute("aria-expanded", String(!open));
    navMenu.classList.toggle("is-closed", open);
  });

  navMenu.addEventListener("click", function (ev) {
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
    if (paused && wheelRaf) {
      cancelAnimationFrame(wheelRaf);
      wheelRaf = 0;
    }
  });

  byId("bcNextActBtn").addEventListener("click", function () { selectAct(activeAct + 1, true); });

  actBtns.forEach(function (b, i) {
    b.addEventListener("click", function () { selectAct(i, true); });
  });

  readChecks.forEach(function (c) { c.addEventListener("change", syncProgress); });

  byId("bcExportBtn").addEventListener("click", function () {
    var act = CHRONICLE_ACTS[activeAct];
    var done = [];
    readChecks.forEach(function (c) { if (c.checked) done.push("- " + c.getAttribute("data-read")); });
    var lines = [
      "BASTION CHRONICLE — LOCAL LORE NOTES (DEMO)",
      "Active chapter: " + act.title + " (" + act.year + ")",
      "",
      "Completed chapters:",
      done.length ? done.join("\n") : "- None checked",
      "",
      "Contact: lore@ironbridgechronicle.example"
    ];
    var url = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" }));
    var a = document.createElement("a");
    a.href = url;
    a.download = "bastion-chronicle-notes.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    byId("bcStatusMsg").textContent = "Saved local lore notes: bastion-chronicle-notes.txt";
  });

  window.addEventListener("resize", syncMenu);
  syncMenu();

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("bc-inview");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".bc-relics div").forEach(function (el) { io.observe(el); });
  }

  // Brief finite entrance rotation on load (default ON per 05/10/2026 motion rule)
  curAngle = -36;
  curBeam = -30;
  applyPlate(curAngle, curBeam);
  selectAct(0, true);
})();
