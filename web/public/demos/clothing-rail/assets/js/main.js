'use strict';
document.documentElement.classList.add('has-js');

    (function () {
      var SHEET_URL = 'assets/img/garment-sheet.webp';
      // Finite, cancelable transform/opacity fallback following skill-morge's
      // normalized-progress scheduler. Native WAAPI is used when available.
      var motionJobs = new WeakMap();
      function cancelMotion(el) {
        if(el.getAnimations)el.getAnimations().forEach(function(a){a.cancel();});
        var job=motionJobs.get(el);if(job)job.cancel();motionJobs.delete(el);
      }
      function animateMotion(el,frames,timing) {
        cancelMotion(el);
        if(typeof el.animate==='function') {var native=el.animate(frames,timing);motionJobs.set(el,native);return native;}
        var from=frames[0],to=frames[frames.length-1],start=performance.now(),raf=0,canceled=false;
        var a=new DOMMatrix(from.transform==='none'?'':from.transform||getComputedStyle(el).transform);
        var b=new DOMMatrix(to.transform==='none'?'':to.transform||'');
        var av=Array.from(a.toFloat64Array()),bv=Array.from(b.toFloat64Array());
        var old={transform:el.style.transform,opacity:el.style.opacity};
        var first=Number(from.opacity==null?getComputedStyle(el).opacity:from.opacity),last=Number(to.opacity==null?first:to.opacity);
        function draw(progress){var u=1-Math.pow(1-progress,3);el.style.transform='matrix3d('+av.map(function(v,i){return v+(bv[i]-v)*u;}).join(',')+')';el.style.opacity=String(first+(last-first)*u);}
        function tick(now){raf=0;if(canceled)return;var progress=Math.min(1,(now-start)/Math.max(1,timing.duration||600));draw(progress);if(progress<1)raf=requestAnimationFrame(tick);else{if(timing.fill!=='forwards'){el.style.transform=old.transform;el.style.opacity=old.opacity;}motionJobs.delete(el);}}
        var job={cancel:function(){canceled=true;cancelAnimationFrame(raf);}};
        motionJobs.set(el,job);draw(0);raf=requestAnimationFrame(tick);return job;
      }
      var PRODUCTS = [
        { name: 'Winged Skull Tee', price: '€48', spec: '310 GSM · Discharge Print' },
        { name: 'Heavy Blank Tee — Black', price: '€38', spec: '310 GSM · Pigment Dyed' },
        { name: 'Heavy Blank Tee — White', price: '€38', spec: '310 GSM · Optic Chalk' },
        { name: 'Offcut Longsleeve', price: '€55', spec: '320 GSM · Ribbed Cuff' },
        { name: 'Rose & Chain Tee', price: '€52', spec: '310 GSM · 6-Screen Front' },
        { name: 'Varsity Jacket', price: '€240', spec: 'Melton Wool · Calf Sleeves' },
        { name: 'No Restocks Longsleeve', price: '€58', spec: '320 GSM · Sleeve Hit' },
        { name: 'Arch Logo Hoodie', price: '€95', spec: '520 GSM · Puff Applique' },
        { name: 'Barbed Heart Tee', price: '€48', spec: '310 GSM · Crackle Ink' },
        { name: 'Black Zip Hoodie', price: '€98', spec: '520 GSM · Two-Way Nickel Zip' }
      ];

      var POLYGONS = [
        'polygon(52.98% 2.08%,51.41% 3.96%,51.81% 3.96%,52.98% 2.45%,55.34% 2.45%,56.12% 3.21%,56.12% 5.47%,54.55% 7.17%,54.36% 9.25%,51.61% 10.38%,47.88% 15.09%,45.92% 16.60%,44.74% 16.60%,31.20% 23.40%,29.24% 25.28%,25.51% 30.94%,14.13% 53.58%,25.51% 60.19%,28.85% 61.70%,28.26% 82.45%,28.65% 96.79%,45.33% 96.79%,49.25% 96.42%,52.00% 95.66%,56.51% 95.66%,62.60% 96.79%,79.47% 96.79%,80.06% 90.38%,79.87% 61.89%,94.39% 53.77%,83.99% 32.08%,79.47% 24.72%,75.94% 22.26%,64.76% 16.79%,63.58% 16.79%,60.24% 13.96%,59.26% 12.08%,57.50% 10.19%,54.95% 9.25%,54.95% 7.17%,56.71% 5.09%,56.71% 3.58%,55.14% 1.89%)',
        'polygon(53.85% 1.89%,52.47% 2.83%,51.88% 3.96%,52.28% 3.96%,53.45% 2.45%,55.61% 2.45%,56.59% 3.58%,56.59% 5.28%,54.83% 7.17%,54.83% 9.25%,52.47% 10.00%,50.90% 11.51%,49.14% 14.34%,46.39% 16.60%,45.41% 16.60%,35.60% 21.51%,30.89% 24.53%,26.77% 31.13%,26.37% 32.64%,21.86% 41.32%,15.97% 54.34%,24.80% 59.81%,29.51% 62.08%,28.53% 86.23%,28.53% 94.91%,28.92% 96.79%,44.62% 96.79%,48.55% 96.42%,52.28% 95.47%,57.77% 95.47%,60.32% 96.23%,64.05% 96.60%,80.73% 96.79%,80.93% 71.51%,80.53% 62.08%,93.88% 54.53%,93.88% 53.96%,92.90% 52.64%,92.90% 51.13%,83.87% 32.08%,79.55% 24.72%,75.63% 21.89%,71.11% 20.00%,64.84% 16.60%,63.85% 16.60%,61.89% 15.28%,58.16% 10.38%,55.22% 9.25%,55.22% 7.55%,56.79% 5.66%,57.18% 3.77%,55.81% 2.08%)',
        'polygon(49.61% 1.89%,48.43% 2.45%,47.45% 3.96%,47.84% 3.96%,49.02% 2.45%,51.18% 2.45%,52.16% 3.40%,52.16% 5.28%,50.59% 6.98%,50.39% 9.25%,47.65% 10.38%,46.27% 11.70%,44.31% 14.72%,42.15% 16.42%,40.78% 16.60%,30.57% 21.70%,26.45% 24.53%,22.33% 31.32%,12.52% 52.08%,13.70% 54.53%,25.67% 61.51%,24.69% 86.79%,24.69% 95.28%,25.08% 96.79%,32.34% 96.42%,42.35% 96.60%,47.25% 95.85%,51.57% 95.85%,56.08% 96.60%,67.66% 96.42%,75.71% 96.79%,76.10% 96.42%,76.30% 83.21%,75.31% 61.51%,89.44% 53.77%,89.64% 53.21%,87.68% 49.81%,79.24% 31.70%,75.12% 24.91%,71.39% 22.08%,58.24% 15.85%,56.48% 14.15%,53.73% 10.38%,50.98% 9.25%,50.98% 7.17%,52.55% 5.47%,52.75% 3.58%,51.77% 2.26%)',
        'polygon(46.35% 1.89%,45.17% 2.45%,44.19% 3.96%,46.15% 2.26%,47.72% 2.26%,49.10% 3.58%,49.10% 5.09%,47.33% 7.17%,47.14% 9.25%,44.00% 10.75%,41.64% 14.34%,38.70% 16.79%,37.72% 16.79%,25.16% 23.21%,23.00% 25.28%,20.25% 30.75%,15.15% 48.87%,10.24% 71.70%,8.48% 83.58%,8.28% 89.25%,8.87% 91.13%,8.48% 96.23%,16.13% 97.92%,17.11% 97.74%,18.49% 92.83%,19.47% 91.70%,20.45% 89.25%,22.21% 89.06%,22.41% 96.04%,23.00% 96.98%,39.87% 96.60%,44.98% 95.47%,47.14% 95.47%,51.84% 96.42%,61.07% 96.23%,71.86% 96.98%,72.25% 96.79%,72.45% 90.38%,72.84% 90.00%,74.61% 90.19%,76.18% 93.21%,77.55% 97.92%,85.60% 96.79%,85.60% 91.51%,86.19% 90.57%,86.19% 84.53%,84.81% 73.21%,82.06% 58.68%,79.12% 46.04%,75.39% 32.45%,72.65% 26.23%,71.08% 24.15%,57.34% 16.79%,55.97% 16.60%,53.22% 14.15%,51.65% 11.51%,50.47% 10.38%,47.72% 9.25%,47.72% 7.17%,49.49% 5.09%,49.49% 3.58%,48.12% 2.08%)',
        'polygon(45.25% 1.89%,43.29% 3.96%,43.88% 3.96%,45.05% 2.45%,47.21% 2.45%,48.19% 3.40%,48.19% 5.09%,46.43% 7.36%,46.43% 9.25%,43.88% 10.19%,42.31% 11.70%,40.93% 13.96%,38.19% 16.42%,36.81% 16.60%,24.25% 22.83%,21.70% 24.91%,16.21% 34.15%,6.59% 54.15%,21.31% 62.26%,20.72% 80.94%,20.92% 96.79%,39.76% 96.79%,44.66% 96.42%,72.14% 96.79%,72.53% 96.42%,72.53% 76.23%,71.94% 62.26%,79.40% 58.49%,86.07% 54.15%,75.67% 32.08%,71.35% 24.91%,67.03% 21.89%,61.54% 19.43%,59.18% 17.92%,56.63% 16.79%,55.65% 16.79%,53.69% 15.47%,49.96% 10.57%,47.02% 9.25%,47.02% 7.17%,48.39% 5.66%,48.78% 3.77%,47.41% 2.08%)',
        'polygon(52.39% 1.70%,50.43% 3.77%,52.20% 2.26%,54.55% 2.26%,55.53% 3.40%,55.53% 4.91%,53.57% 7.17%,53.57% 9.43%,50.63% 10.57%,47.68% 14.34%,46.31% 14.53%,42.78% 17.74%,41.60% 17.92%,29.24% 24.53%,27.08% 26.60%,24.92% 29.81%,22.17% 37.55%,19.23% 47.92%,15.70% 65.85%,14.72% 76.23%,14.52% 84.72%,15.11% 90.38%,16.68% 92.26%,17.07% 93.40%,17.07% 97.74%,17.66% 98.30%,20.02% 98.68%,25.12% 98.68%,25.71% 98.11%,26.10% 93.40%,27.86% 90.94%,28.45% 88.30%,30.02% 88.30%,30.42% 88.68%,30.61% 92.83%,31.40% 93.58%,60.44% 93.96%,63.19% 93.58%,75.16% 93.77%,75.94% 93.02%,76.33% 88.49%,78.30% 88.30%,78.89% 90.94%,80.85% 93.58%,81.44% 98.30%,82.03% 98.87%,89.29% 98.49%,90.07% 97.92%,90.07% 93.21%,91.84% 90.75%,92.03% 78.49%,90.66% 63.58%,87.91% 49.06%,83.40% 32.83%,81.44% 28.49%,78.10% 24.72%,65.74% 17.92%,64.36% 17.55%,61.03% 14.53%,59.65% 14.34%,56.51% 10.19%,53.96% 9.25%,53.96% 7.36%,55.73% 5.28%,55.93% 3.40%,54.55% 1.89%)',
        'polygon(53.85% 1.13%,52.47% 2.08%,51.88% 3.21%,52.28% 3.21%,53.45% 1.70%,55.61% 1.70%,56.59% 2.64%,56.59% 4.34%,54.83% 6.42%,54.83% 8.30%,51.88% 9.43%,48.74% 13.58%,46.39% 15.47%,45.41% 15.47%,34.22% 20.94%,30.49% 23.21%,28.73% 25.28%,26.18% 31.13%,24.02% 37.74%,22.45% 44.53%,19.31% 63.77%,18.33% 75.66%,18.13% 86.42%,18.72% 91.51%,19.70% 93.21%,19.51% 97.55%,20.88% 98.30%,27.35% 98.87%,28.34% 94.34%,30.10% 94.15%,30.69% 95.85%,30.69% 97.92%,31.28% 98.30%,48.16% 97.92%,51.10% 97.17%,55.22% 97.17%,57.57% 97.92%,65.82% 97.74%,77.79% 98.30%,78.18% 94.72%,79.95% 94.53%,81.12% 98.87%,85.83% 98.68%,88.58% 98.11%,88.78% 93.21%,89.56% 91.89%,90.15% 87.17%,90.15% 79.81%,89.36% 68.11%,86.42% 45.85%,82.69% 30.19%,80.53% 25.28%,78.77% 23.21%,65.03% 15.85%,63.27% 15.47%,61.11% 13.58%,58.16% 9.43%,55.22% 8.30%,55.22% 6.60%,56.99% 4.34%,56.99% 2.64%,55.81% 1.32%)',
        'polygon(48.82% 2.08%,47.06% 3.96%,48.82% 2.45%,50.78% 2.45%,51.96% 3.40%,51.96% 5.47%,50.20% 7.36%,50.20% 9.43%,47.84% 10.38%,41.37% 10.75%,34.50% 12.26%,33.52% 13.21%,33.12% 15.47%,30.57% 20.94%,30.57% 22.26%,25.27% 25.66%,23.70% 27.92%,21.55% 32.83%,16.44% 48.49%,12.32% 68.49%,11.15% 78.11%,10.75% 85.28%,11.34% 90.94%,12.52% 92.45%,12.13% 97.55%,20.37% 99.25%,20.96% 98.68%,22.14% 94.15%,23.70% 92.83%,24.29% 91.70%,25.86% 91.70%,27.04% 93.96%,27.83% 98.11%,34.30% 97.17%,46.08% 96.23%,57.85% 96.42%,72.37% 98.11%,74.14% 92.08%,74.53% 91.70%,76.10% 91.70%,76.69% 93.02%,78.45% 94.91%,79.83% 99.25%,87.68% 98.11%,88.27% 97.74%,87.87% 92.45%,89.05% 91.13%,89.44% 88.11%,89.44% 81.70%,88.66% 73.21%,87.28% 63.96%,83.95% 48.68%,79.24% 33.21%,76.69% 27.92%,74.92% 25.47%,69.62% 22.08%,69.62% 20.75%,67.27% 15.66%,66.68% 13.21%,65.31% 12.08%,62.56% 11.32%,52.94% 10.38%,50.78% 9.62%,50.59% 7.36%,52.16% 5.85%,52.55% 3.77%,52.35% 3.21%,50.59% 1.89%)',
        'polygon(45.96% 1.32%,44.00% 3.02%,44.19% 3.40%,45.96% 1.70%,47.53% 1.70%,48.90% 2.83%,48.90% 4.53%,47.14% 6.42%,46.94% 8.68%,44.00% 9.81%,41.64% 13.21%,38.70% 15.85%,37.32% 16.04%,23.98% 22.64%,21.62% 24.72%,17.90% 30.75%,7.30% 51.70%,21.62% 59.62%,20.84% 75.09%,21.04% 98.87%,33.59% 98.68%,38.50% 99.25%,44.39% 98.30%,50.08% 98.30%,53.61% 99.06%,62.64% 98.68%,72.84% 99.06%,73.23% 98.87%,73.63% 88.68%,73.04% 60.00%,86.77% 52.26%,86.77% 51.70%,76.77% 31.51%,73.04% 25.28%,69.90% 22.45%,57.14% 16.04%,55.97% 16.04%,53.22% 13.77%,50.47% 9.81%,47.53% 8.68%,47.53% 6.42%,49.10% 4.91%,49.49% 3.40%,48.12% 1.51%,46.94% 1.13%)',
        'polygon(45.25% 1.51%,43.29% 3.21%,43.49% 3.58%,45.25% 1.89%,47.02% 1.89%,48.19% 3.02%,48.19% 4.91%,46.43% 6.79%,46.43% 9.06%,43.29% 10.38%,34.46% 11.13%,29.75% 12.26%,28.57% 13.77%,28.18% 15.85%,25.63% 20.94%,25.63% 22.26%,20.13% 25.85%,16.60% 32.64%,13.27% 43.40%,10.32% 55.47%,7.18% 73.77%,6.59% 79.81%,6.59% 87.36%,7.18% 91.13%,8.56% 92.64%,8.36% 97.55%,8.75% 98.11%,16.60% 98.87%,17.97% 93.40%,19.15% 92.45%,19.94% 90.75%,21.70% 90.94%,22.88% 96.98%,23.47% 97.36%,35.44% 96.23%,45.45% 96.42%,46.04% 98.11%,46.62% 97.92%,46.62% 96.60%,47.41% 96.23%,56.44% 96.23%,69.00% 97.36%,69.58% 96.60%,70.57% 91.13%,72.33% 90.94%,73.31% 92.83%,74.29% 93.58%,75.86% 99.06%,83.32% 98.30%,83.71% 97.92%,83.71% 92.83%,84.89% 91.51%,85.48% 88.87%,85.68% 81.13%,85.09% 72.83%,82.34% 55.66%,79.20% 42.45%,76.06% 32.26%,72.72% 25.85%,67.43% 22.26%,67.43% 20.94%,66.05% 18.87%,64.29% 13.02%,61.73% 11.70%,56.83% 10.94%,50.35% 10.57%,48.98% 9.62%,47.02% 9.25%,46.82% 6.98%,48.59% 5.09%,48.78% 3.21%,47.21% 1.51%)'
      ];

      // Build instant fallback garment sheet data URL so offline/0ms frame renders clean streetwear silhouettes
      var fbCanvas = document.createElement('canvas');
      fbCanvas.width = 1024;
      fbCanvas.height = 680;
      var fbCtx = fbCanvas.getContext('2d');
      var tones = ['#232327', '#17171a', '#e9e6e0', '#29292e', '#1e1c20', '#2d2426', '#212226', '#1c1d22', '#261e20', '#18181b'];
      for (var fk = 0; fk < 10; fk++) {
        var fCol = fk % 5, fRow = Math.floor(fk / 5);
        var fx = fCol * 204.8, fy = fRow === 0 ? 40 : 350;
        fbCtx.fillStyle = tones[fk];
        fbCtx.fillRect(fx + 18, fy + 10, 170, 250);
        fbCtx.strokeStyle = fk === 2 ? '#b8b4ac' : 'rgba(255,255,255,0.22)';
        fbCtx.lineWidth = 3;
        fbCtx.strokeRect(fx + 24, fy + 16, 158, 238);
      }
      var activeSheetBg = 'url("' + SHEET_URL + '"), url("' + fbCanvas.toDataURL() + '")';

      var motionPaused = false;
      var motionBtn = document.getElementById('motionToggleBtn');
      motionBtn.addEventListener('click', function () {
        motionPaused = !motionPaused;
        document.documentElement.setAttribute('data-motion', motionPaused ? 'off' : 'on');
        motionBtn.setAttribute('aria-pressed', String(motionPaused));
        motionBtn.textContent = motionPaused ? 'Motion: PAUSED' : 'Motion: ON';
        if(motionPaused){
          clearTimeout(closeTimer);closeEpoch++;
          G.forEach(function(item,index){cancelMotion(item.el);cancelMotion(item.inner);item.el.style.transform='';item.inner.style.transform='';item.inner.style.visibility='';item.el.style.visibility=index===openIdx?'hidden':'';});
          cancelMotion(bigEl);cancelMotion(big2El);bigEl.style.transform='none';bigEl.style.opacity=openIdx>=0?'1':'0';big2El.style.opacity='0';
          if(openIdx<0){detail.hidden=true;detail.inert=true;}
          layoutRail();
        }
        startAmbient();
      });

      // Populate red marquee band (16 repeats x 2 halves for seamless -50% loop)
      var bandTrack = document.getElementById('ofcBandTrack');
      var bandTokens = ['OFFCUT', '•', 'LIMITED RUN', '•', 'NO RESTOCKS', '•'];
      for (var rep = 0; rep < 16; rep++) {
        for (var bt = 0; bt < bandTokens.length; bt++) {
          var sp = document.createElement('span');
          sp.textContent = bandTokens[bt];
          bandTrack.appendChild(sp);
        }
      }

      // Scale 1500x1000 artboard cleanly inside .ofc-hero-shell
      var heroShell = document.getElementById('railHero');
      var artEl = document.getElementById('art');
      function fitArtboard() {
        var w = heroShell.clientWidth || window.innerWidth;
        var h = heroShell.clientHeight || window.innerHeight;
        var k = Math.min(w / 1500, h / 1000);
        var lx = (w - 1500 * k) * 0.5;
        var ty = (h - 1000 * k) * 0.5;
        artEl.style.setProperty('--art-scale',String(k));
        artEl.style.transform = 'translate3d(' + lx.toFixed(2) + 'px,' + ty.toFixed(2) + 'px,0) scale(' + k.toFixed(4) + ')';
      }
      window.addEventListener('resize', fitArtboard);
      fitArtboard();

      // Garment sprite painting (exact §8.4 pixel math)
      var SW = 2048, SH = 1360, CW = 409.6, CH = 530, PAD = 50, BW = CW + 2 * PAD;
      var ROWY = [80, 700];
      function paintGarment(el, k) {
        var ew = el.offsetWidth || 289;
        var eh = el.offsetHeight || 300;
        var col = k % 5;
        var row = Math.floor(k / 5);
        var xBox = col * CW - PAD;
        var yBox = ROWY[row];
        var sx = ew / BW;
        var sy = eh / CH;
        var bgW = (SW * sx).toFixed(2) + 'px';
        var bgH = (SH * sy).toFixed(2) + 'px';
        var bgX = (-xBox * sx).toFixed(2) + 'px';
        var bgY = (-yBox * sy).toFixed(2) + 'px';
        el.style.backgroundImage = activeSheetBg;
        el.style.backgroundSize = bgW + ' ' + bgH + ', ' + bgW + ' ' + bgH;
        el.style.backgroundPosition = bgX + ' ' + bgY + ', ' + bgX + ' ' + bgY;
        el.style.clipPath = POLYGONS[k];
      }

      var rackEl = document.getElementById('rack');
      var capEl = document.getElementById('cap');
      var capName = document.getElementById('capName');
      var capPrice = document.getElementById('capPrice');
      var G = [];
      var N = 10, SLOT = 108, OPEN_GAP = 86, CX = 750;
      var hov = 3; // start with #3 Offcut Longsleeve faced so hero immediately showcases 3D gap
      var openIdx = -1;
      var closeTimer = 0, closeEpoch = 0, detailReturnFocus = null, detailInert = [];
      var detail = document.getElementById('det');
      detail.hidden = true; detail.inert = true;

      for (var k = 0; k < N; k++) {
        (function (idx) {
          var g = document.createElement('button');
          g.type = 'button';
          g.className = 'g';

          g.setAttribute('aria-label', PRODUCTS[idx].name + ' ' + PRODUCTS[idx].price);
          var inner = document.createElement('i');
          g.appendChild(inner);
          rackEl.appendChild(g);
          paintGarment(inner, idx);
          g.addEventListener('pointerenter', function () {
            if (openIdx < 0) { hov = idx; layoutRail(); }
          });
          g.addEventListener('focus', function () { if(openIdx < 0){hov=idx;layoutRail();} });
          g.addEventListener('click', function () { openG(idx); });
          G.push({ el: g, inner: inner, x: CX });
        })(k);
      }

      rackEl.addEventListener('pointerleave', function () {
        if (openIdx < 0) { hov = -1; layoutRail(); }
      });

      function layoutRail() {
        for (var i = 0; i < N; i++) {
          var oldPosition=getComputedStyle(G[i].el).transform,oldFacing=getComputedStyle(G[i].inner).transform;
          var wasFace=G[i].el.classList.contains('face');
          if(parseFloat(getComputedStyle(G[i].el).transitionDuration)===0){cancelMotion(G[i].el);G[i].el.style.transform='';}
          var x = CX + (i - (N - 1) / 2) * SLOT;
          if (hov >= 0 && i !== hov) {
            x += (i < hov ? -OPEN_GAP : OPEN_GAP);
          }
          G[i].x = x;
          G[i].el.style.setProperty('--gx', x + 'px');
          G[i].el.classList.toggle('face', i === hov);
          if(!motionPaused&&parseFloat(getComputedStyle(G[i].el).transitionDuration)===0){
            var newPosition=getComputedStyle(G[i].el).transform;
            if(oldPosition!==newPosition)animateMotion(G[i].el,[{transform:oldPosition},{transform:newPosition}],{duration:750,fill:'forwards'});
          }
          if(!motionPaused&&wasFace!==(i===hov)&&parseFloat(getComputedStyle(G[i].inner).transitionDuration)===0)animateMotion(G[i].inner,[{transform:oldFacing},{transform:i===hov?'rotateY(0deg)':'rotateY(-74deg)'}],{duration:750,fill:'forwards'});
        }
        if (hov >= 0) {
          capEl.style.setProperty('--capx', G[hov].x + 'px');
          capName.textContent = PRODUCTS[hov].name;
          capPrice.textContent = PRODUCTS[hov].price;
          capEl.classList.add('on');
        } else {
          capEl.classList.remove('on');
        }
        if(typeof railVisible !== 'undefined')startAmbient();
      }
      layoutRail();

      // Detail View Lift-Off & Crossfade Stepping
      var bigEl = document.getElementById('big');
      var big2El = document.getElementById('big2');
      var numEl = document.getElementById('num');
      var nameEl = document.getElementById('name');
      var priceEl = document.getElementById('price');

      function fillInfo(idx) {
        var nStr = (idx + 1) < 10 ? '0' + (idx + 1) : String(idx + 1);
        numEl.textContent = nStr + ' / 10';
        nameEl.textContent = PRODUCTS[idx].name;
        priceEl.textContent = PRODUCTS[idx].price;
      }

      function openG(idx) {
        idx=Math.max(0,Math.min(N-1,Number(idx)||0));
        clearTimeout(closeTimer); closeEpoch++;
        G.forEach(function(item){item.el.style.visibility='';item.inner.style.visibility='';});
        cancelMotion(bigEl);
        cancelMotion(big2El);
        if(openIdx<0){
          detailReturnFocus=document.activeElement;
          detailInert=Array.from(document.querySelectorAll('header,footer,main>section:not(#railHero),#rack,#cap,#avail,#band,#logo')).map(function(el){var state=[el,el.inert];el.inert=true;return state;});
        }
        detail.hidden=false;detail.inert=false;detail.setAttribute('aria-modal','true');
        heroShell.scrollIntoView({behavior:'instant'});
        document.body.style.overflow='hidden';
        openIdx = idx;
        hov = idx;
        layoutRail();
        var gx = G[idx].x;
        cancelMotion(bigEl);
        paintGarment(bigEl, idx);
        fillInfo(idx);
        document.body.classList.add('open');
        bigEl.style.opacity = '1';
        if (!motionPaused) {
          animateMotion(bigEl,[
            { transform: 'translate(' + (gx - 750) + 'px, -8px) scale(0.61)', opacity: 1 },
            { transform: 'none', opacity: 1 }
          ], { duration: 750, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'forwards' });
        }
        G[idx].el.style.visibility = 'hidden';
        document.getElementById('close').focus({preventScroll:true});
      }

      function step(d) {
        if (openIdx < 0) {
          openG(hov >= 0 ? hov : 0);
          return;
        }
        cancelMotion(big2El);
        var from = openIdx;
        openIdx = (openIdx + d + N) % N;
        fillInfo(openIdx);
        G[from].el.style.visibility = '';
        G[openIdx].el.style.visibility = 'hidden';
        hov = openIdx;
        layoutRail();

        paintGarment(big2El, from);
        if (!motionPaused) {
          animateMotion(big2El,[
            { transform: 'none', opacity: 1, filter: 'blur(0px)' },
            { transform: 'translateX(' + (-d * 120) + 'px) scale(0.94)', opacity: 0, filter: 'blur(6px)' }
          ], { duration: 600, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' });
        }

        cancelMotion(bigEl);
        paintGarment(bigEl, openIdx);
        if (!motionPaused) {
          animateMotion(bigEl,[
            { transform: 'translateX(' + (d * 120) + 'px) scale(0.94)', opacity: 0, filter: 'blur(6px)' },
            { transform: 'none', opacity: 1, filter: 'blur(0px)' }
          ], { duration: 600, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'forwards' });
        }
      }

      function closeG() {
        if (openIdx < 0) return;
        clearTimeout(closeTimer); var token=++closeEpoch;
        var k=openIdx,gx=G[k].x;openIdx=-1;
        cancelMotion(bigEl);
        if(!motionPaused)animateMotion(bigEl,[{transform:'none',opacity:1},{transform:'translate('+(gx-750)+'px,-8px) scale(.61)',opacity:0}],{duration:650,easing:'cubic-bezier(.2,.8,.2,1)',fill:'forwards'});
        document.body.classList.remove('open');document.body.style.overflow='';
        detail.inert=true;detail.setAttribute('aria-modal','false');
        detailInert.forEach(function(state){state[0].inert=state[1];});detailInert=[];
        G[k].el.style.visibility='';G[k].inner.style.visibility='hidden';
        if(detailReturnFocus&&detailReturnFocus.isConnected)detailReturnFocus.focus({preventScroll:true});
        closeTimer=setTimeout(function(){
          if(token!==closeEpoch)return;
          G[k].el.style.visibility='';G[k].inner.style.visibility='';cancelMotion(bigEl);bigEl.style.opacity='0';detail.hidden=true;hov=-1;layoutRail();
        },motionPaused?0:650);
      }
      detail.addEventListener('keydown',function(event){
        if(event.key!=='Tab')return;
        var controls=Array.from(detail.querySelectorAll('button:not([disabled]),a[href]')).filter(function(el){return el.getClientRects().length;});
        var first=controls[0],last=controls[controls.length-1];
        if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
        else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
      });

      document.getElementById('prev').addEventListener('click', function () { step(-1); });
      document.getElementById('next').addEventListener('click', function () { step(1); });
      document.getElementById('close').addEventListener('click', closeG);
      document.getElementById('detHit').addEventListener('click', closeG);

      window.addEventListener('keydown', function (e) {
        if(e.target.matches('input,textarea,select')||e.target.isContentEditable)return;
        if (modal.classList.contains('is-open')) {
          if (e.key === 'Escape') closeModal();
          return;
        }
        if (openIdx >= 0) {
          if (e.key === 'ArrowRight') {e.preventDefault();step(1);}
          else if (e.key === 'ArrowLeft') {e.preventDefault();step(-1);}
          else if (e.key === 'Escape') closeG();
        } else {
          if (e.key === 'ArrowRight') {e.preventDefault();hov=Math.min(N-1,hov+1);layoutRail();G[hov].el.focus();}
          else if(e.key==='ArrowLeft'){e.preventDefault();hov=hov<0?N-1:Math.max(0,hov-1);layoutRail();G[hov].el.focus();}

        }
      });

      window.__closet = {
        openG: openG,
        step: step,
        closeG: closeG,
        setHov: function (k) { hov = k; layoutRail(); }
      };

      var railVisible=true,ambientRaf=0,ambientUntil=0;
      function stopAmbient(){cancelAnimationFrame(ambientRaf);ambientRaf=0;G.forEach(function(item){item.inner.style.transform='';});}
      function startAmbient(){
        stopAmbient();
        bandTrack.style.animationPlayState=(!railVisible||motionPaused||document.hidden)?'paused':'running';
        if(!railVisible||motionPaused||document.hidden||hov<0||openIdx>=0)return;
        if(parseFloat(getComputedStyle(G[hov].inner).transitionDuration)===0)return;
        ambientUntil=performance.now()+700;ambientRaf=requestAnimationFrame(ambientLoop);
      }
      function ambientLoop(now){
        ambientRaf=0;
        if(!railVisible||motionPaused||document.hidden||hov<0||openIdx>=0||now>=ambientUntil){stopAmbient();return;}
        G[hov].inner.style.transform='rotateY('+ (Math.sin(now*.0022)*2.2).toFixed(2)+'deg)';
        ambientRaf=requestAnimationFrame(ambientLoop);
      }
      var io=new IntersectionObserver(function(entries){entries.forEach(function(entry){if(entry.target===heroShell)railVisible=entry.isIntersecting;});startAmbient();},{threshold:.05});io.observe(heroShell);
      document.addEventListener('visibilitychange',startAmbient);
      window.addEventListener('pagehide',function(){stopAmbient();clearTimeout(closeTimer);G.forEach(function(item){cancelMotion(item.el);cancelMotion(item.inner);});cancelMotion(bigEl);cancelMotion(big2El);});
      startAmbient();

      // Populate Drop 04 Ledger Rows
      var ledgerWrap = document.getElementById('ofcLedgerRows');
      ledgerWrap.querySelectorAll('[data-inspect]').forEach(function (btn) {
        btn.addEventListener('click', function (event) {
          event.preventDefault();
          var targetIdx=parseInt(btn.getAttribute('data-inspect'),10)||0;
          openG(targetIdx);
        });
      });

      // Interactive Boxy Fit Calculator
      var hRange = document.getElementById('ofcHeightRange');
      var hVal = document.getElementById('ofcHeightVal');
      var recSize = document.getElementById('ofcRecSize');
      var chestSpec = document.getElementById('ofcChestSpec');
      var lenSpec = document.getElementById('ofcLenSpec');
      var shSpec = document.getElementById('ofcShSpec');
      var drapeMode = 'studio';

      function updateFit() {
        var cm = parseInt(hRange.value, 10) || 178;
        hVal.textContent = cm + ' cm';
        var score = cm + (drapeMode === 'oversized' ? 8 : (drapeMode === 'cropped' ? -6 : 0));
        var sz = 'M', ch = 60, ln = 69, sh = 56;
        if (score < 170) { sz = 'S'; ch = 57; ln = 66; sh = 54; }
        else if (score < 180) { sz = 'M'; ch = 60; ln = 69; sh = 56; }
        else if (score < 189) { sz = 'L'; ch = 63; ln = 71; sh = 58; }
        else { sz = 'XL'; ch = 66; ln = 74; sh = 61; }
        recSize.textContent = 'Size ' + sz;
        chestSpec.textContent = ch + ' cm';
        lenSpec.textContent = ln + ' cm';
        shSpec.textContent = sh + ' cm';
      }
      hRange.addEventListener('input', updateFit);
      document.querySelectorAll('[data-drape]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          drapeMode = btn.getAttribute('data-drape');
          document.querySelectorAll('[data-drape]').forEach(function (b) {
            b.setAttribute('aria-pressed', String(b === btn));
          });
          updateFit();
        });
      });

      // Availability & Stockist Modal
      var modal = document.getElementById('ofcModal');
      var modalTitle = document.getElementById('ofcModalTitle');
      var modalReturnFocus=null,modalInert=[];
      function openModal(label) {
        modalReturnFocus=document.activeElement;
        modalInert=Array.from(document.querySelectorAll("main,header,footer")).map(function(el){var state=[el,el.inert];el.inert=true;return state;});
        modalTitle.textContent = label;
        modal.classList.add('is-open');
        document.getElementById('ofcModalClose').focus();
      }
      document.getElementById('avail').addEventListener('click', function () {
        var idx = hov >= 0 ? hov : 0;
        openModal(PRODUCTS[idx].name + ' — ' + PRODUCTS[idx].price);
      });
      document.getElementById('detAvailBtn').addEventListener('click', function () {
        var idx = openIdx >= 0 ? openIdx : 0;
        openModal(PRODUCTS[idx].name + ' — ' + PRODUCTS[idx].price);
      });
      document.querySelectorAll('[data-pass-city]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          openModal(btn.getAttribute('data-pass-city'));
        });
      });
      function closeModal(){modal.classList.remove('is-open');modalInert.forEach(function(state){state[0].inert=state[1];});modalInert=[];if(modalReturnFocus)modalReturnFocus.focus();}
      document.getElementById('ofcModalClose').addEventListener('click',closeModal);
      modal.addEventListener('click',function(event){if(event.target===modal)closeModal();});
      modal.addEventListener('keydown',function(event){
        if(event.key==='Escape'){event.preventDefault();event.stopPropagation();closeModal();}
        if(event.key!=='Tab')return;
        var controls=Array.from(modal.querySelectorAll('button,a[href]')),first=controls[0],last=controls[controls.length-1];
        if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
        else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
      });

      // Reveal observer
      var revIo = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            if(!motionPaused&&entry.target.animate)entry.target.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:450,easing:'cubic-bezier(.22,1,.36,1)'});
            entry.target.classList.add('is-in');
            revIo.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      document.querySelectorAll('.ofc-reveal').forEach(function (el) { revIo.observe(el); });
    })();
  
(function(){var button=document.querySelector('.nav-toggle'),links=document.getElementById('ofcNavLinks');
function close(focus){links.classList.remove('is-open');button.setAttribute('aria-expanded','false');if(focus)button.focus();}
button.addEventListener('click',function(){var open=button.getAttribute('aria-expanded')!=='true';button.setAttribute('aria-expanded',String(open));links.classList.toggle('is-open',open);});
links.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){close(false);});});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&button.getAttribute('aria-expanded')==='true'){e.preventDefault();close(true);}});
window.addEventListener('resize',function(){if(innerWidth>700)close(false);});})();
