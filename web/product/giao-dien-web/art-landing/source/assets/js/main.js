document.documentElement.classList.add("js");
document.addEventListener("DOMContentLoaded", () => {
  "use strict";
  const $ = (s) => document.querySelector(s),
    nav = $("#navigation"),
    toggle = $(".nav-toggle");
  toggle.hidden = false;
  let small = matchMedia("(max-width:760px)").matches;
  function close(focus = false) {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    if (focus) toggle.focus();
  }
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
  });
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true")
      close(true);
  });
  addEventListener("resize", () => {
    const next = matchMedia("(max-width:760px)").matches;
    if (next !== small) {
      close();
      small = next;
    }
  });
  const artSelect = $("#artwork"),
    paper = $("#paper"),
    mat = $("#mat"),
    finish = $("#finish"),
    motion = $("#motionToggleBtn"),
    preview = $("#frame-preview"),
    group = $("#framed-content");
  const formats = {
      a3: { name: "A3", width: 297, height: 420 },
      a2: { name: "A2", width: 420, height: 594 },
      square: { name: "Square", width: 400, height: 400 },
    },
    titles = {
      tension: "Tension",
      interval: "Interval",
      counterform: "Counterform",
    };
  let raf = 0,
    paused = false,
    inView = true,
    base = "",
    planURL = "";
  function stop() {
    cancelAnimationFrame(raf);
    raf = 0;
  }
  function settle() {
    stop();
    group.style.opacity = "1";
    group.setAttribute("transform", base);
  }
  function geometry() {
    const f = formats[paper.value],
      border = Number(mat.value),
      thickness = 12,
      outerW = f.width + 2 * (border + thickness),
      outerH = f.height + 2 * (border + thickness);
    return { f, border, thickness, outerW, outerH };
  }
  function rect(id, attributes) {
    const node = $(id);
    Object.entries(attributes).forEach(([key, value]) =>
      node.setAttribute(key, String(value)),
    );
  }
  function invalidatePlan() {
    if (planURL) {
      URL.revokeObjectURL(planURL);
      planURL = "";
    }
    $("#plan-result").hidden = true;
    $("#plan-status").textContent = "";
  }
  function update(animate = true) {
    stop();
    invalidatePlan();
    const { f, border, thickness, outerW, outerH } = geometry(),
      scale = 460 / Math.max(outerW, outerH),
      x = (600 - outerW * scale) / 2,
      y = (600 - outerH * scale) / 2;
    base = `translate(${x} ${y}) scale(${scale})`;
    rect("#frame-outline", {
      width: outerW,
      height: outerH,
      fill:
        finish.value === "black" ? "var(--color-ink)" : "var(--color-natural)",
    });
    rect("#mat-outline", {
      x: thickness,
      y: thickness,
      width: outerW - 2 * thickness,
      height: outerH - 2 * thickness,
    });
    const offset = thickness + border;
    rect("#paper-outline", {
      x: offset,
      y: offset,
      width: f.width,
      height: f.height,
    });
    rect("#framed-art", {
      x: offset,
      y: offset,
      width: f.width,
      height: f.height,
    });
    const source = document.querySelector(`svg[data-art="${artSelect.value}"]`),
      target = $("#framed-art");
    target.replaceChildren(
      ...[...source.childNodes].map((n) => n.cloneNode(true)),
    );
    $("#mat-value").value = `${border} mm`;
    $("#outer-width").value = (outerW / 10).toFixed(1);
    $("#outer-height").value = (outerH / 10).toFixed(1);
    const description = `${titles[artSelect.value]} on ${f.name} paper with a ${border} mm mat and ${finish.value === "black" ? "an ink-black" : "a natural-wood-colour"} frame.`;
    $("#configuration-caption").textContent = description;
    preview.setAttribute(
      "aria-label",
      `${description} Outer dimensions ${(outerW / 10).toFixed(1)} by ${(outerH / 10).toFixed(1)} centimetres.`,
    );
    if (!animate || paused || document.hidden || !inView) {
      settle();
      return;
    }
    const started = performance.now();
    function frame(time) {
      const p = Math.min(1, (time - started) / 360),
        ease = 1 - Math.pow(1 - p, 3);
      group.style.opacity = String(ease);
      group.setAttribute(
        "transform",
        `translate(${x} ${y + 12 * (1 - ease)}) scale(${scale})`,
      );
      if (p < 1) raf = requestAnimationFrame(frame);
      else settle();
    }
    group.style.opacity = "0";
    raf = requestAnimationFrame(frame);
  }
  $(".frame-controls").hidden = false;
  $(".plan-tool").hidden = false;
  motion.hidden = false;
  for (const input of [artSelect, paper, finish])
    input.addEventListener("change", () => update());
  mat.addEventListener("input", () => update());
  document.querySelectorAll("[data-select-art]").forEach((link) =>
    link.addEventListener("click", () => {
      artSelect.value = link.dataset.selectArt;
      update();
    }),
  );
  motion.addEventListener("click", () => {
    paused = !paused;
    motion.setAttribute("aria-pressed", String(paused));
    motion.textContent = paused ? "Resume motion" : "Pause motion";
    settle();
  });
  new IntersectionObserver((entries) => {
    inView = entries[0].isIntersecting;
    if (!inView) settle();
  }).observe(preview);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) settle();
  });
  $("#prepare-plan").addEventListener("click", () => {
    const { f, border, thickness, outerW, outerH } = geometry(),
      text = `Open Form framing enquiry\n\nStudy: ${titles[artSelect.value]}\nPaper: ${f.name}, ${f.width} × ${f.height} mm\nMat: ${border} mm on each side\nFrame: ${finish.value === "black" ? "Ink black" : "Natural wood colour"}, ${thickness} mm profile\nOuter dimensions: ${(outerW / 10).toFixed(1)} × ${(outerH / 10).toFixed(1)} cm\n\nIllustrative plan only. Confirm the frame profile and fitting allowance with your framer. No order has been submitted.`;
    $("#plan-preview").textContent = text;
    if (planURL) URL.revokeObjectURL(planURL);
    planURL = URL.createObjectURL(
      new Blob([text], { type: "text/plain;charset=utf-8" }),
    );
    $("#download-plan").href = planURL;
    $("#email-plan").href =
      `mailto:hello@example.com?subject=${encodeURIComponent("Print enquiry: " + titles[artSelect.value])}&body=${encodeURIComponent(text)}`;
    $("#plan-result").hidden = false;
    $("#plan-status").textContent =
      "Plan ready locally. The example email must be replaced before publishing.";
  });
  addEventListener("pagehide", () => {
    stop();
    if (planURL) URL.revokeObjectURL(planURL);
  });
  update(false);
});
