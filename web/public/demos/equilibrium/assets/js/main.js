'use strict';
document.documentElement.classList.add('has-js');

(() => {
  const bgVideo = document.getElementById("eqbBgVideo");
  bgVideo.play().catch(() => {});

  // Motion toggle (Owner Rule 05/10/2026: ON by default)
  let motionPaused = false;
  const motionBtn = document.getElementById("motionToggleBtn");
  motionBtn.addEventListener("click", () => {
    motionPaused = !motionPaused;
    document.documentElement.dataset.motion = motionPaused ? "off" : "on";
    motionBtn.setAttribute("aria-pressed", String(motionPaused));
    motionBtn.textContent = motionPaused ? "Motion: OFF" : "Motion: ON";
    syncVideo();
    syncBreath();
  });

  // Wellness dropdown & Mobile menu
  const wellTrigger = document.getElementById("eqbWellnessTrigger");
  const wellPop = document.getElementById("eqbWellnessPopover");
  wellTrigger.addEventListener("click", e => {
    e.stopPropagation();
    const next = !wellPop.classList.contains("is-open");
    wellPop.classList.toggle("is-open", next);
    wellTrigger.setAttribute("aria-expanded", String(next));
  });
  document.addEventListener("click", e => {
    if (!wellPop.contains(e.target) && e.target !== wellTrigger) {
      wellPop.classList.remove("is-open");
      wellTrigger.setAttribute("aria-expanded", "false");
    }
  });

  wellPop.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{wellPop.classList.remove("is-open");wellTrigger.setAttribute("aria-expanded","false");}));
  const mobileBtn = document.getElementById("eqbMobileBtn");
  const mobileMenu = document.getElementById("eqbMobileMenu");
  const mobileIcon = document.getElementById("eqbMobileIcon");
  let menuOpen = false;
  mobileMenu.inert = true;mobileMenu.setAttribute("aria-hidden","true");
  function setMobileMenu(open) {
    menuOpen = open;
    mobileMenu.inert = !open;
    mobileMenu.classList.toggle("is-open", open);
    mobileMenu.setAttribute("aria-hidden", String(!open));
    mobileBtn.setAttribute("aria-expanded", String(open));
    mobileIcon.innerHTML = open
      ? '<path d="M18 6 6 18M6 6l12 12"></path>'
      : '<line x1="4" y1="6" x2="20" y2="6"></line><line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="18" x2="20" y2="18"></line>';
  }
  mobileBtn.addEventListener("click", () => setMobileMenu(!menuOpen));
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menuOpen){event.preventDefault();setMobileMenu(false);mobileBtn.focus();}if(event.key==='Escape'&&wellPop.classList.contains('is-open')){wellPop.classList.remove('is-open');wellTrigger.setAttribute('aria-expanded','false');wellTrigger.focus();}});
  window.addEventListener('resize',()=>{if(innerWidth>=768)setMobileMenu(false);});
  mobileMenu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMobileMenu(false)));

  // Interactive Coherent Breathwork Canvas
  const canvas = document.getElementById("eqbBreathCanvas");
  const ctx = canvas.getContext("2d");
  const phaseLabel = document.getElementById("eqbPhaseLabel");
  const cyclesCount = document.getElementById("eqbCyclesCount");

  const CADENCES = {
    coherent: [
      { name: "INHALE", dur: 5, from: 0.35, to: 1.0 },
      { name: "EXHALE", dur: 5, from: 1.0, to: 0.35 }
    ],
    calm: [
      { name: "INHALE", dur: 4, from: 0.35, to: 1.0 },
      { name: "HOLD", dur: 7, from: 1.0, to: 1.0 },
      { name: "EXHALE", dur: 8, from: 1.0, to: 0.35 }
    ],
    box: [
      { name: "INHALE", dur: 4, from: 0.35, to: 1.0 },
      { name: "HOLD", dur: 4, from: 1.0, to: 1.0 },
      { name: "EXHALE", dur: 4, from: 1.0, to: 0.35 },
      { name: "REST", dur: 4, from: 0.35, to: 0.35 }
    ]
  };

  let activeCadence = "coherent";
  let sessionStart=0,elapsedSeconds=0,breathing=false,breathRaf=0,canvasVisible=false;
  const startPacer=document.getElementById('eqbStartPacer');
  function suspendBreath(){if(sessionStart){elapsedSeconds+=(performance.now()-sessionStart)/1000;sessionStart=0;}cancelAnimationFrame(breathRaf);breathRaf=0;}
  function syncBreath(){suspendBreath();if(breathing&&canvasVisible&&!motionPaused&&!document.hidden)sessionStart=performance.now();renderBreath(performance.now());}
  function resetBreath(){suspendBreath();elapsedSeconds=0;breathing=true;syncBreath();}
  startPacer.addEventListener('click',()=>{suspendBreath();if(elapsedSeconds>=60)elapsedSeconds=0;breathing=!breathing;syncBreath();});

  document.querySelectorAll("[data-cadence]").forEach(btn => {
    btn.addEventListener("click", () => {
      activeCadence = btn.dataset.cadence;
      resetBreath();
      document.querySelectorAll("[data-cadence]").forEach(b =>
        b.setAttribute("aria-pressed", String(b === btn))
      );
    });
  });
  document.getElementById("eqbResetPacer").addEventListener("click", () => {
    resetBreath();
  });

  function renderBreath(now) {
    breathRaf=0;
    const w = canvas.clientWidth || 680;
    const h = canvas.clientHeight || 400;
    const pixelRatio = Math.min(devicePixelRatio || 1, 2);
    if(canvas.width !== Math.round(w * pixelRatio) || canvas.height !== Math.round(h * pixelRatio)) {
      canvas.width = Math.round(w * pixelRatio);canvas.height = Math.round(h * pixelRatio);
    }
    ctx.setTransform(pixelRatio,0,0,pixelRatio,0,0);
    ctx.clearRect(0, 0, w, h);

    const steps = CADENCES[activeCadence];
    const totalCycle = steps.reduce((s, st) => s + st.dur, 0);
    const elapsed=Math.max(0,Math.min(60,elapsedSeconds+(sessionStart?(now-sessionStart)/1000:0)));
    if(elapsed>=60){breathing=false;elapsedSeconds=60;sessionStart=0;}
    startPacer.textContent=breathing?'Pause Session':elapsed>=60?'Start Again':'Start 60 Seconds';
    startPacer.setAttribute('aria-pressed',String(breathing));
    const cycles=Math.floor(elapsed/totalCycle);
    let rem = elapsed % totalCycle;
    let curStep = steps[0];
    for (const st of steps) {
      if (rem <= st.dur) { curStep = st; break; }
      rem -= st.dur;
    }
    const u = curStep.dur > 0 ? rem / curStep.dur : 0;
    const eased = 0.5 - 0.5 * Math.cos(u * Math.PI);
    const amp = curStep.from + (curStep.to - curStep.from) * eased;

    phaseLabel.textContent = `${curStep.name} · ${(curStep.dur - rem).toFixed(1)}s`;
    cyclesCount.textContent = `${cycles} completed`;

    // Ambient resonance rings
    const cx = w * 0.5;
    const cy = h * 0.5;
    const baseR = Math.min(w, h) * 0.28 * amp;

    for (let ring = 3; ring >= 1; ring--) {
      const rr = baseR + ring * 24;
      ctx.strokeStyle = `rgba(139, 226, 200, ${(0.08 / ring).toFixed(3)})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(cx, cy, rr, 0, Math.PI * 2);
      ctx.stroke();
    }

    const orbGrad = ctx.createRadialGradient(cx - baseR * 0.28, cy - baseR * 0.28, baseR * 0.1, cx, cy, baseR);
    orbGrad.addColorStop(0, "rgba(235, 255, 249, 0.92)");
    orbGrad.addColorStop(0.55, "rgba(139, 226, 200, 0.45)");
    orbGrad.addColorStop(1, "rgba(42, 98, 92, 0.08)");
    ctx.fillStyle = orbGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, baseR, 0, Math.PI * 2);
    ctx.fill();

    // Subtle HRV coherence sine wave at bottom
    ctx.strokeStyle = "rgba(169, 240, 219, 0.42)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let x = 40; x <= w - 40; x += 6) {
      const y = h - 38 + Math.sin((x / 54) + elapsed * 1.4) * (10 * amp);
      if (x === 40) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    if(breathing&&sessionStart&&!document.hidden&&!motionPaused&&canvasVisible)breathRaf=requestAnimationFrame(renderBreath);
  }
  renderBreath(performance.now());
  let heroVisible=true;
  const breathPanel=document.querySelector(".eqb-breath-grid");
  function syncVideo(){if(!motionPaused&&!document.hidden&&heroVisible)bgVideo.play().catch(()=>{});else bgVideo.pause();}
  const visibility=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.target===breathPanel){suspendBreath();canvasVisible=entry.isIntersecting;syncBreath();}if(entry.target===document.getElementById('home')){heroVisible=entry.isIntersecting;syncVideo();}}},{threshold:.05});
  visibility.observe(breathPanel);visibility.observe(document.getElementById('home'));
  document.addEventListener('visibilitychange',()=>{syncVideo();syncBreath();});
  window.addEventListener('pagehide',()=>{suspendBreath();bgVideo.pause();});

  // Interactive Circadian Routine Builder
  const HABITS = [
    { time: "07:30", title: "10-Minute Outdoor Daylight Anchor", minutes: 10, active: true },
    { time: "13:15", title: "Post-Meal 8-Minute Walk & Nasal Pace", minutes: 8, active: true },
    { time: "17:45", title: "Workday Shutdown Breath Reset", minutes: 2, active: false },
    { time: "21:30", title: "Warm Amber Screen Downshift", minutes: 10, active: true }
  ];

  const habitListEl = document.getElementById("eqbHabitList");
  function renderHabits() {
    const focused=Array.from(habitListEl.children).indexOf(document.activeElement);
    habitListEl.innerHTML = "";
    HABITS.forEach((h, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "eqb-habit-item";
      btn.setAttribute("aria-pressed", String(h.active));
      btn.innerHTML = `
        <div>
          <span class="tabular-nums" style="font-family:var(--font-mono);font-size:12px;color:var(--accent-text);">${h.time}</span>
          <div style="font-size:16px;font-weight:500;margin-top:2px;">${h.title}</div>
        </div>
        <span class="eqb-check-ring" aria-hidden="true">
          ${h.active ? '<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true" focusable="false"><path d="M3.5 8.5 6.5 11.5 12.5 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>' : ''}
        </span>
      `;
      btn.addEventListener("click", () => {
        HABITS[i].active = !HABITS[i].active;
        renderHabits();
      });
      habitListEl.appendChild(btn);
    });

    if(focused>=0)habitListEl.children[focused]?.focus({preventScroll:true});
    const activeItems = HABITS.filter(h => h.active);
    const score = Math.round(activeItems.length / HABITS.length * 100);
    const sleepMin = activeItems.reduce((s, h) => s + h.minutes, 0);
    document.getElementById("eqbScoreNum").textContent = `${score}%`;
    document.getElementById("eqbScoreCaption").textContent = `${activeItems.length} of ${HABITS.length} sample activities selected.`;
    document.getElementById("eqbSleepGain").textContent = `${sleepMin} min`;
  }
  renderHabits();

  // Auth / Onboarding Modal
  const modalBackdrop = document.getElementById("eqbModalBackdrop");
  const modalTitle = document.getElementById("eqbModalTitle");
  const authMsg = document.getElementById("eqbAuthMsg");

  let returnFocus=null,inertStates=[];
  document.querySelectorAll("[data-open-auth]").forEach(btn => {
    btn.addEventListener("click", event => {
      event.preventDefault();returnFocus=btn.closest("#eqbMobileMenu")?mobileBtn:btn;
      inertStates=Array.from(document.querySelectorAll("main,header,footer")).map(el=>{const state=[el,el.inert];el.inert=true;return state;});
      setMobileMenu(false);
      modalTitle.textContent = btn.getAttribute("data-open-auth");
      authMsg.textContent = "";
      modalBackdrop.classList.add("is-open");
      modalBackdrop.setAttribute("aria-hidden", "false");
      document.getElementById("eqbModalClose").focus();
    });
  });
  function closeModal(){modalBackdrop.classList.remove('is-open');modalBackdrop.setAttribute('aria-hidden','true');inertStates.forEach(state=>state[0].inert=state[1]);inertStates=[];if(returnFocus)returnFocus.focus();}
  document.getElementById('eqbModalClose').addEventListener('click',closeModal);
  modalBackdrop.addEventListener('click',event=>{if(event.target===modalBackdrop)closeModal();});
  modalBackdrop.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();closeModal();}if(event.key!=='Tab')return;const items=Array.from(modalBackdrop.querySelectorAll('button,input,a[href]')),first=items[0],last=items[items.length-1];if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}});
  document.getElementById("eqbAuthForm").addEventListener("submit", e => {
    e.preventDefault();

    authMsg.textContent = "Demo only — validation complete. No email was sent and no account was created.";
  });

  // Scroll reveals
  const io = new IntersectionObserver(entries => {
    entries.forEach(ent => {
      if(ent.isIntersecting){if(!motionPaused&&ent.target.animate)ent.target.animate([{opacity:0,transform:"translateY(18px)"},{opacity:1,transform:"none"}],{duration:450,easing:"cubic-bezier(.22,1,.36,1)"});ent.target.classList.add("is-in");io.unobserve(ent.target);}
    });
  }, { threshold: 0.14 });
  document.querySelectorAll(".eqb-reveal").forEach(el => io.observe(el));
})();
