(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js-ready");

  function byId(id) {
    return document.getElementById(id);
  }

  var YEAR_CHAPTERS = [
    { code: "01", month: "JAN", title: "Ceramic Echo", place: "Gallery North · Sound & Kiln", essay: "Opening winter showcase pairing stoneware acoustic vessels with field tapes from coastal kilns." },
    { code: "02", month: "MAR", title: "Brass & Reed", place: "Hall B · Chamber Series", essay: "Three evenings of unamplified brass and harmonium pieces composed for vaulted timber acoustics." },
    { code: "03", month: "MAY", title: "Paper Bridges", place: "Print Annex · Fold Archive", essay: "Concertina bindings, architectural cut-outs and hand-beaten kozo sheets tested for tensile strength." },
    { code: "04", month: "JUL", title: "Salt Light", place: "Courtyard · 16mm Screenings", essay: "Midsummer optical prints shot along tidal flats and projected onto raw limewash courtyard walls." },
    { code: "05", month: "SEP", title: "Loom Studies", place: "Weave Room · Textile Index", essay: "Double-cloth colour studies and original punch-card drafts gathered from four regional mills." },
    { code: "06", month: "NOV", title: "Winter Folio", place: "Reading Room · Annual Monograph", essay: "Closing edition indexing all six exhibitions, twelve essays and full archival photographic plates." }
  ];

  var paused = false;
  var activeIdx = 0;
  var stripRaf = 0;
  var curTrackX = 260;
  var curNeedleX = 60;
  var savedSet = { 0: true, 1: true };

  var trackEl = byId("atStripTrack");
  var needleEl = byId("atRulerNeedle");
  var rangeEl = byId("atRange");
  var menuBtn = byId("atMenuBtn");
  var navMenu = byId("atNavMenu");
  var motionBtn = byId("motionToggleBtn");
  var saveBtns = document.querySelectorAll("[data-save-ch]");

  function ease(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function applyPositions(tx, nx) {
    trackEl.setAttribute("transform", "translate(" + tx.toFixed(1) + ", 0)");
    needleEl.setAttribute("transform", "translate(" + nx.toFixed(1) + ", 254)");
  }

  function syncBookmarks() {
    var list = [];
    YEAR_CHAPTERS.forEach(function (ch, i) {
      if (savedSet[i]) list.push(ch.code + " " + ch.title);
    });
    byId("atBookmarkSummary").textContent = list.length
      ? "Bookmarked chapters (" + list.length + "): " + list.join(", ") + "."
      : "No chapters bookmarked yet — toggle any chapter card above to include it.";
  }

  function selectChapter(idx, animate) {
    var len = YEAR_CHAPTERS.length;
    activeIdx = ((idx % len) + len) % len;
    var ch = YEAR_CHAPTERS[activeIdx];

    byId("atActiveTitle").textContent = ch.code + " · " + ch.month + " — " + ch.title;
    byId("atActivePlace").textContent = ch.place;
    byId("atEssayText").textContent = ch.essay;
    byId("atMonthReadout").textContent = "Chapter " + (activeIdx + 1) + " / " + len;
    if (rangeEl) rangeEl.value = String(activeIdx);

    var targetTrackX = 260 - activeIdx * 206;
    var targetNeedleX = 60 + activeIdx * 120;

    if (stripRaf) cancelAnimationFrame(stripRaf);
    stripRaf = 0;

    if (!animate || paused) {
      curTrackX = targetTrackX;
      curNeedleX = targetNeedleX;
      applyPositions(curTrackX, curNeedleX);
      return;
    }

    var sTx = curTrackX;
    var sNx = curNeedleX;
    var t0 = performance.now();
    function tick(now) {
      var p = Math.min(1, (now - t0) / 480);
      var e = ease(p);
      curTrackX = sTx + (targetTrackX - sTx) * e;
      curNeedleX = sNx + (targetNeedleX - sNx) * e;
      applyPositions(curTrackX, curNeedleX);
      if (p < 1 && !paused) {
        stripRaf = requestAnimationFrame(tick);
      } else {
        stripRaf = 0;
        curTrackX = targetTrackX;
        curNeedleX = targetNeedleX;
        applyPositions(curTrackX, curNeedleX);
      }
    }
    stripRaf = requestAnimationFrame(tick);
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
    if (paused && stripRaf) {
      cancelAnimationFrame(stripRaf);
      stripRaf = 0;
    }
  });

  byId("atNextChBtn").addEventListener("click", function () {
    selectChapter(activeIdx + 1, true);
  });

  if (rangeEl) {
    rangeEl.addEventListener("input", function () {
      selectChapter(Number(rangeEl.value || "0"), true);
    });
  }

  document.querySelectorAll("[data-ch]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      selectChapter(Number(btn.getAttribute("data-ch") || "0"), true);
      byId("recap").scrollIntoView({ behavior: paused ? "auto" : "smooth", block: "start" });
    });
  });

  saveBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var idx = Number(btn.getAttribute("data-save-ch") || "0");
      var next = !savedSet[idx];
      if (next) savedSet[idx] = true;
      else delete savedSet[idx];
      btn.classList.toggle("is-saved", next);
      btn.setAttribute("aria-pressed", String(next));
      btn.textContent = next ? "Bookmarked" : "Bookmark";
      syncBookmarks();
    });
  });

  byId("atExportTxtBtn").addEventListener("click", function () {
    var lines = ["ALMANAC TWELVE — CURATED READING LIST (DEMO)", ""];
    YEAR_CHAPTERS.forEach(function (ch, i) {
      if (savedSet[i]) lines.push(ch.code + " · " + ch.month + " — " + ch.title + " (" + ch.place + ")");
    });
    if (lines.length === 2) lines.push("No chapters selected.");
    lines.push("", "Enquiries: editor@almanactwelve.example");
    var url = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" }));
    var a = document.createElement("a");
    a.href = url;
    a.download = "almanac-twelve-reading-list.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    byId("atStatusMsg").textContent = "Saved local reading list: almanac-twelve-reading-list.txt";
  });

  window.addEventListener("resize", syncMenu);
  syncMenu();
  syncBookmarks();

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("at-inview");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".at-stat").forEach(function (el) { io.observe(el); });
  }

  // Brief finite entrance glide on load (default ON per 05/10/2026 motion rule)
  curTrackX = 324;
  curNeedleX = 32;
  applyPositions(curTrackX, curNeedleX);
  selectChapter(0, true);
})();
