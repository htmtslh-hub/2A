'use strict';
document.documentElement.classList.add('has-js');

(() => {
  const menuButton=document.getElementById('btlMenuButton'),primaryNav=document.getElementById('btlPrimaryNav');let menuOpen=false,menuMobile=innerWidth<=768;
  function setMenu(open,focus=false){menuOpen=open;const mobile=innerWidth<=768;menuMobile=mobile;primaryNav.classList.toggle('is-open',open&&mobile);primaryNav.inert=mobile&&!open;primaryNav.setAttribute('aria-hidden',String(mobile&&!open));menuButton.setAttribute('aria-expanded',String(open&&mobile));if(open&&focus)primaryNav.querySelector('a').focus();}
  function closeMenu(){setMenu(false);}
  menuButton.addEventListener('click',()=>setMenu(!menuOpen,!menuOpen));
  primaryNav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menuOpen){event.preventDefault();closeMenu();menuButton.focus();}});
  document.addEventListener('click',event=>{if(menuOpen&&!primaryNav.contains(event.target)&&!menuButton.contains(event.target))closeMenu();});
  window.addEventListener('resize',()=>{if((innerWidth<=768)!==menuMobile)closeMenu();});closeMenu();

  // Ordered blog_posts records (display_order ascending)
  const BLOG_POSTS = [
  {
    "id": "full-frame-vs-crop",
    "type": "featured",
    "badge": "Must Read",
    "title": "Full-Frame vs. Crop Sensor: Which for Photography?",
    "description": "An honest look at the real-world differences between these camera systems to help you choose what's actually right for your photography needs.",
    "author": "By August Renner (c)",
    "category": "Gear",
    "category_color": "#7d1a4a",
    "video_url": "assets/media/story-1.mp4",
    "display_order": 1,
    "paragraphs": [
      "This sample essay explores framing with a simplified full-frame and 1.5× crop model. Camera choice also depends on the actual body, lens, working distance and the photograph you want to make.",
      "In this interface model a 50 mm lens on the 1.5× crop format gives the same horizontal angle of view as a 75 mm lens on the full-frame model. Exposure aperture remains a lens setting; the equivalent-aperture readout is only an approximate depth-of-field comparison at matched framing.",
      "Use the viewfinder below to explore the arithmetic. Its drawn subject and background blur are illustrations, not a physical lens simulation or a prediction of camera image quality."
    ],
    "poster_url": "assets/img/story-1.webp"
  },
  {
    "id": "finding-natural-light",
    "type": "standard",
    "badge": null,
    "title": "Finding Natural Light in Unexpected Places",
    "description": "How parking garages, recessed doorways, and overcast alleyways create studio-grade softboxes anywhere.",
    "author": "By August Renner (c)",
    "category": "Lighting",
    "category_color": "#2c4c34",
    "video_url": "assets/media/story-2.mp4",
    "display_order": 2,
    "paragraphs": [
      "Good natural light is less about golden hour and more about subtracting overhead spill. Whenever noon sun flattens a street, step three paces inside a concrete threshold or covered arcade.",
      "Observe how the colour and direction of reflected light change across the doorway. This fictional journal example encourages looking at the scene rather than relying on a fixed daylight colour temperature."
    ],
    "poster_url": "assets/img/story-2.webp"
  },
  {
    "id": "consistent-editing-style",
    "type": "standard",
    "badge": null,
    "title": "My Approach to Editing: Creating a Consistent Photography Style",
    "description": "Building skin-true color profiles and repeatable contrast anchors across mixed lighting conditions.",
    "author": "By August Renner (c)",
    "category": "Editing",
    "category_color": "#a63e2d",
    "video_url": "assets/media/story-3.mp4",
    "display_order": 3,
    "paragraphs": [
      "Presets fail when photographers pile color shifts onto unbalanced exposures. Consistency starts by neutralizing white balance off mid-grey fabric before touching split-toning.",
      "Once skin sits cleanly on the vectorscope line, a gentle S-curve with lifted matte blacks at 4% unifies indoor tungsten frames and outdoor dusk portraits into one cohesive story."
    ],
    "poster_url": "assets/img/story-3.webp"
  },
  {
    "id": "pricing-your-photography",
    "type": "standard",
    "badge": null,
    "title": "Pricing Your Photography: Strategies That Work",
    "description": "Separating creative day fees from usage licensing so every quote scales fairly with client value.",
    "author": "By August Renner (c)",
    "category": "Business",
    "category_color": "#1a2b8c",
    "video_url": "assets/media/story-4.mp4",
    "display_order": 4,
    "paragraphs": [
      "Hourly rates punish you for getting faster and more decisive. Instead, structure every commercial estimate into three transparent lines: Creative Production Fee, Post-Processing & Retouching, and Licensing Term.",
      "A local bakery using images on Instagram for twelve months shouldn't pay the same buyout as a national outdoor campaign—itemized licensing protects both budgets."
    ],
    "poster_url": "assets/img/story-4.webp"
  }
].sort((a,b)=>a.display_order-b.display_order);

  const featuredMount=document.getElementById('btlFeaturedMount'),gridMount=document.getElementById('btlGridMount');
  const postNodes=[...document.querySelectorAll('[data-post-card]')];
  let modalOpen=false;
  const videoVisibility=new Map();
  function syncVideos(){document.querySelectorAll('.btl-media-box video').forEach(video=>{
    if(!motionPaused&&!document.hidden&&!modalOpen&&videoVisibility.get(video)&&video.getClientRects().length)video.play().catch(()=>{});else video.pause();
  });}
  const mediaObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>videoVisibility.set(entry.target,entry.isIntersecting));syncVideos();},{threshold:.01});
  document.querySelectorAll('.btl-media-box video').forEach(video=>mediaObserver.observe(video));
  function renderBlogPosts(category='All'){
    postNodes.forEach(node=>node.hidden=category!=='All'&&node.dataset.category!==category);
    featuredMount.hidden=postNodes[0].hidden;gridMount.hidden=postNodes.slice(1).every(node=>node.hidden);
    const count=postNodes.filter(node=>!node.hidden).length;
    document.getElementById('btlFilterStatus').textContent=`${count} sample ${count===1?'story':'stories'} · ${category}`;
    syncVideos();
  }
  document.querySelectorAll('[data-post-id]').forEach(link=>link.addEventListener('click',event=>{event.preventDefault();openEssayModal(link.dataset.postId,event.currentTarget);}));
  document.querySelector('.btl-static-essays').hidden=true;

  // Category filter buttons + View all posts cycle
  let currentCatIdx = 0;
  const cats = ["All", "Gear", "Lighting", "Editing", "Business"];
  const filterBtns = Array.from(document.querySelectorAll(".btl-filter-btn[data-cat]"));

  function applyCategory(cat) {
    currentCatIdx = Math.max(0, cats.indexOf(cat));
    filterBtns.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.cat === cat)));
    renderBlogPosts(cat);
  }
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => applyCategory(btn.dataset.cat));
  });
  document.getElementById("btlViewAllBtn").addEventListener("click", () => {
    applyCategory("All");
  });

  // Accessible sample-essay reader; paragraphs are trusted local demo data.
  const modalBackdrop=document.getElementById('btlModalBackdrop');let returnFocus=null,inertStates=[];
  modalBackdrop.inert=true;
  function openEssayModal(id,opener){
    const post=BLOG_POSTS.find(p=>p.id===id);if(!post||modalOpen)return;
    closeMenu();returnFocus=opener||document.activeElement;modalOpen=true;
    const badge=document.getElementById('btlModalBadge');badge.textContent=post.category;badge.style.background=post.category_color;
    document.getElementById('btlModalTitle').textContent=post.title;
    const words=post.paragraphs.join(' ').trim().split(/\s+/).length;
    document.getElementById('btlModalAuthor').textContent=post.author+` · ${Math.max(1,Math.ceil(words/200))} min sample essay · fictional author`;
    const body=document.getElementById('btlModalBody');body.replaceChildren();post.paragraphs.forEach(text=>{const p=document.createElement('p');p.textContent=text;body.appendChild(p);});
    inertStates=[...document.body.children].filter(el=>el!==modalBackdrop).map(el=>[el,el.inert]);inertStates.forEach(([el])=>el.inert=true);
    document.body.style.overflow='hidden';modalBackdrop.inert=false;modalBackdrop.classList.add('is-open');modalBackdrop.setAttribute('aria-hidden','false');document.getElementById('btlModalClose').focus();syncVideos();
  }
  function closeEssayModal(){if(!modalOpen)return;modalOpen=false;modalBackdrop.classList.remove('is-open');modalBackdrop.setAttribute('aria-hidden','true');modalBackdrop.inert=true;inertStates.forEach(([el,state])=>el.inert=state);inertStates=[];document.body.style.overflow='';returnFocus?.focus();syncVideos();}
  document.getElementById('btlModalClose').addEventListener('click',closeEssayModal);
  modalBackdrop.addEventListener('click',event=>{if(event.target===modalBackdrop)closeEssayModal();});
  modalBackdrop.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();closeEssayModal();}else if(event.key==='Tab'){event.preventDefault();document.getElementById('btlModalClose').focus();}});

  // Motion toggle (Owner Rule 05/10/2026: ON by default)
  let motionPaused = false;
  const motionBtn = document.getElementById("motionToggleBtn");
  motionBtn.addEventListener("click", () => {
    motionPaused = !motionPaused;
    document.documentElement.dataset.motion = motionPaused ? "off" : "on";
    motionBtn.setAttribute("aria-pressed", String(motionPaused));
    motionBtn.textContent = motionPaused ? "Motion: OFF" : "Motion: ON";
    if(motionPaused)document.getAnimations().forEach(animation=>{try{animation.finish();}catch{animation.cancel();}});
    stopOptics();syncVideos();requestOptics(false);
  });

  renderBlogPosts("All");

  // Interactive Optical Viewfinder & Bokeh Simulator Canvas
  const canvas = document.getElementById("btlSensorCanvas");
  const ctx = canvas.getContext("2d");
  let isCrop = false;
  let focal = 50;
  let aperture = 1.8;
  let opticalRaf=0,opticalVisible=false,lastOpticalFrame=0,ambientUntil=0;
  const visualOptics={focal:50,aperture:1.8,crop:1};
  function requestOptics(burst=true){
    if(burst)ambientUntil=performance.now()+2400;
    if(!opticalRaf&&opticalVisible&&!document.hidden)opticalRaf=requestAnimationFrame(drawViewfinder);
  }
  function stopOptics(){cancelAnimationFrame(opticalRaf);opticalRaf=0;lastOpticalFrame=0;}


  const modeFFBtn = document.getElementById("btlModeFF");
  const modeCropBtn = document.getElementById("btlModeCrop");
  const focalRange = document.getElementById("btlFocalRange");
  const apRange = document.getElementById("btlApertureRange");

  function syncOpticsUi() {
    const cropFactor = isCrop ? 1.5 : 1.0;
    const eqFocal = Math.round(focal * cropFactor);
    const eqAp = (aperture * cropFactor).toFixed(1);
    document.getElementById("btlFormatReadout").textContent = isCrop ? "24 × 16 mm crop model (1.5×)" : "36 × 24 mm Full-Frame";
    document.getElementById("btlFocalVal").textContent = `${focal} mm`;
    document.getElementById("btlApertureVal").textContent = `f/${aperture.toFixed(1)}`;
    document.getElementById("btlEquivSummary").textContent = `${eqFocal} mm equiv · f/${eqAp} DOF comparison`;
    modeFFBtn.setAttribute("aria-pressed", String(!isCrop));
    modeCropBtn.setAttribute("aria-pressed", String(isCrop));
    const angle=2*Math.atan((isCrop?24:36)/(2*focal))*180/Math.PI;
    document.getElementById('btlAngleSummary').textContent=`Horizontal angle: ${angle.toFixed(1)}° · exposure aperture stays f/${aperture.toFixed(1)}`;
    requestOptics(true);

  }

  modeFFBtn.addEventListener("click", () => { isCrop = false; syncOpticsUi(); });
  modeCropBtn.addEventListener("click", () => { isCrop = true; syncOpticsUi(); });
  focalRange.addEventListener("input", () => { focal = Number(focalRange.value); syncOpticsUi(); });
  apRange.addEventListener("input", () => { aperture = Number(apRange.value) / 10; syncOpticsUi(); });
  syncOpticsUi();

  const bokehOrbs = Array.from({ length: 16 }, (_, i) => ({
    x: 0.1 + ((i * 37) % 80) / 100,
    y: 0.16 + ((i * 53) % 68) / 100,
    hue: i % 2 === 0 ? "255, 214, 156" : "188, 212, 255",
    phase: i * 0.7
  }));

  function drawViewfinder(now) {
    opticalRaf=0;if(document.hidden||!opticalVisible)return;
    const w=canvas.clientWidth||760,h=canvas.clientHeight||475,dpr=Math.min(devicePixelRatio||1,2);
    if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);}
    ctx.setTransform(dpr,0,0,dpr,0,0);
    const dt=Math.min(34,lastOpticalFrame?now-lastOpticalFrame:16);lastOpticalFrame=now;
    const amount=motionPaused?1:1-Math.exp(-Math.max(0,dt)/80);
    const targets={focal,aperture,crop:isCrop?1.5:1};let unsettled=false;
    for(const key of Object.keys(targets)){visualOptics[key]+=(targets[key]-visualOptics[key])*amount;if(Math.abs(targets[key]-visualOptics[key])<.002)visualOptics[key]=targets[key];else unsettled=true;}
    const sceneScale=Math.min(w/760,h/475);
    const t=motionPaused?0:Math.min(now,ambientUntil)*.0008;
    const cropFactor=visualOptics.crop,zoom=(visualOptics.focal/35)*cropFactor;
    const blurRadius=Math.max(4*sceneScale,((visualOptics.focal/28)*18)/visualOptics.aperture*cropFactor*sceneScale);

    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#1c2230");
    grad.addColorStop(0.62, "#2e2934");
    grad.addColorStop(1, "#17181d");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Background city bokeh discs scaled by focal length & aperture
    bokehOrbs.forEach(orb => {
      const ox = w * 0.5 + (orb.x - 0.5) * w * zoom + Math.sin(t + orb.phase) * 8 * sceneScale;
      const oy = h * 0.5 + (orb.y - 0.5) * h * zoom + Math.cos(t * 0.8 + orb.phase) * 5 * sceneScale;
      const r = blurRadius * 1.35;
      const rg = ctx.createRadialGradient(ox, oy, r * 0.1, ox, oy, r);
      rg.addColorStop(0, `rgba(${orb.hue}, 0.34)`);
      rg.addColorStop(0.82, `rgba(${orb.hue}, 0.18)`);
      rg.addColorStop(1, `rgba(${orb.hue}, 0)`);
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(ox, oy, r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Sharp portrait subject silhouette in focal plane
    const subScale = (visualOptics.focal/50)*cropFactor*sceneScale;
    ctx.save();
    ctx.translate(w * 0.5, h * 0.88);
    ctx.scale(subScale, subScale);
    ctx.fillStyle = "#0e0f13";
    ctx.beginPath();
    ctx.arc(0, -165, 38, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-95, 20);
    ctx.quadraticCurveTo(-86, -112, 0, -116);
    ctx.quadraticCurveTo(86, -112, 95, 20);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // APS-C 1.5x brightline frame guide inside full-frame gate
    const pad = Math.max(12,28*sceneScale);
    ctx.strokeStyle = isCrop ? "#f59e0b" : "rgba(255,255,255,0.6)";
    ctx.lineWidth = 1.2;
    ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);

    const cw = (w - pad * 2) / 1.5;
    const ch = (h - pad * 2) / 1.5;
    const cx = (w - cw) / 2;
    const cy = (h - ch) / 2;
    ctx.strokeStyle = isCrop ? "#f59e0b" : "rgba(255,255,255,0.28)";
    ctx.setLineDash(isCrop ? [] : [6, 5]);
    ctx.lineWidth = isCrop ? 2 : 1.2;
    if(!isCrop)ctx.strokeRect(cx, cy, cw, ch);
    ctx.setLineDash([]);

    if(!motionPaused&&(unsettled||now<ambientUntil))requestOptics(false);else lastOpticalFrame=0;
  }
  const opticsPanel=document.querySelector('.btl-lab-grid');
  new IntersectionObserver(entries=>{opticalVisible=entries[0].isIntersecting;if(opticalVisible)requestOptics(true);else stopOptics();},{threshold:0}).observe(opticsPanel);
  new ResizeObserver(()=>requestOptics(false)).observe(canvas.parentElement);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stopOptics();else requestOptics(false);syncVideos();});
  window.addEventListener('pagehide',()=>{stopOptics();document.querySelectorAll('video').forEach(video=>video.pause());});
  window.__btl={get raf(){return opticalRaf;},get visible(){return opticalVisible;},get parameters(){return {...visualOptics};}};


  // Newsletter form
  document.getElementById("btlSubForm").addEventListener("submit", e => {
    e.preventDefault();

    document.getElementById("btlSubMsg").textContent = "Demo only — email format accepted. No subscription was created and no data was sent.";
  });

  // Scroll reveal
  const io = new IntersectionObserver(entries => {
    entries.forEach(ent => {
      if(ent.isIntersecting){if(!motionPaused&&ent.target.animate)ent.target.animate([{opacity:0,transform:"translateY(18px)"},{opacity:1,transform:"none"}],{duration:450,easing:"cubic-bezier(.22,1,.36,1)"});ent.target.classList.add("is-in");io.unobserve(ent.target);}
    });
  }, { threshold: 0.14 });
  document.querySelectorAll(".btl-reveal").forEach(el => io.observe(el));
})();
