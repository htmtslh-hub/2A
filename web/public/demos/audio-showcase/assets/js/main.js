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
  const tracks = [
      { id: "tidal-chord", title: "Tidal chord" },
      { id: "glass-pulse", title: "Glass pulse" },
      { id: "low-orbit", title: "Low orbit" },
    ],
    audio = $("#audio"),
    play = $("#play"),
    seek = $("#seek"),
    motion = $("#motionToggleBtn"),
    disc = $(".disc"),
    head = $("#playhead");
  let index = 0,
    progressRAF = 0,
    transitionRAF = 0,
    pausedMotion = false,
    visible = true,
    intent = 0,
    waveWidth = $(".waveforms").clientWidth;
  function stopProgress() {
    cancelAnimationFrame(progressRAF);
    progressRAF = 0;
  }
  function stopTransition() {
    cancelAnimationFrame(transitionRAF);
    transitionRAF = 0;
    $(".sound-sleeve").style.opacity = "1";
    $(".sound-sleeve").style.transform = "";
  }
  function clock(t) {
    return `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
  }
  function paint() {
    const duration = Number.isFinite(audio.duration) ? audio.duration : 4,
      progress = duration ? audio.currentTime / duration : 0;
    seek.max = String(duration);
    seek.value = String(audio.currentTime);
    $("#elapsed").value = clock(audio.currentTime);
    $("#duration").textContent = clock(duration);
    head.style.transform = `translateX(${progress * waveWidth}px)`;
    if (!pausedMotion) disc.style.transform = `rotate(${progress * 280}deg)`;
  }
  function tick() {
    progressRAF = 0;
    paint();
    if (
      !audio.paused &&
      !audio.ended &&
      !pausedMotion &&
      visible &&
      !document.hidden
    )
      progressRAF = requestAnimationFrame(tick);
  }
  function beginProgress() {
    stopProgress();
    if (!pausedMotion && visible && !document.hidden)
      progressRAF = requestAnimationFrame(tick);
  }
  function select(next, direction = 1) {
    intent++;
    audio.pause();
    play.textContent = "Play sample";
    play.removeAttribute("aria-busy");
    stopProgress();
    stopTransition();
    index = (next + tracks.length) % tracks.length;
    audio.src = `assets/media/${tracks[index].id}.wav`;
    audio.setAttribute("aria-label", tracks[index].title + " audio sample");
    audio.load();
    $("#track-title").textContent = tracks[index].title;
    $("#track-position").textContent = `${index + 1} of ${tracks.length}`;
    document.querySelectorAll("[data-wave]").forEach((wave, i) => {
      wave.style.display = i === index ? "block" : "none";
    });
    $("#player-status").textContent =
      `${tracks[index].title} selected. Choose Play to listen.`;
    paint();
    if (pausedMotion || !visible || document.hidden) return;
    const start = performance.now(),
      sleeve = $(".sound-sleeve");
    function frame(t) {
      const p = Math.min(1, (t - start) / 360),
        ease = 1 - Math.pow(1 - p, 3);
      sleeve.style.opacity = String(0.4 + 0.6 * ease);
      sleeve.style.transform = `translateX(${direction * 16 * (1 - ease)}px)`;
      if (p < 1) transitionRAF = requestAnimationFrame(frame);
      else stopTransition();
    }
    transitionRAF = requestAnimationFrame(frame);
  }
  $(".player-controls").hidden = false;
  motion.hidden = false;
  audio.volume = 0.5;
  play.addEventListener("click", async () => {
    if (!audio.paused) {
      intent++;
      audio.pause();
      return;
    }
    const request = ++intent;
    play.setAttribute("aria-busy", "true");
    try {
      await audio.play();
      if (request !== intent) return;
    } catch (error) {
      if (request === intent)
        $("#player-status").textContent =
          "Playback could not start. Try again or open a WAV link below.";
    } finally {
      if (request === intent) play.removeAttribute("aria-busy");
    }
  });
  audio.addEventListener("play", () => {
    play.textContent = "Pause sample";
    $("#player-status").textContent = `Playing ${tracks[index].title}.`;
  });
  audio.addEventListener("playing", () => {
    $("#player-status").textContent = `Playing ${tracks[index].title}.`;
    beginProgress();
  });
  audio.addEventListener("waiting", () => {
    stopProgress();
    $("#player-status").textContent = "Loading the selected sample.";
  });
  audio.addEventListener("pause", () => {
    play.textContent = "Play sample";
    stopProgress();
    paint();
  });
  audio.addEventListener("ended", () => {
    $("#player-status").textContent =
      "Study finished. Replay it or choose another.";
    play.textContent = "Play sample";
    stopProgress();
    paint();
  });
  audio.addEventListener("error", () => {
    $("#player-status").textContent =
      "Audio unavailable. Try the direct WAV links below.";
    play.textContent = "Play sample";
    stopProgress();
  });
  audio.addEventListener("loadedmetadata", paint);
  audio.addEventListener("timeupdate", () => {
    if (pausedMotion || audio.paused) paint();
  });
  $("#previous").addEventListener("click", () => select(index - 1, -1));
  $("#next").addEventListener("click", () => select(index + 1, 1));
  seek.addEventListener("input", () => {
    if (Number.isFinite(audio.duration)) {
      audio.currentTime = Number(seek.value);
      paint();
    }
  });
  $("#volume").addEventListener("input", (e) => {
    audio.volume = Number(e.target.value);
  });
  motion.addEventListener("click", () => {
    pausedMotion = !pausedMotion;
    motion.setAttribute("aria-pressed", String(pausedMotion));
    motion.textContent = pausedMotion ? "Resume motion" : "Pause motion";
    stopTransition();
    stopProgress();
    if (!pausedMotion && !audio.paused) beginProgress();
  });
  new ResizeObserver(() => {
    waveWidth = $(".waveforms").clientWidth;
    paint();
  }).observe($(".waveforms"));
  new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    if (!visible) {
      intent++;
      audio.pause();
      stopProgress();
      stopTransition();
    }
  }).observe($(".deck"));
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      intent++;
      audio.pause();
      stopProgress();
      stopTransition();
    }
  });
  addEventListener("pagehide", () => {
    audio.pause();
    stopProgress();
    stopTransition();
  });
  document.querySelectorAll("[data-track]").forEach((button) => {
    button.hidden = false;
    button.addEventListener("click", () => {
      const next = Number(button.dataset.track);
      select(next, next >= index ? 1 : -1);
      $("#listening-deck").scrollIntoView({ block: "center" });
    });
  });
  paint();
});
