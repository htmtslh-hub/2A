(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js-ready");

  function byId(id) {
    return document.getElementById(id);
  }

  var ARCHIVE_LOTS = [
    { code: "01", name: "Harbour Storm Parka", sale: "$245", orig: "$380", disc: "35% Archive Cut", ticker: "ARCHIVE DROP · 35% OFF · 440 GSM", desc: "Dry-waxed 440 gsm Halley cotton shell with storm-welted chest pockets and taped Raglan seams built for coastal squalls." },
    { code: "02", name: "Dockyard Chore Jacket", sale: "$175", orig: "$260", disc: "33% Archive Cut", ticker: "CHORE TWILL · 33% OFF · 390 GSM", desc: "Double-weave olive twill work jacket with mitered patch pockets, reinforced elbows and brass tack buttons." },
    { code: "03", name: "Channel Merino Overshirt", sale: "$155", orig: "$240", disc: "35% Archive Cut", ticker: "FELTED WOOL · 35% OFF · 310 GSM", desc: "Dense coastal merino overshirt cut for mid-layer warmth with natural corozo buttons and twin yoke pleats." },
    { code: "04", name: "Slipway Rolltop Pack", sale: "$135", orig: "$210", disc: "36% Archive Cut", ticker: "WAX CANVAS · 36% OFF · 520 GSM", desc: "24-litre seam-bound rolltop pack in 520 gsm proofed duck canvas with cast brass hardware and bridle leather tabs." }
  ];

  var SIZE_SPECS = {
    S: "Chest 112 cm · Back length 75 cm · Sleeve 85 cm.",
    M: "Chest 118 cm · Back length 78 cm · Sleeve 88 cm.",
    L: "Chest 124 cm · Back length 81 cm · Sleeve 91 cm.",
    XL: "Chest 130 cm · Back length 83 cm · Sleeve 93 cm."
  };

  var paused = false;
  var activeLot = 0;
  var activeSize = "M";
  var ringRaf = 0;
  var ringOffset = 0;

  var bandEl = byId("twOrbitBand");
  var silEl = byId("twSilhouette");
  var looks = [0, 1, 2, 3].map(function (n) { return byId("twLook" + n); });
  var menuBtn = byId("twMenuBtn");
  var navLinks = byId("twNavLinks");
  var motionBtn = byId("motionToggleBtn");
  var sizeBtns = document.querySelectorAll("[data-size]");
  var tableRows = document.querySelectorAll("[data-row-size]");

  function ease(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function syncText() {
    var lot = ARCHIVE_LOTS[activeLot];
    byId("twPieceCode").textContent = "LOT " + lot.code + " / 04";
    byId("twHeroTitle").textContent = lot.name;
    byId("twSalePrice").textContent = lot.sale;
    byId("twOrigPrice").textContent = lot.orig;
    byId("twDiscTag").textContent = lot.disc;
    byId("twPieceDesc").textContent = lot.desc;
    byId("twTickerText").textContent = lot.ticker;
    byId("twSvgStatus").textContent = "LOT " + lot.code + " · " + lot.name.toUpperCase() + " · SIZE " + activeSize;
    byId("twFitSummary").textContent = "Size " + activeSize + " spec: " + SIZE_SPECS[activeSize];
    byId("twReserveSummary").textContent =
      "Queued enquiry: LOT " + lot.code + " " + lot.name + " · Size " + activeSize + " · Illustrative demo price " + lot.sale + ".";
  }

  function selectLot(idx, animate) {
    activeLot = (idx + ARCHIVE_LOTS.length) % ARCHIVE_LOTS.length;
    looks.forEach(function (g, i) {
      if (g) g.setAttribute("display", i === activeLot ? "inline" : "none");
    });
    syncText();

    if (ringRaf) cancelAnimationFrame(ringRaf);
    ringRaf = 0;

    if (!animate || paused) {
      ringOffset = 0;
      bandEl.setAttribute("transform", "translate(0, 0)");
      silEl.setAttribute("transform", "translate(290, 174) scale(1)");
      return;
    }

    var t0 = performance.now();
    function tick(now) {
      var p = Math.min(1, (now - t0) / 500);
      var e = ease(p);
      var swing = Math.sin(p * Math.PI) * 26;
      var sc = 0.92 + 0.08 * e;
      ringOffset = swing;
      bandEl.setAttribute("transform", "translate(" + swing.toFixed(1) + ", " + (-Math.abs(swing) * 0.25).toFixed(1) + ")");
      silEl.setAttribute("transform", "translate(290, 174) scale(" + sc.toFixed(3) + ")");
      if (p < 1 && !paused) {
        ringRaf = requestAnimationFrame(tick);
      } else {
        ringRaf = 0;
        ringOffset = 0;
        bandEl.setAttribute("transform", "translate(0, 0)");
        silEl.setAttribute("transform", "translate(290, 174) scale(1)");
      }
    }
    ringRaf = requestAnimationFrame(tick);
  }

  function selectSize(sz) {
    activeSize = sz;
    sizeBtns.forEach(function (b) {
      var on = b.getAttribute("data-size") === sz;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    tableRows.forEach(function (row) {
      row.classList.toggle("is-active", row.getAttribute("data-row-size") === sz);
    });
    syncText();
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
    if (paused && ringRaf) {
      cancelAnimationFrame(ringRaf);
      ringRaf = 0;
    }
  });

  byId("twNextLotBtn").addEventListener("click", function () { selectLot(activeLot + 1, true); });

  document.querySelectorAll("[data-lot]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      selectLot(Number(btn.getAttribute("data-lot") || "0"), true);
      byId("drop").scrollIntoView({ behavior: paused ? "auto" : "smooth", block: "start" });
    });
  });

  sizeBtns.forEach(function (btn) {
    btn.addEventListener("click", function () { selectSize(btn.getAttribute("data-size") || "M"); });
  });

  byId("twDownloadNoteBtn").addEventListener("click", function () {
    var lot = ARCHIVE_LOTS[activeLot];
    var txt = [
      "MARITIME DROP — LOCAL ARCHIVE ENQUIRY (DEMO)",
      "Item: LOT " + lot.code + " " + lot.name,
      "Size: " + activeSize + " (" + SIZE_SPECS[activeSize] + ")",
      "Demo archive price: " + lot.sale + " (was " + lot.orig + ")",
      "Contact: archive@tideweavegoods.example"
    ].join("\n");
    var url = URL.createObjectURL(new Blob([txt], { type: "text/plain;charset=utf-8" }));
    var a = document.createElement("a");
    a.href = url;
    a.download = "maritime-drop-lot-" + lot.code + "-" + activeSize.toLowerCase() + ".txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    byId("twStatusMsg").textContent = "Saved local enquiry: maritime-drop-lot-" + lot.code + "-" + activeSize.toLowerCase() + ".txt";
  });

  window.addEventListener("resize", syncMenu);
  syncMenu();

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("tw-inview");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".tw-cards li").forEach(function (el) { io.observe(el); });
  }

  // Brief finite entrance sweep on load (default ON per 05/10/2026 motion rule)
  selectLot(0, true);
})();
