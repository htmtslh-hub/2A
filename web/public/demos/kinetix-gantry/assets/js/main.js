(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js-ready");

  function byId(id) {
    return document.getElementById(id);
  }

  var PRESETS = [
    { code: "01", name: "Weld Seam", mode: "ARC WELDING", tol: "±0.02 mm", load: "12.0 kg", cycle: "4.2 S", j1: -28, j2: 48 },
    { code: "02", name: "Optical Pick", mode: "VISION SORTING", tol: "±0.01 mm", load: "5.0 kg", cycle: "1.8 S", j1: 18, j2: -54 },
    { code: "03", name: "Laser Etch", mode: "PRECISION MARKING", tol: "±0.015 mm", load: "6.5 kg", cycle: "3.1 S", j1: -44, j2: 78 },
    { code: "04", name: "Pallet Stack", mode: "HEAVY TRANSFER", tol: "±0.05 mm", load: "25.0 kg", cycle: "6.4 S", j1: 36, j2: -24 }
  ];

  var paused = false;
  var activeProg = 0;
  var curJ1 = -28;
  var curJ2 = 48;
  var armRaf = 0;

  var j1El = byId("kgShoulderJoint");
  var j2El = byId("kgElbowJoint");
  var menuBtn = byId("kgMenuBtn");
  var navMenu = byId("kgNavMenu");
  var motionBtn = byId("motionToggleBtn");
  var progBtns = document.querySelectorAll("[data-prog]");
  var payloadIn = byId("kgPayloadInput");
  var reachSel = byId("kgReachSelect");

  function ease(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function updateCalc() {
    var payload = Math.max(1, Math.min(25, Number(payloadIn.value || "8")));
    var reach = Number(reachSel.value || "900");
    var baseRate = reach === 900 ? 980 : reach === 1300 ? 780 : 620;
    var rate = Math.max(180, Math.round(baseRate - payload * 15));
    var duty = Math.min(96, Math.max(18, Math.round((payload / 25) * 65 + (reach / 1800) * 30)));
    byId("kgPayloadText").textContent = payload + " kg";
    byId("kgRateOutput").textContent = rate + " cycles / hr";
    byId("kgDutyMeter").value = duty;
    byId("kgDutyMeter").textContent = duty + "%";

    var pr = PRESETS[activeProg];
    byId("kgExportSummary").textContent =
      "Preset: " + pr.code + " " + pr.name + " · Payload " + payload + " kg · Reach " + reach + " mm · Est. " + rate + " cycles/hr.";

    var spec = {
      preset: pr.code + " " + pr.name,
      mode: pr.mode,
      repeatability: pr.tol,
      jointAnglesDeg: { j1: pr.j1, j2: pr.j2 },
      payloadKg: payload,
      reachMm: reach,
      estimatedCyclesPerHour: rate,
      contact: "engineering@kinetixgantry.example"
    };
    byId("kgJsonPreview").textContent = JSON.stringify(spec, null, 2);
    return spec;
  }

  function setJoints(a1, a2) {
    curJ1 = a1;
    curJ2 = a2;
    j1El.setAttribute("transform", "translate(280, 232) rotate(" + a1.toFixed(1) + ")");
    j2El.setAttribute("transform", "translate(0, -108) rotate(" + a2.toFixed(1) + ")");
  }

  function fmtDeg(v) {
    return (v >= 0 ? "+" : "") + Math.round(v) + "°";
  }

  function selectPreset(idx, animate) {
    activeProg = (idx + PRESETS.length) % PRESETS.length;
    var pr = PRESETS[activeProg];
    byId("kgProgName").textContent = pr.code + " · " + pr.name;
    byId("kgProgTol").textContent = pr.tol;
    byId("kgProgLoad").textContent = pr.load;
    byId("kgProgAngles").textContent = "J1 " + fmtDeg(pr.j1) + " · J2 " + fmtDeg(pr.j2);
    byId("kgRigMode").textContent = "CELL " + pr.code + " / 04 · " + pr.mode;
    byId("kgSvgReadout").textContent =
      "PRESET " + pr.code + " · " + pr.name.toUpperCase() + " · J1 " + fmtDeg(pr.j1) + " · J2 " + fmtDeg(pr.j2) + " · CYCLE " + pr.cycle;

    progBtns.forEach(function (b, i) {
      var on = i === activeProg;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    updateCalc();

    if (armRaf) cancelAnimationFrame(armRaf);
    armRaf = 0;

    if (!animate || paused) {
      setJoints(pr.j1, pr.j2);
      return;
    }

    var s1 = curJ1;
    var s2 = curJ2;
    var d1 = pr.j1 - s1;
    var d2 = pr.j2 - s2;
    if (Math.abs(d1) < 1 && Math.abs(d2) < 1) {
      s1 -= 10;
      s2 += 12;
      d1 = pr.j1 - s1;
      d2 = pr.j2 - s2;
    }
    var t0 = performance.now();

    function tick(now) {
      var p = Math.min(1, (now - t0) / 500);
      var e = ease(p);
      setJoints(s1 + d1 * e, s2 + d2 * e);
      if (p < 1 && !paused) {
        armRaf = requestAnimationFrame(tick);
      } else {
        armRaf = 0;
        setJoints(pr.j1, pr.j2);
      }
    }
    armRaf = requestAnimationFrame(tick);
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
    if (paused && armRaf) {
      cancelAnimationFrame(armRaf);
      armRaf = 0;
    }
  });

  byId("kgNextProgBtn").addEventListener("click", function () { selectPreset(activeProg + 1, true); });

  progBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      selectPreset(Number(b.getAttribute("data-prog") || "0"), true);
    });
  });

  payloadIn.addEventListener("input", updateCalc);
  reachSel.addEventListener("change", updateCalc);

  byId("kgDownloadBtn").addEventListener("click", function () {
    var spec = updateCalc();
    var pr = PRESETS[activeProg];
    var url = URL.createObjectURL(new Blob([JSON.stringify(spec, null, 2)], { type: "application/json;charset=utf-8" }));
    var a = document.createElement("a");
    a.href = url;
    a.download = "kinetix-gantry-cell-" + pr.code + ".json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    byId("kgStatusMsg").textContent = "Saved local workcell spec: kinetix-gantry-cell-" + pr.code + ".json";
  });

  window.addEventListener("resize", syncMenu);
  syncMenu();

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("kg-inview");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".kg-card").forEach(function (el) { io.observe(el); });
  }

  selectPreset(0, true);
})();
