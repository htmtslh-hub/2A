(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js-ready");

  function byId(id) {
    return document.getElementById(id);
  }

  var SPRINTS = [
    { code: "01", name: "Brand Systems", deg: -60, weeks: "2 WEEKS", note: "visual direction, type scale and surface contrast checks." },
    { code: "02", name: "Design Tokens", deg: -20, weeks: "2 WEEKS", note: "three-layer CSS variable architecture and accessible focus rings." },
    { code: "03", name: "Choreographed Motion", deg: 20, weeks: "1 WEEK", note: "finite requestAnimationFrame prototypes and manual pause controls." },
    { code: "04", name: "Launch Engineering", deg: 60, weeks: "1 WEEK", note: "four-viewport browser QA and offline-ready delivery kit." }
  ];

  var state = { sprint: 0, paused: false, curDeg: -60, rafId: 0, weeks: 3.0, fee: 9600 };

  var arm = byId("dlCompassArm");
  var menuBtn = byId("dlMenuBtn");
  var navList = byId("dlNavList");
  var motionBtn = byId("motionToggleBtn");
  var sprintBtns = document.querySelectorAll("[data-sprint]");
  var cards = document.querySelectorAll("[data-scard]");
  var form = byId("dlScopeForm");

  function ease(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function setArm(deg) {
    state.curDeg = deg;
    arm.setAttribute("transform", "translate(300, 250) rotate(" + deg.toFixed(1) + ")");
  }

  function syncScope() {
    var checkedRadio = form.querySelector("input[name='cadence']:checked");
    var base = checkedRadio ? Number(checkedRadio.value) : 2;
    var extra = 0;
    if (byId("dlOptTokens").checked) extra += 1;
    if (byId("dlOptMotion").checked) extra += 1;
    if (byId("dlOptDocs").checked) extra += 0.5;

    state.weeks = base + extra;
    state.fee = Math.round(state.weeks * 3200);
    var load = Math.min(96, Math.round((state.weeks / 8.5) * 100));

    byId("dlWeeksOut").textContent = state.weeks.toFixed(1) + " weeks";
    byId("dlFeeOut").textContent = "$" + state.fee.toLocaleString("en-US");
    var m = byId("dlCapMeter");
    m.value = load;
    m.textContent = load + "%";

    var sp = SPRINTS[state.sprint];
    byId("dlBriefSummary").textContent =
      "Sprint " + sp.code + " " + sp.name + " · " + state.weeks.toFixed(1) + " weeks · $" +
      state.fee.toLocaleString("en-US") + " demo estimate · hello@draftlineatelier.example.";
  }

  function selectSprint(idx, animate) {
    state.sprint = (idx + SPRINTS.length) % SPRINTS.length;
    var sp = SPRINTS[state.sprint];
    sprintBtns.forEach(function (b, i) {
      var on = i === state.sprint;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    cards.forEach(function (c, i) { c.classList.toggle("is-active", i === state.sprint); });
    byId("dlSvgReadout").textContent =
      "SPRINT " + sp.code + " · " + sp.name.toUpperCase() + " · ARC " + sp.deg + "° · " + sp.weeks;
    byId("dlSprintNote").textContent = "Active phase: " + sp.code + " " + sp.name + " — " + sp.note;
    syncScope();

    if (state.rafId) cancelAnimationFrame(state.rafId);
    state.rafId = 0;

    if (!animate || state.paused) {
      setArm(sp.deg);
      return;
    }

    var d0 = state.curDeg;
    var dd = sp.deg - d0;
    var t0 = performance.now();
    function tick(now) {
      var p = Math.min(1, (now - t0) / 450);
      var k = ease(p);
      setArm(d0 + dd * k + (Math.abs(dd) < 1 ? Math.sin(p * Math.PI) * 12 : 0));
      if (p < 1 && !state.paused) {
        state.rafId = requestAnimationFrame(tick);
      } else {
        state.rafId = 0;
        setArm(sp.deg);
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
      setArm(SPRINTS[state.sprint].deg);
    }
  });

  byId("dlNextBtn").addEventListener("click", function () { selectSprint(state.sprint + 1, true); });
  sprintBtns.forEach(function (b) {
    b.addEventListener("click", function () { selectSprint(Number(b.getAttribute("data-sprint") || "0"), true); });
  });
  form.addEventListener("change", syncScope);

  byId("dlDownloadBtn").addEventListener("click", function () {
    var sp = SPRINTS[state.sprint];
    var payload = {
      studio: "Draftline Atelier (Demo)",
      activeSprint: sp.code + " " + sp.name,
      estimatedWeeks: state.weeks,
      indicativeUsd: state.fee,
      contact: "hello@draftlineatelier.example"
    };
    var fname = "draftline-sprint-" + sp.code + ".json";
    var url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" }));
    var a = document.createElement("a");
    a.href = url;
    a.download = fname;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    byId("dlStatus").textContent = "Saved local sprint brief: " + fname;
  });

  window.addEventListener("resize", syncMenu);
  syncMenu();

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("dl-inview");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".dl-reveal").forEach(function (el) { io.observe(el); });
  }

  selectSprint(0, true);
})();
