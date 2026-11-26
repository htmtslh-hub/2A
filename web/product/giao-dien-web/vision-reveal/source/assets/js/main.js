(() => {
  "use strict";
  document.body.classList.add("js");
  const $ = (s) => document.querySelector(s),
    menu = $(".nav-toggle"),
    nav = $("#navigation");
  menu.hidden = false;
  let small = matchMedia("(max-width:760px)").matches;
  function closeMenu(focus = false) {
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
    if (focus) menu.focus();
  }
  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") !== "true";
    menu.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
  });
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) closeMenu();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true")
      closeMenu(true);
  });
  addEventListener("resize", () => {
    const next = matchMedia("(max-width:760px)").matches;
    if (next !== small) {
      closeMenu();
      small = next;
    }
  });
  const stage = $("#art-stage"),
    mask = $(".after-mask"),
    art = $(".after-art"),
    divider = $(".divider"),
    range = $("#reveal"),
    value = $("#reveal-value"),
    motion = $("#motionToggleBtn");
  let current = 54,
    target = 54,
    raf = 0,
    previous = 0,
    paused = false,
    visible = true,
    width = stage.clientWidth;
  function paint() {
    mask.style.transform = `translateX(${current - 100}%)`;
    art.style.transform = `translateX(${100 - current}%)`;
    divider.style.transform = `translateX(${(width * current) / 100}px)`;
  }
  function stop() {
    cancelAnimationFrame(raf);
    raf = 0;
    previous = 0;
  }
  function frame(time) {
    raf = 0;
    const dt = previous ? Math.min(40, time - previous) : 16;
    previous = time;
    current += (target - current) * (1 - Math.exp(-dt / 65));
    if (Math.abs(target - current) < 0.08) {
      current = target;
      previous = 0;
    } else raf = requestAnimationFrame(frame);
    paint();
  }
  function setTarget(next) {
    target = Math.max(0, Math.min(100, next));
    range.value = String(Math.round(target));
    value.value = `${Math.round(target)}%`;
    stop();
    if (paused || document.hidden || !visible) {
      current = target;
      paint();
    } else raf = requestAnimationFrame(frame);
  }
  $(".reveal-control").hidden = false;
  motion.hidden = false;
  range.addEventListener("input", () => setTarget(Number(range.value)));
  motion.addEventListener("click", () => {
    paused = !paused;
    motion.setAttribute("aria-pressed", String(paused));
    motion.textContent = paused ? "Resume motion" : "Pause motion";
    stop();
    current = target;
    paint();
  });
  let dragging = false;
  function move(e) {
    const box = stage.getBoundingClientRect();
    setTarget(((e.clientX - box.left) / box.width) * 100);
  }
  stage.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    dragging = true;
    stage.setPointerCapture(e.pointerId);
    move(e);
  });
  stage.addEventListener("pointermove", (e) => {
    if (dragging) move(e);
  });
  for (const type of ["pointerup", "pointercancel", "lostpointercapture"])
    stage.addEventListener(type, () => {
      dragging = false;
    });
  new ResizeObserver(() => {
    width = stage.clientWidth;
    paint();
  }).observe(stage);
  new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    if (!visible) {
      stop();
      current = target;
      paint();
    }
  }).observe(stage);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      dragging = false;
      stop();
      current = target;
      paint();
    }
  });
  paint();
  const form = $("#brief-form"),
    result = $(".brief-result"),
    briefText = $("#brief-text"),
    status = $("#brief-status");
  let briefURL = "";
  $(".brief-tool").hidden = false;
  document.querySelectorAll("[data-service-link]").forEach((link) =>
    link.addEventListener("click", () => {
      $("#service").value = link.dataset.serviceLink;
    }),
  );
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = $("#project").value.trim() || "Untitled project",
      service = $("#service").value,
      notes = $("#notes").value.trim() || "To discuss together.";
    const text = `Project: ${title}\nService: ${service}\n\nWhat to explore:\n${notes}\n\nCreated with Vision's local brief composer.`;
    briefText.textContent = text;
    $("#email-brief").href =
      `mailto:hello@example.com?subject=${encodeURIComponent("Project brief: " + title)}&body=${encodeURIComponent(text)}`;
    if (briefURL) URL.revokeObjectURL(briefURL);
    briefURL = URL.createObjectURL(
      new Blob([text], { type: "text/plain;charset=utf-8" }),
    );
    $("#download").href = briefURL;
    result.hidden = false;
    status.textContent =
      "Brief ready locally. The example email must be replaced before publishing.";
  });
  $("#copy").addEventListener("click", async () => {
    try {
      if (!navigator.clipboard) throw new Error("unavailable");
      await navigator.clipboard.writeText(briefText.textContent);
      status.textContent = "Brief copied.";
    } catch {
      status.textContent =
        "Clipboard unavailable. Select the brief text or download the .txt file.";
    }
  });
  addEventListener("pagehide", () => {
    stop();
    if (briefURL) URL.revokeObjectURL(briefURL);
  });
})();
