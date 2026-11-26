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
  const ratios = {
      wide: { w: 320, h: 180, label: "Landscape 16:9" },
      square: { w: 320, h: 320, label: "Square 1:1" },
      tall: { w: 180, h: 320, label: "Portrait 9:16" },
    },
    names = ["Signal", "Shift", "Resolve"],
    svgs = [...document.querySelectorAll(".scene-art")],
    buttons = [...document.querySelectorAll("[data-ratio]")],
    project = $("#project-name"),
    exportButton = $("#export-board"),
    status = $("#board-status"),
    ns = "http://www.w3.org/2000/svg";
  let selected = "wide",
    raf = 0,
    paused = false,
    visible = true;
  const element = (name, attrs) => {
    const el = document.createElementNS(ns, name);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
    return el;
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    svgs.forEach((svg) => {
      svg.style.opacity = "1";
      svg.style.transform = "none";
    });
  };
  function animate() {
    stop();
    if (paused || document.hidden || !visible) return;
    const start = performance.now();
    function frame(t) {
      const p = Math.min(1, (t - start) / 400),
        q = 1 - Math.pow(1 - p, 3);
      svgs.forEach((svg, i) => {
        svg.style.opacity = String(0.45 + 0.55 * q);
        svg.style.transform = `translateY(${(1 - q) * (8 + i * 3)}px)`;
      });
      if (p < 1) raf = requestAnimationFrame(frame);
      else stop();
    }
    raf = requestAnimationFrame(frame);
  }
  function paint() {
    const { w, h, label } = ratios[selected],
      u = Math.min(w, h),
      m = u * 0.12;
    svgs.forEach((svg, i) => {
      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
      svg.setAttribute(
        "aria-label",
        "Original " + names[i] + " composition in a " + label + " frame",
      );
      svg.replaceChildren(
        element("rect", {
          width: w,
          height: h,
          fill:
            i === 0
              ? "var(--art-paper)"
              : i === 1
                ? "var(--art-ink)"
                : "var(--signal)",
        }),
      );
      if (i === 0)
        svg.append(
          element("circle", {
            cx: w / 2,
            cy: h / 2,
            r: u * 0.32,
            fill: "var(--signal)",
          }),
          element("rect", {
            x: w / 2 - u * 0.06,
            y: h / 2 - u * 0.4,
            width: u * 0.12,
            height: u * 0.8,
            fill: "var(--art-ink)",
          }),
        );
      if (i === 1)
        for (let j = 0; j < 3; j++)
          svg.append(
            element("rect", {
              x: w / 2 - u * 0.36 + j * u * 0.24,
              y: h * 0.16,
              width: u * 0.14,
              height: h * 0.68,
              fill: j === 1 ? "var(--art-paper)" : "var(--signal)",
            }),
          );
      if (i === 2)
        svg.append(
          element("rect", {
            x: m,
            y: m,
            width: w - 2 * m,
            height: h - 2 * m,
            fill: "var(--art-ink)",
          }),
          element("rect", {
            x: 2 * m,
            y: 2 * m,
            width: w - 4 * m,
            height: h - 4 * m,
            fill: "var(--art-paper)",
          }),
          element("circle", {
            cx: w / 2,
            cy: h / 2,
            r: u * 0.08,
            fill: "var(--art-ink)",
          }),
        );
    });
    buttons.forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.ratio === selected)),
    );
    $("#ratio-label").textContent = label;
    validate();
    animate();
  }
  function validate() {
    const title = project.value.trim(),
      valid =
        title.length > 0 &&
        !/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uD800-\uDFFF\uFFFE\uFFFF]/u.test(
          title,
        );
    project.setAttribute("aria-invalid", String(!valid));
    exportButton.disabled = !valid;
    $("#project-title").textContent = title || "Untitled study";
    const { w, h, label } = ratios[selected];
    status.textContent = valid
      ? label +
        ". Three final compositions, " +
        w +
        " × " +
        h +
        " SVG units each. Download the static sheet to keep this study."
      : title
        ? "Use a study name without XML control characters. No sheet has been created."
        : "Add a study name before downloading. No sheet has been created.";
    return valid;
  }
  buttons.forEach((b) => {
    b.disabled = false;
    b.addEventListener("click", () => {
      if (!ratios[b.dataset.ratio]) return;
      stop();
      selected = b.dataset.ratio;
      paint();
    });
  });
  project.disabled = false;
  project.addEventListener("input", validate);
  exportButton.addEventListener("click", () => {
    if (!validate()) return;
    const { w, h, label } = ratios[selected],
      gap = 20,
      sheetWidth = w * 3 + gap * 4,
      title = project.value.trim(),
      chars = Array.from(title),
      capacity = Math.max(1, Math.floor((sheetWidth - 40) / 22)),
      lines = [];
    for (let i = 0; i < chars.length; i += capacity)
      lines.push(chars.slice(i, i + capacity).join(""));
    const header = lines.length * 28 + 24,
      sheetHeight = header + h + 64,
      root = element("svg", {
        xmlns: ns,
        viewBox: `0 0 ${sheetWidth} ${sheetHeight}`,
        width: sheetWidth,
        height: sheetHeight,
        role: "img",
        "aria-label": "Frame Department contact sheet",
      }),
      tokens = getComputedStyle(document.documentElement),
      colour = (key) => tokens.getPropertyValue(key).trim();
    const titleNode = element("title", {});
    titleNode.textContent = title + " / " + label;
    const desc = element("desc", {});
    desc.textContent =
      "Three original graphic studies: Signal, Shift and Resolve. Static SVG contact sheet, not a video.";
    root.append(
      titleNode,
      desc,
      element("rect", {
        width: sheetWidth,
        height: sheetHeight,
        fill: colour("--art-paper"),
      }),
    );
    lines.forEach((line, i) => {
      const text = element("text", {
        x: 20,
        y: 28 + i * 28,
        "font-family": "Verdana, sans-serif",
        "font-size": 22,
        fill: colour("--art-ink"),
      });
      text.textContent = line;
      root.append(text);
    });
    svgs.forEach((svg, i) => {
      const copy = svg.cloneNode(true);
      copy.removeAttribute("class");
      copy.removeAttribute("style");
      copy.setAttribute("x", gap + i * (w + gap));
      copy.setAttribute("y", header);
      copy.setAttribute("width", w);
      copy.setAttribute("height", h);
      copy.querySelectorAll("[fill]").forEach((el) => {
        const fill = el.getAttribute("fill"),
          match = fill.match(/^var\((--[a-z-]+)\)$/);
        if (match) el.setAttribute("fill", colour(match[1]));
      });
      root.append(copy);
      const text = element("text", {
        x: gap + i * (w + gap),
        y: header + h + 28,
        "font-family": "Verdana, sans-serif",
        "font-size": 16,
        fill: colour("--art-ink"),
      });
      text.textContent = names[i] + " / " + label.split(" ").pop();
      root.append(text);
    });
    const data = new XMLSerializer().serializeToString(root),
      url = URL.createObjectURL(
        new Blob([data], { type: "image/svg+xml;charset=utf-8" }),
      ),
      a = document.createElement("a");
    a.href = url;
    a.download = "frame-department-board.svg";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    status.textContent =
      "A static " +
      label +
      " SVG sheet was prepared for your browser to download. No video was rendered.";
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
    }).observe($(".scene-grid"));
  paint();
});
