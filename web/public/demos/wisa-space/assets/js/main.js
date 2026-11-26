"use strict";
document.documentElement.classList.add("js");
document.addEventListener("DOMContentLoaded", () => {
  const $ = (s) => document.querySelector(s),
    nav = $("#navigation"),
    menu = $(".nav-toggle"),
    motion = $("#motionToggleBtn");
  menu.hidden = false;
  motion.hidden = false;
  const close = () => {
    nav.classList.remove("is-open");
    menu.setAttribute("aria-expanded", "false");
  };
  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") !== "true";
    nav.classList.toggle("is-open", open);
    menu.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
      close();
      menu.focus();
    }
  });
  matchMedia("(min-width:951px)").addEventListener("change", close);
  const finishes = {
      ash: { name: "Warm ash", token: "--finish-ash" },
      clay: { name: "Clay", token: "--finish-clay" },
      charcoal: { name: "Charcoal", token: "--finish-charcoal" },
    },
    bays = [...document.querySelectorAll("[data-bay]")],
    height = $("#height"),
    finish = $("#finish"),
    svg = $("#shelf-svg"),
    exportButton = $("#export-shelf"),
    feedback = $("#config-feedback"),
    ns = "http://www.w3.org/2000/svg";
  let model = null,
    raf = 0,
    paused = false,
    visible = svg.getBoundingClientRect().bottom > 0 &&
      svg.getBoundingClientRect().top < innerHeight;
  const element = (name, attrs) => {
    const el = document.createElementNS(ns, name);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
    return el;
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    svg.style.opacity = "1";
    svg.style.transform = "none";
  };
  function animate() {
    stop();
    if (paused || document.hidden || !visible) return;
    const start = performance.now();
    function frame(t) {
      const p = Math.min(1, (t - start) / 320),
        q = 1 - Math.pow(1 - p, 3);
      svg.style.opacity = String(0.5 + 0.5 * q);
      svg.style.transform = `translateY(${(1 - q) * 8}px)`;
      if (p < 1) raf = requestAnimationFrame(frame);
      else stop();
    }
    raf = requestAnimationFrame(frame);
  }
  function update() {
    stop();
    model = null;
    exportButton.disabled = true;
    const widths = bays.map((b) => Number(b.value)),
      h = Number(height.value),
      f = Object.hasOwn(finishes, finish.value) ? finishes[finish.value] : null,
      checks = bays.map((el, i) => [el, [600, 900].includes(widths[i])]);
    checks.push([height, [1200, 1800].includes(h)], [finish, !!f]);
    checks.forEach(([el, valid]) =>
      el.setAttribute("aria-invalid", String(!valid)),
    );
    if (checks.some(([, valid]) => !valid)) {
      svg.replaceChildren();
      svg.setAttribute(
        "aria-label",
        "No current shelf: choose valid dimensions and finish",
      );
      $("#overall-width").textContent = "—";
      $("#overall-height").textContent = "—";
      $("#shelf-caption").textContent =
        "No current drawing until every choice is valid.";
      feedback.textContent =
        "Choose one of the listed widths, heights and finishes.";
      return;
    }
    const w = widths.reduce((a, b) => a + b, 0) + 120,
      rows = h === 1200 ? 2 : 3,
      frameHeight = h - 100,
      fill = "var(" + f.token + ")";
    svg.setAttribute("viewBox", `-20 -20 ${w + 40} ${h + 40}`);
    svg.replaceChildren();
    const rect = (x, y, width, tall, colour) =>
      element("rect", {
        x,
        y,
        width,
        height: tall,
        fill: colour,
        stroke: "var(--frame-outline)",
        "stroke-width": 2,
        "vector-effect": "non-scaling-stroke",
      });
    for (let row = 0; row <= rows; row++)
      svg.append(rect(0, (row * (frameHeight - 30)) / rows, w, 30, fill));
    let x = 0;
    for (let i = 0; i < 4; i++) {
      svg.append(
        rect(x, 0, 30, frameHeight, fill),
        rect(x, frameHeight, 30, 100, "var(--frame-outline)"),
      );
      if (i < 3) x += 30 + widths[i];
    }
    const description =
      f.name +
      ". Clear bays " +
      widths.join(" / ") +
      " mm; " +
      rows * 3 +
      " compartments.";
    svg.setAttribute(
      "aria-label",
      "Illustrative WISA front view: " +
        w +
        "mm wide, " +
        h +
        "mm high, " +
        description,
    );
    $("#overall-width").textContent = w.toLocaleString("en-US");
    $("#overall-height").textContent = h.toLocaleString("en-US");
    $("#shelf-caption").textContent = description;
    feedback.textContent =
      "Current study: " +
      w +
      " × " +
      h +
      " × 350 mm. A proportional front view, not a construction drawing.";
    model = { w, h, rows, widths, finish: f.name };
    exportButton.disabled = false;
    animate();
  }
  $("#shelf-fields").addEventListener("change", update);
  $("#reset-shelf").addEventListener("click", () => {
    bays.forEach((b) => {
      b.value = "600";
    });
    height.value = "1200";
    finish.value = "ash";
    update();
  });
  exportButton.addEventListener("click", () => {
    if (!model) return;
    const m = model,
      copy = svg.cloneNode(true),
      tokens = getComputedStyle(document.documentElement),
      colour = (k) => tokens.getPropertyValue(k).trim(),
      viewW = m.w + 40,
      viewH = m.h + 340;
    copy.removeAttribute("id");
    copy.removeAttribute("style");
    copy.setAttribute("xmlns", ns);
    copy.setAttribute("viewBox", `-20 -100 ${viewW} ${viewH}`);
    copy.setAttribute("width", "1000");
    copy.setAttribute("height", String(Math.round((1000 * viewH) / viewW)));
    copy.querySelectorAll("[fill],[stroke]").forEach((el) => {
      for (const attr of ["fill", "stroke"]) {
        const value = el.getAttribute(attr),
          match = value?.match(/^var\((--[a-z-]+)\)$/);
        if (match) el.setAttribute(attr, colour(match[1]));
      }
    });
    const title = element("title", {});
    title.textContent = "WISA shelf study: " + m.w + " × " + m.h + " × 350 mm";
    const desc = element("desc", {});
    desc.textContent =
      m.finish +
      "; clear bays " +
      m.widths.join(" / ") +
      " mm; " +
      m.rows * 3 +
      " compartments. Illustrative front projection. Not a construction or load-rating drawing.";
    copy.prepend(
      title,
      desc,
      element("rect", {
        x: -20,
        y: -100,
        width: viewW,
        height: viewH,
        fill: colour("--art-ground"),
      }),
    );
    const label = (text, y, size) => {
      const el = element("text", {
        x: 0,
        y,
        "font-family": "Verdana, sans-serif",
        "font-size": size,
        fill: colour("--frame-outline"),
      });
      el.textContent = text;
      copy.append(el);
    };
    label("WISA shelf study", -35, 52);
    label(
      "Width " + m.w + " mm / Height " + m.h + " mm / Depth 350 mm",
      m.h + 80,
      42,
    );
    label(
      "Bays " + m.widths.join(" / ") + " mm / " + m.finish + " / Front view",
      m.h + 135,
      42,
    );
    label(
      "Illustrative only. Not a construction or load-rating drawing.",
      m.h + 190,
      36,
    );
    const url = URL.createObjectURL(
        new Blob([new XMLSerializer().serializeToString(copy)], {
          type: "image/svg+xml;charset=utf-8",
        }),
      ),
      a = document.createElement("a");
    a.href = url;
    a.download = "wisa-shelf-study.svg";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  motion.addEventListener("click", () => {
    paused = !paused;
    motion.setAttribute("aria-pressed", String(paused));
    motion.textContent = paused ? "Play motion" : "Pause motion";
    if (paused) stop();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
  });
  if ("IntersectionObserver" in window)
    new IntersectionObserver((es) => {
      visible = es[0].isIntersecting;
      if (!visible) stop();
    }).observe(svg);
  $("#shelf-fields").disabled = false;
  $(".config-actions").hidden = false;
  update();
});
