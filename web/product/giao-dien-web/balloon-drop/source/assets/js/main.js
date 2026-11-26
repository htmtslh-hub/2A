'use strict';
document.documentElement.classList.add('has-js');

(() => {
  const SKY = "assets/img/sky.webp";
  const BALLOONS = "assets/img/balloons.webp";
  const KITCHEN = "assets/img/kitchen.webp";
  const POTS_CLIP = "assets/media/pots.mp4";

  const skyEl = document.getElementById("sky");
  const balloonsEl = document.getElementById("balloons");
  const kitchenEl = document.getElementById("kitchen");
  const ktextEl = document.getElementById("ktext");
  const cardEl = document.getElementById("card");
  const potsVid = document.getElementById("pots");
  const gS = document.getElementById("gS");
  const gK = document.getElementById("gK");
  const ctxS = gS.getContext("2d");
  const ctxK = gK.getContext("2d");

  // Procedural 7-yellow-balloon cluster SVG fallback (knot at 49.4%, 94.6%), upgraded to BALLOONS WebP
  const fallbackBalloonsSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 272 410" aria-hidden="true"><g stroke="#d8c889" stroke-width="1.6" fill="none"><path d="M88 168 L134.4 387.8"/><path d="M182 162 L134.4 387.8"/><path d="M136 135 L134.4 387.8"/><path d="M64 118 L134.4 387.8"/><path d="M206 116 L134.4 387.8"/><path d="M108 82 L134.4 387.8"/><path d="M166 84 L134.4 387.8"/></g><ellipse cx="106" cy="76" rx="36" ry="44" fill="#f5cf38"/><ellipse cx="166" cy="78" rx="36" ry="44" fill="#ecc229"/><ellipse cx="64" cy="116" rx="35" ry="43" fill="#f7d547"/><ellipse cx="206" cy="114" rx="35" ry="43" fill="#e9bd22"/><ellipse cx="136" cy="118" rx="38" ry="46" fill="#fbe05a"/><ellipse cx="92" cy="158" rx="36" ry="44" fill="#f3cb33"/><ellipse cx="180" cy="156" rx="36" ry="44" fill="#f8d84c"/><circle cx="134.4" cy="387.8" r="3.5" fill="#e2b924"/></svg>`;
  balloonsEl.style.backgroundImage = `url("${BALLOONS}"), url("data:image/svg+xml;utf8,${encodeURIComponent(fallbackBalloonsSvg)}")`;
  skyEl.style.backgroundImage = `url("${SKY}"), radial-gradient(ellipse 65% 42% at 68% 36%, rgba(164,142,210,0.34), transparent 70%), linear-gradient(180deg, #0b1244 0%, #172162 58%, #282c6e 100%)`;
  kitchenEl.style.backgroundImage = `url("${KITCHEN}"), linear-gradient(180deg, #ece6da 0%, #e4dccd 58%, #cfc3ae 59%, #d8cebc 100%)`;

  // Pots video + top-left 12% colour sampling (§6.3)

  potsVid.src = POTS_CLIP;
  potsVid.addEventListener("loadeddata", () => {
    try {
      const vw = potsVid.videoWidth;
      const vh = potsVid.videoHeight;
      if (vw > 0 && vh > 0) {
        const oc = document.createElement("canvas");
        oc.width = 8;
        oc.height = 8;
        const octx = oc.getContext("2d", { willReadFrequently: true });
        octx.drawImage(potsVid, 0, 0, vw * 0.12, vh * 0.12, 0, 0, 8, 8);
        const data = octx.getImageData(0, 0, 8, 8).data;
        let r = 0, g = 0, b = 0;
        for (let i = 0; i < data.length; i += 4) {
          r += data[i];
          g += data[i + 1];
          b += data[i + 2];
        }
        const n = data.length / 4;
        cardEl.style.background = `rgb(${(r / n) | 0}, ${(g / n) | 0}, ${(b / n) | 0})`;
      }
    } catch {}
  }, { once: true });
  potsVid.pause();

  // Motion toggle (Owner Rule 05/10/2026: ON by default)
  let motionPaused = false;
  const motionBtn = document.getElementById("motionToggleBtn");
  motionBtn.addEventListener("click", () => {
    motionPaused = !motionPaused;
    document.documentElement.dataset.motion = motionPaused ? "off" : "on";
    motionBtn.setAttribute("aria-pressed", String(motionPaused));
    motionBtn.textContent = motionPaused ? "Motion: OFF" : "Motion: ON";
    if(motionPaused)document.getAnimations().forEach(animation=>{try{animation.finish();}catch{animation.cancel();}});
    syncPots();requestScene();
  });

  // One accessible category menu on desktop and mobile.
  const shopLink=document.getElementById('ollShopLink'),dropEl=document.getElementById('drop'),searchBtn=document.getElementById('search');
  let menuOpen=false,menuCloseTimer=0,menuOpener=searchBtn;
  function setMenu(open){
    clearTimeout(menuCloseTimer);menuOpen=open;document.body.classList.toggle('menu',open);
    dropEl.inert=!open;dropEl.setAttribute('aria-hidden',String(!open));
    shopLink.setAttribute('aria-expanded',String(open));searchBtn.setAttribute('aria-expanded',String(open));
  }
  function scheduleCloseMenu(){clearTimeout(menuCloseTimer);menuCloseTimer=setTimeout(()=>{if(!dropEl.matches(':focus-within')&&document.activeElement!==shopLink)setMenu(false);},180);}
  shopLink.addEventListener('mouseenter',()=>{if(matchMedia('(hover:hover)').matches)setMenu(true);});
  shopLink.addEventListener('mouseleave',scheduleCloseMenu);dropEl.addEventListener('mouseenter',()=>clearTimeout(menuCloseTimer));dropEl.addEventListener('mouseleave',scheduleCloseMenu);
  shopLink.addEventListener('click',event=>{event.preventDefault();menuOpener=shopLink;setMenu(true);});
  searchBtn.addEventListener('click',()=>{menuOpener=searchBtn;setMenu(!menuOpen);});
  dropEl.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>setMenu(false)));
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menuOpen){event.preventDefault();setMenu(false);menuOpener.focus();}});
  document.addEventListener('click',event=>{if(menuOpen&&!dropEl.contains(event.target)&&!shopLink.contains(event.target)&&!searchBtn.contains(event.target))setMenu(false);});
  window.addEventListener('resize',()=>setMenu(false));setMenu(false);

  // Forty-eight pre-keyed frames in three local atlases; one procedural fallback canvas.
  const NF=48,FS=480;
  function buildProceduralGrillFrame(idx) {
    const c = document.createElement("canvas");
    c.width = 280;
    c.height = 280;
    const g = c.getContext("2d");
    const u = idx / (NF - 1);
    const openAmt = Math.sin(u * Math.PI); // 0 closed -> 1 open V -> 0 closed
    const angle = openAmt * 0.48;
    g.translate(140, 224);

    const drawHalf = (dir) => {
      g.save();
      g.rotate(dir * angle);
      g.fillStyle = "#252938";
      g.strokeStyle = "#121521";
      g.lineWidth = 3;
      g.beginPath();
      g.roundRect(dir < 0 ? -26 : -6, -168, 32, 168, 9);
      g.fill();
      g.stroke();
      // Sear ridges
      g.strokeStyle = "#484e66";
      g.lineWidth = 2;
      for (let ry = -148; ry <= -28; ry += 14) {
        g.beginPath();
        g.moveTo(dir < 0 ? -20 : 0, ry);
        g.lineTo(dir < 0 ? 0 : 20, ry);
        g.stroke();
      }
      // Top loop handle at 7.5% from top of frame
      g.strokeStyle = "#16193a";
      g.lineWidth = 5;
      g.beginPath();
      g.arc(dir * 6, -182, 14, Math.PI * 0.95, Math.PI * 2.05);
      g.stroke();
      g.restore();
    };
    drawHalf(-1);
    drawHalf(1);
    // Hinge pin
    g.fillStyle = "#f7d23a";
    g.beginPath();
    g.arc(0, -6, 6, 0, Math.PI * 2);
    g.fill();
    return c;
  }

  let lastDrawnFrame=-1,forceRedraw=true,lastFallbackFrame=-1,fallbackCanvas=null;
  const atlasReady=[false,false,false];
  const atlasImages=atlasReady.map((_,bank)=>{
    const img=new Image();img.decoding='async';
    img.onload=()=>{atlasReady[bank]=true;forceRedraw=true;requestScene();};
    img.src=`assets/img/grill-atlas-${bank+1}.webp`;return img;
  });
  function drawGrill(frame){
    const bank=Math.floor(frame/16),tile=frame%16;
    let image=atlasImages[bank];
    if(!atlasReady[bank]){
      if(lastFallbackFrame!==frame){fallbackCanvas=buildProceduralGrillFrame(frame);lastFallbackFrame=frame;}
      image=fallbackCanvas;
    }
    for(const [ctx,canvas]of [[ctxS,gS],[ctxK,gK]]){
      ctx.clearRect(0,0,canvas.width,canvas.height);
      if(atlasReady[bank])ctx.drawImage(image,(tile%4)*FS,Math.floor(tile/4)*FS,FS,FS,0,0,canvas.width,canvas.height);
      else ctx.drawImage(image,0,0,canvas.width,canvas.height);
    }
  }

  // Geometry measurement (§9 & §10)
  let S = { x: 0, y: 0, w: 800, h: 600 };
  let K = { x: 0, y: 800, w: 800, h: 600 };
  let x0 = 0, y0 = 0, c0 = 240;
  let x1 = 0, y1 = 0, c1 = 160;
  let mSize = 260;
  let scrollEnd = 600;

  function clamp(v, lo = 0, hi = 1) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function measure() {
    const sy = window.scrollY || window.pageYOffset || 0;
    const sr = skyEl.getBoundingClientRect();
    const kr = kitchenEl.getBoundingClientRect();

    S = { x: sr.left, y: sr.top + sy, w: sr.width, h: sr.height };
    K = { x: kr.left, y: kr.top + sy, w: kr.width, h: kr.height };

    const anchor=S.w<600?.74:.81;
    x0 = S.x + anchor * S.w;
    y0 = S.y + 0.525 * S.h;
    c0 = Math.min(0.425 * S.h,0.64 * S.w);

    const bw = 0.30 * S.w;
    const bh = (bw * 2048) / 1360;
    balloonsEl.style.left = `${(anchor * S.w - bw * 0.494).toFixed(1)}px`;
    balloonsEl.style.top = `${(0.525 * S.h - c0 / 2 + c0 * 0.075 - bh * 0.946).toFixed(1)}px`;

    // Kitchen cover-fit mapping (2688 x 1520)
    const sc = Math.max(K.w / 2688, K.h / 1520);
    const ox = (K.w - 2688 * sc) / 2;
    const oy = (K.h - 1520 * sc) / 2;
    const dispH = 1520 * sc;

    const gx = K.x + ox + 0.489 * 2688 * sc;
    const gy = K.y + oy + 0.641 * 1520 * sc;
    c1 = (dispH * 0.2) / 0.83;
    x1 = gx;
    y1 = gy - c1 * 0.91 + c1 / 2;

    const hx = ox + 0.496 * 2688 * sc;
    const hy = oy + 0.125 * 1520 * sc;
    ktextEl.style.left = `${hx.toFixed(1)}px`;
    ktextEl.style.top = `${hy.toFixed(1)}px`;
    kitchenEl.style.setProperty("--kh", `${(dispH * 0.0285).toFixed(1)}px`);
    kitchenEl.style.setProperty("--kp", `${(dispH * 0.0205).toFixed(1)}px`);

    scrollEnd = Math.max(200, K.y - 0.093 * window.innerHeight);

    mSize = Math.ceil(Math.max(c0, c1) * 1.05);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const backing = Math.max(64, Math.round(mSize * dpr));
    [gS, gK].forEach(cv => {
      cv.style.width = mSize + "px";
      cv.style.height = mSize + "px";
      if (cv.width !== backing || cv.height !== backing) {
        cv.width = backing;
        cv.height = backing;
      }
    });
    forceRedraw = true;requestScene();
  }

  // Scroll & idle animation loop (§11)
  let sp=0,sceneRaf=0,sceneVisible=true,ambientStart=performance.now();
  const ambientDuration=2400;
  function requestScene(ambient=false){
    if(ambient)ambientStart=performance.now();
    if(!sceneRaf&&!document.hidden&&sceneVisible)sceneRaf=requestAnimationFrame(loop);
  }
  function loop(nowMs) {
    sceneRaf=0;if(document.hidden||!sceneVisible)return;
    const sy = window.scrollY || window.pageYOffset || 0;
    const target = sy / scrollEnd;
    if (motionPaused) {
      sp = target;
    } else {
      sp += (target - sp) * 0.18;
      if (Math.abs(target - sp) < 0.0005) sp = target;
    }

    const p = clamp(sp, 0, 1);
    const q = clamp((p - 0.02) / 0.9, 0, 1);
    const fall = Math.pow(q, 1.75);
    const sq = q * q * (3 - 2 * q);

    const t=(nowMs-ambientStart)/1000;
    const ambientProgress=clamp((nowMs-ambientStart)/ambientDuration);
    const envelope=Math.sin(Math.PI*ambientProgress);
    const idle=motionPaused?0:(1-clamp(p*12))*envelope;
    const bob = idle * Math.sin(1.9 * t) * 6;
    const sway = idle * Math.sin(1.3 * t) * 1.4;

    const x = x0 + (x1 - x0) * sq;
    const y = y0 + (y1 - y0) * fall + bob;
    const size = c0 + (c1 - c0) * sq;
    const tilt = Math.sin(q * Math.PI) * -9 + sway;

    const rawF = Math.round(clamp((q - 0.12) / 0.72, 0, 1) * (NF - 1));
    if(rawF!==lastDrawnFrame||forceRedraw){lastDrawnFrame=rawF;forceRedraw=false;drawGrill(rawF);}

    const scl = size / mSize;
    gS.style.transform = `translate(${(x - S.x - mSize / 2).toFixed(2)}px, ${(y - S.y - mSize / 2).toFixed(2)}px) rotate(${tilt.toFixed(2)}deg) scale(${scl.toFixed(4)})`;
    gK.style.transform = `translate(${(x - K.x - mSize / 2).toFixed(2)}px, ${(y - K.y - mSize / 2).toFixed(2)}px) rotate(${tilt.toFixed(2)}deg) scale(${scl.toFixed(4)})`;

    // Balloons release (§11.6)
    const r = clamp(p * 1.25, 0, 1);
    const bx = r * -0.06 * S.w;
    const by = bob - r * 1.25 * S.h;
    const brot = sway * 1.6 - r * 6;
    balloonsEl.style.transform = `translate(${bx.toFixed(2)}px, ${by.toFixed(2)}px) rotate(${brot.toFixed(2)}deg)`;

    document.body.classList.toggle("landed", p > 0.9);
    if(!motionPaused&&(Math.abs(target-sp)>.0005||(p<.09&&nowMs<ambientStart+ambientDuration)))requestScene();
  }

  window.__olla = {
    get p() { return clamp(sp, 0, 1); },
    get ready() { return atlasReady.filter(Boolean).length*16; },
    get raf() { return sceneRaf; },
    get sceneVisible() { return sceneVisible; },
    measure
  };

  let cardVisible=false;
  function syncPots(){if(!motionPaused&&!document.hidden&&cardVisible)potsVid.play().catch(()=>{});else potsVid.pause();}
  const sceneParts=new Map([[skyEl,true],[kitchenEl,true]]);
  const visibility=new IntersectionObserver(entries=>{
    for(const entry of entries){if(sceneParts.has(entry.target))sceneParts.set(entry.target,entry.isIntersecting);if(entry.target===cardEl)cardVisible=entry.isIntersecting;}
    sceneVisible=[...sceneParts.values()].some(Boolean);
    if(!sceneVisible){cancelAnimationFrame(sceneRaf);sceneRaf=0;}else requestScene();
    syncPots();
  },{threshold:0});
  visibility.observe(skyEl);visibility.observe(kitchenEl);visibility.observe(cardEl);
  window.addEventListener('resize',measure);
  window.addEventListener('scroll',()=>requestScene(),{passive:true});
  skyEl.addEventListener('pointerenter',()=>requestScene(true));
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(sceneRaf);sceneRaf=0;}else requestScene();syncPots();});
  window.addEventListener('pagehide',()=>{cancelAnimationFrame(sceneRaf);sceneRaf=0;potsVid.pause();});
  measure();
  if(document.fonts?.ready)document.fonts.ready.then(measure);

  // Interactive Cupboard Space-Saving Calculator
  const pansRange = document.getElementById("ollPansRange");
  const potsRange = document.getElementById("ollPotsRange");
  function updateCalculator() {
    const pans = Number(pansRange.value);
    const pots = Number(potsRange.value);
    document.getElementById("ollPansVal").textContent = `${pans} pieces`;
    document.getElementById("ollPotsVal").textContent = `${pots} pieces`;
    const oldCm = pans * 13 + pots * 12;
    const cols = pans + pots > 8 ? 2 : 1;
    const newCm = cols === 1 ? 28 + Math.round((pans + pots) * 1.8) : 54;
    const savedPct = Math.round(((oldCm - newCm) / oldCm) * 100);
    const savedCm = oldCm - newCm;

    document.getElementById("ollFootprintTxt").textContent = cols === 1 ? `${newCm} cm single column` : "54 cm twin columns";
    document.getElementById("ollOldWidth").textContent = `${oldCm} cm`;
    document.getElementById("ollNewWidth").textContent = `${newCm} cm (−${savedPct}%)`;
    document.getElementById("ollSavedSummary").textContent = `Reclaims ${savedCm} cm of prime counter & shelf space`;
    document.getElementById("ollOldBar").style.transform = `scaleX(${Math.min(1, oldCm / 155).toFixed(2)})`;
    document.getElementById("ollNewBar").style.transform = `scaleX(${Math.min(1, newCm / 155).toFixed(2)})`;
  }
  pansRange.addEventListener("input", updateCalculator);
  potsRange.addEventListener("input", updateCalculator);
  updateCalculator();

  // Local product-preview dialog; no reservation, order or delivery service.
  const modalBackdrop=document.getElementById('ollModalBackdrop'),modalTitle=document.getElementById('ollModalTitle'),modalFeedback=document.getElementById('ollModalFeedback');
  let returnFocus=null,inertStates=[];
  modalBackdrop.inert=true;
  document.querySelectorAll('[data-open-bundle]').forEach(btn=>btn.addEventListener('click',()=>{
    setMenu(false);returnFocus=btn;modalTitle.textContent=btn.getAttribute('data-open-bundle');modalFeedback.textContent='';
    inertStates=[...document.body.children].filter(el=>el!==modalBackdrop).map(el=>[el,el.inert]);inertStates.forEach(([el])=>el.inert=true);
    document.body.style.overflow='hidden';modalBackdrop.inert=false;modalBackdrop.classList.add('is-open');modalBackdrop.setAttribute('aria-hidden','false');document.getElementById('ollModalClose').focus();
  }));
  function closeModal(){modalBackdrop.classList.remove('is-open');modalBackdrop.setAttribute('aria-hidden','true');modalBackdrop.inert=true;inertStates.forEach(([el,value])=>el.inert=value);inertStates=[];document.body.style.overflow='';returnFocus?.focus();}
  document.getElementById('ollModalClose').addEventListener('click',closeModal);
  modalBackdrop.addEventListener('click',event=>{if(event.target===modalBackdrop)closeModal();});
  modalBackdrop.addEventListener('keydown',event=>{
    if(event.key==='Escape'){event.preventDefault();closeModal();return;}
    if(event.key!=='Tab')return;const items=[...modalBackdrop.querySelectorAll('button,a[href],input')].filter(el=>!el.disabled&&el.getClientRects().length),first=items[0],last=items[items.length-1];
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
  });
  document.getElementById('ollConfirmBagBtn').addEventListener('click',()=>{modalFeedback.textContent='Demo only — product preview selected. No order, reservation or delivery was created.';});

  // Section scroll reveals
  const io = new IntersectionObserver(entries => {
    entries.forEach(ent => {
      if(ent.isIntersecting){if(!motionPaused&&ent.target.animate)ent.target.animate([{opacity:0,transform:"translateY(18px)"},{opacity:1,transform:"none"}],{duration:450,easing:"cubic-bezier(.22,1,.36,1)"});ent.target.classList.add("is-in");io.unobserve(ent.target);}
    });
  }, { threshold: 0.14 });
  document.querySelectorAll(".oll-reveal").forEach(el => io.observe(el));
})();
