(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js-ready");

  function byId(id) {
    return document.getElementById(id);
  }

  var EDITIONS = [
    { code: "01", size: "OFFICIAL 29.5\"", price: "$68.00", name: "Indoor Maple Official", psi: "7.5–8.5 PSI", angle: 0, desc: "Deep-pebble microfibre composite engineered for swept maple floors, paired with butyl air-lock bladders and recessed 1.8 mm control channels." },
    { code: "02", size: "OUTDOOR 29.5\"", price: "$46.00", name: "Street Asphalt Armor", psi: "8.0–9.0 PSI", angle: 90, desc: "Abrasion-resistant cross-linked rubber cover built for concrete courts with deep 2.2 mm drainage seams." },
    { code: "03", size: "LEAGUE 28.5\"", price: "$58.00", name: "League Women's Spec", psi: "7.5–8.5 PSI", angle: 180, desc: "Balanced 28.5-inch circumference with cushioned foam backing for clean perimeter release and fingertip control." },
    { code: "04", size: "YOUTH 27.5\"", price: "$38.00", name: "Youth Academy Grip", psi: "7.0–8.0 PSI", angle: 270, desc: "Lighter 485 g match-training build with wide hand-alignment channels designed for junior coaching drills." }
  ];

  var SURFACES = {
    maple: { label: "Hardwood Maple", psi: "8.0 PSI", cover: "1.8 mm · Soft Microfibre", bounce: "1.34 m", shield: 62 },
    concrete: { label: "Painted Concrete", psi: "8.4 PSI", cover: "2.0 mm · Hybrid Composite", bounce: "1.31 m", shield: 82 },
    tarmac: { label: "Outdoor Tarmac", psi: "8.6 PSI", cover: "2.2 mm · Cross-Linked Rubber", bounce: "1.28 m", shield: 96 }
  };

  var paused = false;
  var activeEd = 0;
  var activeSurf = "maple";
  var curAngle = 0;
  var ballRaf = 0;

  var rigEl = byId("clBallRig");
  var menuBtn = byId("clMenuBtn");
  var navMenu = byId("clNavMenu");
  var motionBtn = byId("motionToggleBtn");
  var edBtns = document.querySelectorAll("[data-ed]");
  var surfBtns = document.querySelectorAll("[data-surf]");
  var specRows = document.querySelectorAll("[data-spec-row]");

  function ease(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function syncSummary() {
    var ed = EDITIONS[activeEd];
    var sf = SURFACES[activeSurf];
    byId("clOrderSummary").textContent =
      "Selected: " + ed.code + " " + ed.name + " (" + ed.price + ") · Surface: " + sf.label + " (" + sf.psi + ") · equipment@courtlinepro.example.";
  }

  function setRig(deg) {
    curAngle = deg;
    rigEl.setAttribute("transform", "translate(260, 166) rotate(" + deg.toFixed(1) + ")");
  }

  function selectEdition(idx, animate) {
    activeEd = (idx + EDITIONS.length) % EDITIONS.length;
    var ed = EDITIONS[activeEd];
    byId("clEdCode").textContent = "EDITION " + ed.code + " / 04 · " + ed.size;
    byId("clEdPrice").textContent = ed.price;
    byId("clHeroTitle").textContent = ed.name;
    byId("clHeroDesc").textContent = ed.desc;
    byId("clSvgStatus").textContent =
      "EDITION " + ed.code + " · " + ed.name.toUpperCase() + " · " + ed.size + " · " + ed.psi;

    edBtns.forEach(function (b, i) {
      var on = i === activeEd;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    specRows.forEach(function (r, i) {
      r.classList.toggle("is-active", i === activeEd);
    });
    syncSummary();

    if (ballRaf) cancelAnimationFrame(ballRaf);
    ballRaf = 0;

    var target = ed.angle;
    if (!animate || paused) {
      setRig(target);
      return;
    }

    var start = curAngle;
    var delta = target - start;
    if (delta < -180) delta += 360;
    if (delta > 180) delta -= 360;
    if (Math.abs(delta) < 1) delta = 36;
    var t0 = performance.now();

    function tick(now) {
      var p = Math.min(1, (now - t0) / 500);
      setRig(start + delta * ease(p));
      if (p < 1 && !paused) {
        ballRaf = requestAnimationFrame(tick);
      } else {
        ballRaf = 0;
        setRig(target);
      }
    }
    ballRaf = requestAnimationFrame(tick);
  }

  function selectSurface(key) {
    activeSurf = SURFACES[key] ? key : "maple";
    var sf = SURFACES[activeSurf];
    byId("clPsiVal").textContent = sf.psi;
    byId("clCoverVal").textContent = sf.cover;
    byId("clBounceVal").textContent = sf.bounce;
    byId("clGripMeter").value = sf.shield;
    byId("clGripMeter").textContent = sf.shield + "%";
    surfBtns.forEach(function (b) {
      var on = b.getAttribute("data-surf") === activeSurf;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    syncSummary();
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
    if (paused && ballRaf) {
      cancelAnimationFrame(ballRaf);
      ballRaf = 0;
    }
  });

  byId("clNextEdBtn").addEventListener("click", function () { selectEdition(activeEd + 1, true); });

  edBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      selectEdition(Number(b.getAttribute("data-ed") || "0"), true);
    });
  });

  document.querySelectorAll("[data-ed-jump]").forEach(function (b) {
    b.addEventListener("click", function () {
      selectEdition(Number(b.getAttribute("data-ed-jump") || "0"), true);
      byId("edition").scrollIntoView({ behavior: paused ? "auto" : "smooth", block: "start" });
    });
  });

  surfBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      selectSurface(b.getAttribute("data-surf") || "maple");
    });
  });

  byId("clDownloadBtn").addEventListener("click", function () {
    var ed = EDITIONS[activeEd];
    var sf = SURFACES[activeSurf];
    var txt = [
      "COURTLINE PRO — TEAM EQUIPMENT SHEET (DEMO)",
      "Edition: " + ed.code + " " + ed.name + " (" + ed.size + ")",
      "Illustrative price: " + ed.price,
      "Court surface: " + sf.label + " | Target PSI: " + sf.psi + " | Rebound: " + sf.bounce,
      "Contact: equipment@courtlinepro.example"
    ].join("\n");
    var url = URL.createObjectURL(new Blob([txt], { type: "text/plain;charset=utf-8" }));
    var a = document.createElement("a");
    a.href = url;
    a.download = "courtline-pro-edition-" + ed.code + ".txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    byId("clStatusMsg").textContent = "Saved local team sheet: courtline-pro-edition-" + ed.code + ".txt";
  });

  window.addEventListener("resize", syncMenu);
  syncMenu();

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("cl-inview");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".cl-card").forEach(function (el) { io.observe(el); });
  }

  selectEdition(0, true);
})();
