(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js-ready");

  function byId(id) {
    return document.getElementById(id);
  }

  var BLENDS = [
    { code: "01", name: "Neroli Hydrosol", origin: "Grasse · Lot 26-A", method: "Copper steam", note: "GRASSE ORANGE BLOSSOM", price50: 44, price100: 74, x: 88 },
    { code: "02", name: "Cedar & Vetiver Balm", origin: "Atlas · Lot 26-B", method: "Slow infusion", note: "ATLAS CEDAR & VETIVER", price50: 52, price100: 88, x: 228 },
    { code: "03", name: "Sea Buckthorn Oil", origin: "Gotland · Lot 26-C", method: "Cold press 32°C", note: "NORDIC BERRY LIPID", price50: 64, price100: 108, x: 368 },
    { code: "04", name: "Fig Leaf Tonic", origin: "Provence · Lot 26-D", method: "Leaf maceration", note: "GREEN FIG & CHAMOMILE", price50: 48, price100: 82, x: 508 }
  ];

  var state = { blend: 0, size: 50, tray: [], paused: false, curX: 88, rafId: 0 };

  var gauge = byId("vaDropperGauge");
  var menuBtn = byId("vaMenuBtn");
  var navList = byId("vaNavList");
  var motionBtn = byId("motionToggleBtn");
  var blendBtns = document.querySelectorAll("[data-blend]");
  var sizeBtns = document.querySelectorAll("[data-size]");
  var cards = document.querySelectorAll("[data-card]");
  var priceEls = document.querySelectorAll("[data-price]");

  function ease(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function unitPrice(b) {
    return state.size === 100 ? b.price100 : b.price50;
  }

  function setGauge(x) {
    state.curX = x;
    gauge.setAttribute("transform", "translate(" + x.toFixed(1) + ", 56)");
  }

  function syncUI() {
    var b = BLENDS[state.blend];
    var p = unitPrice(b);
    var sizeTag = state.size === 100 ? "100 ML REFILL" : "50 ML GLASS";

    byId("vaBlendTitle").textContent = "Batch " + b.code + " · " + b.name;
    byId("vaBlendMeta").textContent = b.method.toUpperCase() + " · " + state.size + " ML · €" + p;
    byId("vaOriginDd").textContent = b.origin;
    byId("vaMethodDd").textContent = b.method;
    byId("vaGlassDd").textContent = state.size === 100 ? "185 g saved" : "0 g (1st bottle)";
    byId("vaSvgLabel").textContent =
      "BATCH " + b.code + " · " + b.name.toUpperCase() + " · " + b.note + " · " + sizeTag;

    priceEls.forEach(function (el) {
      var idx = Number(el.getAttribute("data-price") || "0");
      el.textContent = "€" + unitPrice(BLENDS[idx]);
    });

    cards.forEach(function (c, i) {
      c.classList.toggle("is-selected", i === state.blend);
    });

    var total = state.tray.reduce(function (acc, idx) { return acc + unitPrice(BLENDS[idx]); }, 0);
    byId("vaTrayCount").textContent = "Tray: " + state.tray.length + " · €" + total;
    byId("vaTraySummary").textContent =
      "Active vessel: " + (state.size === 100 ? "100 ml Refill" : "50 ml Glass") +
      " · Sample tray: " + state.tray.length + " item(s) (€" + total + ") · atelier@verbenaapothecary.example.";
  }

  function selectBlend(idx, animate) {
    state.blend = (idx + BLENDS.length) % BLENDS.length;
    var b = BLENDS[state.blend];
    blendBtns.forEach(function (btn, i) {
      var on = i === state.blend;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
    syncUI();

    if (state.rafId) cancelAnimationFrame(state.rafId);
    state.rafId = 0;

    if (!animate || state.paused) {
      setGauge(b.x);
      return;
    }

    var x0 = state.curX;
    var dx = b.x - x0;
    var t0 = performance.now();
    function tick(now) {
      var p = Math.min(1, (now - t0) / 440);
      var k = ease(p);
      setGauge(x0 + dx * k + (Math.abs(dx) < 1 ? Math.sin(p * Math.PI) * 14 : 0));
      if (p < 1 && !state.paused) {
        state.rafId = requestAnimationFrame(tick);
      } else {
        state.rafId = 0;
        setGauge(b.x);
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
      setGauge(BLENDS[state.blend].x);
    }
  });

  byId("vaNextBtn").addEventListener("click", function () { selectBlend(state.blend + 1, true); });
  blendBtns.forEach(function (btn) {
    btn.addEventListener("click", function () { selectBlend(Number(btn.getAttribute("data-blend") || "0"), true); });
  });

  sizeBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.size = Number(btn.getAttribute("data-size") || "50");
      sizeBtns.forEach(function (el) {
        var on = el === btn;
        el.classList.toggle("is-active", on);
        el.setAttribute("aria-pressed", String(on));
      });
      syncUI();
    });
  });

  document.querySelectorAll("[data-add]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var idx = Number(btn.getAttribute("data-add") || "0");
      state.tray.push(idx);
      selectBlend(idx, true);
      byId("vaStatus").textContent = "Added " + BLENDS[idx].name + " (" + state.size + " ml) to local sample tray.";
    });
  });

  byId("vaClearTrayBtn").addEventListener("click", function () {
    state.tray = [];
    syncUI();
    byId("vaStatus").textContent = "Sample tray cleared.";
  });

  byId("vaDownloadBtn").addEventListener("click", function () {
    var list = state.tray.length ? state.tray : [state.blend];
    var total = list.reduce(function (acc, idx) { return acc + unitPrice(BLENDS[idx]); }, 0);
    var lines = [
      "VERBENA APOTHECARY — SAMPLE FORMULATION LIST (DEMO)",
      "Vessel Size : " + (state.size === 100 ? "100 ml Refill Pouch" : "50 ml Violet Glass"),
      "Items       :",
      list.map(function (i) { return "  - " + BLENDS[i].code + " " + BLENDS[i].name + " (€" + unitPrice(BLENDS[i]) + ")"; }).join("\n"),
      "Demo Total  : €" + total,
      "Contact     : atelier@verbenaapothecary.example"
    ].join("\n");
    var fname = "verbena-sample-tray-" + state.size + "ml.txt";
    var url = URL.createObjectURL(new Blob([lines], { type: "text/plain;charset=utf-8" }));
    var a = document.createElement("a");
    a.href = url;
    a.download = fname;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    byId("vaStatus").textContent = "Saved local sample list: " + fname;
  });

  window.addEventListener("resize", syncMenu);
  syncMenu();

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("va-inview");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".va-reveal").forEach(function (el) { io.observe(el); });
  }

  selectBlend(0, true);
})();
