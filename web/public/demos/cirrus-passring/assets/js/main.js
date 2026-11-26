(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js-ready");

  function byId(id) {
    return document.getElementById(id);
  }

  var GUILD_PASSES = [
    { id: "#014", name: "Maren Solberg", city: "Oslo, Norway", craft: "Archival Bookbinder", slot: "May 2026 · 2 editions", tier: "Studio Patron Tier", bio: "Hand-sewn linen codices, Japanese stab bindings and blind-tooled slipcases for small architecture presses." },
    { id: "#029", name: "Kenji Sato", city: "Osaka, Japan", craft: "Display Type Founder", slot: "June 2026 · 1 custom family", tier: "Collective Circle", bio: "Optical-size serif and technical monospace typefaces engineered for signage, monographs and static web typography." },
    { id: "#041", name: "Nadia Okafor", city: "Bristol, UK", craft: "Architectural Ceramicist", slot: "July 2026 · 3 kiln batches", tier: "Studio Patron Tier", bio: "Wheel-thrown acoustic vessels and slip-cast modular wall tiles fired in reduction stone kilns." },
    { id: "#058", name: "Tomasz Krol", city: "Gdansk, Poland", craft: "Chamber Luthier", slot: "Aug 2026 · 1 instrument", tier: "Community Free", bio: "Carved alpine spruce soundboards and oil-varnished bowed instruments built to individual player measurements." },
    { id: "#073", name: "Elena Vidal", city: "Bilbao, Spain", craft: "Risograph Printmaker", slot: "May 2026 · 4 poster runs", tier: "Studio Patron Tier", bio: "Soy-ink multi-drum posters, folded architectural maps and numbered exhibition broadsheets." }
  ];

  var paused = false;
  var activeIndex = 0;
  var selectedPlan = "Studio Patron";
  var orbitAngle = 0;
  var orbitRaf = 0;

  var svgEl = byId("crOrbitSvg");
  var readoutEl = byId("crSvgReadout");
  var passEls = [0, 1, 2, 3, 4].map(function (i) { return byId("crPass" + i); });
  var menuBtn = byId("crMenuBtn");
  var navLinks = byId("crNavLinks");
  var motionBtn = byId("motionToggleBtn");
  var memberBtns = document.querySelectorAll("[data-member]");
  var planBtns = document.querySelectorAll("[data-plan]");

  function ease(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function renderOrbit(angleRad) {
    var items = [];
    var step = (Math.PI * 2) / GUILD_PASSES.length;
    for (var i = 0; i < GUILD_PASSES.length; i += 1) {
      var a = Math.PI / 2 + i * step - angleRad;
      var x = 320 + Math.cos(a) * 206;
      var y = 172 + Math.sin(a) * 50;
      var depth = (Math.sin(a) + 1) / 2;
      var scale = 0.68 + depth * 0.32;
      var op = 0.56 + depth * 0.44;
      items.push({ i: i, x: x, y: y, scale: scale, op: op, depth: depth });
    }
    items.sort(function (a, b) { return a.depth - b.depth; });
    items.forEach(function (it) {
      var el = passEls[it.i];
      if (!el) return;
      el.setAttribute("transform", "translate(" + it.x.toFixed(1) + ", " + it.y.toFixed(1) + ") scale(" + it.scale.toFixed(3) + ")");
      el.setAttribute("opacity", it.op.toFixed(2));
      if (readoutEl) svgEl.insertBefore(el, readoutEl);
    });
  }

  function syncSummary() {
    var m = GUILD_PASSES[activeIndex];
    byId("crPassSummary").textContent =
      "Pass draft: " + m.name + " (" + m.craft + ") · Tier: " + selectedPlan + " · No live account backend attached.";
  }

  function selectMember(idx, animate) {
    var count = GUILD_PASSES.length;
    activeIndex = ((idx % count) + count) % count;
    var m = GUILD_PASSES[activeIndex];

    memberBtns.forEach(function (b, i) {
      b.classList.toggle("is-active", i === activeIndex);
      b.setAttribute("aria-pressed", String(i === activeIndex));
    });
    byId("crSpotMeta").textContent = "PASS " + m.id + " · " + m.city.toUpperCase();
    byId("crSpotName").textContent = m.name;
    byId("crSpotCraft").textContent = m.craft;
    byId("crSpotBio").textContent = m.bio;
    byId("crSpotSlot").textContent = m.slot;
    byId("crSpotTier").textContent = m.tier;
    readoutEl.textContent = "FRONT PASS · " + m.id + " " + m.name.toUpperCase() + " · " + m.city.split(",")[0].toUpperCase();
    syncSummary();

    var step = (Math.PI * 2) / count;
    var targetAngle = activeIndex * step;
    var diff = ((targetAngle - orbitAngle + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
    var finalAngle = orbitAngle + diff;

    if (orbitRaf) cancelAnimationFrame(orbitRaf);
    orbitRaf = 0;

    if (!animate || paused) {
      orbitAngle = finalAngle;
      renderOrbit(orbitAngle);
      return;
    }

    var startAngle = orbitAngle;
    var t0 = performance.now();
    function tick(now) {
      var p = Math.min(1, (now - t0) / 520);
      orbitAngle = startAngle + diff * ease(p);
      renderOrbit(orbitAngle);
      if (p < 1 && !paused) {
        orbitRaf = requestAnimationFrame(tick);
      } else {
        orbitRaf = 0;
        orbitAngle = finalAngle;
        renderOrbit(orbitAngle);
      }
    }
    orbitRaf = requestAnimationFrame(tick);
  }

  function syncMenu() {
    if (window.innerWidth > 820) {
      navLinks.classList.remove("is-closed");
      menuBtn.setAttribute("aria-expanded", "false");
    } else if (menuBtn.getAttribute("aria-expanded") !== "true") {
      navLinks.classList.add("is-closed");
    }
  }

  function closeMenu(refocus) {
    if (window.innerWidth <= 820) {
      navLinks.classList.add("is-closed");
      menuBtn.setAttribute("aria-expanded", "false");
      if (refocus) menuBtn.focus();
    }
  }

  menuBtn.addEventListener("click", function () {
    var open = menuBtn.getAttribute("aria-expanded") === "true";
    menuBtn.setAttribute("aria-expanded", String(!open));
    navLinks.classList.toggle("is-closed", open);
  });

  navLinks.addEventListener("click", function (ev) {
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
    if (paused && orbitRaf) {
      cancelAnimationFrame(orbitRaf);
      orbitRaf = 0;
    }
  });

  byId("crPrevBtn").addEventListener("click", function () { selectMember(activeIndex - 1, true); });
  byId("crNextBtn").addEventListener("click", function () { selectMember(activeIndex + 1, true); });

  memberBtns.forEach(function (b, i) {
    b.addEventListener("click", function () { selectMember(i, true); });
  });

  planBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      selectedPlan = b.getAttribute("data-plan") || "Studio Patron";
      planBtns.forEach(function (x) {
        x.classList.toggle("is-active", x === b);
        x.setAttribute("aria-pressed", String(x === b));
      });
      syncSummary();
    });
  });

  byId("crExportPassBtn").addEventListener("click", function () {
    var m = GUILD_PASSES[activeIndex];
    var doc = { network: "Cirrus PassRing (Demo)", contact: "guild@cirruspassring.example", tier: selectedPlan, member: m };
    var url = URL.createObjectURL(new Blob([JSON.stringify(doc, null, 2)], { type: "application/json;charset=utf-8" }));
    var a = document.createElement("a");
    a.href = url;
    a.download = "cirrus-pass-" + m.id.replace("#", "") + ".json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    byId("crStatusMsg").textContent = "Saved local pass JSON: cirrus-pass-" + m.id.replace("#", "") + ".json";
  });

  window.addEventListener("resize", syncMenu);
  syncMenu();

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("cr-inview");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".cr-tier").forEach(function (el) { io.observe(el); });
  }

  // Brief finite orbital entrance glide on load (default ON per 05/10/2026 motion rule)
  orbitAngle = -0.55;
  renderOrbit(orbitAngle);
  selectMember(0, true);
})();
