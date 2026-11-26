/* Port của sync() + hiệu ứng trong componentDidMount của Agentic.dc.html.
   Giữ nguyên cách thao tác DOM để đảm bảo giao diện giống hệt bản thiết kế. */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { ACCENTS, IMAGES, POSTERS } from '@/generated/data';
import { bgPoster, heroVideo } from './media';
import type { State } from './view';

const $$ = (sel: string) => Array.from(document.querySelectorAll(sel));

/** Gán src lười cho video rồi phát.
 *  `src` truyền vào chứ không tra theo chỉ số, vì video nền dùng bản 1280px
 *  còn thẻ nhỏ dùng bản 480px — hai file khác nhau cho cùng một cảnh. */
export function playVid(
  el: HTMLVideoElement,
  src: string,
  isActive: () => boolean,
  poster?: string
) {
  el.muted = true;
  el.loop = true;
  const any = el as any;
  if (!any._wired) {
    any._wired = true;
    el.addEventListener('ended', () => {
      el.currentTime = 0;
      el.play().catch(() => {});
    });
    el.addEventListener('canplay', () => {
      if (isActive()) el.play().catch(() => {});
    });
  }
  // Đổi src khi bản cần dùng không còn khớp — xảy ra lúc xoay ngang điện
  // thoại, vì bản dọc và bản ngang là hai file cắt khác khung.
  if (el.getAttribute('src') !== src) {
    // Poster cũng gán lười: nếu để sẵn trong HTML thì cả năm ảnh nền đều tải
    // ngay lúc vào trang, trong khi chỉ một ảnh được nhìn thấy.
    if (poster && !el.getAttribute('poster')) el.setAttribute('poster', poster);
    el.setAttribute('preload', 'auto');
    el.setAttribute('src', src);
  }
  const p = el.play();
  if (p && p.catch) p.catch(() => {});
}

export function syncDom(st: State) {
  /* --- màu nhấn theo thẻ đang chọn --- */
  const acc = ACCENTS[st.active] || ACCENTS[0];
  const r = document.documentElement.style;
  r.setProperty('--acc', 'rgb(' + acc.rgb + ')');
  r.setProperty('--acc-hi', acc.hi);
  r.setProperty('--acc-soft', acc.soft);
  (
    [
      ['a00', 0],
      ['a08', 0.08],
      ['a14', 0.14],
      ['a18', 0.18],
      ['a45', 0.45],
      ['a50', 0.5],
      ['a55', 0.55],
    ] as [string, number][]
  ).forEach((p) => r.setProperty('--acc-' + p[0], 'rgba(' + acc.rgb + ',' + p[1] + ')'));

  /* --- hiệu ứng loé sáng chạy ngang nút --- */
  $$('[data-sheen]').forEach((el: any) => {
    if (el._sheenAnim || !el.animate) return;
    el._sheenAnim = el.animate(
      [
        { transform: 'translateX(-170%) skewX(-18deg)' },
        { transform: 'translateX(260%) skewX(-18deg)', offset: 0.55 },
        { transform: 'translateX(260%) skewX(-18deg)' },
      ],
      { duration: 6000, iterations: Infinity, easing: 'cubic-bezier(.33,0,.25,1)' }
    );
  });

  /* --- viền LED xoay --- */
  $$('[data-led-spin]').forEach((el: any) => {
    if (el._ledAnim || !el.animate) return;
    el._ledAnim = el.animate(
      [
        { transform: 'translate(-50%,-50%) rotate(0deg)' },
        { transform: 'translate(-50%,-50%) rotate(360deg)' },
      ],
      { duration: 1800, iterations: Infinity, easing: 'linear' }
    );
    try {
      el._ledAnim.startTime = 0;
    } catch {}
  });

  $$('[data-led-spin-rev]').forEach((el: any) => {
    if (el._ledAnim || !el.animate) return;
    el._ledAnim = el.animate(
      [
        { transform: 'translate(-50%,-50%) rotate(0deg)' },
        { transform: 'translate(-50%,-50%) rotate(-360deg)' },
      ],
      { duration: 2900, iterations: Infinity, easing: 'linear' }
    );
    try {
      el._ledAnim.startTime = 0;
    } catch {}
  });

  /* --- thanh điều hướng dạng dynamic island --- */
  const island = document.querySelector('[data-island]') as HTMLElement | null;
  if (island) {
    const open = !!st.island;
    island.style.maxHeight = '56px';
    island.style.borderRadius = '100px';
    const mini = island.querySelector('[data-island-mini]') as HTMLElement | null;
    const full = island.querySelector('[data-island-full]') as HTMLElement | null;
    if (mini) {
      mini.style.maxWidth = open ? '0px' : '340px';
      mini.style.opacity = open ? '0' : '1';
      mini.style.padding = open ? '0' : '0 20px';
    }
    if (full) {
      full.style.maxWidth = open ? '920px' : '0px';
      full.style.opacity = open ? '1' : '0';
      full.style.padding = open ? '7px 9px' : '7px 0';
    }
    island.style.boxShadow = open
      ? 'inset 0 1px 0 rgba(255,255,255,.2), 0 26px 60px rgba(0,0,0,.6)'
      : 'inset 0 1px 0 rgba(255,255,255,.16), 0 18px 44px rgba(0,0,0,.5)';
    window.dispatchEvent(new CustomEvent('forge:island-change', { detail: { open } }));
  }

  /* --- pill tab đang chọn --- */
  $$('[data-tab-pill]').forEach((el: any) => {
    const on = el.getAttribute('data-tab-pill') === st.tab;
    el.style.background = on
      ? 'linear-gradient(180deg, rgba(255,255,255,.20) 0%, rgba(255,255,255,.09) 100%)'
      : 'transparent';
    el.style.borderColor = on ? 'rgba(255,255,255,.22)' : 'transparent';
    el.style.color = on ? '#fffdfa' : '#9aa2ac';
    el.style.boxShadow = on
      ? 'inset 0 -1px 0 rgba(255,255,255,.5), inset 0 1px 0 rgba(255,255,255,.24)'
      : 'none';
  });

  /* --- dải thẻ hero + video nền --- */
  const vw = document.documentElement.clientWidth || window.innerWidth;
  const vh = document.documentElement.clientHeight || window.innerHeight;
  const narrowStrip = vw < 720;
  $$('[data-hero-card]').forEach((el: any, i) => {
    el.style.flex = narrowStrip ? '0 0 auto' : i === st.active ? '1 1 44%' : '1 1 14%';
  });
  $$('[data-hero-bg]').forEach((el: any, i) => {
    const on = i === st.active;
    el.style.opacity = on ? '1' : '0';
    el.style.transform = on ? 'scale(1)' : 'scale(1.18)';
    el.style.filter = on ? 'none' : 'blur(18px) brightness(1)';
    el.muted = true;
    if (on)
      playVid(el, heroVideo(IMAGES[i], vw, vh), () => i === st.active, bgPoster(POSTERS[i]));
    else el.pause();
  });
  $$('[data-hero-cardvid]').forEach((el: any, i) => {
    el.muted = true;
    // Bản đầy đủ, không phải bản thu nhỏ: thẻ là khung dọc 301x376 nên file
    // ngang 480x270 bị phóng to và mờ. Dùng chung file với video nền.
    if (i === st.active) playVid(el, IMAGES[i], () => i === st.active);
    else el.pause();
  });

  /* --- pill ngôn ngữ --- */
  $$('[data-lang-pill]').forEach((el: any) => {
    const on = el.getAttribute('data-lang-pill') === st.lang;
    el.style.background = on
      ? 'linear-gradient(180deg, rgba(255,255,255,.42) 0%, rgba(255,255,255,.24) 100%)'
      : 'transparent';
    el.style.boxShadow = on
      ? 'inset 0 -1.5px 0 rgba(255,255,255,.85), inset 0 1px 0 rgba(255,255,255,.35)'
      : 'none';
    el.style.color = on ? '#fffdfa' : '#c8ced6';
  });

  /* --- chip lọc danh mục --- */
  $$('[data-filter-chip]').forEach((el: any) => {
    const on = el.getAttribute('data-filter-chip') === st.filter;
    el.style.background = on
      ? 'linear-gradient(180deg, rgba(255,255,255,.32) 0%, rgba(255,255,255,.16) 100%)'
      : 'rgba(255,255,255,.05)';
    el.style.boxShadow = on
      ? 'inset 0 -1.5px 0 rgba(255,255,255,.85), inset 0 1px 0 rgba(255,255,255,.3)'
      : 'none';
    el.style.color = on ? '#fffdfa' : '#c8ced6';
    el.style.borderColor = on ? 'rgba(255,255,255,.42)' : 'rgba(255,255,255,.2)';
    el.style.borderRadius = '14px';
  });

  /* --- accordion FAQ --- */
  $$('[data-faq-panel]').forEach((el: any, i) => {
    const on = st.openFaq === i;
    el.style.maxHeight = on ? '340px' : '0px';
    el.style.opacity = on ? '1' : '0';
  });
  $$('[data-faq-icon]').forEach((el: any, i) => {
    el.style.transform = st.openFaq === i ? 'rotate(45deg)' : 'rotate(0deg)';
  });
}

/* ===== hiệu ứng xuất hiện khi cuộn ===== */
const EASE = 'cubic-bezier(.22,.72,.24,1)';
const FROM: Record<string, string> = {
  up: 'translate3d(0,28px,0)',
  left: 'translate3d(-34px,0,0)',
  right: 'translate3d(34px,0,0)',
  scale: 'translate3d(0,20px,0) scale(.955)',
  fade: 'none',
};

const reveal = (el: HTMLElement) => {
  el.style.opacity = '1';
  el.style.transform = 'none';
  el.style.filter = 'none';
  el.style.transitionDelay = '0s';
};

export function autoTag() {
  $$('section').forEach((sec: any) => {
    if (sec.dataset.autoTagged === '1') return;
    sec.dataset.autoTagged = '1';
    const inner = sec.querySelector(':scope > div');
    if (!inner) return;
    [...inner.children].forEach((child: any, i) => {
      if (child.hasAttribute('data-reveal') || child.getAttribute('aria-hidden') === 'true') return;
      if (child.querySelector('[data-reveal]')) {
        [...child.children].forEach((gc: any) => {
          if (gc.hasAttribute('data-reveal') || gc.querySelector('[data-reveal]')) return;
          gc.setAttribute('data-reveal', i === 0 ? 'left' : 'up');
        });
        return;
      }
      child.setAttribute('data-reveal', i === 0 ? 'left' : 'up');
    });
  });
}

export function makeRevealBinder(io: IntersectionObserver | null) {
  return function bindReveal() {
    autoTag();
    tagGlows();
    $$('[data-reveal]').forEach((el: any) => {
      if (el.dataset.revealDone === '1') return;
      const kind = el.getAttribute('data-reveal') || 'up';
      const sibs = [...el.parentElement.children].filter((c: any) => c.hasAttribute('data-reveal'));
      const idx = Math.max(0, sibs.indexOf(el));
      el.style.transition =
        'opacity .78s ' + EASE + ', transform .78s ' + EASE + ', filter .78s ' + EASE;
      el.style.transitionDelay = Math.min(idx * 0.07, 0.42) + 's';
      el.style.willChange = 'opacity, transform';
      const rect = el.getBoundingClientRect();
      const inView = rect.top < (window.innerHeight || 0) * 0.92 && rect.bottom > 0;
      if (!io || inView) {
        el.dataset.revealDone = '1';
        reveal(el);
        return;
      }
      el.style.opacity = '0';
      el.style.transform = FROM[kind] || FROM.up;
      el.style.filter = 'blur(6px)';
      io.observe(el);
    });
  };
}

/* ===== parallax + thanh tiến độ cuộn ===== */
export function applyParallax() {
  const y = window.scrollY || window.pageYOffset || 0;
  const vh = window.innerHeight || 1;

  const hero = document.getElementById('hero-bg-wrap');
  if (hero) hero.style.transform = 'translate3d(0,' + (Math.min(y, vh * 1.2) * 0.1).toFixed(1) + 'px,0)';

  const bar = document.getElementById('scroll-progress');
  if (bar) {
    const max = Math.max(1, (document.documentElement.scrollHeight || 0) - vh);
    bar.style.transform = 'scaleX(' + Math.min(1, y / max) + ')';
  }

  $$('[data-glow]').forEach((el: any) => {
    const rect = el.getBoundingClientRect();
    if (rect.bottom < -200 || rect.top > vh + 200) return;
    const p = (rect.top + rect.height / 2 - vh / 2) / vh;
    el.style.transform =
      (el.dataset.glowBase || '') + ' translate3d(0,' + (-p * 42).toFixed(1) + 'px,0)';
  });
}

export function tagGlows() {
  $$('section [aria-hidden="true"]').forEach((el: any) => {
    if (el.dataset.glow || el.id === 'hero-bg-wrap') return;
    const cs = getComputedStyle(el);
    const m = /blur\((\d+(?:\.\d+)?)px\)/.exec(cs.filter || '');
    if (!m || parseFloat(m[1]) < 60) return;
    el.dataset.glow = '1';
    el.dataset.glowBase =
      (el.getAttribute('style') || '').indexOf('translateX(-50%)') > -1 ? 'translateX(-50%)' : '';
    el.style.willChange = 'transform';
    applyParallax();
  });
}

/* ===== dải thẻ hero trên màn hình hẹp ===== */
export function syncMobile() {
  const narrow = (document.documentElement.clientWidth || window.innerWidth) < 720;
  $$('[data-herostrip]').forEach((strip: any) => {
    strip.style.overflowX = narrow ? 'auto' : 'hidden';
    strip.style.scrollSnapType = narrow ? 'x mandatory' : '';
    strip.style.scrollbarWidth = 'none';
    strip.style.paddingBottom = narrow ? '2px' : '';
    Array.prototype.forEach.call(strip.children, (c: any) => {
      c.style.minWidth = narrow ? '72%' : '0';
      c.style.scrollSnapAlign = narrow ? 'start' : '';
    });
  });
}

/* ===== ô ảnh preview: cao hơn khung khi đã có ảnh để cuộn được ===== */
export function syncPreviews() {
  $$('[data-scroller]').forEach((sc: any) => {
    const slot = sc.querySelector('[data-image-slot]');
    const filled = slot && slot.hasAttribute('data-filled');
    // Recorded previews already scroll inside the video; do not stretch them
    // or run the older image-scrolling animation over the recording.
    sc.style.height = filled && !slot.hasAttribute('data-video-preview') ? '182%' : '100%';
  });
}

/* ===== robot bay lởn vởn quanh thanh nav ===== */
export function startBot(el: HTMLElement) {
  let flip = 1;
  let botX = 0;
  let zone: 'right' | 'bottom-right' | 'bottom-left' | 'left' = 'right';
  let islandOpen = false;
  let settleTimer: number | null = null;
  let initialized = false;

  const hop = (immediate = false) => {
    if (!immediate && el.dataset.botPaused === '1') return;
    const vw = document.documentElement.clientWidth || window.innerWidth;
    const island = document.querySelector('[data-island]') as HTMLElement | null;
    const rect = island ? island.getBoundingClientRect() : null;
    const measuredW = rect && rect.width > 40 ? rect.width : 170;
    const estimatedW = islandOpen ? Math.min(vw - 24, 920) : Math.min(measuredW, 240);
    const w = immediate ? Math.max(measuredW, estimatedW) : measuredW;
    const h = rect && rect.height > 20 ? rect.height : 56;
    const botW = el.getBoundingClientRect().width || (vw <= 767 ? 42 : 52);
    const half = botW / 2;

    // Vùng an toàn nằm hoàn toàn ngoài hộp chữ của Dynamic Island và trong khung nhìn.
    const safeX = w / 2 + half + 12;
    const maxX = Math.max(half + 8, vw / 2 - half - 10);
    const safeBelowY = h / 2 + half + 12;
    const compact = vw < 980;

    let x: number;
    let y: number;

    if (safeX > maxX) {
      // Đảo đang mở rộng gần hết chiều ngang (mobile/tablet): đậu gọn phía dưới góc phải đảo
      // để tuyệt đối không che chữ trên thanh điều hướng hay nút Đăng nhập.
      zone = 'bottom-right';
      const rightEdge = Math.min(w / 2 - half - 4, maxX);
      const jitterX = immediate ? 0 : (Math.random() * 2 - 1) * 14;
      x = Math.max(-maxX, Math.min(maxX, rightEdge + jitterX));
      y = safeBelowY + (immediate ? 2 : Math.random() * 8);
    } else if (compact) {
      // Tablet & mobile khi đảo thu gọn: giữ robot bay nhẹ bên cạnh phải đảo,
      // không băng ngang qua chữ trên thanh nav.
      zone = 'right';
      const extra = Math.min(18, Math.max(0, maxX - safeX));
      x = safeX + (immediate ? Math.min(6, extra) : Math.random() * extra);
      y = immediate ? 0 : -6 + Math.random() * 14;
    } else {
      // Desktop rộng: bay theo chu vi 4 góc (right <-> bottom-right <-> bottom-left <-> left)
      // để cả điểm dừng lẫn đoạn bay giữa chừng đều nằm ngoài hộp chữ Dynamic Island.
      const extra = Math.min(54, Math.max(0, maxX - safeX));
      if (immediate) {
        zone = 'right';
      } else if (zone === 'right') {
        zone = Math.random() < 0.55 ? 'right' : 'bottom-right';
      } else if (zone === 'bottom-right') {
        const pick = Math.random();
        zone = pick < 0.45 ? 'right' : pick < 0.85 ? 'bottom-left' : 'bottom-right';
      } else if (zone === 'bottom-left') {
        const pick = Math.random();
        zone = pick < 0.45 ? 'left' : pick < 0.85 ? 'bottom-right' : 'bottom-left';
      } else {
        zone = Math.random() < 0.55 ? 'left' : 'bottom-left';
      }

      if (zone === 'right') {
        x = safeX + (immediate ? Math.min(10, extra) : Math.random() * extra);
        y = immediate ? 0 : -6 + Math.random() * 32;
      } else if (zone === 'bottom-right') {
        x = safeX + Math.random() * Math.min(28, extra);
        y = safeBelowY + 4 + Math.random() * 14;
      } else if (zone === 'bottom-left') {
        x = -(safeX + Math.random() * Math.min(28, extra));
        y = safeBelowY + 4 + Math.random() * 14;
      } else {
        x = -(safeX + Math.random() * extra);
        y = -6 + Math.random() * 32;
      }
    }

    const next = x < botX ? -1 : 1;
    if (next !== flip) flip = next;
    botX = x;
    el.style.transitionDuration = !initialized ? '0s' : immediate ? '0.45s' : (1.9 + Math.random() * 1.4).toFixed(2) + 's';
    initialized = true;
    el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
    const fl = el.querySelector('[data-bot-flip]') as HTMLElement | null;
    if (fl) fl.style.transform = 'scaleX(' + flip + ')';
  };

  const onIslandChange = (e: Event) => {
    const detail = (e as CustomEvent<{ open?: boolean }>).detail;
    const nextOpen = Boolean(detail?.open);
    if (nextOpen === islandOpen) return;
    islandOpen = nextOpen;
    hop(true);
    if (settleTimer !== null) window.clearTimeout(settleTimer);
    settleTimer = window.setTimeout(() => hop(true), 420);
  };
  const onResize = () => hop(true);

  hop(true);
  const timer = window.setInterval(() => hop(false), 2600);
  window.addEventListener('forge:island-change', onIslandChange);
  window.addEventListener('resize', onResize);

  return () => {
    window.clearInterval(timer);
    if (settleTimer !== null) window.clearTimeout(settleTimer);
    window.removeEventListener('forge:island-change', onIslandChange);
    window.removeEventListener('resize', onResize);
  };
}
