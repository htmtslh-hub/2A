'use strict';
document.documentElement.classList.add('has-js');

    var ASSETS = {
      wood: 'assets/img/story-01.webp',
      cover: 'assets/img/story-02.webp',
      thumbs: [
        'assets/img/story-03.webp',
        'assets/img/story-04.webp',
        'assets/img/story-05.webp',
        'assets/img/story-06.webp'
      ],
      spreads: [
        {
          heading: 'Brave Together',
          lines: ['Small hearts can be brave,', 'especially when they face the unknown', 'together.'],
          sky: 'assets/img/story-07.webp',
          fg: 'assets/img/story-08.webp',
          vid: 'assets/media/sky-1.mp4',
          hue: '#1c2b4f'
        },
        {
          heading: 'Share the Light',
          lines: ['A little light grows bigger', 'every time you pass it on', 'to a friend.'],
          sky: 'assets/img/story-09.webp',
          fg: 'assets/img/story-10.webp',
          vid: 'assets/media/sky-2.mp4',
          hue: '#1b3548'
        },
        {
          heading: 'Ask Big Questions',
          lines: ['Every question is a small lantern', 'that helps us see each other', 'a little more clearly.'],
          sky: 'assets/img/story-11.webp',
          fg: 'assets/img/story-12.webp',
          vid: 'assets/media/sky-3.mp4',
          hue: '#23244a'
        },
        {
          heading: 'Home Is Us',
          lines: ['Home is not a place we keep,', 'it is the people we make room for', 'around the fire.'],
          sky: 'assets/img/story-13.webp',
          fg: 'assets/img/story-14.webp',
          vid: 'assets/media/sky-4.mp4',
          hue: '#291f38'
        }
      ]
    };

    var motionPaused = false;
    var motionBtn = document.getElementById('motionToggleBtn');
    motionBtn.addEventListener('click', function () {
      motionPaused = !motionPaused;
      if (introActive) { introActive = false; openProg = openTarget = 0; leafValues = leafTargets = [0,0,0,0]; activeSpread = 0; }
      document.documentElement.setAttribute('data-motion', motionPaused ? 'off' : 'on');
      motionBtn.setAttribute('aria-pressed', String(motionPaused));
      motionBtn.textContent = motionPaused ? 'Motion: PAUSED' : 'Motion: ON';
      syncMedia();
      invalidate(900);
    });

    // Apply wood & spread card thumbnails via JS (zero external <img> tags)
    var woodEl = document.getElementById('wood');
    var woodImg = new Image();

    woodImg.onload = function () {
      woodEl.style.backgroundImage = 'radial-gradient(ellipse 75% 65% at 50% 46%, rgba(5,5,5,0.12) 0%, rgba(5,5,5,0.68) 100%), url("' + ASSETS.wood + '")';
    };
    woodImg.src = ASSETS.wood;

    document.querySelectorAll('[data-thumb-idx]').forEach(function (el) {
      var idx = parseInt(el.getAttribute('data-thumb-idx'), 10) || 0;
      el.style.backgroundImage = 'linear-gradient(180deg, rgba(10,14,28,0.18), rgba(10,14,28,0.58)), url("' + ASSETS.thumbs[idx] + '")';
    });

    // Procedural fallback + live composited spread canvases (guaranteed non-blank at frame 0)
    var spreadCanvases = [];
    var skyImgs = [];
    var fgImgs = [];
    var skyVideos = [];
    var coverCanvas = document.createElement('canvas');
    coverCanvas.width = 800;
    coverCanvas.height = 1000;
    var coverImg = null;

    function paintCoverCanvas() {
      var c = coverCanvas.getContext('2d');
      var g = c.createLinearGradient(0, 0, 0, 1000);
      g.addColorStop(0, '#0f1830');
      g.addColorStop(0.6, '#1a2748');
      g.addColorStop(1, '#261d19');
      c.fillStyle = g;
      c.fillRect(0, 0, 800, 1000);
      if (coverImg) {
        c.drawImage(coverImg, 0, 0, 800, 1000);
      } else {
        // Painted procedural cover illustration
        var lg = c.createRadialGradient(400, 560, 16, 400, 560, 290);
        lg.addColorStop(0, 'rgba(255, 224, 150, 0.95)');
        lg.addColorStop(0.35, 'rgba(244, 184, 96, 0.42)');
        lg.addColorStop(1, 'rgba(15, 24, 48, 0)');
        c.fillStyle = lg;
        c.fillRect(0, 0, 800, 1000);
        c.strokeStyle = 'rgba(244, 214, 156, 0.5)';
        c.lineWidth = 3;
        c.strokeRect(42, 42, 716, 916);
        c.fillStyle = '#f6f1e8';
        c.textAlign = 'center';
        c.font = '400 66px Newsreader, Georgia, serif';
        c.fillText('Little Lantern', 400, 220);
        c.font = 'italic 400 30px Newsreader, Georgia, serif';
        c.fillStyle = '#f4b860';
        c.fillText('big talks for small hearts', 400, 272);
        c.beginPath();
        c.arc(400, 560, 38, 0, Math.PI * 2);
        c.fillStyle = '#ffe5a3';
        c.fill();
      }
    }
    paintCoverCanvas();

    var cLoader = new Image();

    cLoader.onload = function () { coverImg = cLoader; paintCoverCanvas(); needsTexUpdate = true; invalidate(500); };
    cLoader.src = ASSETS.cover;

    for (var s = 0; s < 4; s++) {
      (function (idx) {
        var sc = document.createElement('canvas');
        sc.width = 1280;
        sc.height = 824;
        spreadCanvases.push(sc);
        skyImgs.push(null);
        fgImgs.push(null);

        var si = new Image();

        si.onload = function () { skyImgs[idx] = si; needsTexUpdate = true; invalidate(500); };
        si.src = ASSETS.spreads[idx].sky;

        var fi = new Image();

        fi.onload = function () { fgImgs[idx] = fi; needsTexUpdate = true; invalidate(500); };
        fi.src = ASSETS.spreads[idx].fg;

        var v = document.createElement('video');

        v.muted = true;
        v.loop = true;
        v.playsInline = true;
        v.preload = 'metadata';
        v.src = ASSETS.spreads[idx].vid;
        v.addEventListener('loadeddata', function () { invalidate(400); });
        v.addEventListener('play', function () { queueVideoFrame(v); });
        v.addEventListener('timeupdate', function () { if (!motionPaused && !v.paused) invalidate(50); });
        skyVideos.push(v);
      })(s);
    }

    function renderSpread2D(idx, mx, my, nowSec) {
      var sc = spreadCanvases[idx];
      var ctx = sc.getContext('2d');
      var W = sc.width, H = sc.height;
      var sp = ASSETS.spreads[idx];

      var grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, '#0a1024');
      grad.addColorStop(0.58, sp.hue);
      grad.addColorStop(1, '#141118');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      var vid = skyVideos[idx];
      var skySource = (vid && vid.readyState >= 2) ? vid : skyImgs[idx];
      if (skySource) {
        var ox = mx * 14;
        var oy = my * 10;
        ctx.drawImage(skySource, -28 + ox, -22 + oy, W + 56, H + 44);
      } else {
        // Twinkling procedural stars + glow
        for (var st = 0; st < 56; st++) {
          var sx = ((st * 197 + idx * 83) % 1240) + 20 + mx * 10;
          var sy = ((st * 131 + idx * 47) % 520) + 24 + my * 8;
          var tw = 0.45 + 0.55 * Math.sin(nowSec * 2.2 + st);
          ctx.fillStyle = 'rgba(255,244,218,' + (tw * 0.85).toFixed(2) + ')';
          ctx.beginPath();
          ctx.arc(sx, sy, (st % 3 === 0) ? 2.2 : 1.3, 0, Math.PI * 2);
          ctx.fill();
        }
        var lg = ctx.createRadialGradient(W * 0.32 + mx * 22, H * 0.62 + my * 16, 12, W * 0.32, H * 0.62, 260);
        lg.addColorStop(0, 'rgba(255, 214, 128, 0.92)');
        lg.addColorStop(0.4, 'rgba(244, 184, 96, 0.32)');
        lg.addColorStop(1, 'rgba(10, 16, 36, 0)');
        ctx.fillStyle = lg;
        ctx.fillRect(0, 0, W, H);
      }

      if (fgImgs[idx]) {
        ctx.drawImage(fgImgs[idx], -32 + mx * 28, -24 + my * 20, W + 64, H + 48);
      }

      // Spine gutter soft shading
      var spineG = ctx.createLinearGradient(W * 0.46, 0, W * 0.54, 0);
      spineG.addColorStop(0, 'rgba(0,0,0,0)');
      spineG.addColorStop(0.5, 'rgba(0,0,0,0.34)');
      spineG.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = spineG;
      ctx.fillRect(W * 0.46, 0, W * 0.08, H);

      // Right-page Newsreader printed story copy
      if (window.innerWidth >= 820) {
        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.42)';
        ctx.shadowBlur = 10;
        var tx = W * 0.545;
        ctx.fillStyle = '#f6f1e8';
        ctx.font = '400 35px Newsreader, Georgia, serif';
        ctx.fillText(sp.heading, tx, H * 0.73);
        ctx.fillStyle = 'rgba(240, 235, 226, 0.95)';
        ctx.font = '400 22px Newsreader, Georgia, serif';
        ctx.fillText(sp.lines[0], tx, H * 0.795);
        ctx.fillText(sp.lines[1], tx, H * 0.835);
        ctx.fillText(sp.lines[2], tx, H * 0.875);
        ctx.restore();
      }
    }

    // Book State: openProgress (0 closed -> 1 open), activeSpread (0..3), leaf turn t[0..3]
    var openTarget = 0;
    var openProg = 0;
    var manualOverride = false;
    var activeSpread = 0;
    var leafTargets = [0, 0, 0, 0]; // leaf 0 = cover, leaf 1..3 = inner spreads
    var leafValues = [0, 0, 0, 0];
    var mouseX = 0, mouseY = 0, targetMX = 0, targetMY = 0;
    var needsTexUpdate = true;
    var introActive = false, introStart = 0;

    var dots = Array.from(document.querySelectorAll('[data-spread-dot]'));
    var prevBtn = document.getElementById('llnPrevBtn');
    var nextBtn = document.getElementById('llnNextBtn');
    var badgeEl = document.getElementById('llnSpreadBadge');
    var capTitle = document.getElementById('llnCapTitle');
    var capBody = document.getElementById('llnCapBody');
    var liveRegion = document.getElementById('llnLiveRegion');

    function setSpread(idx) {
      introActive = false;
      activeSpread = Math.max(0, Math.min(3, idx));
      openTarget = 1;
      leafTargets[0] = 1;
      for (var i = 1; i <= 3; i++) {
        leafTargets[i] = i <= activeSpread ? 1 : 0;
      }
      dots.forEach(function (d, di) {
        if (di === activeSpread) d.setAttribute('aria-current', 'page');
        else d.removeAttribute('aria-current');
      });
      prevBtn.disabled = activeSpread === 0;
      nextBtn.disabled = activeSpread === 3;
      var sp = ASSETS.spreads[activeSpread];
      badgeEl.textContent = '0' + (activeSpread + 1) + ' / 04 · ' + sp.heading;
      capTitle.textContent = sp.heading;
      capBody.textContent = sp.lines.join(' ');
      liveRegion.textContent = 'Spread ' + (activeSpread + 1) + ': ' + sp.heading + '. ' + sp.lines.join(' ');
      document.body.classList.add('lln-book-open');
      syncMedia();
      invalidate(900);
    }

    function openBookNow(spreadIdx) {
      manualOverride = true;
      setSpread(typeof spreadIdx === 'number' ? spreadIdx : activeSpread);
    }

    document.getElementById('llnOpenBookBtn').addEventListener('click', function (event) { event.preventDefault(); openBookNow(0); });
    document.getElementById('llnHeaderOpenBtn').addEventListener('click', function (event) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: motionPaused ? 'auto' : 'smooth' });
      openBookNow(activeSpread);
    });
    prevBtn.addEventListener('click', function () { manualOverride = true; setSpread(activeSpread - 1); });
    nextBtn.addEventListener('click', function () {
      manualOverride = true;
      setSpread((activeSpread + 1) % 4);
    });
    dots.forEach(function (btn) {
      btn.addEventListener('click', function () {
        manualOverride = true;
        setSpread(parseInt(btn.getAttribute('data-spread-dot'), 10) || 0);
      });
    });
    document.querySelectorAll('[data-jump-spread]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = parseInt(btn.getAttribute('data-jump-spread'), 10) || 0;
        window.scrollTo({ top: 0, behavior: motionPaused ? 'auto' : 'smooth' });
        openBookNow(target);
      });
    });

    // Scroll-scrubbed opening & page turns inside the 195vh sticky track
    var stageTrack = document.getElementById('spreadStage');
    function syncFromScroll() {
      var rect = stageTrack.getBoundingClientRect();
      var scrollable = Math.max(1, stageTrack.offsetHeight - window.innerHeight);
      var scrolled = -rect.top;
      if (scrolled <= 4 && !manualOverride) {
        openTarget = 0;
        leafTargets = [0, 0, 0, 0];
        document.body.classList.remove('lln-book-open');
        return;
      }
      if (scrolled > 12 && scrolled <= scrollable + window.innerHeight * 0.5) {
        var p = Math.max(0, Math.min(1, scrolled / scrollable));
        if (p > 0.14) {
          openTarget = 1;
          var sIdx = Math.min(3, Math.floor(((p - 0.14) / 0.86) * 4));
          setSpread(sIdx);
        } else if (!manualOverride) {
          openTarget = p / 0.14;
          leafTargets[0] = openTarget;
          document.body.classList.toggle('lln-book-open', openTarget > 0.75);
        }
      }
    }
    window.addEventListener('scroll', function () { syncFromScroll(); invalidate(900); }, { passive: true });

    // Pointer drag & mouse parallax on #stage
    var stageEl = document.getElementById('stage');
    var dragStartX = null;
    stageEl.addEventListener('pointermove', function (e) {
      targetMX = ((e.clientX / Math.max(1, window.innerWidth)) - 0.5) * 2;
      targetMY = ((e.clientY / Math.max(1, window.innerHeight)) - 0.5) * 2;
      invalidate(700);
    });
    stageEl.addEventListener('pointerdown', function (e) {
      dragStartX = e.clientX;
      stageEl.classList.add('is-dragging');
      invalidate(900);
    });
    window.addEventListener('pointerup', function (e) {
      if (dragStartX === null) return;
      var dx = e.clientX - dragStartX;
      dragStartX = null;
      stageEl.classList.remove('is-dragging');
      if (Math.abs(dx) > 45) {
        if (openTarget < 0.5) openBookNow(0);
        else setSpread(dx < 0 ? Math.min(3, activeSpread + 1) : Math.max(0, activeSpread - 1));
      } else if (openTarget < 0.25 && e.target === document.getElementById('llnBookCanvas')) {
        openBookNow(0);
      }
    });
    stageEl.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); openBookNow(Math.min(3, activeSpread + 1)); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); openBookNow(Math.max(0, activeSpread - 1)); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openBookNow(activeSpread); }
    });

    // Three.js r160 3D Board Book with automatic 2D Canvas Perspective Fallback
    var bookCanvas = document.getElementById('llnBookCanvas');
    var threeState = null;

    async function initThreeBook() {
      try {
        if (location.protocol === 'file:') { resizeBookStage(); return; }
        var THREE = window.THREE;
        if (!THREE) throw new Error('Bundled Three.js is unavailable');
        var renderer = new THREE.WebGLRenderer({ canvas: bookCanvas, antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        var scene = new THREE.Scene();
        var camera = new THREE.PerspectiveCamera(30, 1, 10, 10000);

        var bookGroup = new THREE.Group();
        var pivot = new THREE.Group();
        bookGroup.add(pivot);
        scene.add(bookGroup);

        var amb = new THREE.AmbientLight(0xffffff, 1.15);
        var dir = new THREE.DirectionalLight(0xfff5e4, 1.4);
        dir.position.set(-0.4, 0.7, 1.2);
        scene.add(amb, dir);

        var PW = 0.5, PH = 0.6444;
        var coverTex = new THREE.CanvasTexture(coverCanvas);
        var spreadTexs = spreadCanvases.map(function (c) {
          var t = new THREE.CanvasTexture(c);
          t.minFilter = THREE.LinearFilter;
          return t;
        });

        // Board backing stacks
        var boardMatNavy = new THREE.MeshStandardMaterial({ color: 0x131a31, roughness: 0.88 });
        var rightBoard = new THREE.Mesh(new THREE.BoxGeometry(PW, PH, 0.024), boardMatNavy);
        rightBoard.position.set(PW * 0.5, 0, -0.016);
        pivot.add(rightBoard);

        var leftBoard = new THREE.Mesh(new THREE.BoxGeometry(PW, PH, 0.016), boardMatNavy);
        leftBoard.position.set(-PW * 0.5, 0, -0.012);
        pivot.add(leftBoard);

        function makePageShader(frontTex, backTex, frontHalf, backHalf, isCover) {
          return new THREE.ShaderMaterial({
            transparent: true,
            side: THREE.DoubleSide,
            uniforms: {
              uFront: { value: frontTex },
              uBack: { value: backTex },
              uFrontHalf: { value: frontHalf },
              uBackHalf: { value: backHalf },
              uIsCover: { value: isCover ? 1.0 : 0.0 }
            },
            vertexShader: [
              'varying vec2 vUv;',
              'varying vec3 vN;',
              'void main() {',
              '  vUv = uv;',
              '  vN = normalize(normalMatrix * normal);',
              '  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
              '}'
            ].join('\n'),
            fragmentShader: [
              'uniform sampler2D uFront;',
              'uniform sampler2D uBack;',
              'uniform float uFrontHalf;',
              'uniform float uBackHalf;',
              'uniform float uIsCover;',
              'varying vec2 vUv;',
              'varying vec3 vN;',
              'void main() {',
              '  vec2 corner = vec2(max(vUv.x - 0.975, 0.0), max(abs(vUv.y - 0.5) - 0.475, 0.0));',
              '  if (length(corner) > 0.025) discard;',
              '  vec4 col;',
              '  if (gl_FrontFacing) {',
              '    vec2 fuv = uIsCover > 0.5 ? vUv : vec2(uFrontHalf + vUv.x * 0.5, vUv.y);',
              '    col = texture2D(uFront, fuv);',
              '    float spine = 1.0 - 0.22 * exp(-20.0 * vUv.x);',
              '    col.rgb *= spine;',
              '  } else {',
              '    vec2 buv = vec2(0.5 - vUv.x * 0.5, vUv.y);',
              '    col = texture2D(uBack, buv);',
              '    float spine = 1.0 - 0.22 * exp(-20.0 * vUv.x);',
              '    col.rgb *= spine;',
              '  }',
              '  vec3 n = gl_FrontFacing ? vN : -vN;',
              '  float lit = clamp(0.84 + 0.24 * dot(normalize(n), normalize(vec3(-0.3, 0.4, 1.0))), 0.62, 1.1);',
              '  gl_FragColor = vec4(col.rgb * lit, 1.0);',
              '}'
            ].join('\n')
          });
        }

        // 4 turnable leaves + 1 static right board page
        var leaves = [];
        var leafSpecs = [
          { f: coverTex, b: spreadTexs[0], fh: 0.0, bh: 0.0, cover: true },
          { f: spreadTexs[0], b: spreadTexs[1], fh: 0.5, bh: 0.0, cover: false },
          { f: spreadTexs[1], b: spreadTexs[2], fh: 0.5, bh: 0.0, cover: false },
          { f: spreadTexs[2], b: spreadTexs[3], fh: 0.5, bh: 0.0, cover: false }
        ];

        leafSpecs.forEach(function (sp, i) {
          var geo = new THREE.PlaneGeometry(PW, PH, 28, 8);
          geo.translate(PW * 0.5, 0, 0);
          var basePos = Float32Array.from(geo.attributes.position.array);
          var mat = makePageShader(sp.f, sp.b, sp.fh, sp.bh, sp.cover);
          var mesh = new THREE.Mesh(geo, mat);
          pivot.add(mesh);
          leaves.push({ mesh: mesh, geo: geo, basePos: basePos, lastT: -1, index: i });
        });

        var fixedRightGeo = new THREE.PlaneGeometry(PW, PH, 2, 2);
        fixedRightGeo.translate(PW * 0.5, 0, 0);
        var fixedRightMesh = new THREE.Mesh(fixedRightGeo, makePageShader(spreadTexs[3], spreadTexs[3], 0.5, 0.0, false));
        fixedRightMesh.position.z = 0.001;
        pivot.add(fixedRightMesh);

        function deformLeaf(leaf, t) {
          if (Math.abs(leaf.lastT - t) < 0.0005) return;
          leaf.lastT = t;
          var pos = leaf.geo.attributes.position;
          var arr = pos.array;
          var cols = 29, rows = 9;
          var theta = Math.PI * t;
          var flex = (motionPaused ? 0 : 0.38) * Math.sin(Math.PI * t);
          for (var r = 0; r < rows; r++) {
            var yNorm = (r / (rows - 1)) - 0.5;
            var yVal = -yNorm * PH;
            var rowFlex = flex * (1 + 0.25 * (yVal / PH));
            var x = 0, z = 0;
            for (var c = 0; c < cols; c++) {
              var idx3 = (r * cols + c) * 3;
              if (c === 0) {
                arr[idx3] = 0;
                arr[idx3 + 1] = leaf.basePos[idx3 + 1];
                arr[idx3 + 2] = 0;
              } else {
                var s = (c - 0.5) / (cols - 1);
                var ang = theta - rowFlex * s;
                x += Math.cos(ang) * (PW / (cols - 1));
                z += Math.sin(ang) * (PW / (cols - 1));
                arr[idx3] = x;
                arr[idx3 + 1] = leaf.basePos[idx3 + 1];
                arr[idx3 + 2] = z;
              }
            }
          }
          pos.needsUpdate = true;
          leaf.geo.computeVertexNormals();
          var zR = 0.003 * (4 - leaf.index);
          var zL = 0.003 * (leaf.index + 1);
          leaf.mesh.position.z = zR + (zL - zR) * t + 0.005 * Math.sin(Math.PI * t);
        }

        threeState = { THREE: THREE, renderer: renderer, scene: scene, camera: camera, bookGroup: bookGroup, pivot: pivot, leftBoard: leftBoard, leaves: leaves, coverTex: coverTex, spreadTexs: spreadTexs };
        resizeBookStage();
      } catch (err) {
        threeState = null;
        resizeBookStage();
      }
    }

    var fallbackCtx = null;
    function resizeBookStage() {
      var W = stageEl.clientWidth || window.innerWidth;
      var H = stageEl.clientHeight || window.innerHeight;
      if (threeState) {
        threeState.renderer.setSize(W, H, false);
        threeState.camera.aspect = W / H;
        var dist = (H * 0.5) / Math.tan((15 * Math.PI) / 180);
        threeState.camera.position.set(0, 0, dist);
        threeState.camera.near = dist * 0.1;
        threeState.camera.far = dist * 10;
        threeState.camera.updateProjectionMatrix();
      } else {
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        bookCanvas.width = Math.round(W * dpr);
        bookCanvas.height = Math.round(H * dpr);
        fallbackCtx = bookCanvas.getContext('2d');
      }
    }
    window.addEventListener('resize', function () { resizeBookStage(); invalidate(900); });
    initThreeBook().then(function () {
      if (threeState && !manualOverride) {
        introActive = true; introStart = performance.now();
        openProg = 1; leafValues = [1,1,1,0];
        invalidate(4400);
      } else invalidate(900);
    });

    // Main render loop for 3D Book + Parallax Lab Canvas
    var labCanvas = document.getElementById('llnParallaxCanvas');
    var labCtx = labCanvas.getContext('2d');
    var labTemp = 'candle';
    var labSep = 2.4;
    var labMX = 0.15, labMY = -0.1;

    document.querySelectorAll('[data-kelvin]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        labTemp = btn.getAttribute('data-kelvin');
        document.querySelectorAll('[data-kelvin]').forEach(function (b) {
          b.setAttribute('aria-pressed', String(b === btn));
        });
        invalidate(500);
      });
    });
    var depthRange = document.getElementById('llnDepthRange');
    var depthVal = document.getElementById('llnDepthVal');
    depthRange.addEventListener('input', function () {
      labSep = (parseInt(depthRange.value, 10) || 24) / 10;
      depthVal.textContent = labSep.toFixed(1) + 'x';
      invalidate(500);
    });
    labCanvas.addEventListener('pointermove', function (e) {
      var r = labCanvas.getBoundingClientRect();
      labMX = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2;
      labMY = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2;
      invalidate(500);
    });

    function drawLab(nowSec) {
      if (!labCtx) return;
      var W = labCanvas.width, H = labCanvas.height;
      var skyG = labCtx.createLinearGradient(0, 0, 0, H);
      skyG.addColorStop(0, '#070b1a');
      skyG.addColorStop(0.65, '#172342');
      skyG.addColorStop(1, '#1c1824');
      labCtx.fillStyle = skyG;
      labCtx.fillRect(0, 0, W, H);

      var autoX = motionPaused ? labMX : (labMX + Math.sin(nowSec * 0.9) * 0.25);
      var autoY = motionPaused ? labMY : (labMY + Math.cos(nowSec * 0.7) * 0.15);

      for (var i = 0; i < 42; i++) {
        var sx = ((i * 157) % (W - 40)) + 20 + autoX * 8;
        var sy = ((i * 93) % (H * 0.65)) + 16 + autoY * 6;
        labCtx.fillStyle = 'rgba(255,246,225,0.75)';
        labCtx.beginPath();
        labCtx.arc(sx, sy, (i % 4 === 0) ? 2.1 : 1.2, 0, Math.PI * 2);
        labCtx.fill();
      }

      var glowRGB = labTemp === 'moon' ? '186, 218, 255' : (labTemp === 'hearth' ? '255, 166, 94' : '244, 184, 96');
      var lx = W * 0.48 + autoX * 16 * labSep;
      var ly = H * 0.58 + autoY * 11 * labSep;
      var rad = labCtx.createRadialGradient(lx, ly, 8, lx, ly, 195);
      rad.addColorStop(0, 'rgba(' + glowRGB + ', 0.95)');
      rad.addColorStop(0.38, 'rgba(' + glowRGB + ', 0.34)');
      rad.addColorStop(1, 'rgba(' + glowRGB + ', 0)');
      labCtx.fillStyle = rad;
      labCtx.fillRect(0, 0, W, H);

      // Floating island silhouette
      labCtx.fillStyle = '#0d111c';
      labCtx.beginPath();
      labCtx.ellipse(lx, ly + 68, 155, 36, 0, 0, Math.PI * 2);
      labCtx.fill();

      // Glowing lantern core
      labCtx.fillStyle = '#fff5d6';
      labCtx.beginPath();
      labCtx.roundRect(lx - 11, ly - 16, 22, 30, 6);
      labCtx.fill();
    }

    var stageVisible = true;
    var labVisible = false;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.target === stageTrack) stageVisible = entry.isIntersecting;
        if (entry.target === labCanvas) labVisible = entry.isIntersecting;
        syncMedia();
        invalidate(900);
      });
    }, { threshold: 0.05 });
    io.observe(stageTrack);
    io.observe(labCanvas);

    var revealIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          if (!motionPaused && entry.target.animate) entry.target.animate([{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'translateY(0)'}], {duration:500,easing:'cubic-bezier(.22,1,.36,1)'});
          entry.target.classList.add('is-in');
          revealIo.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.lln-reveal').forEach(function (el) { revealIo.observe(el); });

    var rafId = 0, frameUntil = 0, lastSceneTime = 0;
    function invalidate(duration) {
      if (document.hidden || (!stageVisible && !labVisible)) return;
      frameUntil = Math.max(frameUntil, performance.now() + (duration || 500));
      if (!rafId) rafId = requestAnimationFrame(tick);
    }
    function syncMedia() {
      skyVideos.forEach(function (video, index) {
        if (stageVisible && !document.hidden && !motionPaused && openTarget > 0.75 && index === activeSpread) video.play().catch(function () {});
        else {
          video.pause();
          if (video._llnFrameId != null && video.cancelVideoFrameCallback) video.cancelVideoFrameCallback(video._llnFrameId);
          video._llnFrameId = null;
        }
      });
    }
    function queueVideoFrame(video) {
      if (!video.requestVideoFrameCallback || video.paused || motionPaused || document.hidden || video._llnFrameId != null) return;
      video._llnFrameId = video.requestVideoFrameCallback(function () {
        video._llnFrameId = null;
        if (video.paused || motionPaused || document.hidden) return;
        invalidate(50);
        queueVideoFrame(video);
      });
    }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { cancelAnimationFrame(rafId); rafId = 0; }
      syncMedia();
      if (!document.hidden) invalidate(900);
    });
    window.addEventListener('pagehide', function () { cancelAnimationFrame(rafId); rafId=0; skyVideos.forEach(function (v) { v.pause(); if(v._llnFrameId != null && v.cancelVideoFrameCallback) v.cancelVideoFrameCallback(v._llnFrameId); v._llnFrameId=null; }); });
    function tick(now) {
      rafId = 0;
      var nowSec = motionPaused ? lastSceneTime : now * 0.001;
      lastSceneTime = nowSec;
      var introTime = introActive ? (now - introStart) / 1000 : 0;
      function smooth(value) { var x=Math.max(0,Math.min(1,value));return x*x*(3-2*x); }
      if (introActive) {
        leafValues[2] = 1-smooth((introTime-.35)/.60);
        leafValues[1] = 1-smooth((introTime-.75)/.60);
        leafValues[0] = 1-smooth((introTime-1.15)/.80);
        openProg = 1-smooth((introTime-1.15)/1.95);
        activeSpread = introTime < .75 ? 2 : introTime < 1.15 ? 1 : 0;
        if (introTime >= 3.6) {introActive=false;activeSpread=0;openProg=openTarget=0;leafValues=[0,0,0,0];}
      }
      var easeRate = motionPaused ? 1 : 0.11;
      mouseX += (targetMX - mouseX) * (motionPaused ? 1 : 0.09);
      mouseY += (targetMY - mouseY) * (motionPaused ? 1 : 0.09);
      if (!introActive) openProg += (openTarget - openProg) * easeRate;
      for (var i = 0; i < 4; i++) {
        if (!introActive) leafValues[i] += (leafTargets[i] - leafValues[i]) * easeRate;
      }

      if (stageVisible) {
        renderSpread2D(activeSpread, -mouseX, -mouseY, nowSec);
        if (activeSpread > 0) renderSpread2D(activeSpread - 1, -mouseX, -mouseY, nowSec);
        if (activeSpread < 3) renderSpread2D(activeSpread + 1, -mouseX, -mouseY, nowSec);

        var W = stageEl.clientWidth || window.innerWidth;
        var H = stageEl.clientHeight || window.innerHeight;
        var spreadW = W < 820 ? (W - 32) : Math.min(W * 0.69, (H - 170) * 1.5517);

        if (threeState) {
          threeState.coverTex.needsUpdate = true;
          threeState.spreadTexs.forEach(function (t) { t.needsUpdate = true; });
          var cTurn = leafValues[0];
          threeState.pivot.position.x = -0.25 * (1 - cTurn);
          threeState.leftBoard.visible = cTurn > 0.45;
          var scaleClosed = spreadW * 0.64;
          var curScale = scaleClosed + (spreadW - scaleClosed) * openProg;
          threeState.bookGroup.scale.setScalar(curScale);
          var idleBob = motionPaused ? 0 : Math.sin(nowSec * 1.4) * 5 * (1 - openProg);
          threeState.bookGroup.position.set(0, (1 - openProg) * (W < 820 ? 54 : 36) + idleBob, 0);
          threeState.bookGroup.rotation.x = -0.72 * (1 - openProg) - mouseY * 0.06;
          threeState.bookGroup.rotation.y = mouseX * 0.09;
          threeState.bookGroup.rotation.z = 0.18 * (1 - openProg);

          if (introActive) {
            var fold=smooth((introTime-1.15)/1.0),settle=smooth((introTime-1.95)/1.15);
            var smallScale=spreadW*(.50+(.64-.50)*fold);
            threeState.bookGroup.scale.setScalar(smallScale+(scaleClosed-smallScale)*settle);
            threeState.bookGroup.position.y=(H*.147)+(36-H*.147)*settle;
            threeState.bookGroup.rotation.x=(.12-.47*fold)+(-.72-(.12-.47*fold))*settle;
            threeState.bookGroup.rotation.y=(-.20-.55*fold)*(1-settle);
            threeState.bookGroup.rotation.z=(.02+.10*fold)+(.18-(.02+.10*fold))*settle;
          }

          threeState.leaves.forEach(function (lf, li) {
            lf.mesh.renderOrder = (leafValues[li] > 0.01 && leafValues[li] < 0.99) ? 20 : (10 - li);
            threeState.leaves[li] && lf.geo && (function () {
              // update bend
            })();
          });
          // Apply deformation
          for (var li = 0; li < threeState.leaves.length; li++) {
            var lf = threeState.leaves[li];
            var tVal = Math.max(0, Math.min(1, leafValues[li]));
            // Recompute bent vertices
            var pos = lf.geo.attributes.position;
            var arr = pos.array;
            var cols = 29, rows = 9, PW = 0.5, PH = 0.6444;
            var theta = Math.PI * tVal;
            var flex = (motionPaused ? 0 : 0.36) * Math.sin(Math.PI * tVal);
            for (var r = 0; r < rows; r++) {
              var yVal = -((r / (rows - 1)) - 0.5) * PH;
              var rowFlex = flex * (1 + 0.25 * (yVal / PH));
              var x = 0, z = 0;
              for (var c = 0; c < cols; c++) {
                var k3 = (r * cols + c) * 3;
                if (c === 0) {
                  arr[k3] = 0; arr[k3 + 2] = 0;
                } else {
                  var s = (c - 0.5) / (cols - 1);
                  var a = theta - rowFlex * s;
                  x += Math.cos(a) * (PW / (cols - 1));
                  z += Math.sin(a) * (PW / (cols - 1));
                  arr[k3] = x; arr[k3 + 2] = z;
                }
              }
            }
            pos.needsUpdate = true;
            lf.geo.computeVertexNormals();
            var zR = 0.003 * (4 - li);
            var zL = 0.003 * (li + 1);
            lf.mesh.position.z = zR + (zL - zR) * tVal + 0.005 * Math.sin(Math.PI * tVal);
          }
          threeState.renderer.render(threeState.scene, threeState.camera);
        } else if (fallbackCtx) {
          var dpr = bookCanvas.width / Math.max(1, W);
          fallbackCtx.clearRect(0, 0, bookCanvas.width, bookCanvas.height);
          var bw = spreadW * dpr;
          var bh = (spreadW / 1.5517) * dpr;
          var bx = (bookCanvas.width - bw) * 0.5;
          var by = (bookCanvas.height - bh) * 0.46;
          if (openProg < 0.45) {
            var cw = bw * 0.48;
            fallbackCtx.drawImage(coverCanvas, (bookCanvas.width - cw) * 0.5, by, cw, bh);
          } else {
            fallbackCtx.drawImage(spreadCanvases[activeSpread], bx, by, bw, bh);
          }
        }
      }

      if (labVisible) drawLab(nowSec);
      document.documentElement.classList.add('has-renderer');
      if (!document.hidden && (stageVisible || labVisible) && now < frameUntil) rafId = requestAnimationFrame(tick);
    }
    drawLab(0);
    invalidate(1200);

    // Clipboard feedback follows the actual result; denied access never claims success.
    var copyBtn = document.getElementById('llnCopyUrlBtn');
    copyBtn.addEventListener('click', async function () {
      try {
        if (!navigator.clipboard) throw new Error('Clipboard unavailable');
        await navigator.clipboard.writeText(location.href);
        copyBtn.textContent = 'Link copied';
      } catch (error) { copyBtn.textContent = 'Copy from address bar'; }
      setTimeout(function () { copyBtn.textContent = 'Copy URL'; }, 2400);
    });
    var modal = document.getElementById('llnModal');
    var modalTitle = document.getElementById('llnModalTitle');
    var previousFocus = null;
    document.querySelectorAll('[data-edition]').forEach(function (button) {
      button.addEventListener('click', function (event) {
        event.preventDefault(); previousFocus = button;
        modalTitle.textContent = button.getAttribute('data-edition');
        modal.classList.add('is-open');
        document.querySelector('main').inert = true;
        document.querySelector('header').inert = true;
        document.querySelector('footer').inert = true;
        document.getElementById('llnCloseModalBtn').focus();
      });
    });
    function closeModal() {
      modal.classList.remove('is-open');
      document.querySelectorAll('main,header,footer').forEach(function (el) { el.inert = false; });
      if (previousFocus) previousFocus.focus();
    }
    document.getElementById('llnCloseModalBtn').addEventListener('click', closeModal);
    modal.addEventListener('click', function (event) { if (event.target === modal) closeModal(); });
    modal.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { event.preventDefault(); closeModal(); }
      if (event.key !== 'Tab') return;
      var items = Array.from(modal.querySelectorAll('a[href],button:not([disabled])'));
      var first=items[0], last=items[items.length-1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    });

var navToggle=document.querySelector('.nav-toggle');
var navLinks=document.getElementById('llnNavLinks');
function closeNavigation(returnFocus){navLinks.classList.remove('is-open');navToggle.setAttribute('aria-expanded','false');if(returnFocus)navToggle.focus();}
navToggle.addEventListener('click',function(){var open=navToggle.getAttribute('aria-expanded')!=='true';navToggle.setAttribute('aria-expanded',String(open));navLinks.classList.toggle('is-open',open);});
navLinks.querySelectorAll('a').forEach(function(link){link.addEventListener('click',function(){closeNavigation(false);});});
document.addEventListener('keydown',function(event){if(event.key==='Escape'&&navToggle.getAttribute('aria-expanded')==='true'){event.preventDefault();closeNavigation(true);}});
window.addEventListener('resize',function(){if(innerWidth>980)closeNavigation(false);});
