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
  const fields = $("#plan-fields"),
    svg = $("#plot-svg"),
    feedback = $("#plan-feedback"),
    exportButton = $("#export-plan"),
    ns = "http://www.w3.org/2000/svg";
  const specs = [
    ["plot-width", 20, 300, "Plot width"],
    ["plot-length", 20, 400, "Plot length"],
    ["bed-width", 5, 30, "Bed width"],
    ["bed-length", 10, 100, "Bed length"],
    ["path-width", 3, 20, "Path width"],
    ["border-width", 2, 20, "Edge margin"],
  ];
  let layout = null,
    raf = 0,
    paused = false,
    visible = true;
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
      const p = Math.min(1, (t - start) / 360),
        q = 1 - Math.pow(1 - p, 3);
      svg.style.opacity = String(0.5 + 0.5 * q);
      svg.style.transform = `translateY(${(1 - q) * 10}px)`;
      if (p < 1) raf = requestAnimationFrame(frame);
      else stop();
    }
    raf = requestAnimationFrame(frame);
  }
  const metres = (n) => (n / 10).toFixed(1).replace(/\.0$/, "");
  function element(name, attrs) {
    const el = document.createElementNS(ns, name);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
    return el;
  }
  function update() {
    stop();
    layout = null;
    exportButton.disabled = true;
    const values = [],
      errors = [];
    for (const [id, min, max, label] of specs) {
      const el = $("#" + id),
        s = el.value.trim(),
        validSyntax = /^\d{1,2}(?:\.\d)?$/.test(s),
        value = validSyntax ? Math.round(Number(s) * 10) : NaN,
        valid = Number.isInteger(value) && value >= min && value <= max;
      el.setAttribute("aria-invalid", String(!valid));
      if (!valid)
        errors.push(
          label +
            " must be " +
            metres(min) +
            "–" +
            metres(max) +
            " m with at most one decimal place.",
        );
      values.push(value);
    }
    if (errors.length) {
      svg.replaceChildren();
      svg.setAttribute("aria-label", "No current plan: check dimensions");
      $("#bed-count").textContent = "—";
      $("#bed-area").textContent = "—";
      $("#open-area").textContent = "—";
      $("#plan-caption").textContent =
        "No current diagram until all dimensions are valid.";
      feedback.textContent = errors.join(" ");
      return;
    }
    const [w, l, bw, bl, g, b] = values,
      cols = Math.max(0, Math.floor((w - 2 * b + g) / (bw + g))),
      rows = Math.max(0, Math.floor((l - 2 * b + g) / (bl + g))),
      count = cols * rows;
    if (count > 300) {
      svg.replaceChildren();
      svg.setAttribute(
        "aria-label",
        "No current plan: layout exceeds 300 beds",
      );
      $("#bed-count").textContent = "Over 300";
      $("#bed-area").textContent = "—";
      $("#open-area").textContent = "—";
      $("#plan-caption").textContent =
        "Increase bed size or paths, or reduce plot size.";
      feedback.textContent =
        "This drawing supports at most 300 beds. Change the dimensions to make a smaller layout.";
      return;
    }
    const usedWidth = cols ? cols * bw + (cols - 1) * g : 0,
      usedLength = rows ? rows * bl + (rows - 1) * g : 0,
      x0 = (w - usedWidth) / 2,
      y0 = (l - usedLength) / 2,
      area = (count * bw * bl) / 100,
      outside = (w * l - count * bw * bl) / 100;
    svg.setAttribute("viewBox", `0 0 ${w} ${l}`);
    svg.replaceChildren(
      element("rect", {
        x: 0,
        y: 0,
        width: w,
        height: l,
        class: "plot-ground",
      }),
    );
    for (let row = 0; row < rows; row++)
      for (let col = 0; col < cols; col++)
        svg.append(
          element("rect", {
            x: x0 + col * (bw + g),
            y: y0 + row * (bl + g),
            width: bw,
            height: bl,
            rx: 0.3,
            class: "bed",
          }),
        );
    const caption =
      metres(w) +
      " × " +
      metres(l) +
      " m plot. " +
      cols +
      " columns × " +
      rows +
      " rows. Beds: " +
      metres(bw) +
      " × " +
      metres(bl) +
      " m.";
    svg.setAttribute("aria-label", caption);
    $("#plan-caption").textContent = caption;
    $("#bed-count").textContent = String(count);
    $("#bed-area").textContent = area.toFixed(1) + " m²";
    $("#open-area").textContent = outside.toFixed(1) + " m²";
    feedback.textContent = count
      ? "Layout ready. The grid is centred, paths are " +
        metres(g) +
        " m and edge margins are at least " +
        metres(b) +
        " m."
      : "No complete bed fits. Reduce bed dimensions or margins, or increase the plot.";
    layout = { w, l, bw, bl, g, b, cols, rows, count, area, outside, caption };
    exportButton.disabled = false;
    animate();
  }
  fields.addEventListener("input", update);
  $("#reset-plan").addEventListener("click", () => {
    fields.querySelectorAll("input").forEach((el) => {
      el.value = el.defaultValue;
    });
    update();
  });
  exportButton.addEventListener("click", () => {
    if (!layout) return;
    const copy = svg.cloneNode(true),
      style = getComputedStyle(document.documentElement);
    copy.removeAttribute("id");
    copy.removeAttribute("style");
    copy.setAttribute("xmlns", ns);
    copy.setAttribute("width", "1000");
    copy.setAttribute(
      "height",
      String(Math.round((1000 * layout.l) / layout.w)),
    );
    copy
      .querySelector(".plot-ground")
      .setAttribute("fill", style.getPropertyValue("--path").trim());
    copy
      .querySelector(".plot-ground")
      .setAttribute("stroke", style.getPropertyValue("--line").trim());
    copy.querySelector(".plot-ground").setAttribute("stroke-width", ".5");
    copy
      .querySelectorAll(".bed")
      .forEach((el) =>
        el.setAttribute("fill", style.getPropertyValue("--bed").trim()),
      );
    copy
      .querySelectorAll("[class]")
      .forEach((el) => el.removeAttribute("class"));
    const title = element("title", {});
    title.textContent = "Acreage layout: " + layout.caption;
    const desc = element("desc", {});
    desc.textContent =
      "Paths " +
      metres(layout.g) +
      " m; minimum edge margin " +
      metres(layout.b) +
      " m. " +
      layout.count +
      " beds. Bed area " +
      layout.area.toFixed(1) +
      " square metres. Diagram only; verify on site.";
    copy.prepend(title, desc);
    const blob = new Blob([new XMLSerializer().serializeToString(copy)], {
        type: "image/svg+xml;charset=utf-8",
      }),
      url = URL.createObjectURL(blob),
      a = document.createElement("a");
    a.href = url;
    a.download = "acreage-bed-layout.svg";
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
    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (!visible) stop();
    }).observe(svg);
  fields.disabled = false;
  $("#reset-plan").hidden = false;
  exportButton.hidden = false;
  update();
});
