'use strict';
document.documentElement.classList.add('has-js');

(() => {
  const SHEETS = [
    "assets/img/pieces-1.webp",
    "assets/img/pieces-2.webp",
    "assets/img/pieces-3.webp"
  ];

  const LOOKS = [
    {
      name: "Somewhere Else",
      foot: 0.0501,
      full: "assets/img/look-1.webp",
      small: "assets/img/look-1.webp",
      pins: [[52, 44], [80, 40], [44, 57]],
      coat: "#d7d2c8",
      trouser: "#2b303a",
      pieces: [
        { name: "Ribbed Tank Top", kind: "Top", price: 36, sizes: ["S", "M", "L", "XL"] },
        { name: "Striped Open Shirt", kind: "Top", price: 74, sizes: ["S", "M", "L", "XL"] },
        { name: "Braided Belt", kind: "Accessory", price: 32, sizes: ["One size"] }
      ]
    },
    {
      name: "Dial-Up",
      foot: 0.0501,
      full: "assets/img/look-2.webp",
      small: "assets/img/look-2.webp",
      pins: [[76, 45], [54, 68], [45, 87]],
      coat: "#6e4f3a",
      trouser: "#c8bfa8",
      pieces: [
        { name: "Corduroy Trucker", kind: "Outerwear", price: 142, sizes: ["S", "M", "L", "XL"] },
        { name: "Pleated Shorts", kind: "Bottom", price: 64, sizes: ["S", "M", "L", "XL"] },
        { name: "Suede Moccasin", kind: "Shoes", price: 118, sizes: ["40", "41", "42", "43", "44", "45"] }
      ]
    },
    {
      name: "Long Walks",
      foot: 0.0656,
      full: "assets/img/look-3.webp",
      small: "assets/img/look-3.webp",
      pins: [[66, 47], [51, 64], [48, 87]],
      coat: "#2f4638",
      trouser: "#232528",
      pieces: [
        { name: "Polar Fleece Zip", kind: "Top", price: 92, sizes: ["S", "M", "L", "XL"] },
        { name: "Nylon Hike Shorts", kind: "Bottom", price: 58, sizes: ["S", "M", "L", "XL"] },
        { name: "Mesh Trainers", kind: "Shoes", price: 124, sizes: ["40", "41", "42", "43", "44", "45"] }
      ]
    },
    {
      name: "Low Battery",
      foot: 0.0582,
      full: "assets/img/look-4.webp",
      small: "assets/img/look-4.webp",
      pins: [[76, 47], [43, 70], [54, 88]],
      coat: "#d7b53c",
      trouser: "#4a4b4f",
      pieces: [
        { name: "Yellow Anorak Shell", kind: "Outerwear", price: 128, sizes: ["S", "M", "L", "XL"] },
        { name: "Fleece Joggers", kind: "Bottom", price: 72, sizes: ["S", "M", "L", "XL"] },
        { name: "Chunky Sandals", kind: "Shoes", price: 84, sizes: ["40", "41", "42", "43", "44", "45"] }
      ]
    },
    {
      name: "No Reply",
      foot: 0.065,
      full: "assets/img/look-5.webp",
      small: "assets/img/look-5.webp",
      pins: [[72, 41], [51, 68], [45, 89]],
      coat: "#1f2940",
      trouser: "#3c3d42",
      pieces: [
        { name: "Navy Rollneck Knit", kind: "Top", price: 118, sizes: ["S", "M", "L", "XL"] },
        { name: "Wool Trousers", kind: "Bottom", price: 106, sizes: ["S", "M", "L", "XL"] },
        { name: "Leather Mary Janes", kind: "Shoes", price: 134, sizes: ["40", "41", "42", "43", "44", "45"] }
      ]
    },
    {
      name: "Analog",
      foot: 0.047,
      full: "assets/img/look-6.webp",
      small: "assets/img/look-6.webp",
      pins: [[75, 45], [51, 70], [46, 88]],
      coat: "#584437",
      trouser: "#1b1b1d",
      pieces: [
        { name: "Corduroy Blazer", kind: "Outerwear", price: 156, sizes: ["S", "M", "L", "XL"] },
        { name: "Black Slim Jeans", kind: "Bottom", price: 98, sizes: ["S", "M", "L", "XL"] },
        { name: "Desert Boots", kind: "Shoes", price: 146, sizes: ["40", "41", "42", "43", "44", "45"] }
      ]
    },
    {
      name: "Rewind",
      foot: 0.0377,
      full: "assets/img/look-7.webp",
      small: "assets/img/look-7.webp",
      pins: [[69, 43], [51, 72], [56, 92]],
      coat: "#2c2c30",
      trouser: "#8c8273",
      pieces: [
        { name: "Faded Black Hoodie", kind: "Top", price: 86, sizes: ["S", "M", "L", "XL"] },
        { name: "Carpenter Trousers", kind: "Bottom", price: 94, sizes: ["S", "M", "L", "XL"] },
        { name: "Retro Court Sneaker", kind: "Shoes", price: 116, sizes: ["40", "41", "42", "43", "44", "45"] }
      ]
    },
    {
      name: "Out Of Office",
      foot: 0.0891,
      full: "assets/img/look-8.webp",
      small: "assets/img/look-8.webp",
      pins: [[65, 47], [43, 68], [60, 86]],
      coat: "#dfd9cc",
      trouser: "#5b6057",
      pieces: [
        { name: "Linen Camp Shirt", kind: "Top", price: 76, sizes: ["S", "M", "L", "XL"] },
        { name: "Pleated Bermuda", kind: "Bottom", price: 68, sizes: ["S", "M", "L", "XL"] },
        { name: "Leather Slides", kind: "Shoes", price: 62, sizes: ["40", "41", "42", "43", "44", "45"] }
      ]
    },
    {
      name: "Paper Maps",
      foot: 0.0588,
      full: "assets/img/look-9.webp",
      small: "assets/img/look-9.webp",
      pins: [[66, 41], [48, 72], [56, 88]],
      coat: "#354a3e",
      trouser: "#b9ab92",
      pieces: [
        { name: "Rugby Top", kind: "Top", price: 88, sizes: ["S", "M", "L", "XL"] },
        { name: "Tapered Khakis", kind: "Bottom", price: 84, sizes: ["S", "M", "L", "XL"] },
        { name: "Suede Low-Tops", kind: "Shoes", price: 122, sizes: ["40", "41", "42", "43", "44", "45"] }
      ]
    }
  ];

  // Procedural fallback figure SVG so offline / frame 0 renders crisp editorial silhouettes immediately
  function makeFallbackSilhouette(look) {
    const svg = `<svg focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 385" aria-hidden="true"><ellipse cx="110" cy="48" rx="22" ry="25" fill="#2b2623"/><path d="M62 84 C68 72 152 72 158 84 L172 192 L148 196 L142 126 L138 202 L82 202 L78 126 L72 196 L48 192 Z" fill="${look.coat}"/><path d="M82 198 L138 198 L146 340 L115 340 L110 245 L105 340 L74 340 Z" fill="${look.trouser}"/><rect x="72" y="340" width="32" height="16" rx="7" fill="#181818"/><rect x="116" y="340" width="32" height="16" rx="7" fill="#181818"/></svg>`;
    return "url('data:image/svg+xml;utf8," + encodeURIComponent(svg) + "')";
  }

  // Cart state per look & piece
  const cartState = LOOKS.map(l =>
    l.pieces.map(p => ({
      added: false,
      chosenSize: p.sizes.length > 1 ? p.sizes[1] : p.sizes[0],
      sizePicked: p.sizes.length === 1,
      pickerOpen: false
    }))
  );
  let bagCount = 0;

  // Motion control (Owner Rule 05/10/2026: ON by default regardless of OS setting)
  let motionPaused = false;
  const motionBtn = document.getElementById("motionToggleBtn");
  motionBtn.addEventListener("click", () => {
    motionPaused = !motionPaused;
    document.documentElement.dataset.motion = motionPaused ? "off" : "on";
    motionBtn.setAttribute("aria-pressed", String(motionPaused));
    motionBtn.textContent = motionPaused ? "MOTION: OFF" : "MOTION: ON";
    if (motionPaused) {
      stopAutoplay();cancelVisuals();cancelAnimationFrame(rafId);rafId=0;
      pos = goal;
      vel = 0;
      if(mode==="grid")renderGrid();else renderRing();
    } else {
      scheduleFrame();
    }
  });

  const visualJobs=new Map();
  function cancelVisuals(){for(const job of [...visualJobs.values()])job.cancel();visualJobs.clear();}
  function animateVisual(el,from,to,duration){
    const previous=visualJobs.get(el);if(previous)previous.cancel();
    if(motionPaused)return;
    if(typeof el.animate==='function'){
      const job=el.animate([from,to],{duration,easing:'cubic-bezier(.16,1,.3,1)'});
      visualJobs.set(el,job);job.onfinish=()=>{if(visualJobs.get(el)===job)visualJobs.delete(el);};return;
    }
    const start=performance.now(),a=Array.from(new DOMMatrix(from.transform==='none'?'':from.transform).toFloat64Array()),b=Array.from(new DOMMatrix(to.transform==='none'?'':to.transform).toFloat64Array());
    const finalTransform=el.style.transform,finalOpacity=el.style.opacity;let raf=0,done=false;
    const job={cancel(){done=true;cancelAnimationFrame(raf);el.style.transform=finalTransform;el.style.opacity=finalOpacity;visualJobs.delete(el);}};
    function tick(now){raf=0;if(done)return;const t=Math.max(0,Math.min(1,(now-start)/duration)),u=1-Math.pow(1-t,4);
      el.style.transform='matrix3d('+a.map((v,i)=>v+(b[i]-v)*u).join(',')+')';el.style.opacity=String(Number(from.opacity??1)+(Number(to.opacity??1)-Number(from.opacity??1))*u);
      if(t<1)raf=requestAnimationFrame(tick);else job.cancel();
    }
    visualJobs.set(el,job);tick(start);
  }

  // Live clock
  const clockEl = document.getElementById("nwhClock");
  function updateClock() {
    try {
      clockEl.textContent = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date());
    } catch {
      clockEl.textContent = "14:08";
    }
  }
  updateClock();
  setInterval(updateClock, 30000);

  // Seeded 25x25 decorative code mark (seed = 7)
  function buildCodeMark() {
    let seed = 7;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    const inFinder = (r, c) => {
      const check = (r0, c0) => r >= r0 && r < r0 + 7 && c >= c0 && c < c0 + 7;
      return check(0, 0) || check(0, 18) || check(18, 0);
    };
    const finderBit = (r, c, r0, c0) => {
      const lr = r - r0, lc = c - c0;
      if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
      if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
      return false;
    };
    let d = "";
    for (let r = 0; r < 25; r++) {
      for (let c = 0; c < 25; c++) {
        let on = false;
        if (r < 7 && c < 7) on = finderBit(r, c, 0, 0);
        else if (r < 7 && c >= 18) on = finderBit(r, c, 0, 18);
        else if (r >= 18 && c < 7) on = finderBit(r, c, 18, 0);
        else if (!inFinder(r, c)) on = rand() > 0.52;
        if (on) d += `M${c} ${r}h1v1h-1z`;
      }
    }
    document.getElementById("nwhCodemark").innerHTML = `<svg focusable="false" viewBox="0 0 25 25" aria-hidden="true"><path d="${d}" fill="#000"/></svg>`;
  }
  buildCodeMark();

  // DOM refs
  const deck = document.getElementById("deck");
  const stage = document.getElementById("nwhStage");
  const crowd = document.getElementById("nwhCrowd");
  const gridCaps = document.getElementById("nwhGridCaps");
  const sweep = document.getElementById("nwhSweep");
  const cursor = document.getElementById("nwhCursor");
  const cursorLabel = document.getElementById("nwhCursorLabel");
  const live = document.getElementById("nwhLive");
  const counterEl = document.getElementById("nwhCounter");
  const lookTitleEl = document.getElementById("nwhLookTitle");
  const dockPiecesEl = document.getElementById("nwhDockPieces");
  const autoBtn = document.getElementById("nwhAutoBtn");
  const autoIcon = document.getElementById("nwhAutoIcon");
  const ringBtn = document.getElementById("nwhRingBtn");
  const gridBtn = document.getElementById("nwhGridBtn");
  const focusEl = document.getElementById("nwhFocus");
  const focusStage = document.getElementById("nwhFocusStage");
  const focusNum = document.getElementById("nwhFocusNum");
  const focusName = document.getElementById("nwhFocusName");
  const receiptEl = document.getElementById("nwhReceipt");
  const rcpLook = document.getElementById("nwhRcpLook");
  const rcpLines = document.getElementById("nwhRcpLines");
  const rcpMsg = document.getElementById("nwhRcpMsg");
  const rcpSub = document.getElementById("nwhRcpSub");
  const rcpDisc = document.getElementById("nwhRcpDisc");
  const rcpTotal = document.getElementById("nwhRcpTotal");
  const wholeBtn = document.getElementById("nwhWholeBtn");
  const wholeLabel = document.getElementById("nwhWholeLabel");
  const drawerEl = document.getElementById("nwhDrawer");
  const drawerList = document.getElementById("nwhDrawerList");
  const looksBtn = document.getElementById("nwhLooksBtn");
  const bagCountEl = document.getElementById("nwhBagCount");
  const toastEl = document.getElementById("nwhToast");

  let modalReturn=null,modalInert=[];
  function lockModal(panel){
    modalReturn=document.activeElement;modalInert=[];
    let branch=panel;
    while(branch.parentElement&&branch!==document.body){
      for(const sibling of branch.parentElement.children)if(sibling!==branch){modalInert.push([sibling,sibling.inert]);sibling.inert=true;}
      branch=branch.parentElement;
    }
    document.body.style.overflow='hidden';panel.inert=false;
  }
  function unlockModal(){for(const [el,state]of modalInert)el.inert=state;modalInert=[];document.body.style.overflow='';if(modalReturn&&modalReturn.isConnected)modalReturn.focus();}
  function trapModal(panel,event){
    if(event.key!=='Tab')return;
    const items=[...panel.querySelectorAll('button,a[href],input,[tabindex="0"]')].filter(el=>!el.disabled&&!el.closest('[inert]')&&el.getClientRects().length&&getComputedStyle(el).visibility==='visible');
    if(!items.length)return;const first=items[0],last=items[items.length-1];
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
  }
  focusEl.inert=true;drawerEl.inert=true;
  focusEl.addEventListener('keydown',event=>trapModal(focusEl,event));
  drawerEl.addEventListener('keydown',event=>trapModal(drawerEl,event));

  // Build 9 models on stage + grid captions + drawer list + archive cards
  const modelEls = [];
  const figMediaEls = [];
  const hitEls = [];
  const gridCapEls = [];

  LOOKS.forEach((look, i) => {
    const fallbackBg = makeFallbackSilhouette(look);
    const m = document.createElement("div");
    m.className = "nwh-model";
    m.dataset.index = String(i);
    m.innerHTML = `
      <div class="nwh-figure">
        <span class="nwh-floor-shadow"></span>
        <div class="nwh-fig-media" style="transform:translateY(${(look.foot * 100).toFixed(2)}%);background-image:${fallbackBg};"></div>
        <button type="button" class="nwh-hit" aria-label="Look 0${i + 1}: ${look.name}"></button>
      </div>
    `;
    crowd.appendChild(m);
    modelEls.push(m);
    const mediaEl = m.querySelector(".nwh-fig-media");
    figMediaEls.push(mediaEl);
    const hit = m.querySelector(".nwh-hit");
    hitEls.push(hit);

    // Preload real Higgs WebP cutout cleanly via JS Image
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      look.loadedUrl = img.src;
      mediaEl.style.backgroundImage = `url("${img.src}")`;
      const ledgerFig = document.querySelector(`[data-ledger-fig="${i}"]`);
      if (ledgerFig) ledgerFig.style.backgroundImage = `url("${img.src}")`;
    };
    img.src = window.innerWidth < 810 ? look.small : look.full;

    const gc = document.createElement("div");
    gc.className = "nwh-grid-cap nwh-cap tabular-nums";
    gc.textContent = `0${i + 1}  ${look.name.toUpperCase()}`;
    gridCaps.appendChild(gc);
    gridCapEls.push(gc);

    hit.addEventListener("click", () => {
      if (performance.now() - lastDragEnd < 60) return;
      stopAutoplay();
      if (mode === "grid") {
        setMode("ring", true);
        goal = i;
        pos = i;
        vel = 0;
        setActiveLook(i, false);
        renderRing();
        openFocus();
        return;
      }
      const diff = shortestIndexDelta(activeIdx, i);
      if (diff === 0) {
        openFocus();
      } else {
        goal = Math.round(goal) + diff;
        setActiveLook(mod9(Math.round(goal)), true);
        scheduleFrame();
      }
    });
  });

  function formatMoney(n) {
    return Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`;
  }
  function mod9(n) {
    return ((n % 9) + 9) % 9;
  }
  function shortestIndexDelta(from, to) {
    let d = mod9(to - from);
    if (d > 4) d -= 9;
    return d;
  }

  // Build Drawer & Archive Ledger
  function buildDrawerAndLedger() {
    drawerList.innerHTML = "";
    const ledgerGrid = document.getElementById("nwhLedgerGrid");


    LOOKS.forEach((look, i) => {
      const total = look.pieces.reduce((s, p) => s + p.price, 0);
      const li = document.createElement("li");
      li.innerHTML = `
        <button type="button" class="nwh-drawer-row ${i === 0 ? "is-current" : ""}" data-drawer-idx="${i}">
          <span class="nwh-cap tabular-nums">0${i + 1}</span>
          <span class="nwh-drawer-name">${look.name}</span>
          <span class="nwh-drawer-meta">3 pieces · ${formatMoney(total)}</span>
        </button>
      `;
      li.querySelector("button").addEventListener("click", () => {
        stopAutoplay();
        closeDrawer();
        if (mode === "grid") setMode("ring");
        const diff = shortestIndexDelta(mod9(Math.round(goal)), i);
        goal = Math.round(goal) + diff;
        setActiveLook(i, true);
        scheduleFrame();
      });
      drawerList.appendChild(li);

      const card = ledgerGrid.children[i];
      card.querySelector("[data-jump-look]").addEventListener("click", event => {
        event.preventDefault();
        deck.scrollIntoView({ behavior: motionPaused ? "auto" : "smooth" });
        stopAutoplay();
        if (mode === "grid") setMode("ring");
        const diff = shortestIndexDelta(mod9(Math.round(goal)), i);
        goal = Math.round(goal) + diff;
        setActiveLook(i, true);
        scheduleFrame();
      });

    });
  }
  buildDrawerAndLedger();

  // Ring physics & state
  let W = window.innerWidth;
  let H = window.innerHeight;
  let isMobile = W < 810;
  let modelH = 500;
  let frontScale = 1.165;
  let dragPx = 360;
  let mode = "ring";
  let focusOpen = false;
  let drawerOpen = false;
  let receiptHover = false;
  let stageVisible = true;

  let pos = -1.15;
  let goal = 0;
  let vel = 0;
  let activeIdx = 0;
  let rafId = 0;
  let lastFrameTime = 0;

  function measureStage() {
    cancelVisuals();
    const rect = stage.getBoundingClientRect();
    W = rect.width || window.innerWidth;
    H = rect.height || window.innerHeight;
    isMobile = window.innerWidth < 810;
    const bottomPad = isMobile ? 168 : 120;
    const topPad = 136;
    modelH = Math.max(200, Math.round((H - bottomPad - 18 - topPad) / 1.12));
    stage.style.setProperty("--model-h", modelH + "px");
    frontScale = isMobile ? 1.12 : 1.165;
    dragPx = Math.max(isMobile ? 90 : 120, W * 0.3);
    if (mode === "grid") renderGrid();
    else renderRing();
  }

  const ro = new ResizeObserver(() => measureStage());
  ro.observe(stage);

  const STEP = (Math.PI * 2) / 9;
  function wrapAngle(a) {
    while (a <= -Math.PI) a += Math.PI * 2;
    while (a > Math.PI) a -= Math.PI * 2;
    return a;
  }

  function renderRing() {
    const bottomPad = isMobile ? 168 : 120;
    const topPad = 136;
    const R = W * (isMobile ? 0.84 : 0.44);
    const P = W * (isMobile ? 1.1 : 0.8);
    const bodyW = modelH * (4 / 7);
    const yNear = H - bottomPad - 40;
    const yFar = topPad + (H - topPad) * 0.06 - 40;

    for (let i = 0; i < 9; i++) {
      const a = wrapAngle((i - pos) * STEP);
      const k = P / (P + R * (1 - Math.cos(a)));
      const dist = Math.abs(a) / STEP;
      const near = Math.max(0, Math.min(1, 1 - dist));
      const scale = k * (1 + (frontScale - 1) * near);
      const x = W / 2 + R * Math.sin(a) * k;
      const y = yFar + (yNear - yFar) * k + (isMobile ? 0 : H * 0.03 * near);
      const blur = dist <= 1 ? 1.8 * dist : Math.min(1.8 + (dist - 1) * 2, 6.5);
      const halfScaledW = (bodyW * scale) / 2;
      const out = x + halfScaledW < -4 || x - halfScaledW > W + 4;
      const op = out ? 0 : 1;

      const el = modelEls[i];
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${(y - H).toFixed(1)}px, 0) translateX(-50%) scale(${scale.toFixed(4)})`;
      el.style.zIndex = String(Math.round(scale * 1000));
      const opStr = String(op);
      if (el.dataset.op !== opStr) {
        el.dataset.op = opStr;
        el.style.opacity = opStr;
        el.style.visibility = out ? "hidden" : "visible";
        el.style.pointerEvents = op < 0.5 ? "none" : "auto";
      }
      const filterStr = blur < 0.08 ? "none" : `blur(${blur.toFixed(2)}px)`;
      if (el.dataset.flt !== filterStr) {
        el.dataset.flt = filterStr;
        el.style.filter = filterStr;
      }
      hitEls[i].tabIndex = i === activeIdx ? 0 : -1;
    }
  }

  function renderGrid() {
    const top = isMobile ? 72 : 80;
    const rowH = (H - (isMobile ? 104 : 96) - top) / 3;
    const colW = W / 3;
    const scale = Math.min(rowH - 40, colW * (7 / 4) * 0.92) / modelH;

    for (let i = 0; i < 9; i++) {
      const row = Math.floor(i / 3);
      const col = i % 3;
      const x = colW * (col + 0.5);
      const y = top + rowH * (row + 1) - 32;
      const el = modelEls[i];
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${(y - H).toFixed(1)}px, 0) translateX(-50%) scale(${scale.toFixed(4)})`;
      el.style.opacity = "1";
      el.style.visibility = "visible";
      el.style.pointerEvents = "auto";
      el.style.filter = "none";
      el.style.zIndex = String(10 + row);
      el.dataset.op = "1";
      el.dataset.flt = "none";
      hitEls[i].tabIndex = 0;

      const cap = gridCapEls[i];
      cap.style.left = `${x.toFixed(1)}px`;
      cap.style.top = `${(y + 12).toFixed(1)}px`;
      cap.classList.toggle("is-active", i === activeIdx);
    }
  }

  const STIFFNESS = 95;
  const DAMPING = 2 * Math.sqrt(STIFFNESS);

  function tick(now) {
    rafId = 0;
    if (mode !== "ring" || document.hidden || !stageVisible) return;
    if (motionPaused) {
      pos = goal;
      vel = 0;
      renderRing();
      stage.classList.remove("is-moving");
      return;
    }
    const dt = Math.min(0.034, lastFrameTime ? (now - lastFrameTime) / 1000 : 0.016);
    lastFrameTime = now;
    const subDt = dt / 3;
    for (let s = 0; s < 3; s++) {
      const acc = -STIFFNESS * (pos - goal) - DAMPING * vel;
      vel += acc * subDt;
      pos += vel * subDt;
    }
    renderRing();
    if (Math.abs(pos - goal) <= 0.0005 && Math.abs(vel) <= 0.0005 && !isDragging) {
      pos = goal;
      vel = 0;
      renderRing();
      stage.classList.remove("is-moving");
      lastFrameTime = 0;
    } else if (stageVisible) {
      stage.classList.add("is-moving");
      rafId = requestAnimationFrame(tick);
    }
  }

  function scheduleFrame() {
    cancelVisuals();
    if (!rafId && mode === "ring" && stageVisible && !document.hidden) {
      lastFrameTime = 0;
      rafId = requestAnimationFrame(tick);
    }
  }

  // Dock piece thumbnails & active look updates
  function renderDockPieces(idx, animate) {
    const look = LOOKS[idx];
    const sheetIdx = Math.floor(idx / 3);
    const row = idx % 3;
    dockPiecesEl.innerHTML = "";
    look.pieces.forEach((p, c) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nwh-piece-pill" + (animate && !motionPaused ? " is-rising" : "");
      if (animate && !motionPaused) btn.style.animationDelay = `${c * 70}ms`;
      const bgPos = `${c * 50}% ${row * 50}%`;
      btn.innerHTML = `
        <span class="nwh-piece-thumb">
          <span class="nwh-piece-thumb-img" style="background-image:url('${SHEETS[sheetIdx]}');background-position:${bgPos};"></span>
        </span>
        <span class="nwh-piece-meta">
          <span class="nwh-piece-name nwh-cap">${p.name}</span>
          <span class="nwh-piece-price">${formatMoney(p.price)}</span>
        </span>
      `;
      btn.addEventListener("click", () => {
        stopAutoplay();
        openFocus(c);
      });
      dockPiecesEl.appendChild(btn);
    });
  }

  function triggerSweep() {
    if (motionPaused) return;
    sweep.classList.remove("is-sweeping");
    void sweep.offsetWidth;
    sweep.classList.add("is-sweeping");
  }

  function setActiveLook(idx, animate = true) {
    const changed = idx !== activeIdx;
    activeIdx = idx;
    const look = LOOKS[idx];
    counterEl.textContent = `0${idx + 1} / 09`;
    lookTitleEl.textContent = look.name.toUpperCase();
    if (animate && changed && !motionPaused) {
      lookTitleEl.classList.remove("is-swapping");
      void lookTitleEl.offsetWidth;
      lookTitleEl.classList.add("is-swapping");
      triggerSweep();
    }
    live.textContent = `Look ${idx + 1}: ${look.name}`;
    renderDockPieces(idx, animate && changed);
    renderReceipt(idx);
    drawerList.querySelectorAll(".nwh-drawer-row").forEach((b, j) => b.classList.toggle("is-current", j === idx));
    gridCapEls.forEach((c, j) => c.classList.toggle("is-active", j === idx));
    if (focusOpen && changed) closeFocus();
    resetAutoplayTimer();
  }

  // Autoplay
  let autoplayOn = true;
  let autoTimer = 0;
  function updateAutoUi() {
    autoBtn.setAttribute("aria-pressed", String(autoplayOn));
    autoIcon.innerHTML = autoplayOn
      ? '<rect x="2.2" y="2" width="2.4" height="8" fill="currentColor"></rect><rect x="7.4" y="2" width="2.4" height="8" fill="currentColor"></rect>'
      : '<path d="M3 2l7 4-7 4z" fill="currentColor"></path>';
  }
  function resetAutoplayTimer() {
    clearTimeout(autoTimer);
    if (!autoplayOn || motionPaused || !stageVisible || document.hidden) return;
    autoTimer = setTimeout(() => {
      if (!document.hidden && stageVisible && !isDragging && !receiptHover && !focusOpen && mode === "ring" && !drawerOpen) {
        goal = Math.round(goal) + 1;
        setActiveLook(mod9(Math.round(goal)), true);
        scheduleFrame();
      }
      resetAutoplayTimer();
    }, 5000);
  }
  function stopAutoplay() {
    autoplayOn = false;
    clearTimeout(autoTimer);
    updateAutoUi();
  }
  autoBtn.addEventListener("click", () => {
    autoplayOn = !autoplayOn;
    updateAutoUi();
    if (autoplayOn) resetAutoplayTimer();
    else clearTimeout(autoTimer);
  });
  document.getElementById("nwhNextBtn").addEventListener("click", () => {
    stopAutoplay();
    if (mode === "grid") setMode("ring");
    goal = Math.round(goal) + 1;
    setActiveLook(mod9(Math.round(goal)), true);
    scheduleFrame();
  });

  // Mode switch (Ring <-> Grid)
  let morphTimer = 0;
  function setMode(nextMode, instant = false) {
    if (mode === nextMode) return;
    const fromFrames=modelEls.map(el=>({transform:getComputedStyle(el).transform,opacity:getComputedStyle(el).opacity}));
    cancelVisuals();
    mode = nextMode;
    const toGrid = mode === "grid";
    ringBtn.setAttribute("aria-pressed", String(!toGrid));
    gridBtn.setAttribute("aria-pressed", String(toGrid));
    deck.classList.toggle("is-grid-mode", toGrid);
    stage.classList.toggle("is-grid", toGrid);
    stage.setAttribute("aria-roledescription", toGrid ? "grid of looks" : "carousel");

    clearTimeout(morphTimer);stage.classList.remove('is-morphing');
    modelEls.forEach(el=>{el.style.transitionDelay='0s';});
    if (toGrid) {
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      renderGrid();
    } else {
      pos = activeIdx;
      goal = activeIdx;
      vel = 0;
      renderRing();
    }
    if(!instant&&!motionPaused)modelEls.forEach((el,i)=>animateVisual(el,fromFrames[i],{transform:getComputedStyle(el).transform,opacity:getComputedStyle(el).opacity},1250));
  }
  ringBtn.addEventListener("click", () => { stopAutoplay(); setMode("ring"); });
  gridBtn.addEventListener("click", () => { stopAutoplay(); setMode("grid"); });

  // Pointer dragging on stage
  let isDragging = false;
  let ptrDown = false;
  let ptrId = -1;
  let startX = 0, startY = 0, startGoal = 0;
  let trail = [];
  let lastDragEnd = 0;

  stage.addEventListener("pointerdown", e => {
    if (mode !== "ring" || focusOpen || (e.pointerType === "mouse" && e.button !== 0)) return;
    ptrDown = true;
    isDragging = false;
    ptrId = e.pointerId;
    startX = e.clientX;
    startY = e.clientY;
    startGoal = goal;
    trail = [{ x: e.clientX, t: performance.now() }];
  });

  stage.addEventListener("pointermove", e => {
    updateCursorPointer(e);
    if (!ptrDown || e.pointerId !== ptrId) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (!isDragging) {
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
        ptrDown = false;
        return;
      }
      if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        isDragging = true;
        try { stage.setPointerCapture(ptrId); } catch {}
        stage.classList.add("is-dragging");
        stopAutoplay();
      } else {
        return;
      }
    }
    goal = startGoal - dx / dragPx;
    const nextIdx = mod9(Math.round(goal));
    if (nextIdx !== activeIdx) setActiveLook(nextIdx, true);
    trail.push({ x: e.clientX, t: performance.now() });
    if (trail.length > 6) trail.shift();
    scheduleFrame();
  });

  function finishDrag(e) {
    if (!ptrDown || e.pointerId !== ptrId) return;
    ptrDown = false;
    if (!isDragging) return;
    isDragging = false;
    stage.classList.remove("is-dragging");
    lastDragEnd = performance.now();
    const first = trail[0];
    const last = trail[trail.length - 1];
    const dt = Math.max(1, last.t - first.t);
    const v = (last.x - first.x) / dt;
    const dx = last.x - startX;
    const base = Math.round(startGoal);
    let target = base;
    if (isMobile) {
      if (Math.abs(dx) > 30 || Math.abs(v) > 0.3) {
        target = base + ((dx < 0 || v < -0.3) ? 1 : -1);
      }
    } else {
      target = Math.round(goal - (v * 160) / dragPx);
      if (target === base && Math.abs(v) > 0.3) target = base + (v < 0 ? 1 : -1);
      target = Math.max(base - 2, Math.min(base + 2, target));
    }
    goal = target;
    setActiveLook(mod9(target), true);
    scheduleFrame();
  }
  stage.addEventListener("pointerup", finishDrag);
  stage.addEventListener("pointercancel", finishDrag);

  // Horizontal wheel
  let wheelAcc = 0;
  let wheelLocked = false;
  stage.addEventListener("wheel", e => {
    if (mode !== "ring" || focusOpen) return;
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    stopAutoplay();
    if (wheelLocked) return;
    wheelAcc += e.deltaX;
    if (Math.abs(wheelAcc) > 45) {
      goal = Math.round(goal) + (wheelAcc > 0 ? 1 : -1);
      wheelAcc = 0;
      wheelLocked = true;
      setActiveLook(mod9(Math.round(goal)), true);
      scheduleFrame();
      setTimeout(() => { wheelLocked = false; }, 520);
    }
  }, { passive: false });

  // Keyboard navigation
  stage.addEventListener("keydown", e => {
    if (focusOpen) return;
    if (e.target!==stage && !e.target.matches(".nwh-hit"))return;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      stopAutoplay();
      const step = e.key === "ArrowRight" ? 1 : -1;
      if (mode === "grid") {
        const ni = mod9(activeIdx + step);
        goal = ni; pos = ni;
        setActiveLook(ni, false);
        renderGrid();hitEls[ni].focus();
      } else {
        goal = Math.round(goal) + step;
        setActiveLook(mod9(Math.round(goal)), true);
        scheduleFrame();
        if(e.target.matches(".nwh-hit"))hitEls[mod9(Math.round(goal))].focus({preventScroll:true});
      }
    } else if (mode === "grid" && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      e.preventDefault();
      const ni = mod9(activeIdx + (e.key === "ArrowDown" ? 3 : -3));
      goal = ni; pos = ni;
      setActiveLook(ni, false);
      renderGrid();hitEls[ni].focus();
    } else if (e.key === "Enter" && e.target===stage) {
      e.preventDefault();
      stopAutoplay();
      openFocus();
    }
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      if (focusOpen) closeFocus();
      else if (drawerOpen) closeDrawer();
    }
  });

  // Follow cursor (fine pointer)
  let curX = -200, curY = -200, goalCurX = -200, goalCurY = -200;
  let curInside = false;
  let curScale = 0.3;
  let curRaf = 0;

  function updateCursorPointer(e) {
    if (e.pointerType && e.pointerType !== "mouse") return;
    const rect = stage.getBoundingClientRect();
    goalCurX = e.clientX - rect.left;
    goalCurY = e.clientY - rect.top;
    if (!curInside) {
      curInside = true;
      curX = goalCurX;
      curY = goalCurY;
    }
    const hitModel = e.target.closest(".nwh-model");
    cursor.classList.toggle("is-on", !focusOpen);
    cursor.classList.remove("is-view", "is-dot", "is-drag");
    if (isDragging) {
      cursor.classList.add("is-drag");
      cursorLabel.textContent = "DRAG";
      curScale = 0.74;
    } else if (hitModel) {
      const idx = Number(hitModel.dataset.index);
      if (mode === "grid" || idx === activeIdx) {
        cursor.classList.add("is-view");
        cursorLabel.textContent = "VIEW";
        curScale = 1;
      } else {
        cursor.classList.add("is-dot");
        curScale = 0.2;
      }
    } else {
      cursorLabel.textContent = "DRAG";
      curScale = 1;
    }
    if (!curRaf) curRaf = requestAnimationFrame(stepCursor);
  }
  function stepCursor() {
    curRaf = 0;
    if (!curInside) return;
    const factor = motionPaused ? 1 : 0.18;
    curX += (goalCurX - curX) * factor;
    curY += (goalCurY - curY) * factor;
    cursor.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) scale(${curScale})`;
    if (Math.hypot(goalCurX - curX, goalCurY - curY) > 0.4) {
      curRaf = requestAnimationFrame(stepCursor);
    }
  }
  stage.addEventListener("pointerleave", () => {
    curInside = false;
    cursor.classList.remove("is-on");
  });

  // Focus Look View + FLIP zoom + Pins + Receipt
  let activePinEls = [];
  function openFocus(highlightPiece = -1) {
    stopAutoplay();
    if(focusOpen)return;
    lockModal(focusEl);focusOpen = true;
    const look = LOOKS[activeIdx];
    focusNum.textContent = `0${activeIdx + 1}.`;
    focusName.textContent = look.name;
    deck.classList.add("is-focus-open");
    focusEl.classList.add("is-open");
    focusEl.setAttribute("aria-hidden", "false");
    receiptEl.classList.add("is-open");
    receiptEl.setAttribute("aria-hidden", "false");
    cursor.classList.remove("is-on");

    focusStage.innerHTML = "";
    const areaRect = focusStage.getBoundingClientRect();
    const h = Math.max(160, Math.min(areaRect.height, areaRect.width / (4 / 7)));
    const fig = document.createElement("div");
    fig.className = "nwh-focus-fig";
    fig.style.height = `${h.toFixed(1)}px`;
    const bg = look.loadedUrl ? `url("${look.loadedUrl}")` : makeFallbackSilhouette(look);
    fig.innerHTML = `
      <span class="nwh-floor-shadow"></span>
      <div class="nwh-fig-media" style="transform:translateY(${(look.foot * 100).toFixed(2)}%);"></div>
      <div class="nwh-pins-layer" style="transform:translateY(${(look.foot * 100).toFixed(2)}%);"></div>
    `;
    focusStage.appendChild(fig);
    fig.querySelector(".nwh-fig-media").style.backgroundImage=bg;

    // Build 3 garment pins
    const pinsLayer = fig.querySelector(".nwh-pins-layer");
    activePinEls = [];
    look.pins.forEach(([px, py], pIdx) => {
      const piece = look.pieces[pIdx];
      const pin = document.createElement("button");
      pin.type = "button";
      pin.className = "nwh-pin";
      pin.setAttribute("aria-label",`${piece.name}, ${formatMoney(piece.price)}. Show receipt item.`);
      pin.style.left = px + "%";
      pin.style.top = py + "%";
      const flipLeft = px > 62;
      pin.innerHTML = `
        <span class="nwh-pin-dot nwh-cap tabular-nums" style="transition-delay:${(0.45 + pIdx * 0.11).toFixed(2)}s">0${pIdx + 1}</span>
        <span class="nwh-pin-tip ${flipLeft ? "is-left" : ""}">
          <span class="nwh-cap">${piece.name}</span>
          <i style="font-size:12px;color:var(--muted);">${formatMoney(piece.price)}</i>
        </span>
      `;
      pin.addEventListener("mouseenter", () => setHotPiece(pIdx));
      pin.addEventListener("mouseleave", () => setHotPiece(-1));
      pin.addEventListener("click", ev => {
        ev.stopPropagation();
        setHotPiece(pIdx);
        const lineEl = rcpLines.querySelector(`[data-rcp-piece="${pIdx}"]`);
        if (lineEl) lineEl.scrollIntoView({ behavior: motionPaused ? "auto" : "smooth", block: "nearest" });
      });
      pinsLayer.appendChild(pin);
      activePinEls.push(pin);
    });

    // FLIP from front ring figure
    const ringFig = modelEls[activeIdx].querySelector(".nwh-figure");
    if (ringFig && !motionPaused) {
      const r1 = ringFig.getBoundingClientRect();
      const r2 = fig.getBoundingClientRect();
      if (r2.height > 0) {
        const dx = r1.left - r2.left;
        const dy = r1.bottom - r2.bottom;
        const sc = r1.height / r2.height;
        animateVisual(fig,{transform:`matrix(${sc},0,0,${sc},${dx},${dy})`,opacity:1},{transform:'none',opacity:1},750);
      }
    }

    renderReceipt(activeIdx);
    if (highlightPiece >= 0) setHotPiece(highlightPiece);
    document.getElementById("nwhFocusClose").focus();
  }

  function closeFocus() {
    if (!focusOpen) return;
    focusOpen = false;focusEl.inert=true;
    deck.classList.remove("is-focus-open");
    focusEl.classList.remove("is-open");
    focusEl.setAttribute("aria-hidden", "true");
    receiptEl.classList.remove("is-open");
    receiptEl.setAttribute("aria-hidden", "true");
    setHotPiece(-1);unlockModal();
  }

  focusStage.addEventListener("click", e => {
    if (e.target === focusStage) closeFocus();
  });
  document.getElementById("nwhFocusClose").addEventListener("click", closeFocus);
  document.getElementById("nwhShopFitBtn").addEventListener("click", () => openFocus());
  document.getElementById("nwhBagBtn").addEventListener("click", () => {
    if (focusOpen) closeFocus();
    else openFocus();
  });

  function setHotPiece(pIdx) {
    activePinEls.forEach((p, i) => p.classList.toggle("is-hot", i === pIdx));
    rcpLines.querySelectorAll(".nwh-rcp-item").forEach((el, i) => el.classList.toggle("is-hot", i === pIdx));
  }

  let toastTimer = 0;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2500);
  }

  function bumpBag(delta) {
    bagCount += delta;
    bagCountEl.textContent = String(bagCount);
    bagCountEl.classList.remove("is-bumping");
    void bagCountEl.offsetWidth;
    bagCountEl.classList.add("is-bumping");
    setTimeout(() => bagCountEl.classList.remove("is-bumping"), 520);
  }

  // Receipt renderer & cart actions
  receiptEl.addEventListener("mouseenter", () => { receiptHover = true; });
  receiptEl.addEventListener("mouseleave", () => { receiptHover = false; setHotPiece(-1); });

  function renderReceipt(idx) {
    const oldFocus=document.activeElement;
    const oldPiece=oldFocus?.closest('[data-rcp-piece]')?.dataset.rcpPiece;
    const oldSize=oldFocus?.dataset.sz;
    const oldClass=oldFocus?.classList.contains('nwh-size-confirm')?'nwh-size-confirm':'nwh-rcp-chip';
    const look = LOOKS[idx];
    const states = cartState[idx];
    rcpLook.textContent = `LOOK 0${idx + 1} — ${look.name.toUpperCase()}`;
    rcpLines.innerHTML = "";
    rcpMsg.textContent = "";

    const subtotal = look.pieces.reduce((s, p) => s + p.price, 0);
    const discount = Math.round(subtotal * 10) / 100;
    const total = Math.round((subtotal - discount) * 100) / 100;
    rcpSub.textContent = formatMoney(subtotal);
    rcpDisc.textContent = "−" + formatMoney(discount);
    rcpTotal.textContent = formatMoney(total);

    look.pieces.forEach((p, pIdx) => {
      const st = states[pIdx];
      const item = document.createElement("div");
      item.className = "nwh-rcp-item";
      item.dataset.rcpPiece = String(pIdx);
      const chipLabel = st.added ? "IN BAG" : (st.pickerOpen ? "CLOSE" : "ADD");
      item.innerHTML = `
        <div class="nwh-rcp-grid">
          <span class="nwh-rcp-num nwh-cap tabular-nums">0${pIdx + 1}</span>
          <span class="nwh-cap">${p.name}</span>
          <span class="nwh-rcp-price tabular-nums">${formatMoney(p.price)}</span>
          <span class="nwh-rcp-kind nwh-cap">${p.kind}${st.added ? " · " + st.chosenSize : ""}</span>
          <button type="button" class="nwh-rcp-chip nwh-cap ${st.added ? "is-inbag" : ""}">${chipLabel}</button>
        </div>
        <div class="nwh-size-picker ${st.pickerOpen ? "is-open" : ""}">
          <div class="nwh-size-row">
            ${p.sizes.map(sz => `<button type="button" class="nwh-size-chip nwh-cap" data-sz="${sz}" aria-pressed="${st.chosenSize === sz}">${sz}</button>`).join("")}
          </div>
          <button type="button" class="nwh-size-confirm nwh-cap">ADD TO BAG</button>
        </div>
      `;
      item.addEventListener("mouseenter", () => setHotPiece(pIdx));

      item.querySelector(".nwh-rcp-chip").addEventListener("click", () => {
        stopAutoplay();
        if (st.added) return;
        if (p.sizes.length === 1) {
          st.added = true;
          st.sizePicked = true;
          bumpBag(1);
          showToast("ITEM ADDED TO YOUR BAG.");
          renderReceipt(idx);
          return;
        }
        st.pickerOpen = !st.pickerOpen;
        renderReceipt(idx);
      });

      item.querySelectorAll(".nwh-size-chip").forEach(chip => {
        chip.addEventListener("click", () => {
          st.chosenSize = chip.dataset.sz;
          st.sizePicked = true;
          renderReceipt(idx);
        });
      });

      item.querySelector(".nwh-size-confirm").addEventListener("click", () => {
        st.sizePicked = true;
        st.pickerOpen = false;
        if (!st.added) {
          st.added = true;
          bumpBag(1);
          showToast("ITEM ADDED TO YOUR BAG.");
        }
        renderReceipt(idx);
      });

      rcpLines.appendChild(item);
    });

    const allInBag = states.every(s => s.added);
    wholeBtn.classList.toggle("is-complete", allInBag);
    wholeLabel.textContent = allInBag ? "WHOLE FIT IN YOUR BAG" : "ADD WHOLE FIT TO BAG";
    if(oldPiece!==undefined){const item=rcpLines.querySelector(`[data-rcp-piece="${oldPiece}"]`);const target=oldSize?[...item.querySelectorAll('[data-sz]')].find(el=>el.dataset.sz===oldSize):item.querySelector('.'+oldClass);if(target?.getClientRects().length)target.focus();else item.querySelector('.nwh-rcp-chip').focus();}
  }

  wholeBtn.addEventListener("click", () => {
    stopAutoplay();
    const look = LOOKS[activeIdx];
    const states = cartState[activeIdx];
    if (states.every(s => s.added)) return;
    let addedNow = 0;
    const missing = [];
    states.forEach((st, i) => {
      if (st.added) return;
      if (st.sizePicked || look.pieces[i].sizes.length === 1) {
        st.added = true;
        st.pickerOpen = false;
        addedNow++;
      } else {
        missing.push({ idx: i, name: look.pieces[i].name });
      }
    });
    if (missing.length > 0) {
      missing.forEach((m, k) => {
        if (!isMobile || k === 0) states[m.idx].pickerOpen = true;
      });
      renderReceipt(activeIdx);
      rcpMsg.textContent = "CHOOSE SIZE FOR: " + missing.map(m => m.name).join(", ");
      if (addedNow > 0) {
        bumpBag(addedNow);
        showToast("ITEM ADDED TO YOUR BAG.");
      }
      return;
    }
    if (addedNow > 0) {
      bumpBag(addedNow);
      showToast(addedNow > 1 ? "FIT ADDED TO YOUR BAG." : "ITEM ADDED TO YOUR BAG.");
    }
    renderReceipt(activeIdx);
  });

  // Left Drawer
  function openDrawer() {
    stopAutoplay();
    if(drawerOpen)return;
    lockModal(drawerEl);drawerOpen = true;
    drawerEl.classList.add("is-open");
    drawerEl.setAttribute("aria-hidden", "false");
    looksBtn.setAttribute("aria-expanded", "true");
    const curRow = drawerList.querySelector(`[data-drawer-idx="${activeIdx}"]`);
    if (curRow) curRow.focus();
  }
  function closeDrawer() {
    if(!drawerOpen)return;
    drawerOpen = false;drawerEl.inert=true;
    drawerEl.classList.remove("is-open");
    drawerEl.setAttribute("aria-hidden", "true");
    looksBtn.setAttribute("aria-expanded", "false");
    unlockModal();looksBtn.focus();
  }
  looksBtn.addEventListener("click", () => {
    if (drawerOpen) closeDrawer();
    else openDrawer();
  });
  document.getElementById("nwhDrawerClose").addEventListener("click", closeDrawer);
  drawerEl.querySelectorAll(".nwh-drawer-nav a").forEach(a => {
    a.addEventListener("click", closeDrawer);
  });

  // Interactive Custom 3-Piece Fit Estimator (Section 3)
  const topsPool = [LOOKS[1].pieces[0], LOOKS[3].pieces[0], LOOKS[5].pieces[0], LOOKS[6].pieces[0]];
  const botsPool = [LOOKS[4].pieces[1], LOOKS[6].pieces[1], LOOKS[7].pieces[1], LOOKS[8].pieces[1]];
  const accPool = [LOOKS[0].pieces[2], LOOKS[1].pieces[2], LOOKS[2].pieces[2], LOOKS[5].pieces[2]];
  let selTop = 0, selBot = 0, selAcc = 1;

  function renderCustomBuilder() {
    const bindSlot = (elId, pool, selected, onPick) => {
      const wrap = document.getElementById(elId);
      wrap.innerHTML = "";
      pool.forEach((p, idx) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "nwh-pill";
        b.setAttribute("aria-pressed", String(idx === selected));
        b.textContent = `${p.name} · $${p.price}`;
        b.addEventListener("click", () => { onPick(idx); renderCustomBuilder();document.getElementById(elId).children[idx].focus(); });
        wrap.appendChild(b);
      });
    };
    bindSlot("nwhSlotTop", topsPool, selTop, i => { selTop = i; });
    bindSlot("nwhSlotBot", botsPool, selBot, i => { selBot = i; });
    bindSlot("nwhSlotAcc", accPool, selAcc, i => { selAcc = i; });

    const chosen = [topsPool[selTop], botsPool[selBot], accPool[selAcc]];
    const sub = chosen.reduce((s, p) => s + p.price, 0);
    const disc = Math.round(sub * 10) / 100;
    const tot = Math.round((sub - disc) * 100) / 100;
    document.getElementById("nwhCustomSummary").innerHTML = chosen.map((p, i) =>
      `<div class="nwh-rcp-row nwh-cap"><span>0${i + 1} · ${p.name}</span><span class="tabular-nums">${formatMoney(p.price)}</span></div>`
    ).join("");
    document.getElementById("nwhCalcSub").textContent = formatMoney(sub);
    document.getElementById("nwhCalcDisc").textContent = "−" + formatMoney(disc);
    document.getElementById("nwhCalcTotal").textContent = formatMoney(tot);
  }
  renderCustomBuilder();

  document.getElementById("nwhCalcAddBtn").addEventListener("click", () => {
    bumpBag(3);
    showToast("FIT ADDED TO YOUR BAG.");
  });

  document.getElementById("nwhPostcardForm").addEventListener("submit", e => {
    e.preventDefault();
    document.getElementById("nwhPostcardStatus").textContent = "Demo only — email format accepted. No postcard was reserved and no data was sent.";
  });

  // Viewport visibility observer for stage + below-deck section reveals
  const io = new IntersectionObserver(entries => {
    entries.forEach(ent => {
      if (ent.target === stage) {
        stageVisible = ent.isIntersecting;
        if (stageVisible){scheduleFrame();resetAutoplayTimer();}else{cancelAnimationFrame(rafId);rafId=0;cancelAnimationFrame(curRaf);curRaf=0;clearTimeout(autoTimer);cancelVisuals();}
      } else if (ent.isIntersecting) {
        ent.target.classList.add("is-in");
      }
    });
  }, { threshold: 0.12 });
  io.observe(stage);
  document.querySelectorAll(".nwh-reveal").forEach(el => io.observe(el));

  document.addEventListener('visibilitychange',()=>{
    clearTimeout(autoTimer);cancelAnimationFrame(rafId);rafId=0;cancelAnimationFrame(curRaf);curRaf=0;
    if(document.hidden)cancelVisuals();else{scheduleFrame();resetAutoplayTimer();}
  });
  window.addEventListener('pagehide',()=>{clearTimeout(autoTimer);cancelAnimationFrame(rafId);cancelAnimationFrame(curRaf);rafId=curRaf=0;cancelVisuals();});
  window.addEventListener('resize',()=>{if(drawerOpen)closeDrawer();});
  // Initial layout & spin-in
  measureStage();
  setActiveLook(0, false);
  scheduleFrame();
  resetAutoplayTimer();
})();
