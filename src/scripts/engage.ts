/**
 * Client-side engagement: site visitors, page views, post views, likes, share, copy-link.
 * Runs on every page (loaded from Layout). Every network call fails silently –
 * if the counter service is down the page still works and counters just show "–".
 */
const cfg = (window as any).__SITE__ as {
  enabled: boolean;
  endpoint: string;
  namespace: string;
} | undefined;

const isLocal = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
const dnt = navigator.doNotTrack === '1';
const canCount = !isLocal && !dnt; // never pollute stats from dev / DNT visitors

const nf = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 });
const fmt = (n: number | null) => (n === null ? '–' : n < 10000 ? n.toLocaleString('en') : nf.format(n));

/* ---------- tiny safe storage helpers ---------- */
const ls = {
  get: (k: string) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k: string, v: string) => { try { localStorage.setItem(k, v); } catch {} },
};
const ss = {
  get: (k: string) => { try { return sessionStorage.getItem(k); } catch { return null; } },
  set: (k: string, v: string) => { try { sessionStorage.setItem(k, v); } catch {} },
};

/* ---------- counter API (Abacus) ---------- */
// Keys must be short + URL-safe, so long post slugs become  "first-40-chars-<hash>".
function hash(str: string) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193); }
  return (h >>> 0).toString(36);
}
const keyFor = (kind: string, slug: string) =>
  `${kind}-${slug.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 36).replace(/^-+|-+$/g, '')}-${hash(slug)}`;

async function call(op: 'get' | 'hit', key: string): Promise<number | null> {
  if (!cfg?.enabled) return null;
  try {
    const res = await fetch(`${cfg.endpoint}/${op}/${cfg.namespace}/${key}`, { method: 'GET' });
    if (res.status === 404) return 0; // counter not created yet
    if (!res.ok) return null;
    const data = await res.json();
    return typeof data.value === 'number' ? data.value : null;
  } catch {
    return null;
  }
}
const get = (key: string) => call('get', key);
const hit = (key: string) => (canCount ? call('hit', key) : call('get', key));

/** Count at most once per browser tab-session, otherwise just read. */
async function hitOncePerSession(key: string) {
  const flag = `hit:${key}`;
  if (ss.get(flag)) return get(key);
  ss.set(flag, '1');
  return hit(key);
}

/** Write a number into `el` and fix up the singular/plural unit label next to it ("1 view" vs "2 views"). */
function show(el: HTMLElement, value: number | null) {
  el.textContent = fmt(value);
  const stat = el.closest<HTMLElement>('[data-stat]');
  stat?.classList.toggle('is-empty', value === null);
  const unit = stat?.querySelector<HTMLElement>('[data-unit]');
  if (unit) unit.textContent = value === 1 ? unit.dataset.one! : unit.dataset.many!;
}
const setAll = (selector: string, value: number | null) =>
  document.querySelectorAll<HTMLElement>(selector).forEach((el) => show(el, value));

/* ---------- 1. site-wide stats (footer, on every page) ---------- */
async function siteStats() {
  if (!document.querySelector('[data-site-views], [data-site-visitors]')) return;

  // total page views: one per page per browser session (refreshing doesn't inflate it)
  const viewFlag = `site-view:${location.pathname}`;
  const total = ss.get(viewFlag) ? get('site-total-views') : (ss.set(viewFlag, '1'), hit('site-total-views'));
  // unique visitors: once per browser (stored in localStorage)
  const returning = ls.get('mb_visitor') === '1';
  const visitors = returning ? get('site-unique-visitors') : hit('site-unique-visitors');
  if (!returning && canCount) ls.set('mb_visitor', '1');

  const [t, v] = await Promise.all([total, visitors]);
  setAll('[data-site-views]', t);
  setAll('[data-site-visitors]', v);
}

/* ---------- 2. per-post views (list pages read, post page counts) ---------- */
async function postViews() {
  const els = Array.from(document.querySelectorAll<HTMLElement>('[data-post-views]'));
  await Promise.all(
    els.map(async (el) => {
      const slug = el.dataset.postViews!;
      const key = keyFor('v', slug);
      const value = el.hasAttribute('data-count-this') ? await hitOncePerSession(key) : await get(key);
      show(el, value);
    }),
  );
}

/* ---------- 3. likes ---------- */
async function likes() {
  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-like]'));
  for (const btn of buttons) {
    const slug = btn.dataset.like!;
    const key = keyFor('l', slug);
    const liked = ls.get(`liked:${slug}`) === '1';
    const countEl = btn.querySelector<HTMLElement>('[data-like-count]')!;
    let current = await get(key);
    countEl.textContent = fmt(current);
    const mirror = (v: number | null) =>
      document.querySelectorAll<HTMLElement>(`[data-like-mirror="${slug}"]`).forEach((m) => show(m, v));
    mirror(current);

    const paint = (on: boolean) => {
      btn.setAttribute('aria-pressed', String(on));
      btn.classList.toggle('is-liked', on);
      btn.querySelector('.like-label')!.textContent = on ? 'Liked' : 'Like';
    };
    paint(liked);

    btn.addEventListener('click', async () => {
      if (ls.get(`liked:${slug}`) === '1') return; // one like per browser
      ls.set(`liked:${slug}`, '1');
      paint(true);
      btn.classList.add('pop');
      setTimeout(() => btn.classList.remove('pop'), 400);
      const optimistic = (current ?? 0) + 1;
      countEl.textContent = fmt(optimistic);
      mirror(optimistic);
      const real = await hit(key);
      if (real !== null && canCount) {
        current = real;
        countEl.textContent = fmt(real);
        mirror(real);
      }
    });
  }
}

/* ---------- 4. share / copy link ---------- */
function share() {
  document.querySelectorAll<HTMLButtonElement>('[data-share-native]').forEach((btn) => {
    if (!navigator.share) return;
    btn.hidden = false;
    btn.addEventListener('click', () => {
      navigator
        .share({ title: btn.dataset.title, text: btn.dataset.text, url: btn.dataset.url })
        .catch(() => {});
    });
  });

  document.querySelectorAll<HTMLButtonElement>('[data-share-copy]').forEach((btn) => {
    const label = btn.querySelector<HTMLElement>('.share-label');
    btn.addEventListener('click', async () => {
      const url = btn.dataset.url || location.href;
      try {
        await navigator.clipboard.writeText(url);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = url; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); } catch {}
        ta.remove();
      }
      if (label) {
        const old = label.textContent;
        label.textContent = 'Copied!';
        btn.classList.add('is-done');
        setTimeout(() => { label.textContent = old; btn.classList.remove('is-done'); }, 1800);
      }
    });
  });
}

/* ---------- 5. reading progress bar ---------- */
function progress() {
  const bar = document.getElementById('reading-progress');
  const article = document.querySelector<HTMLElement>('article.prose[data-progress]');
  if (!bar || !article) return;
  const update = () => {
    const rect = article.getBoundingClientRect();
    const total = rect.height - window.innerHeight * 0.5;
    const done = Math.min(Math.max(-rect.top + window.innerHeight * 0.1, 0), total);
    bar.style.transform = `scaleX(${total > 0 ? done / total : 0})`;
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
}

siteStats();
postViews();
likes();
share();
progress();
