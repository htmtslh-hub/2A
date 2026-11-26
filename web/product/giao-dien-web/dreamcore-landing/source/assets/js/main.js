(() => {
  "use strict";
  document.body.classList.add("js");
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
  const rooms = [
    {
      id: "atrium",
      title: "The quiet atrium",
      description:
        "An impossible archway, an apricot sky, and a small green sun.",
    },
    {
      id: "tide",
      title: "The tide room",
      description:
        "A still pool under a low moon. The staircase ends at the horizon.",
    },
    {
      id: "field",
      title: "The far field",
      description:
        "A door standing alone where the green ground meets an endless sky.",
    },
  ];
  const worlds = [...document.querySelectorAll(".world")],
    stage = $(".world-stage"),
    motion = $("#motionToggleBtn");
  let index = 0,
    raf = 0,
    paused = false,
    inView = true,
    started = 0;
  function stop() {
    cancelAnimationFrame(raf);
    raf = 0;
  }
  function settle() {
    stop();
    worlds.forEach((world, i) => {
      world.toggleAttribute("hidden", i !== index);
      world.style.transform = "";
      world.style.opacity = "";
      world.setAttribute("aria-hidden", String(i !== index));
    });
  }
  function choose(next, direction = 1) {
    stop();
    index = (next + rooms.length) % rooms.length;
    const room = rooms[index];
    worlds.forEach((world, i) => {
      world.toggleAttribute("hidden", i !== index);
      world.setAttribute("aria-hidden", String(i !== index));
    });
    $("#room-title").textContent = room.title;
    $("#room-description").textContent = room.description;
    $("#position").value = `${index + 1} of ${rooms.length}`;
    const world = worlds[index];
    if (paused || document.hidden || !inView) {
      settle();
      return;
    }
    started = performance.now();
    function frame(time) {
      const p = Math.min(1, (time - started) / 600),
        ease = 1 - Math.pow(1 - p, 3);
      world.style.transform = `translateX(${direction * 48 * (1 - ease)}px)`;
      world.style.opacity = String(ease);
      if (p < 1) raf = requestAnimationFrame(frame);
      else settle();
    }
    world.style.opacity = "0";
    world.style.transform = `translateX(${direction * 48}px)`;
    raf = requestAnimationFrame(frame);
  }
  $(".room-controls").hidden = false;
  motion.hidden = false;
  $("#next").addEventListener("click", () => choose(index + 1, 1));
  $("#previous").addEventListener("click", () => choose(index - 1, -1));
  motion.addEventListener("click", () => {
    paused = !paused;
    motion.setAttribute("aria-pressed", String(paused));
    motion.textContent = paused ? "Resume motion" : "Pause motion";
    settle();
  });
  new IntersectionObserver((entries) => {
    inView = entries[0].isIntersecting;
    if (!inView) settle();
  }).observe(stage);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) settle();
  });
  addEventListener("pagehide", stop);
  settle();
  document
    .querySelectorAll("[data-room]")
    .forEach((link) =>
      link.addEventListener("click", () =>
        choose(
          Number(link.dataset.room),
          Number(link.dataset.room) >= index ? 1 : -1,
        ),
      ),
    );
  $(".postcard-tool").hidden = false;
  document.querySelectorAll('input[name="palette"]').forEach((input) =>
    input.addEventListener("change", () => {
      stage.dataset.palette = input.value;
    }),
  );
  let postcardURL = "";
  $("#postcard-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const svg = worlds[index].cloneNode(true);
    svg.removeAttribute("hidden");
    svg.removeAttribute("class");
    svg.removeAttribute("data-world");
    svg.removeAttribute("style");
    svg.removeAttribute("aria-hidden");
    svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    svg.setAttribute("viewBox", "0 0 1200 680");
    svg.setAttribute("width", "1200");
    svg.setAttribute("height", "680");
    const ns = "http://www.w3.org/2000/svg",
      styles = getComputedStyle(stage),
      band = document.createElementNS(ns, "rect"),
      text = document.createElementNS(ns, "text");
    band.setAttribute("y", "600");
    band.setAttribute("width", "1200");
    band.setAttribute("height", "80");
    band.setAttribute("fill", styles.getPropertyValue("--color-ink").trim());
    svg.append(band);
    text.setAttribute("x", "32");
    text.setAttribute("y", "650");
    text.setAttribute("font-size", "28");
    text.setAttribute("font-family", "Arial, sans-serif");
    text.setAttribute("fill", styles.getPropertyValue("--color-paper").trim());
    text.textContent = $("#message").value.trim() || rooms[index].title;
    svg.append(text);
    svg.setAttribute(
      "aria-label",
      `${rooms[index].title}. ${text.textContent}`,
    );
    const serialized = new XMLSerializer()
      .serializeToString(svg)
      .replace(/var\((--[\w-]+)\)/g, (_, token) =>
        styles.getPropertyValue(token).trim(),
      );
    if (postcardURL) URL.revokeObjectURL(postcardURL);
    postcardURL = URL.createObjectURL(
      new Blob([serialized], { type: "image/svg+xml;charset=utf-8" }),
    );
    const preview = $("#postcard-preview");
    preview.replaceChildren();
    const parsed = new DOMParser().parseFromString(serialized, "image/svg+xml");
    preview.append(document.importNode(parsed.documentElement, true));
    $("#download-postcard").href = postcardURL;
    $("#postcard-output").hidden = false;
    $("#postcard-status").textContent =
      "Postcard ready on this device. Download the SVG to keep it.";
  });
  addEventListener("pagehide", () => {
    if (postcardURL) URL.revokeObjectURL(postcardURL);
  });
})();
