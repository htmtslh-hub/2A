(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js-ready");

  function byId(id) {
    return document.getElementById(id);
  }

  var ROUTES = [
    {
      code: "01",
      name: "Kyoto to Kanazawa Rail",
      meta: "225 KM · 2H 15M EXPRESS",
      pos: [110, 195],
      stops: [
        ["Station Departure", "Morning express out of Kyoto Station along Lake Biwa with tea-house stop near Omi-Hachiman."],
        ["Craft Quarter", "Walk Higashi Chaya wooden lanes at dawn before visiting small lacquer workshops and covered markets."],
        ["Coastal Loop", "Local commuter train up the Noto peninsula ridge for harbour seafood and cedar temple walks."],
        ["Garden & Print", "Slow afternoon through Kenrokuen paths, woodblock bookshops and quiet neighbourhood kissaten."],
        ["Return Express", "Late morning departure via Hokuriku valley stops with window seating on the mountain side."],
        ["Onsen Detour", "Optional overnight soak in Kaga hot-spring valleys with cedar bathhouses and kaiseki dinner."],
        ["Harbour Finale", "Final dawn coffee beside the fish market piers before heading south by limited express."]
      ]
    },
    {
      code: "02",
      name: "Bergen to Flam Fjord",
      meta: "168 KM · RAIL + ELECTRIC FERRY",
      pos: [280, 175],
      stops: [
        ["Bryggen Harbour", "Early walk along timber wharves and roastery cafés before boarding the mountain line east."],
        ["Myrdal Switchback", "Descend steep waterfall gorges aboard the Flam branch railway into Aurlandsfjord."],
        ["Fjord Ferry", "Silent electric catamaran crossing through narrow Nærøyfjord cliffs to Gudvangen pier."],
        ["Valley Trails", "Half-day ridge trail above Undredal village with goat-cheese tasting at the quay."],
        ["Return Over Voss", "Afternoon scenic climb back through birch highlands to Bergen terminal."],
        ["Island Roam", "Local commuter boat out to Fedje lighthouse trails and wind-sheltered bakeries."],
        ["Nordic Close", "Quiet morning at the maritime museum before an evening departure."]
      ]
    },
    {
      code: "03",
      name: "Lisbon to Porto Coast",
      meta: "314 KM · ATLANTIC INTERCITY",
      pos: [445, 122],
      stops: [
        ["Santa Apolonia", "Board the morning Alfa Pendular north along Tagus marshes toward Coimbra."],
        ["University Hill", "Explore stone stairways, baroque library halls and riverside fado taverns."],
        ["Aveiro Canals", "Pause at salt-pan boardwalks and tiled Art Nouveau warehouses along the lagoon."],
        ["Sao Bento Arrival", "Step off into azulejo tile halls and stroll downhill to Douro wine cellars."],
        ["Matosinhos Pier", "Coastal tram ride to Atlantic granite jetties and charcoal-grilled sardines."],
        ["Douro Branch", "Single-track valley train hugging terraced vineyards up to Pinhao station."],
        ["Coastal Return", "Leisurely afternoon ride back south watching Atlantic dunes at golden hour."]
      ]
    },
    {
      code: "04",
      name: "Zurich to Lugano Pass",
      meta: "208 KM · GOTTHARD PANORAMA",
      pos: [610, 125],
      stops: [
        ["Lake Lucerne Boat", "Paddle steamer across glassy alpine waters from Lucerne quay to Fluelen pier."],
        ["Spiral Tunnels", "Climb the historic Gotthard mountain route looping above granite churches and viaducts."],
        ["Bellinzona Castles", "Walk medieval stone ramparts dividing northern granite peaks from Ticino palms."],
        ["Lugano Promenade", "Evening gelato along lakeside colonnades and funicular ascent up Monte Bre."],
        ["Morcote Ferry", "Wooden arcade lanes and terraced botanical gardens clinging to Lake Lugano."],
        ["Val Verzasca", "PostBus excursion to emerald river boulders and stone arched footbridges."],
        ["Base Tunnel Home", "Swift smooth express return north through the alpine base corridor."]
      ]
    }
  ];

  var paused = false;
  var activeRoute = 0;
  var tripDays = 5;
  var curX = 110;
  var curY = 195;
  var dotRaf = 0;

  var dotEl = byId("wlTrainDot");
  var menuBtn = byId("wlMenuBtn");
  var menuList = byId("wlMenuList");
  var motionBtn = byId("motionToggleBtn");
  var routeBtns = document.querySelectorAll("[data-route]");
  var dayBtns = document.querySelectorAll("[data-days]");

  function ease(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function renderLedger() {
    var r = ROUTES[activeRoute];
    var list = byId("wlStopsList");
    var slice = r.stops.slice(0, tripDays);
    list.innerHTML = slice.map(function (st, i) {
      var d = String(i + 1).padStart(2, "0");
      return "<li class=\"wl-stop\"><strong>Day " + d + " · " + st[0] + "</strong><p>" + st[1] + "</p></li>";
    }).join("");
    byId("wlSvgStatus").textContent =
      "CORRIDOR " + r.code + " · " + r.name.toUpperCase() + " · " + tripDays + " DAYS · SCENIC PACE";
    byId("wlExportSummary").textContent =
      "Active corridor: " + r.code + " " + r.name + " · " + tripDays + " Days · desk@wayfarerledger.example.";
  }

  function setDot(x, y) {
    curX = x;
    curY = y;
    dotEl.setAttribute("transform", "translate(" + x.toFixed(1) + ", " + y.toFixed(1) + ")");
  }

  function selectRoute(idx, animate) {
    activeRoute = (idx + ROUTES.length) % ROUTES.length;
    var r = ROUTES[activeRoute];
    byId("wlRouteName").textContent = r.code + " · " + r.name;
    byId("wlRouteMeta").textContent = r.meta;
    routeBtns.forEach(function (b, i) {
      var on = i === activeRoute;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    renderLedger();

    if (dotRaf) cancelAnimationFrame(dotRaf);
    dotRaf = 0;

    if (!animate || paused) {
      setDot(r.pos[0], r.pos[1]);
      return;
    }

    var x0 = curX;
    var y0 = curY;
    var dx = r.pos[0] - x0;
    var dy = r.pos[1] - y0;
    var t0 = performance.now();

    function tick(now) {
      var p = Math.min(1, (now - t0) / 480);
      var e = ease(p);
      var arc = Math.sin(p * Math.PI) * -22;
      setDot(x0 + dx * e + (Math.abs(dx) < 1 ? Math.sin(p * Math.PI) * 18 : 0), y0 + dy * e + arc);
      if (p < 1 && !paused) {
        dotRaf = requestAnimationFrame(tick);
      } else {
        dotRaf = 0;
        setDot(r.pos[0], r.pos[1]);
      }
    }
    dotRaf = requestAnimationFrame(tick);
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
    if (paused && dotRaf) {
      cancelAnimationFrame(dotRaf);
      dotRaf = 0;
    }
  });

  byId("wlNextRouteBtn").addEventListener("click", function () { selectRoute(activeRoute + 1, true); });

  routeBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      selectRoute(Number(b.getAttribute("data-route") || "0"), true);
    });
  });

  dayBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      tripDays = Number(b.getAttribute("data-days") || "5");
      dayBtns.forEach(function (el) {
        var on = el === b;
        el.classList.toggle("is-active", on);
        el.setAttribute("aria-pressed", String(on));
      });
      renderLedger();
    });
  });

  byId("wlDownloadBtn").addEventListener("click", function () {
    var r = ROUTES[activeRoute];
    var note = (byId("wlPromptInput").value || "").trim();
    var lines = [
      "WAYFARER LEDGER — SLOW TRAVEL ITINERARY (DEMO)",
      "Corridor: " + r.code + " " + r.name + " (" + r.meta + ")",
      "Duration: " + tripDays + " days",
      "Custom prompt: " + (note || "(none)"),
      ""
    ];
    r.stops.slice(0, tripDays).forEach(function (st, i) {
      lines.push("Day 0" + (i + 1) + " - " + st[0] + ": " + st[1]);
    });
    lines.push("", "Contact: desk@wayfarerledger.example");
    var url = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" }));
    var a = document.createElement("a");
    a.href = url;
    a.download = "wayfarer-ledger-route-" + r.code + "-" + tripDays + "d.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    byId("wlStatusMsg").textContent = "Saved local route ledger: wayfarer-ledger-route-" + r.code + "-" + tripDays + "d.txt";
  });

  window.addEventListener("resize", syncMenu);
  syncMenu();

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("wl-inview");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".wl-panel").forEach(function (el) { io.observe(el); });
  }

  selectRoute(0, true);
})();
