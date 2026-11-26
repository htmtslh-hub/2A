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
  const normal = (text) =>
      text.normalize("NFKD").replace(/\p{M}/gu, "").toLocaleLowerCase("en"),
    entries = [...document.querySelectorAll(".answers-list details")].map(
      (detail) => ({
        detail,
        id: detail.id,
        topic: detail.dataset.topic,
        question: detail.querySelector("summary").textContent.trim(),
        answer: detail
          .querySelector(".answer-copy")
          .textContent.replace(/\s+/g, " ")
          .trim(),
        text: normal(
          detail.querySelector("summary").textContent +
            " " +
            detail.querySelector(".answer-copy").textContent,
        ),
      }),
    ),
    search = $("#search"),
    topics = [...document.querySelectorAll("[data-topic-filter]")],
    download = $("#download-answers"),
    list = $(".answers-list");
  let topic = "all",
    shown = entries.slice(),
    raf = 0,
    paused = false,
    visible = true;
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    entries.forEach(({ detail }) => {
      detail.style.opacity = "1";
      detail.style.transform = "none";
    });
  };
  function animate() {
    stop();
    if (paused || document.hidden || !visible || !shown.length) return;
    const start = performance.now();
    function frame(t) {
      const p = Math.min(1, (t - start) / 320),
        q = 1 - Math.pow(1 - p, 3);
      shown.forEach(({ detail }) => {
        detail.style.opacity = String(0.5 + 0.5 * q);
        detail.style.transform = `translateY(${(1 - q) * 8}px)`;
      });
      if (p < 1) raf = requestAnimationFrame(frame);
      else stop();
    }
    raf = requestAnimationFrame(frame);
  }
  function update(transition = true) {
    stop();
    const words = normal(search.value.trim()).split(/\s+/).filter(Boolean);
    shown = entries.filter(
      (e) =>
        (topic === "all" || e.topic === topic) &&
        words.every((word) => e.text.includes(word)),
    );
    const ids = new Set(shown.map((e) => e.id));
    entries.forEach((e) => {
      e.detail.hidden = !ids.has(e.id);
    });
    topics.forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.topicFilter === topic)),
    );
    $("#result-count").textContent =
      shown.length + " of " + entries.length + " questions";
    $("#empty-state").hidden = !!shown.length;
    download.disabled = !shown.length;
    if (transition) animate();
  }
  function reset() {
    topic = "all";
    search.value = "";
    update();
  }
  search.addEventListener("input", () => update());
  topics.forEach((b) =>
    b.addEventListener("click", () => {
      topic = b.dataset.topicFilter;
      update();
    }),
  );
  $("#reset-search").addEventListener("click", reset);
  $("#empty-reset").addEventListener("click", () => {
    reset();
    search.focus();
  });
  download.addEventListener("click", () => {
    if (!shown.length) return;
    const text = [
        "CLEAR DESK: MATCHING ANSWERS",
        "Topic: " + topic,
        "Questions: " + shown.length,
        "",
        ...shown.flatMap((e) => [
          e.question,
          e.answer,
          "Answer link: #" + e.id,
          "",
        ]),
      ].join("\n"),
      url = URL.createObjectURL(
        new Blob([text], { type: "text/plain;charset=utf-8" }),
      ),
      a = document.createElement("a");
    a.href = url;
    a.download = "clear-desk-answers.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  function reveal(entry) {
    topic = "all";
    search.value = "";
    update(false);
    entry.detail.open = true;
    entry.detail.querySelector("summary").focus({ preventScroll: true });
    entry.detail.scrollIntoView({ block: "start", behavior: "auto" });
  }
  function openHash() {
    const entry = entries.find((e) => e.id === location.hash.slice(1));
    if (entry) reveal(entry);
  }
  window.addEventListener("hashchange", openHash);
  document.addEventListener("click", (event) => {
    if (
      event.button !== 0 ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    const anchor =
      event.target instanceof Element
        ? event.target.closest('a[href^="#"]')
        : null;
    if (!anchor) return;
    const hash = anchor.getAttribute("href"),
      entry = entries.find((e) => "#" + e.id === hash);
    if (!entry) return;
    event.preventDefault();
    if (location.hash !== hash) {
      try {
        history.pushState(null, "", hash);
      } catch {
        location.hash = hash;
      }
    }
    reveal(entry);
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
    }).observe(list);
  $("#search-tools").hidden = false;
  $("#reset-search").hidden = false;
  update(false);
  openHash();
});
