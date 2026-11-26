(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js-ready");

  function byId(id) {
    return document.getElementById(id);
  }

  var SLIDES = [
    { num: "01", tag: "Opening Thesis", kicker: "Slide 01 · Narrative Hook", title: "The Narrative Your Brand Deserves.", body: "Structure board decks and founder pitches around one calm argument per frame, paired with crisp editorial typography and offline browser playback.", cue: "Pause two seconds after revealing the headline so the room reads the thesis before you speak the opening line.", timing: "Target 45 seconds", pos: [130, 142] },
    { num: "02", tag: "Market Friction", kicker: "Slide 02 · Problem Framing", title: "Static Slides Hide Real Product Craft.", body: "Generic slide templates flatten pacing and force complex product narratives into dense bullet lists that audiences stop reading after slide three.", cue: "Point to one real friction metric from your customer interviews before advancing.", timing: "Target 60 seconds", pos: [215, 118] },
    { num: "03", tag: "Product Proof", kicker: "Slide 03 · Interactive Proof", title: "Show Live Systems Directly Inside the Deck.", body: "Demonstrate diagrams, calculators and clean interaction loops inside a portable browser bundle that runs identically on any projector.", cue: "Walk through one concrete before-and-after milestone rather than listing ten features.", timing: "Target 90 seconds", pos: [305, 162] },
    { num: "04", tag: "Rollout Cadence", kicker: "Slide 04 · Execution Plan", title: "Four-Quarter Delivery Without Scope Creep.", body: "Anchor investor and client expectations on verifiable quarterly milestones with explicit owners, QA checkpoints and documentation sign-off.", cue: "Clarify which quarter unlocks the first paid pilot cohort.", timing: "Target 60 seconds", pos: [388, 128] },
    { num: "05", tag: "Partner Ask", kicker: "Slide 05 · Closing Call", title: "Leave Every Meeting With a Concrete Next Step.", body: "Close with one decision request, direct email desk and a downloadable Markdown summary that attendees can forward immediately.", cue: "Stop speaking after the closing ask and give the table space to respond.", timing: "Target 45 seconds", pos: [446, 108] }
  ];

  var paused = false;
  var activeSlide = 0;
  var curX = 130;
  var curY = 142;
  var beaconRaf = 0;

  var beaconEl = byId("fdSlideBeacon");
  var menuBtn = byId("fdMenuBtn");
  var menuList = byId("fdMenuList");
  var motionBtn = byId("motionToggleBtn");
  var thumbBtns = document.querySelectorAll("[data-slide]");

  function ease(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function setBeacon(x, y) {
    curX = x;
    curY = y;
    beaconEl.setAttribute("transform", "translate(" + x.toFixed(1) + ", " + y.toFixed(1) + ")");
  }

  function selectSlide(idx, animate) {
    activeSlide = (idx + SLIDES.length) % SLIDES.length;
    var sl = SLIDES[activeSlide];
    byId("fdSlideCounter").textContent = sl.num + " / 05 · " + sl.tag;
    byId("fdSlideKicker").textContent = sl.kicker;
    byId("fdSlideTitle").textContent = sl.title;
    byId("fdSlideBody").textContent = sl.body;
    byId("fdCueQuote").textContent = "“" + sl.cue + "”";
    byId("fdCueMeta").textContent = "— Presenter Timing Cue · Slide " + sl.num + " (" + sl.timing + ")";
    byId("fdDeckProgress").value = activeSlide + 1;
    byId("fdDeckProgress").textContent = (activeSlide + 1) + " of 5";
    byId("fdSvgCaption").textContent = "SLIDE " + sl.num + " / 05 · " + sl.tag.toUpperCase() + " · ARROW KEYS SUPPORTED";

    thumbBtns.forEach(function (b, i) {
      var on = i === activeSlide;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });

    if (beaconRaf) cancelAnimationFrame(beaconRaf);
    beaconRaf = 0;

    if (!animate || paused) {
      setBeacon(sl.pos[0], sl.pos[1]);
      return;
    }

    var x0 = curX;
    var y0 = curY;
    var dx = sl.pos[0] - x0;
    var dy = sl.pos[1] - y0;
    var t0 = performance.now();

    function tick(now) {
      var p = Math.min(1, (now - t0) / 480);
      var e = ease(p);
      var lift = Math.sin(p * Math.PI) * -16;
      setBeacon(x0 + dx * e + (Math.abs(dx) < 1 ? Math.sin(p * Math.PI) * 18 : 0), y0 + dy * e + lift);
      if (p < 1 && !paused) {
        beaconRaf = requestAnimationFrame(tick);
      } else {
        beaconRaf = 0;
        setBeacon(sl.pos[0], sl.pos[1]);
      }
    }
    beaconRaf = requestAnimationFrame(tick);
  }

  function syncMenu() {
    if (window.innerWidth > 820) {
      menuList.classList.remove("is-closed");
      menuBtn.setAttribute("aria-expanded", "false");
    } else if (menuBtn.getAttribute("aria-expanded") !== "true") {
      menuList.classList.add("is-closed");
    }
  }

  function closeMenu(refocus) {
    if (window.innerWidth <= 820) {
      menuList.classList.add("is-closed");
      menuBtn.setAttribute("aria-expanded", "false");
      if (refocus) menuBtn.focus();
    }
  }

  menuBtn.addEventListener("click", function () {
    var open = menuBtn.getAttribute("aria-expanded") === "true";
    menuBtn.setAttribute("aria-expanded", String(!open));
    menuList.classList.toggle("is-closed", open);
  });

  menuList.addEventListener("click", function (ev) {
    if (ev.target && ev.target.tagName === "A") closeMenu(false);
  });

  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") {
      closeMenu(true);
      return;
    }
    var tag = document.activeElement ? document.activeElement.tagName : "";
    if (tag === "TEXTAREA" || tag === "INPUT") return;
    if (ev.key === "ArrowRight") selectSlide(activeSlide + 1, true);
    if (ev.key === "ArrowLeft") selectSlide(activeSlide - 1, true);
  });

  motionBtn.addEventListener("click", function () {
    paused = !paused;
    root.classList.toggle("motion-paused", paused);
    motionBtn.setAttribute("aria-pressed", String(paused));
    motionBtn.textContent = paused ? "Resume motion" : "Pause motion";
    if (paused && beaconRaf) {
      cancelAnimationFrame(beaconRaf);
      beaconRaf = 0;
    }
  });

  byId("fdNextBtn").addEventListener("click", function () { selectSlide(activeSlide + 1, true); });
  byId("fdPrevBtn").addEventListener("click", function () { selectSlide(activeSlide - 1, true); });

  thumbBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      selectSlide(Number(b.getAttribute("data-slide") || "0"), true);
    });
  });

  byId("fdDownloadBtn").addEventListener("click", function () {
    var sl = SLIDES[activeSlide];
    var customNote = (byId("fdNoteInput").value || "").trim();
    var md = [
      "# Foliodeck Stage — Presenter Script (Demo)",
      "",
      "## Active Slide " + sl.num + " / 05: " + sl.tag,
      "- Headline: " + sl.title,
      "- Timing: " + sl.timing,
      "- Cue: " + sl.cue,
      "- Custom note: " + (customNote || "(none)"),
      "",
      "Contact: studio@foliodeckstage.example"
    ].join("\n");
    var url = URL.createObjectURL(new Blob([md], { type: "text/markdown;charset=utf-8" }));
    var a = document.createElement("a");
    a.href = url;
    a.download = "foliodeck-slide-" + sl.num + "-script.md";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    byId("fdStatusMsg").textContent = "Saved local presenter script: foliodeck-slide-" + sl.num + "-script.md";
  });

  window.addEventListener("resize", syncMenu);
  syncMenu();

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("fd-inview");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".fd-reveal").forEach(function (el) { io.observe(el); });
  }

  selectSlide(0, true);
})();
