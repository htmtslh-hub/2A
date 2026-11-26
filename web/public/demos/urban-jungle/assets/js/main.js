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
  const room = $("#room"),
    buttons = [...document.querySelectorAll("[data-plant]")],
    select = $("#plant-select"),
    motion = $("#motionToggleBtn"),
    names = ["Fan planter", "Round-leaf planter", "Spike planter"],
    defaults = [
      { x: 70, y: 25 },
      { x: 35, y: 32 },
      { x: 80, y: 74 },
    ];
  let targets = defaults.map((p) => ({ ...p })),
    current = defaults.map((p) => ({ ...p })),
    selected = 0,
    raf = 0,
    previous = 0,
    paused = false,
    visible = true,
    width = room.clientWidth,
    height = room.clientHeight,
    drag = null,
    downloadURL = "";
  function stop() {
    cancelAnimationFrame(raf);
    raf = 0;
    previous = 0;
  }
  function paint() {
    buttons.forEach((button, i) => {
      button.style.transform = `translate(calc(-50% + ${((current[i].x - defaults[i].x) / 100) * width}px), calc(-50% + ${((current[i].y - defaults[i].y) / 100) * height}px))`;
    });
  }
  function settle() {
    stop();
    current = targets.map((p) => ({ ...p }));
    paint();
  }
  function frame(time) {
    raf = 0;
    const dt = previous ? Math.min(40, time - previous) : 16;
    previous = time;
    const alpha = 1 - Math.exp(-dt / 60);
    let moving = false;
    current.forEach((p, i) => {
      for (const axis of ["x", "y"]) {
        p[axis] += (targets[i][axis] - p[axis]) * alpha;
        if (Math.abs(targets[i][axis] - p[axis]) > 0.025) moving = true;
        else p[axis] = targets[i][axis];
      }
    });
    paint();
    if (moving) raf = requestAnimationFrame(frame);
    else {
      previous = 0;
    }
  }
  function invalidate() {
    if (downloadURL) {
      URL.revokeObjectURL(downloadURL);
      downloadURL = "";
    }
    $("#download-layout").hidden = true;
  }
  function summary() {
    const p = targets[selected];
    $("#coordinates").textContent =
      `Horizontal ${Math.round(p.x)}%, vertical ${Math.round(p.y)}%`;
    targets.forEach((p, i) => {
      $("#position-" + i).textContent =
        `${names[i]}: horizontal ${Math.round(p.x)}%, vertical ${Math.round(p.y)}%`;
      buttons[i].setAttribute(
        "aria-label",
        `${names[i]}, horizontal ${Math.round(p.x)}%, vertical ${Math.round(p.y)}%`,
      );
    });
    const overlapping = targets
      .map((p, i) =>
        p.x * 9 >= 100 && p.x * 9 <= 400 && p.y * 6 >= 330 && p.y * 6 <= 450
          ? names[i]
          : null,
      )
      .filter(Boolean);
    $("#planner-status").textContent = overlapping.length
      ? `${overlapping.join(", ")}: centre inside the drawn sofa footprint. Check the real space before placing anything.`
      : `${names[selected]} selected. Drag it or use the direction controls. No planter centre is inside the sofa footprint.`;
  }
  function choose(i) {
    selected = i;
    select.value = String(i);
    buttons.forEach((button, k) =>
      button.setAttribute("aria-pressed", String(i === k)),
    );
    summary();
  }
  function move(x, y) {
    invalidate();
    targets[selected] = {
      x: Math.max(15, Math.min(85, x)),
      y: Math.max(20, Math.min(80, y)),
    };
    summary();
    stop();
    if (paused || !visible || document.hidden) settle();
    else raf = requestAnimationFrame(frame);
  }
  function nudge(direction, amount = 5) {
    const p = targets[selected];
    move(
      p.x + ({ left: -amount, right: amount }[direction] || 0),
      p.y + ({ up: -amount, down: amount }[direction] || 0),
    );
  }
  buttons.forEach((button, i) => {
    button.disabled = false;
    button.addEventListener("click", () => choose(i));
    button.addEventListener("keydown", (e) => {
      const directions = {
        ArrowLeft: "left",
        ArrowRight: "right",
        ArrowUp: "up",
        ArrowDown: "down",
      };
      if (directions[e.key]) {
        e.preventDefault();
        choose(i);
        nudge(directions[e.key], e.shiftKey ? 1 : 5);
      }
    });
    button.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      choose(i);
      button.focus({ preventScroll: true });
      const rect = room.getBoundingClientRect();
      drag = { id: e.pointerId, rect };
      button.setPointerCapture(e.pointerId);
    });
    button.addEventListener("pointermove", (e) => {
      if (drag && drag.id === e.pointerId)
        move(
          ((e.clientX - drag.rect.left) / drag.rect.width) * 100,
          ((e.clientY - drag.rect.top) / drag.rect.height) * 100,
        );
    });
    for (const type of ["pointerup", "pointercancel", "lostpointercapture"])
      button.addEventListener(type, () => {
        drag = null;
      });
  });
  $(".planner-controls").hidden = false;
  motion.hidden = false;
  select.addEventListener("change", () => choose(Number(select.value)));
  document
    .querySelectorAll("[data-move]")
    .forEach((button) =>
      button.addEventListener("click", () => nudge(button.dataset.move)),
    );
  $("#reset").addEventListener("click", () => {
    invalidate();
    targets = defaults.map((p) => ({ ...p }));
    choose(0);
    stop();
    if (paused || !visible || document.hidden) settle();
    else raf = requestAnimationFrame(frame);
  });
  motion.addEventListener("click", () => {
    paused = !paused;
    motion.setAttribute("aria-pressed", String(paused));
    motion.textContent = paused ? "Resume motion" : "Pause motion";
    settle();
  });
  new ResizeObserver(() => {
    width = room.clientWidth;
    height = room.clientHeight;
    paint();
  }).observe(room);
  new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    if (!visible) {
      drag = null;
      settle();
    }
  }).observe(room);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      drag = null;
      settle();
    }
  });
  addEventListener("pagehide", stop);
  $("#export").addEventListener("click", () => {
    settle();
    const ns = "http://www.w3.org/2000/svg",
      svg = $("#room-art").cloneNode(true);
    svg.removeAttribute("id");
    svg.setAttribute("xmlns", ns);
    svg.setAttribute("width", "900");
    svg.setAttribute("height", "600");
    const title = document.createElementNS(ns, "title");
    title.textContent =
      "Urban Jungle illustrative layout, percentage positions only";
    svg.prepend(title);
    targets.forEach((p, i) => {
      const art = buttons[i].querySelector("svg").cloneNode(true),
        size = (buttons[i].getBoundingClientRect().width / width) * 900;
      art.setAttribute("x", String(p.x * 9 - size / 2));
      art.setAttribute("y", String(p.y * 6 - size / 2));
      art.setAttribute("width", String(size));
      art.setAttribute("height", String(size));
      svg.append(art);
      const text = document.createElementNS(ns, "text");
      text.setAttribute("x", String(p.x * 9 + size / 2));
      text.setAttribute("y", String(p.y * 6 + size / 2));
      text.setAttribute("font-size", "20");
      text.setAttribute("fill", "var(--color-ink)");
      text.textContent = String(i + 1);
      svg.append(text);
    });
    const styles = getComputedStyle(room),
      serialized = new XMLSerializer()
        .serializeToString(svg)
        .replace(/var\((--[\w-]+)\)/g, (_, key) =>
          styles.getPropertyValue(key).trim(),
        );
    if (downloadURL) URL.revokeObjectURL(downloadURL);
    downloadURL = URL.createObjectURL(
      new Blob([serialized], { type: "image/svg+xml;charset=utf-8" }),
    );
    $("#download-layout").href = downloadURL;
    $("#download-layout").hidden = false;
    $("#planner-status").textContent =
      "SVG layout ready on this device. Download it to keep the current arrangement.";
  });
  choose(0);
  paint();
});
