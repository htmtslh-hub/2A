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
  const products = [
    { id: "day-balm", name: "Day balm", category: "face", size: "30 ml" },
    { id: "rinse-oil", name: "Rinse oil", category: "face", size: "100 ml" },
    {
      id: "loop-comb",
      name: "Loop comb",
      category: "tools",
      size: "One piece",
    },
    {
      id: "daily-cloth",
      name: "Daily cloth",
      category: "tools",
      size: "One piece",
    },
    { id: "body-wash", name: "Body wash", category: "body", size: "250 ml" },
    { id: "hand-cream", name: "Hand cream", category: "body", size: "75 ml" },
  ];
  const cards = [...document.querySelectorAll(".product-grid>li")],
    filters = [...document.querySelectorAll("[data-filter]")],
    selected = new Set(),
    download = $("#download-list"),
    clear = $("#clear-list");
  let raf = 0,
    paused = false,
    gridVisible = true;
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    cards.forEach((el) => {
      el.style.opacity = "1";
      el.style.transform = "none";
    });
  };
  function animate() {
    stop();
    if (paused || document.hidden || !gridVisible) return;
    const shown = cards.filter((el) => !el.hidden),
      start = performance.now();
    function frame(t) {
      const p = Math.min(1, (t - start) / 380),
        q = 1 - Math.pow(1 - p, 3);
      shown.forEach((el) => {
        el.style.opacity = String(0.5 + 0.5 * q);
        el.style.transform = `translateY(${(1 - q) * 12}px)`;
      });
      if (p < 1) raf = requestAnimationFrame(frame);
      else stop();
    }
    raf = requestAnimationFrame(frame);
  }
  filters.forEach((button) =>
    button.addEventListener("click", () => {
      const category = button.dataset.filter;
      stop();
      cards.forEach((el) => {
        el.hidden = category !== "all" && el.dataset.category !== category;
      });
      filters.forEach((el) =>
        el.setAttribute("aria-pressed", String(el === button)),
      );
      const count = cards.filter((el) => !el.hidden).length;
      $("#filter-count").textContent =
        count +
        " objects shown" +
        (category === "all" ? "." : " in " + category + ".");
      animate();
    }),
  );
  function update() {
    const list = $("#selected-list");
    list.replaceChildren();
    const chosen = products.filter((p) => selected.has(p.id));
    if (!chosen.length) {
      const li = document.createElement("li");
      li.textContent = "No objects selected yet.";
      list.append(li);
    } else
      chosen.forEach((p) => {
        const li = document.createElement("li");
        li.textContent = p.name + " / " + p.size;
        list.append(li);
      });
    $("#selection-count").textContent = chosen.length + " of 6 selected";
    download.disabled = !chosen.length;
    clear.disabled = !chosen.length;
    $("#list-feedback").textContent = chosen.length
      ? "Your selection is ready to download. No order has been placed."
      : "Choose objects in the collection above.";
  }
  document.querySelectorAll("[data-product]").forEach((input) => {
    input.disabled = false;
    input.addEventListener("change", () => {
      if (input.checked) selected.add(input.dataset.product);
      else selected.delete(input.dataset.product);
      update();
    });
  });
  clear.addEventListener("click", () => {
    selected.clear();
    document.querySelectorAll("[data-product]").forEach((input) => {
      input.checked = false;
    });
    update();
  });
  download.addEventListener("click", () => {
    const chosen = products.filter((p) => selected.has(p.id));
    if (!chosen.length) return;
    const text = [
        "MORROW GIFT LIST",
        "Fictional concept products. No order or payment.",
        ...chosen.map((p) => p.name + " / " + p.category + " / " + p.size),
        "",
        "Total selected: " + chosen.length,
      ].join("\n"),
      url = URL.createObjectURL(
        new Blob([text + "\n"], { type: "text/plain;charset=utf-8" }),
      ),
      a = document.createElement("a");
    a.href = url;
    a.download = "morrow-gift-list.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    $("#list-feedback").textContent =
      "A text list was prepared for your browser to download. Nothing was ordered.";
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
      gridVisible = entries[0].isIntersecting;
      if (!gridVisible) stop();
    }).observe(document.querySelector(".product-grid"));
  $(".filters").hidden = false;
  $(".list-actions").hidden = false;
  update();
});
