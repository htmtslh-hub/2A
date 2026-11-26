(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js-ready");

  function byId(id) {
    return document.getElementById(id);
  }

  var STAGES = [
    { code: "01", name: "Role Scoping", meta: "TARGET 3 DAYS · RUBRIC LOCKED", x: 102, y: 170, desc: "Hiring manager and peer reviewer lock concrete 90-day outcomes and work-sample prompts before any role opens." },
    { code: "02", name: "Portfolio Triage", meta: "TARGET 5 DAYS · BLIND REVIEW", x: 264, y: 204, desc: "Two domain reviewers independently grade anonymised work samples against the shared four-criterion rubric." },
    { code: "03", name: "Structured Loop", meta: "TARGET 8 DAYS · PANEL CALIBRATED", x: 436, y: 134, desc: "Shortlisted candidates complete practical architecture and collaboration sessions with written evidence logs." },
    { code: "04", name: "Offer Calibration", meta: "TARGET 4 DAYS · BAND SIGN-OFF", x: 590, y: 156, desc: "Hiring lead confirms levelling, transparent equity band and onboarding mentor assignment before dispatch." }
  ];

  var paused = false;
  var activeStage = 0;
  var curX = 102;
  var curY = 170;
  var shuttleRaf = 0;

  var shuttleEl = byId("mtFlowShuttle");
  var menuBtn = byId("mtMenuBtn");
  var menuList = byId("mtMenuList");
  var motionBtn = byId("motionToggleBtn");
  var stageBtns = document.querySelectorAll("[data-stage]");
  var rolesSel = byId("mtRolesSelect");
  var trackSel = byId("mtTrackSelect");

  function ease(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function renderPlan() {
    var openRoles = Number(rolesSel.value || "2");
    var track = trackSel.value || "IC";
    var mult = track === "Staff" ? 1.35 : 1;
    var rows = [
      { stage: "01 · Role Scoping", hrs: Math.round(openRoles * 2 * mult), sla: track === "Staff" ? "4 days" : "3 days", art: "Written scorecard" },
      { stage: "02 · Portfolio Triage", hrs: Math.round(openRoles * 6 * mult), sla: track === "Staff" ? "6 days" : "5 days", art: "Blind rubric notes" },
      { stage: "03 · Structured Loop", hrs: Math.round(openRoles * 11 * mult), sla: track === "Staff" ? "10 days" : "8 days", art: "Panel consensus sheet" },
      { stage: "04 · Offer Calibration", hrs: Math.round(openRoles * 3 * mult), sla: track === "Staff" ? "5 days" : "4 days", art: "Compensation band sign-off" }
    ];
    var totalHrs = rows.reduce(function (acc, r) { return acc + r.hrs; }, 0);
    byId("mtTotalOutput").textContent = totalHrs + " hours";

    byId("mtTableBody").innerHTML = rows.map(function (r) {
      return "<tr><td>" + r.stage + "</td><td class=\"mt-num\">" + r.hrs + " h</td><td class=\"mt-num\">" + r.sla + "</td><td>" + r.art + "</td></tr>";
    }).join("");

    var st = STAGES[activeStage];
    var trackLabel = track === "Staff" ? "Staff / Lead" : "Mid / Senior IC";
    byId("mtBriefSummary").textContent =
      "Active stage: " + st.code + " " + st.name + " · " + openRoles + " Roles (" + trackLabel + ") · Estimated " + totalHrs + " reviewer hours.";

    var preview = {
      activeStage: st.code + " " + st.name,
      openRoles: openRoles,
      track: trackLabel,
      estimatedReviewerHours: totalHrs,
      contact: "advisory@meridiantalent.example"
    };
    byId("mtJsonPreview").textContent = JSON.stringify(preview, null, 2);
    return { openRoles: openRoles, trackLabel: trackLabel, totalHrs: totalHrs, rows: rows };
  }

  function setShuttle(x, y) {
    curX = x;
    curY = y;
    shuttleEl.setAttribute("transform", "translate(" + x.toFixed(1) + ", " + y.toFixed(1) + ")");
  }

  function selectStage(idx, animate) {
    activeStage = (idx + STAGES.length) % STAGES.length;
    var st = STAGES[activeStage];
    byId("mtStageTitle").textContent = st.code + " · " + st.name;
    byId("mtStageMeta").textContent = st.meta;
    byId("mtStageDesc").textContent = st.desc;
    byId("mtSvgCaption").textContent = "STAGE " + st.code + " · " + st.name.toUpperCase() + " · " + st.meta;
    stageBtns.forEach(function (b, i) {
      var on = i === activeStage;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    renderPlan();

    if (shuttleRaf) cancelAnimationFrame(shuttleRaf);
    shuttleRaf = 0;

    if (!animate || paused) {
      setShuttle(st.x, st.y);
      return;
    }

    var x0 = curX;
    var y0 = curY;
    var dx = st.x - x0;
    var dy = st.y - y0;
    var t0 = performance.now();

    function tick(now) {
      var p = Math.min(1, (now - t0) / 480);
      var e = ease(p);
      var arc = Math.sin(p * Math.PI) * -22;
      setShuttle(x0 + dx * e + (Math.abs(dx) < 1 ? Math.sin(p * Math.PI) * 16 : 0), y0 + dy * e + arc);
      if (p < 1 && !paused) {
        shuttleRaf = requestAnimationFrame(tick);
      } else {
        shuttleRaf = 0;
        setShuttle(st.x, st.y);
      }
    }
    shuttleRaf = requestAnimationFrame(tick);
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
    if (ev.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") closeMenu(true);
  });

  motionBtn.addEventListener("click", function () {
    paused = !paused;
    root.classList.toggle("motion-paused", paused);
    motionBtn.setAttribute("aria-pressed", String(paused));
    motionBtn.textContent = paused ? "Resume motion" : "Pause motion";
    if (paused && shuttleRaf) {
      cancelAnimationFrame(shuttleRaf);
      shuttleRaf = 0;
    }
  });

  byId("mtNextStageBtn").addEventListener("click", function () { selectStage(activeStage + 1, true); });

  stageBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      selectStage(Number(b.getAttribute("data-stage") || "0"), true);
    });
  });

  rolesSel.addEventListener("change", renderPlan);
  trackSel.addEventListener("change", renderPlan);

  byId("mtDownloadBtn").addEventListener("click", function () {
    var st = STAGES[activeStage];
    var plan = renderPlan();
    var payload = {
      template: "Meridian Talent (Demo)",
      activeStage: st.code + " " + st.name,
      openRoles: plan.openRoles,
      track: plan.trackLabel,
      estimatedReviewerHours: plan.totalHrs,
      stages: plan.rows,
      contact: "advisory@meridiantalent.example"
    };
    var url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" }));
    var a = document.createElement("a");
    a.href = url;
    a.download = "meridian-hiring-brief-" + plan.openRoles + "-roles.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    byId("mtStatusMsg").textContent = "Saved local hiring brief: meridian-hiring-brief-" + plan.openRoles + "-roles.json";
  });

  window.addEventListener("resize", syncMenu);
  syncMenu();

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("mt-inview");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".mt-reveal").forEach(function (el) { io.observe(el); });
  }

  selectStage(0, true);
})();
