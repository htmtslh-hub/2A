(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js-ready");

  function byId(id) {
    return document.getElementById(id);
  }

  var STATIONS = [
    { code: "01", city: "Reykjavik Harbour, IS", headline: "North Atlantic Squall Line", pressure: "1004 hPa · FALLING", tempC: 9, dewC: 4, wind: "24 kt", rain: "65%", windTag: "WNW 24 KT", pos: [175, 124], summary: "Steep barometric trough tracking east-northeast at 18 knots. Moderate coastal showers with clearing gusts expected after dusk." },
    { code: "02", city: "Bergen Fjord, NO", headline: "Marine Mist & Mild Swell", pressure: "1012 hPa · STEADY", tempC: 12, dewC: 9, wind: "14 kt", rain: "40%", windTag: "SW 14 KT", pos: [290, 138], summary: "Low stratus bank lifting along outer islands with light drizzle through midday and smooth inner-fjord visibility." },
    { code: "03", city: "Halifax Point, CA", headline: "High-Pressure Clear Ridge", pressure: "1021 hPa · RISING", tempC: 16, dewC: 7, wind: "11 kt", rain: "10%", windTag: "NW 11 KT", pos: [520, 112], summary: "Broad continental ridge holding crisp dry air over the coast with light offshore winds and wide sunset visibility." },
    { code: "04", city: "Ushuaia Channel, AR", headline: "Southern Brisk Channel Gale", pressure: "996 hPa · FALLING", tempC: 6, dewC: 1, wind: "31 kt", rain: "75%", windTag: "WSW 31 KT", pos: [405, 122], summary: "Rapid frontal passage bringing gusty cross-channel winds, brief sleet squalls and steep pressure recovery overnight." }
  ];

  var paused = false;
  var useF = false;
  var activeIdx = 0;
  var curX = 175;
  var curY = 124;
  var probeRaf = 0;

  var markerEl = byId("bbMarkerNode");
  var menuBtn = byId("bbMenuBtn");
  var navLinks = byId("bbNavLinks");
  var motionBtn = byId("motionToggleBtn");
  var unitBtn = byId("bbUnitBtn");
  var stBtns = document.querySelectorAll("[data-st]");

  function ease(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function fmtTemp(c) {
    if (!useF) return c + "° C";
    return Math.round((c * 9) / 5 + 32) + "° F";
  }

  function syncUnits() {
    document.querySelectorAll("[data-temp-c]").forEach(function (el) {
      var c = Number(el.getAttribute("data-temp-c") || "0");
      el.textContent = fmtTemp(c);
    });
    var st = STATIONS[activeIdx];
    byId("bbMainTemp").textContent = fmtTemp(st.tempC);
    byId("bbWindHum").textContent = "Wind " + st.wind + " · Rain " + st.rain + " · Dew " + fmtTemp(st.dewC);
    byId("bbBulletinSummary").textContent =
      "Active station: " + st.city + " · " + fmtTemp(st.tempC) + " · " + st.pressure + " · desk@barometerbay.example.";
  }

  function setMarker(x, y) {
    curX = x;
    curY = y;
    markerEl.setAttribute("transform", "translate(" + x.toFixed(1) + ", " + y.toFixed(1) + ")");
  }

  function selectStation(idx, animate) {
    activeIdx = (idx + STATIONS.length) % STATIONS.length;
    var st = STATIONS[activeIdx];
    byId("bbHeadline").textContent = st.headline;
    byId("bbSummary").textContent = st.summary;
    byId("bbPressureBadge").textContent = st.pressure;
    byId("bbActiveCity").textContent = st.city;
    byId("bbSvgReadout").textContent =
      "STATION " + st.code + " · " + st.city.toUpperCase() + " · " + st.pressure.split(" · ")[0] + " · WIND " + st.windTag;

    stBtns.forEach(function (b, i) {
      var on = i === activeIdx;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    syncUnits();

    if (probeRaf) cancelAnimationFrame(probeRaf);
    probeRaf = 0;

    if (!animate || paused) {
      setMarker(st.pos[0], st.pos[1]);
      return;
    }

    var x0 = curX;
    var y0 = curY;
    var dx = st.pos[0] - x0;
    var dy = st.pos[1] - y0;
    var t0 = performance.now();

    function tick(now) {
      var p = Math.min(1, (now - t0) / 480);
      var e = ease(p);
      var dip = Math.sin(p * Math.PI) * -18;
      setMarker(x0 + dx * e + (Math.abs(dx) < 1 ? Math.sin(p * Math.PI) * 18 : 0), y0 + dy * e + dip);
      if (p < 1 && !paused) {
        probeRaf = requestAnimationFrame(tick);
      } else {
        probeRaf = 0;
        setMarker(st.pos[0], st.pos[1]);
      }
    }
    probeRaf = requestAnimationFrame(tick);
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

  unitBtn.addEventListener("click", function () {
    useF = !useF;
    unitBtn.setAttribute("aria-pressed", String(useF));
    unitBtn.textContent = useF ? "Switch to °C" : "Switch to °F";
    syncUnits();
  });

  motionBtn.addEventListener("click", function () {
    paused = !paused;
    root.classList.toggle("motion-paused", paused);
    motionBtn.setAttribute("aria-pressed", String(paused));
    motionBtn.textContent = paused ? "Resume motion" : "Pause motion";
    if (paused && probeRaf) {
      cancelAnimationFrame(probeRaf);
      probeRaf = 0;
    }
  });

  byId("bbNextStationBtn").addEventListener("click", function () { selectStation(activeIdx + 1, true); });

  stBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      selectStation(Number(b.getAttribute("data-st") || "0"), true);
    });
  });

  byId("bbDownloadBtn").addEventListener("click", function () {
    var st = STATIONS[activeIdx];
    var txt = [
      "BAROMETER BAY — COASTAL OBSERVATORY LOG (DEMO)",
      "Station: " + st.code + " " + st.city,
      "Condition: " + st.headline + " | " + st.pressure,
      "Temp: " + fmtTemp(st.tempC) + " | Dew: " + fmtTemp(st.dewC) + " | Wind: " + st.wind + " | Rain: " + st.rain,
      "Contact: desk@barometerbay.example"
    ].join("\n");
    var url = URL.createObjectURL(new Blob([txt], { type: "text/plain;charset=utf-8" }));
    var a = document.createElement("a");
    a.href = url;
    a.download = "barometer-bay-station-" + st.code + ".txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    byId("bbStatusMsg").textContent = "Saved local station log: barometer-bay-station-" + st.code + ".txt";
  });

  window.addEventListener("resize", syncMenu);
  syncMenu();

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("bb-inview");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".bb-card").forEach(function (el) { io.observe(el); });
  }

  selectStation(0, true);
})();
