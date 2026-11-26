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
  const source = $("#source"),
    output = $("#output"),
    motion = $("#motionToggleBtn"),
    sample = source.value;
  let raf = 0,
    paused = false,
    visible = true,
    url = "",
    result = "";
  const tokenPattern =
    /"(?:\\.|[^"\\])*"|[{}\[\],:]|true|false|null|-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/g;
  function stop() {
    cancelAnimationFrame(raf);
    raf = 0;
    output.style.transform = "";
    output.style.opacity = "1";
  }
  function animate() {
    stop();
    if (paused || !visible || document.hidden) return;
    const start = performance.now();
    function frame(time) {
      const p = Math.min(1, (time - start) / 240),
        ease = 1 - Math.pow(1 - p, 3);
      output.style.opacity = String(0.5 + 0.5 * ease);
      output.style.transform = "translateY(" + 10 * (1 - ease) + "px)";
      if (p < 1) raf = requestAnimationFrame(frame);
      else stop();
    }
    raf = requestAnimationFrame(frame);
  }
  function invalidate() {
    stop();
    result = "";
    if (url) {
      URL.revokeObjectURL(url);
      url = "";
    }
    $("#download").hidden = true;
    $("#copy").disabled = true;
    output.textContent = "Format the current input to generate output.";
    $("#output-bytes").value = "Not generated";
    $("#input-bytes").value = String(
      new TextEncoder().encode(source.value).length,
    );
  }
  function format(mode = "pretty", motionEnabled = true) {
    invalidate();
    const raw = source.value;
    try {
      if (!raw.trim()) throw new Error("Enter JSON before formatting.");
      if (raw.length > 12000)
        throw new Error("Input exceeds 12,000 characters.");
      JSON.parse(raw);
      const tokens = raw.match(tokenPattern) || [];
      let depth = 0;
      for (const token of tokens) {
        if (token === "{" || token === "[") {
          depth++;
          if (depth > 24)
            throw new Error(
              "Nesting exceeds 24 levels. Split the document before formatting.",
            );
        } else if (token === "}" || token === "]") depth--;
      }
      let formatted = "";
      if (mode === "minify") formatted = tokens.join("");
      else {
        let level = 0;
        const unit = " ".repeat(Number($("#indent").value)),
          line = () => "\n" + unit.repeat(level);
        for (let i = 0; i < tokens.length; i++) {
          const token = tokens[i];
          if (token === "{" || token === "[") {
            formatted += token;
            if (tokens[i + 1] === (token === "{" ? "}" : "]"))
              formatted += tokens[++i];
            else {
              level++;
              formatted += line();
            }
          } else if (token === "}" || token === "]") {
            level--;
            formatted += line() + token;
          } else if (token === ",") formatted += "," + line();
          else if (token === ":") formatted += ": ";
          else formatted += token;
        }
      }
      if (formatted.length > 200000)
        throw new Error(
          "Formatted output exceeds 200,000 characters. Use Minify or reduce the input.",
        );
      result = formatted;
      output.textContent = formatted;
      source.setAttribute("aria-invalid", "false");
      $("#error").hidden = true;
      $("#error").textContent = "";
      $("#output-bytes").value = String(
        new TextEncoder().encode(formatted).length,
      );
      $("#status").textContent =
        mode === "minify"
          ? "JSON syntax is valid. Minified output is ready locally."
          : "JSON syntax is valid. Formatted output is ready locally.";
      $("#download").href = "#output";
      $("#download").hidden = false;
      $("#copy").disabled = false;
      if (motionEnabled) animate();
    } catch (error) {
      source.setAttribute("aria-invalid", "true");
      $("#error").textContent = error.message;
      $("#error").hidden = false;
      $("#status").textContent =
        "Output is not generated. Correct the input and try again.";
    }
  }
  $("#download").addEventListener("click", () => {
    if (!result) return;
    if (url) URL.revokeObjectURL(url);
    url = URL.createObjectURL(
      new Blob([result], { type: "application/json;charset=utf-8" }),
    );
    $("#download").href = url;
  });
  $(".tool-actions").hidden = false;
  $(".result-actions").hidden = false;
  $(".metrics").hidden = false;
  motion.hidden = false;
  source.readOnly = false;
  $("#formatter").addEventListener("submit", (e) => {
    e.preventDefault();
    format();
  });
  $("#minify").addEventListener("click", () => format("minify"));
  $("#reset").addEventListener("click", () => {
    source.value = sample;
    format();
  });
  source.addEventListener("input", () => {
    invalidate();
    source.setAttribute("aria-invalid", "false");
    $("#error").hidden = true;
    $("#status").textContent =
      "Input changed. Format or minify it to update the output.";
  });
  source.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      format();
    }
  });
  $("#indent").addEventListener("change", () => {
    invalidate();
    $("#status").textContent = "Indent changed. Format again to apply it.";
  });
  $("#copy").addEventListener("click", async () => {
    try {
      if (!navigator.clipboard) throw new Error("unavailable");
      await navigator.clipboard.writeText(result);
      $("#status").textContent = "JSON copied.";
    } catch {
      $("#status").textContent =
        "Clipboard unavailable. Select the output text or download the JSON file.";
    }
  });
  motion.addEventListener("click", () => {
    paused = !paused;
    motion.setAttribute("aria-pressed", String(paused));
    motion.textContent = paused ? "Resume motion" : "Pause motion";
    stop();
  });
  new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    if (!visible) stop();
  }).observe(output);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
  });
  addEventListener("pagehide", stop);
  document.querySelectorAll("[data-load-case]").forEach((button) => {
    button.disabled = false;
    button.addEventListener("click", () => {
      source.value = document.getElementById(
        button.dataset.loadCase,
      ).textContent;
      format();
      source.focus({ preventScroll: true });
      document.getElementById("workbench").scrollIntoView({ block: "start" });
    });
  });
  format("pretty", false);
});
