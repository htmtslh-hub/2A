/* Component gốc: giữ state, chạy các effect DOM và render markup sinh tự động. */
'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import AgenticMarkup from '@/generated/markup';
import { INITIAL_STATE, buildView, type Imperative, type State } from '@/lib/view';
import {
  applyParallax,
  makeRevealBinder,
  startBot,
  syncDom,
  syncMobile,
  syncPreviews,
} from '@/lib/sync';
import { TAB_KEYS, type LangCode } from '@/generated/data';
import { useRouter } from 'next/navigation';
import { useSession, signIn } from 'next-auth/react';
import { HTML_LANG, langFromBrowser } from '@/lib/lang';
import { AUTH_ERRORS, FORGOT_STRINGS } from '@/lib/i18n-extra';
import Toast from './Toast';
import CartDrawer from './CartDrawer';
import { REAL_TEMPLATES } from '@/lib/real-templates';
import { canBuyIndividually } from '@/lib/product-policy';
import { CART_KEY, PENDING_CART_KEY, OPEN_CART_AFTER_LOGIN_KEY } from '@/lib/cart-storage';
import { flyProductToCart } from '@/lib/cart-flight';
import BotAssistantModal from './BotAssistantModal';
import { BOT_UI_COPY } from '@/lib/bot-knowledge';

import { resolveTemplateParam } from '@/lib/seo-schema';



export default function AgenticSite({
  defaultTab = 'home',
  initialDetail = null,
  initialLang = 'vi',
}: {
  defaultTab?: string;
  initialDetail?: string | null;
  /** Ngôn ngữ đọc từ cookie hoặc Accept-Language ở server. Dựng sẵn đúng ngôn ngữ ngay từ HTML
   *  đầu tiên, thay vì dựng tiếng Việt rồi đổi sau khi mount — khách chọn
   *  tiếng Anh sẽ không còn thấy chớp một nhịp tiếng Việt. */
  initialLang?: LangCode;
}) {
  const [state, setStateRaw] = useState<State>(() => ({
    ...INITIAL_STATE,
    lang: initialLang,
    tab: (initialDetail ? 'detail' : TAB_KEYS.includes(defaultTab) ? defaultTab : 'home') as State['tab'],
    detail: initialDetail,
  }));
  const [cartPulse, setCartPulse] = useState(0);
  const [botOpen, setBotOpen] = useState(false);
  const [pendingCartIds, setPendingCartIds] = useState<string[]>([]);
  const pendingCartIdsRef = useRef(new Set<string>());

  const copyRef = useRef<HTMLDivElement | null>(null);
  const botRef = useRef<HTMLDivElement | null>(null);
  const ioRef = useRef<IntersectionObserver | null>(null);
  const bindRevealRef = useRef<() => void>(() => {});
  const afterPaintRef = useRef<(() => void) | null>(null);

  const setState = useCallback((patch: Partial<State>) => {
    setStateRaw((prev) => ({ ...prev, ...patch }));
  }, []);

  const push = useCallback(
    (patch: Partial<State>, extra?: () => void) => {
      if (extra) afterPaintRef.current = extra;
      setStateRaw((prev) => ({ ...prev, ...patch }));
    },
    []
  );

  const bumpCopy = useCallback(() => {
    const el = copyRef.current;
    if (!el) return;
    el.style.animation = 'none';
    void el.offsetWidth;
    el.style.animation = 'riseIn .55s ease both';
  }, []);

  const applyLang = useCallback((code: LangCode) => {
    document.documentElement.lang = HTML_LANG[code] || 'en';
  }, []);

  /* --- đồng bộ tab với URL: chia sẻ được link, quay lại được bằng nút Back --- */
  useEffect(() => {
    const readUrl = () => {
      const p = new URLSearchParams(window.location.search);
      const tab = p.get('tab');
      const detail = resolveTemplateParam(p.get('mau'));
      if (detail) {
        setState({ tab: 'detail', detail });
      } else if (tab && TAB_KEYS.includes(tab)) {
        setState({ tab: tab as State['tab'], detail: null });
      } else {
        setState({ tab: 'home', detail: null });
      }
    };
    readUrl();
    window.addEventListener('popstate', readUrl);
    return () => window.removeEventListener('popstate', readUrl);
  }, [setState]);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('login') === '1') {
      const timer = window.setTimeout(() => setState({ authOpen: true, authMode: 'login', authError: null }), 0);
      return () => window.clearTimeout(timer);
    }
  }, [setState]);

  // URL chỉ được ghi khi người dùng chuyển tab. Nếu ghi trong effect theo state
  // thì lần chạy đầu (state còn là 'home') sẽ xoá mất query của link chia sẻ —
  // và Strict Mode chạy effect hai lần khiến lần đọc thứ hai không còn gì để đọc.
  const syncUrl = useCallback((tab: string, detail: string | null) => {
    const p = new URLSearchParams();
    if (tab === 'detail' && detail) p.set('mau', detail);
    else if (tab !== 'home') p.set('tab', tab);
    const qs = p.toString();
    window.history.pushState(null, '', qs ? '?' + qs : window.location.pathname);
  }, []);

  /* --- ngôn ngữ theo trình duyệt/hệ thống (trừ khi URL có ?hl=vi|en|zh) --- */
  useEffect(() => {
    const syncBrowserLanguage = () => {
      const p = new URLSearchParams(window.location.search);
      const rawHl = (p.get('hl') ?? p.get('lang') ?? '').toLowerCase();
      if (rawHl === 'vi' || rawHl === 'en' || rawHl === 'zh' || rawHl.startsWith('zh-')) {
        const forced: LangCode = rawHl === 'vi' ? 'vi' : rawHl === 'en' ? 'en' : 'zh';
        setStateRaw((prev) => (prev.lang === forced ? prev : { ...prev, lang: forced }));
        document.documentElement.lang = HTML_LANG[forced];
        return;
      }
      const detected = navigator.languages?.length || navigator.language
        ? langFromBrowser(navigator.languages, navigator.language)
        : initialLang;
      setStateRaw((prev) => prev.lang === detected ? prev : { ...prev, lang: detected });
      document.documentElement.lang = HTML_LANG[detected];
    };
    window.addEventListener('languagechange', syncBrowserLanguage);
    syncBrowserLanguage();
    return () => window.removeEventListener('languagechange', syncBrowserLanguage);
  }, [initialLang]);

  /* --- observer cho hiệu ứng xuất hiện + lắng nghe cuộn/đổi kích thước --- */
  useEffect(() => {
    let io: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            const el = e.target as HTMLElement;
            el.dataset.revealDone = '1';
            el.style.opacity = '1';
            el.style.transform = 'none';
            el.style.filter = 'none';
            el.style.transitionDelay = '0s';
            io?.unobserve(el);
          });
        },
        { threshold: 0, rootMargin: '0px 0px -12% 0px' }
      );
    }
    ioRef.current = io;
    bindRevealRef.current = makeRevealBinder(io);

    const bind = () => bindRevealRef.current();
    bind();

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        applyParallax();
      });
    };
    const onResize = () => {
      bind();
      syncMobile();
    };

    window.addEventListener('scroll', bind, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    const timers = [60, 260, 700, 1500].map((ms) =>
      window.setTimeout(() => {
        bind();
        syncPreviews();
        syncMobile();
      }, ms)
    );

    return () => {
      io?.disconnect();
      window.removeEventListener('scroll', bind);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      timers.forEach(clearTimeout);
    };
  }, []);

  /* --- robot bay quanh thanh nav --- */
  useEffect(() => {
    const el = botRef.current;
    if (!el) return;
    const stopBot = startBot(el);
    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', '0');
    el.removeAttribute('aria-hidden');
    const onOpenBot = () => setBotOpen(true);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setBotOpen(true);
      }
    };
    const onPause = () => { el.dataset.botPaused = '1'; };
    const onResume = () => { delete el.dataset.botPaused; };
    el.addEventListener('click', onOpenBot);
    el.addEventListener('keydown', onKeyDown);
    el.addEventListener('mouseenter', onPause);
    el.addEventListener('mouseleave', onResume);
    el.addEventListener('focusin', onPause);
    el.addEventListener('focusout', onResume);
    const cleanupBot = () => {
      stopBot();
      el.removeEventListener('click', onOpenBot);
      el.removeEventListener('keydown', onKeyDown);
      el.removeEventListener('mouseenter', onPause);
      el.removeEventListener('mouseleave', onResume);
      el.removeEventListener('focusin', onPause);
      el.removeEventListener('focusout', onResume);
    };
    return cleanupBot;
  }, []);

  /* --- đóng Dynamic Island khi chạm ra ngoài trên màn hình cảm ứng --- */
  useEffect(() => {
    if (!state.island) return;
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && target.closest('[data-island]')) return;
      setState({ island: false });
    };
    document.addEventListener('pointerdown', onPointerDown, true);
    return () => document.removeEventListener('pointerdown', onPointerDown, true);
  }, [state.island, setState]);

  useEffect(() => {
    const el = botRef.current;
    if (!el) return;
    const copy = BOT_UI_COPY[state.lang] || BOT_UI_COPY.vi;
    el.setAttribute('aria-label', copy.buttonAriaLabel);
    el.setAttribute('data-bot-tip', copy.buttonTooltip);
    el.setAttribute('title', copy.buttonTooltip);
  }, [state.lang]);
  useEffect(() => {
  }, []);

  /* --- đồng bộ DOM sau mỗi lần state đổi --- */
  useEffect(() => {
    syncDom(state);
    syncPreviews();
    const raf = requestAnimationFrame(() => {
      syncDom(state);
      bindRevealRef.current();
      const extra = afterPaintRef.current;
      if (extra) {
        afterPaintRef.current = null;
        extra();
      }
    });
    const t = window.setTimeout(() => syncDom(state), 80);

    // Xoay ngang điện thoại thì video nền phải đổi sang bản cắt khác khung,
    // mà việc chọn bản nằm trong syncDom nên phải chạy lại khi khung nhìn đổi.
    const onResize = () => syncDom(state);
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
      window.removeEventListener('resize', onResize);
    };
  }, [state]);

  const { data: session, status: sessionStatus } = useSession();
  const router = useRouter();
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [saveCounts, setSaveCounts] = useState<Record<string, number>>({});
  const [cartIds, setCartIds] = useState<string[]>([]);
  const [cartReady, setCartReady] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartBusy, setCartBusy] = useState(false);
  const [cartError, setCartError] = useState('');
  const [profile, setProfile] = useState<{ name: string; image: string | null; downloadIds: string[] } | null>(null);
  const savingIds = useRef(new Set<string>());
  const countMutationAt = useRef(new Map<string, number>());

  useEffect(() => {
    let active = true;
    let inFlight = false;
    const refreshCounts = async () => {
      if (inFlight) return;
      inFlight = true;
      const startedAt = performance.now();
      try {
        const response = await fetch('/api/saved-templates/counts', { cache: 'no-store' });
        if (!response.ok) return;
        const data = await response.json();
        if (!active || !data.counts || typeof data.counts !== 'object') return;
        setSaveCounts((previous) => {
          const next = { ...previous };
          for (const id of Object.keys(REAL_TEMPLATES)) {
            const count = data.counts[id];
            if (Number.isSafeInteger(count) && count >= 0 && !savingIds.current.has(id) && (countMutationAt.current.get(id) ?? 0) <= startedAt) {
              next[id] = count;
            }
          }
          return next;
        });
      } catch {
        // Keep the last known counts until the next refresh.
      } finally {
        inFlight = false;
      }
    };
    const onFocus = () => { void refreshCounts(); };
    const onVisibility = () => { if (document.visibilityState === 'visible') void refreshCounts(); };
    void refreshCounts();
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') void refreshCounts();
    }, 5000);
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      active = false;
      window.clearInterval(timer);
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const stored = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
        if (Array.isArray(stored)) setCartIds([...new Set(stored.filter((id): id is string => typeof id === 'string' && Boolean(REAL_TEMPLATES[id]) && !REAL_TEMPLATES[id].previewOnly && canBuyIndividually(id)))].slice(0, 20));
      } catch {}
      setCartReady(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (cartReady) {
      try { localStorage.setItem(CART_KEY, JSON.stringify(cartIds)); } catch {}
    }
  }, [cartIds, cartReady]);

  useEffect(() => {
    if (session?.user && localStorage.getItem(OPEN_CART_AFTER_LOGIN_KEY) === '1') {
      localStorage.removeItem(OPEN_CART_AFTER_LOGIN_KEY);
      const timer = window.setTimeout(() => setCartOpen(true), 0);
      return () => window.clearTimeout(timer);
    }
  }, [session?.user]);

  const addToCart = useCallback((id: string, origin?: { x: number; y: number }) => {
    const template = REAL_TEMPLATES[id];
    if (!template || template.previewOnly || !canBuyIndividually(id) || pendingCartIdsRef.current.has(id)) return;
    const isNew = !cartIds.includes(id);
    if (isNew) {
      pendingCartIdsRef.current.add(id);
      setPendingCartIds([...pendingCartIdsRef.current]);
      setCartIds((ids) => ids.includes(id) ? ids : [...ids, id]);
    }
    setCartError('');
    flyProductToCart(origin, template.slug, () => {
      if (isNew) {
        if (!pendingCartIdsRef.current.delete(id)) return;
        setPendingCartIds([...pendingCartIdsRef.current]);
      }
      setCartPulse((pulse) => pulse + 1);
    });
  }, [cartIds]);

  const removeFromCart = useCallback((id: string) => {
    if (pendingCartIdsRef.current.delete(id)) setPendingCartIds([...pendingCartIdsRef.current]);
    setCartIds((ids) => ids.filter((entry) => entry !== id));
    setCartError('');
  }, []);

  const checkoutCart = useCallback(() => {
    if (cartBusy || !cartIds.length) return;
    const email = session?.user?.email;
    if (!email) {
      try { localStorage.setItem(OPEN_CART_AFTER_LOGIN_KEY, '1'); } catch {}
      setCartOpen(false);
      setState({ authOpen: true, authMode: 'login', authError: null });
      return;
    }
    setCartBusy(true);
    setCartError('');
    fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kind: 'CART', templateIds: cartIds, email, name: profile?.name || session?.user?.name || undefined, lang: state.lang }),
    }).then(async (response) => {
      const data = await response.json();
      if (!response.ok || !data.checkoutUrl) throw new Error(data.error || AUTH_ERRORS[state.lang].generic);
      try { localStorage.setItem(PENDING_CART_KEY, JSON.stringify({ orderId: data.orderId, ids: cartIds })); } catch {}
      window.location.href = data.checkoutUrl;
    }).catch((error) => setCartError(error instanceof Error ? error.message : AUTH_ERRORS[state.lang].network))
      .finally(() => setCartBusy(false));
  }, [cartBusy, cartIds, session, profile, state.lang, setState]);

  useEffect(() => {
    if (!session?.user) return;
    let alive = true;
    fetch('/api/profile', { cache: 'no-store' })
      .then((r) => r.ok ? r.json() : Promise.reject(new Error('profile')))
      .then((data) => { if (alive) setProfile({ name: data.name, image: data.image, downloadIds: Array.isArray(data.downloadIds) ? data.downloadIds : [] }); })
      .catch(() => {});
    return () => { alive = false; };
  }, [session?.user]);

  useEffect(() => {
    if (!session?.user) return;
    let alive = true;
    fetch('/api/saved-templates', { cache: 'no-store' })
      .then((r) => r.ok ? r.json() : Promise.reject(new Error('saved templates')))
      .then((data) => { if (alive && Array.isArray(data.ids)) setSavedIds(data.ids); })
      .catch(() => {});
    return () => { alive = false; };
  }, [session?.user]);

  const toggleSaved = useCallback((templateId: string) => {
    if (sessionStatus === 'loading') return;
    if (!session?.user) {
      setState({ authOpen: true, authMode: 'login', authError: null });
      return;
    }
    if (savingIds.current.has(templateId)) return;
    savingIds.current.add(templateId);
    const wasSaved = savedIds.includes(templateId);
    countMutationAt.current.set(templateId, performance.now());
    setSavedIds((ids) => wasSaved ? ids.filter((id) => id !== templateId) : [...ids, templateId]);
    setSaveCounts((counts) => {
      if (!Number.isSafeInteger(counts[templateId])) return counts;
      return { ...counts, [templateId]: Math.max(0, counts[templateId] + (wasSaved ? -1 : 1)) };
    });
    fetch('/api/saved-templates', {
      method: wasSaved ? 'DELETE' : 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ templateId }),
    }).then(async (response) => {
      if (!response.ok) throw new Error('save failed');
      const data = await response.json();
      countMutationAt.current.set(templateId, performance.now());
      if (Number.isSafeInteger(data.count) && data.count >= 0) {
        setSaveCounts((counts) => ({ ...counts, [templateId]: data.count }));
      }
    })
      .catch(() => {
        countMutationAt.current.set(templateId, performance.now());
        setSavedIds((ids) => wasSaved ? [...ids, templateId] : ids.filter((id) => id !== templateId));
        setSaveCounts((counts) => {
          if (!Number.isSafeInteger(counts[templateId])) return counts;
          return { ...counts, [templateId]: Math.max(0, counts[templateId] + (wasSaved ? 1 : -1)) };
        });
        setState({ toast: AUTH_ERRORS[state.lang].network });
      })
      .finally(() => savingIds.current.delete(templateId));
  }, [session?.user, sessionStatus, savedIds, setState, state.lang]);

  // Nút Google chỉ hiện khi server thật sự có provider đó. Auth.js chỉ đăng ký
  // Google khi có AUTH_GOOGLE_ID/SECRET, nên đây là nguồn tin cậy duy nhất.
  const [googleEnabled, setGoogleEnabled] = useState(false);
  useEffect(() => {
    let alive = true;
    fetch('/api/auth/providers')
      .then((r) => r.json())
      .then((p) => {
        if (alive && p && typeof p === 'object' && 'google' in p) setGoogleEnabled(true);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const onGoogleSignIn = useCallback(() => {
    signIn('google', { callbackUrl: '/' });
  }, []);

  /* --- form CTA: lưu email + gửi mẫu miễn phí --- */
  const onEmailSubmit = useCallback(
    (email: string, lang: LangCode) => {
      const err = AUTH_ERRORS[lang];
      fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, lang }),
      })
        .then(async (r) => {
          if (r.ok) {
            setState({ submitted: true });
            return;
          }
          const data = await r.json().catch(() => null);
          setState({ toast: data?.error || err.generic });
        })
        .catch(() => setState({ toast: err.network }));
    },
    [setState]
  );

  /* --- đăng nhập bằng email + mật khẩu --- */
  const onAuthLogin = useCallback(
    (email: string, password: string) => {
      const err = AUTH_ERRORS[state.lang];
      signIn('credentials', { email, password, redirect: false })
        .then((res) => {
          if (res?.error) setState({ authDone: false, authError: err.badCredentials });
          else {
            setState({ authDone: true, authError: null, authOpen: false });
            if (new URLSearchParams(window.location.search).get('next') === 'account') router.push('/tai-khoan');
          }
        })
        .catch(() => setState({ authDone: false, authError: err.network }));
    },
    [setState, state.lang, router]
  );

  /* --- tạo tài khoản rồi đăng nhập luôn --- */
  const onAuthRegister = useCallback(
    (email: string, password: string) => {
      const err = AUTH_ERRORS[state.lang];
      if (password.length < 8) {
        setState({ authError: err.shortPassword });
        return;
      }
      fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
        .then(async (r) => {
          if (r.ok) {
            onAuthLogin(email, password);
            return;
          }
          setState({
            authError: r.status === 409 ? err.emailTaken : (await r.json()).error || err.generic,
          });
        })
        .catch(() => setState({ authError: err.network }));
    },
    [setState, onAuthLogin, state.lang]
  );

  /* --- gửi link đặt lại mật khẩu --- */
  const onForgotPassword = useCallback(
    (email: string) => {
      const err = AUTH_ERRORS[state.lang];
      fetch('/api/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, lang: state.lang }),
      })
        .then((r) => {
          if (!r.ok) {
            setState({ authError: err.generic });
            return;
          }
          // Cố tình không nói email có tồn tại hay không, tránh lộ danh sách
          // tài khoản. Đóng modal và báo bằng toast.
          setState({ authOpen: false, authMode: 'login', toast: FORGOT_STRINGS[state.lang].sent });
        })
        .catch(() => setState({ authError: err.network }));
    },
    [setState, state.lang]
  );

  const goAccount = useCallback(() => {
    router.push('/tai-khoan');
  }, [router]);



  /* --- thanh toán: cần email nên phải đăng nhập trước --- */
  const checkoutPending = useRef(false);
  const startCheckout = useCallback(
    (kind: 'TEMPLATE' | 'PRO' | 'ULTRA' | 'BUNDLE', templateId?: string) => {
      const email = session?.user?.email;
      if (!email) {
        setState({ authOpen: true });
        return;
      }
      if (checkoutPending.current) return;
      checkoutPending.current = true;
      fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind,
          templateId,
          email,
          name: session?.user?.name ?? undefined,
          lang: state.lang,
        }),
      })
        .then((r) => r.json())
        .then((data) => {
          if (data.checkoutUrl) window.location.href = data.checkoutUrl;
          else setState({ toast: data.error || AUTH_ERRORS[state.lang].generic });
        })
        .catch((err) => {
          console.error('[checkout]', err);
          setState({ toast: AUTH_ERRORS[state.lang].network });
        })
        .finally(() => { checkoutPending.current = false; });
    },
    [session, setState, state.lang]
  );

  const imperative: Imperative = useMemo(
    () => ({
      push,
      setState,
      bumpCopy,
      bindReveal: () => bindRevealRef.current(),
      syncPreviews,
      syncMobile,
      applyLang,
      syncUrl,
      onEmailSubmit,
      onAuthLogin,
      onAuthRegister,
      onForgotPassword,
      goAccount,
      toggleSaved,
      onGoogleSignIn,
      startCheckout,
      addToCart,
    }),
    [
      push,
      setState,
      bumpCopy,
      applyLang,
      syncUrl,
      onEmailSubmit,
      onAuthLogin,
      onAuthRegister,
      onForgotPassword,
      goAccount,
      toggleSaved,
      onGoogleSignIn,
      startCheckout,
      addToCart,
    ]
  );

  const vm = useMemo(
    // Chỉ truyền bản thân ref object xuống, không đọc .current lúc render.
    // eslint-disable-next-line react-hooks/refs
    () => buildView(state, { copyRef, botRef }, imperative, {
        signedIn: Boolean(session?.user),
        authLoading: sessionStatus === 'loading',
        googleEnabled,
        savedIds,
        saveCounts,
        cartIds,
        downloadIds: profile?.downloadIds,
        accountName: profile?.name || session?.user?.name || session?.user?.email?.split('@')[0],
        accountImage: profile?.image || session?.user?.image,
      }),
    [state, imperative, session, sessionStatus, googleEnabled, savedIds, saveCounts, cartIds, profile]
  );

  return (
    <>
      <AgenticMarkup vm={vm} />
      <CartDrawer ids={cartIds} count={cartIds.filter((id) => !pendingCartIds.includes(id)).length} lang={state.lang} open={cartOpen} busy={cartBusy} error={cartError} pulse={cartPulse} onOpen={() => setCartOpen(true)} onClose={() => setCartOpen(false)} onRemove={removeFromCart} onCheckout={checkoutCart} />
      <Toast message={state.toast} onClose={() => setState({ toast: null })} />
      <BotAssistantModal
        open={botOpen}
        lang={state.lang}
        onClose={() => setBotOpen(false)}
        onNavigateTab={(tab) => vm.onTab(tab)}
        onOpenTemplate={(templateId) => vm.onDetail(templateId)}
        onNavigateUrl={(url) => router.push(url)}
      />
    </>
  );
}
