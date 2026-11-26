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
  const studies = [...document.querySelectorAll(".note-art")].map(
      (el) => el.innerHTML,
    ),
    titles = ["Fold House", "Turntable", "Poolside"],
    kinds = [
      "An identity built around the book’s fold.",
      "A visual rhythm for an imagined music event.",
      "A pool club identity drawn from a single corner.",
    ],
    captions = [
      "Fold House / Book imprint",
      "Turntable / Music event",
      "Poolside / Pool club",
    ];
  const art = $("#project-art"),
    wipe = $("#pixel-wipe"),
    picker = $("#project-picker");
  let index = 0,
    raf = 0,
    paused = false;
  const cells = Array.from({ length: 96 }, () => {
    let el = document.createElement("i");
    wipe.append(el);
    return el;
  });
  const clear = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    cells.forEach((el) => {
      el.style.transform = "scale(0)";
      el.style.opacity = "0";
    });
  };
  function choose(next, direction = 1) {
    if (next === index) return;
    clear();
    index = next;
    art.innerHTML = studies[index];
    $("#project-title").textContent = titles[index];
    $("#project-kind").textContent = kinds[index];
    $("#art-caption").textContent = captions[index];
    $("#project-counter").textContent =
      String(index + 1).padStart(2, "0") + " / 03";
    picker
      .querySelectorAll("button")
      .forEach((b, i) => b.setAttribute("aria-pressed", String(i === index)));
    if (paused || document.hidden) return;
    const start = performance.now();
    function frame(time) {
      const p = Math.min(1, (time - start) / 640);
      cells.forEach((el, i) => {
        const col = i % 12,
          row = Math.floor(i / 12),
          delay = (((direction > 0 ? col : 11 - col) + row) / 19) * 0.42;
        const q = Math.max(0, Math.min(1, (p - delay) / 0.58));
        const s = 1 - Math.pow(q, 3);
        el.style.transform = `scale(${s})`;
        el.style.opacity = String(s);
      });
      if (p < 1) raf = requestAnimationFrame(frame);
      else clear();
    }
    raf = requestAnimationFrame(frame);
  }
  $("#previous").addEventListener("click", () => choose((index + 2) % 3, -1));
  $("#next").addEventListener("click", () => choose((index + 1) % 3, 1));
  picker
    .querySelectorAll("button")
    .forEach((b, i) =>
      b.addEventListener("click", () => choose(i, i > index ? 1 : -1)),
    );
  document.querySelector(".project-controls").hidden = false;
  picker.hidden = false;
  motion.addEventListener("click", () => {
    paused = !paused;
    motion.setAttribute("aria-pressed", String(paused));
    motion.textContent = paused ? "Play motion" : "Pause motion";
    if (paused) clear();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) clear();
  });
  if ("IntersectionObserver" in window)
    new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) clear();
    }).observe(art);
});
