(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js-ready");

  function byId(id) {
    return document.getElementById(id);
  }

  var STAGES = [
    {
      code: "01",
      name: "Webhook Ingest",
      meta: "P99: 14 MS · RETRIES: 3",
      foot: "PIPELINE NODE 01 · HMAC SIGNATURE VERIFIED · P99 14 MS",
      x: 96,
      yaml: "stage: ingest_webhook\nauth: hmac-sha256\nidempotency_key: header.x-event-id\ntimeout_ms: 800\nretry_policy: exponential_3x"
    },
    {
      code: "02",
      name: "Schema Validate",
      meta: "P99: 6 MS · STRICT JSON",
      foot: "PIPELINE NODE 02 · TYPED SCHEMA GUARD · P99 6 MS",
      x: 245,
      yaml: "stage: schema_validate\ncontract: billing.invoice.v3\nunknown_fields: reject\nredact_keys:\n  - customer.tax_id\n  - auth.token"
    },
    {
      code: "03",
      name: "Policy Route",
      meta: "P99: 11 MS · 4 QUEUES",
      foot: "PIPELINE NODE 03 · DETERMINISTIC QUEUE ROUTER · P99 11 MS",
      x: 394,
      yaml: "stage: policy_route\nrules:\n  - when: amount_cents >= 50000\n    queue: finance_priority\n  - default: standard_dispatch\nmax_concurrency: 12"
    },
    {
      code: "04",
      name: "Audit Archive",
      meta: "P99: 19 MS · IMMUTABLE",
      foot: "PIPELINE NODE 04 · SHA-256 APPEND LOG · P99 19 MS",
      x: 584,
      yaml: "stage: audit_archive\nstorage: append_only_ledger\nhash_chain: sha256\nretention_days: 30\nreplay_cli: enabled"
    }
  ];

  var PLANS = {
    monthly: { starter: "$49 / mo", scale: "$189 / mo", dedicated: "$640 / mo", label: "Monthly billing" },
    annual: { starter: "$39 / mo", scale: "$151 / mo", dedicated: "$512 / mo", label: "Annual billing (-20%)" }
  };

  var state = { stage: 0, bill: "monthly", paused: false, curX: 96, rafId: 0 };

  var tokenEl = byId("rfTokenNode");
  var menuBtn = byId("rfMenuBtn");
  var navList = byId("rfNavList");
  var motionBtn = byId("motionToggleBtn");
  var stageBtns = document.querySelectorAll("[data-stage]");
  var billBtns = document.querySelectorAll("[data-bill]");
  var priceEls = document.querySelectorAll("[data-plan]");

  function ease(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function setToken(x) {
    state.curX = x;
    tokenEl.setAttribute("transform", "translate(" + x.toFixed(1) + ", 122)");
  }

  function syncText() {
    var s = STAGES[state.stage];
    var p = PLANS[state.bill];
    byId("rfStageTitle").textContent = "Stage " + s.code + " · " + s.name;
    byId("rfStageLatency").textContent = s.meta;
    byId("rfSvgFoot").textContent = s.foot;
    byId("rfYamlPre").textContent = "# Relayforge Ops — Declarative Pipeline (Demo)\n" + s.yaml + "\n# Contact: ops@relayforgeops.example";
    priceEls.forEach(function (el) {
      var key = el.getAttribute("data-plan");
      if (key && p[key]) el.textContent = p[key];
    });
    byId("rfSummaryOut").textContent =
      "Stage " + s.code + " " + s.name + " · " + p.label + " · ops@relayforgeops.example.";
  }

  function selectStage(idx, animate) {
    state.stage = (idx + STAGES.length) % STAGES.length;
    var s = STAGES[state.stage];
    stageBtns.forEach(function (b, i) {
      var on = i === state.stage;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    syncText();

    if (state.rafId) cancelAnimationFrame(state.rafId);
    state.rafId = 0;

    if (!animate || state.paused) {
      setToken(s.x);
      return;
    }

    var x0 = state.curX;
    var dx = s.x - x0;
    var t0 = performance.now();
    function tick(now) {
      var p = Math.min(1, (now - t0) / 440);
      var k = ease(p);
      setToken(x0 + dx * k + (Math.abs(dx) < 1 ? Math.sin(p * Math.PI) * 12 : 0));
      if (p < 1 && !state.paused) {
        state.rafId = requestAnimationFrame(tick);
      } else {
        state.rafId = 0;
        setToken(s.x);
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
      setToken(STAGES[state.stage].x);
    }
  });

  byId("rfNextBtn").addEventListener("click", function () { selectStage(state.stage + 1, true); });
  stageBtns.forEach(function (b) {
    b.addEventListener("click", function () { selectStage(Number(b.getAttribute("data-stage") || "0"), true); });
  });
  billBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      var k = b.getAttribute("data-bill") || "monthly";
      if (!PLANS[k]) return;
      state.bill = k;
      billBtns.forEach(function (el) {
        var on = el === b;
        el.classList.toggle("is-active", on);
        el.setAttribute("aria-pressed", String(on));
      });
      syncText();
    });
  });

  byId("rfDownloadBtn").addEventListener("click", function () {
    var s = STAGES[state.stage];
    var fname = "relayforge-stage-" + s.code + ".yaml.txt";
    var url = URL.createObjectURL(new Blob([byId("rfYamlPre").textContent], { type: "text/plain;charset=utf-8" }));
    var a = document.createElement("a");
    a.href = url;
    a.download = fname;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    byId("rfStatus").textContent = "Saved local pipeline manifest: " + fname;
  });

  window.addEventListener("resize", syncMenu);
  syncMenu();

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("rf-inview");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".rf-reveal").forEach(function (el) { io.observe(el); });
  }

  selectStage(0, true);
})();
