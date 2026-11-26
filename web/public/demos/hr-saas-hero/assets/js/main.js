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
  const members = [...document.querySelectorAll(".member")],
    rows = [...document.querySelectorAll(".timeline-row:not(.shared-row)")],
    duration = $("#duration"),
    bar = $("#shared-bar"),
    download = $("#download-plan"),
    feedback = $("#planner-feedback"),
    answer = $(".answer");
  let result = null,
    raf = 0,
    paused = false,
    visible = true;
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    bar.style.opacity = "1";
    bar.style.transform = "none";
  };
  function animate() {
    stop();
    if (paused || document.hidden || !visible || bar.hidden) return;
    const start = performance.now();
    function frame(t) {
      const p = Math.min(1, (t - start) / 320),
        q = 1 - Math.pow(1 - p, 3);
      bar.style.opacity = String(0.4 + 0.6 * q);
      bar.style.transform = `translateY(${(1 - q) * 6}px)`;
      if (p < 1) raf = requestAnimationFrame(frame);
      else stop();
    }
    raf = requestAnimationFrame(frame);
  }
  function parse(text, end = false) {
    const s = text.trim();
    if (end && s === "24:00") return 1440;
    if (!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(s)) return null;
    const [h, m] = s.split(":").map(Number);
    return h * 60 + m;
  }
  const time = (n) =>
    String(Math.floor(n / 60)).padStart(2, "0") +
    ":" +
    String(n % 60).padStart(2, "0");
  const length = (n) => {
    const h = Math.floor(n / 60),
      m = n % 60;
    return (
      [
        h ? h + " " + (h === 1 ? "hour" : "hours") : "",
        m ? m + " " + (m === 1 ? "minute" : "minutes") : "",
      ]
        .filter(Boolean)
        .join(" ") || "0 minutes"
    );
  };
  function update() {
    stop();
    result = null;
    download.disabled = true;
    const values = [],
      errors = [],
      meeting = Number(duration.value);
    members.forEach((member, i) => {
      const name = member.querySelector("[data-name]"),
        from = member.querySelector("[data-start]"),
        to = member.querySelector("[data-end]"),
        label = name.value.trim(),
        s = parse(from.value),
        e = parse(to.value, true),
        validName = label.length > 0,
        validStart = s !== null,
        validEnd = e !== null && s !== null && e > s;
      [
        [name, validName],
        [from, validStart],
        [to, validEnd],
      ].forEach(([el, valid]) =>
        el.setAttribute("aria-invalid", String(!valid)),
      );
      if (!validName || !validStart || !validEnd)
        errors.push(
          "Person " +
            (i + 1) +
            ": add a name and valid HH:MM start/end in the same day, with end after start.",
        );
      else values.push({ name: label, start: s, end: e });
    });
    if (![15, 30, 45, 60, 90, 120].includes(meeting))
      errors.push("Choose an available meeting length.");
    if (errors.length) {
      $("#shared-window").textContent = "Check inputs";
      $("#window-duration").textContent = "No current calculation";
      $("#first-slot").textContent = "Correct the availability windows below.";
      $("#slot-count").textContent = "";
      $("#shared-row-time").textContent = "Check inputs";
      bar.hidden = true;
      rows.forEach((row, i) => {
        row.querySelector("[data-row-name]").textContent =
          members[i].querySelector("[data-name]").value.trim() ||
          "Person " + (i + 1);
        row.querySelector("[data-row-time]").textContent = "Check inputs";
        row.querySelector(".availability-bar").style.width = "0%";
      });
      feedback.textContent = errors.join(" ");
      return;
    }
    const start = Math.max(...values.map((v) => v.start)),
      end = Math.min(...values.map((v) => v.end)),
      minutes = Math.max(0, end - start),
      fits = minutes >= meeting,
      slots = Math.floor(minutes / meeting),
      windowText = minutes
        ? time(start) + " to " + time(end)
        : "No shared window";
    values.forEach((v, i) => {
      rows[i].querySelector("[data-row-name]").textContent = v.name;
      rows[i].querySelector("[data-row-time]").textContent =
        time(v.start) + " to " + time(v.end);
      const b = rows[i].querySelector(".availability-bar");
      b.style.marginLeft = (v.start / 1440) * 100 + "%";
      b.style.width = ((v.end - v.start) / 1440) * 100 + "%";
    });
    $("#shared-window").textContent = windowText;
    $("#shared-row-time").textContent = windowText;
    $("#window-duration").textContent = length(minutes) + " together";
    $("#first-slot").textContent = fits
      ? "First possible slot: " + time(start) + " to " + time(start + meeting)
      : "No " + meeting + "-minute meeting fits.";
    $("#slot-count").textContent =
      slots +
      " consecutive " +
      meeting +
      "-minute " +
      (slots === 1 ? "slot fits." : "slots fit.");
    bar.hidden = !minutes;
    if (minutes) {
      bar.style.marginLeft = (start / 1440) * 100 + "%";
      bar.style.width = (minutes / 1440) * 100 + "%";
    }
    result = { values, start, end, minutes, meeting, slots, fits, windowText };
    download.disabled = false;
    feedback.textContent =
      windowText +
      ". " +
      (fits
        ? "First " +
          meeting +
          "-minute slot: " +
          time(start) +
          " to " +
          time(start + meeting) +
          "."
        : "No " + meeting + "-minute meeting fits.");
    animate();
  }
  $("#availability-fields").addEventListener("input", update);
  duration.addEventListener("change", update);
  $("#reset-plan").addEventListener("click", () => {
    members.forEach((m) =>
      m.querySelectorAll("input").forEach((input) => {
        input.value = input.defaultValue;
      }),
    );
    duration.value = "30";
    update();
  });
  download.addEventListener("click", () => {
    if (!result) return;
    const r = result,
      text = [
        "OVERLAP: TEAM HOURS",
        "Same day and same time zone. No conversion performed.",
        "",
        ...r.values.map(
          (v) => v.name + ": " + time(v.start) + " to " + time(v.end),
        ),
        "",
        "Shared window: " + r.windowText,
        "Shared duration: " + length(r.minutes),
        "Meeting length: " + r.meeting + " minutes",
        "Consecutive slots: " + r.slots,
        r.fits
          ? "First possible slot: " +
            time(r.start) +
            " to " +
            time(r.start + r.meeting)
          : "No meeting of the chosen length fits.",
        "",
        "This is a plan, not a calendar invitation or booking.",
      ].join("\n"),
      url = URL.createObjectURL(
        new Blob([text + "\n"], { type: "text/plain;charset=utf-8" }),
      ),
      a = document.createElement("a");
    a.href = url;
    a.download = "overlap-team-hours.txt";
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
      visible = entries[0].isIntersecting;
      if (!visible) stop();
    }).observe(document.querySelector(".timeline-scroll"));
  $("#availability-fields").disabled = false;
  duration.disabled = false;
  $(".planner-actions").hidden = false;
  update();
});
