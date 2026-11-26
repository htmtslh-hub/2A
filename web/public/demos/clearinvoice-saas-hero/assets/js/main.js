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
  const form = $("#quote-form"),
    lines = [...document.querySelectorAll(".quote-line")],
    currency = $("#currency"),
    client = $("#client"),
    download = $("#download-quote"),
    feedback = $("#quote-feedback"),
    receipt = document.querySelector(".receipt"),
    grand = $("#grand-total");
  let draft = "",
    raf = 0,
    paused = false,
    receiptVisible = true;
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    grand.style.transform = "none";
    grand.style.opacity = "1";
  };
  function animate() {
    stop();
    if (paused || document.hidden || !receiptVisible) return;
    const start = performance.now();
    function frame(t) {
      const p = Math.min(1, (t - start) / 320),
        q = 1 - Math.pow(1 - p, 3);
      grand.style.transform = `translateY(${(1 - q) * 8}px)`;
      grand.style.opacity = String(0.45 + 0.55 * q);
      if (p < 1) raf = requestAnimationFrame(frame);
      else stop();
    }
    raf = requestAnimationFrame(frame);
  }
  function cents(s) {
    if (!/^\d{1,5}(?:\.\d{1,2})?$/.test(s)) return null;
    const [whole, fraction = ""] = s.split(".");
    return Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
  }
  const money = (n, code) =>
    code +
    " " +
    Math.floor(n / 100).toLocaleString("en-US") +
    "." +
    String(n % 100).padStart(2, "0");
  function update() {
    stop();
    draft = "";
    download.disabled = true;
    const code = currency.value,
      values = [],
      errors = [];
    if (!["USD", "EUR", "GBP"].includes(code))
      errors.push("Choose an available currency.");
    const name = client.value.trim();
    client.setAttribute("aria-invalid", String(!name));
    if (!name) errors.push("Add a client or project name.");
    lines.forEach((line, i) => {
      const desc = line.querySelector("[data-description]"),
        qty = line.querySelector("[data-quantity]"),
        price = line.querySelector("[data-price]");
      const d = desc.value.trim(),
        q = qty.value.trim(),
        p = price.value.trim(),
        quantity = /^\d{1,4}$/.test(q) ? Number(q) : NaN,
        unit = cents(p);
      const checks = [
        [desc, !!d],
        [qty, Number.isInteger(quantity) && quantity >= 0 && quantity <= 1000],
        [price, unit !== null],
      ];
      checks.forEach(([el, ok]) =>
        el.setAttribute("aria-invalid", String(!ok)),
      );
      if (checks.some(([, ok]) => !ok))
        errors.push(
          "Check work item " +
            (i + 1) +
            ": a description, a whole quantity (0–1,000) and a price (0–99,999.99) are required.",
        );
      else
        values.push({ description: d, quantity, unit, total: quantity * unit });
    });
    if (errors.length) {
      $("#receipt-client").textContent = "Draft incomplete";
      $("#receipt-lines").replaceChildren();
      grand.textContent = "Check inputs";
      $("#editor-total").textContent = "Check inputs";
      $("#receipt-status").textContent =
        "No current total or download until all fields are valid.";
      feedback.textContent = errors.join(" ");
      return;
    }
    const total = values.reduce((sum, v) => sum + v.total, 0);
    $("#receipt-client").textContent = "Prepared for " + name;
    const dl = $("#receipt-lines");
    dl.replaceChildren();
    values.forEach((v) => {
      const row = document.createElement("div"),
        dt = document.createElement("dt"),
        dd = document.createElement("dd");
      dt.textContent = v.description + " × " + v.quantity;
      dd.textContent = money(v.total, code);
      row.append(dt, dd);
      dl.append(row);
    });
    grand.textContent = money(total, code);
    $("#editor-total").textContent = money(total, code);
    $("#receipt-status").textContent =
      "Illustrative draft. No tax or conversion applied.";
    feedback.textContent =
      "Draft updated. Nothing has been sent or saved online.";
    draft = [
      "QUOTE DRAFT",
      "Prepared for " + name,
      "Currency: " + code,
      "",
      ...values.map(
        (v) =>
          v.description +
          " | " +
          v.quantity +
          " × " +
          money(v.unit, code) +
          " = " +
          money(v.total, code),
      ),
      "",
      "Total: " + money(total, code),
      "",
      "No tax, discount or currency conversion applied.",
      "Review details and required business terms before sending.",
    ].join("\n");
    download.disabled = false;
    animate();
  }
  form.addEventListener("submit", (e) => e.preventDefault());
  form.addEventListener("input", update);
  currency.addEventListener("change", update);
  $("#reset-quote").addEventListener("click", () => {
    form.querySelectorAll("input").forEach((input) => {
      input.value = input.defaultValue;
    });
    currency.value = "USD";
    update();
  });
  download.addEventListener("click", () => {
    if (!draft) return;
    const blob = new Blob([draft + "\n"], { type: "text/plain;charset=utf-8" }),
      url = URL.createObjectURL(blob),
      a = document.createElement("a");
    a.href = url;
    a.download = "clearinvoice-quote-draft.txt";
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
      receiptVisible = entries[0].isIntersecting;
      if (!receiptVisible) stop();
    }).observe(receipt);
  $("#quote-fields").disabled = false;
  document.querySelector(".draft-actions").hidden = false;
  update();
});
