import './intro';
/* Light / dark theme switch (the saved choice is read by the head script in Base.astro) */
const themeBtns = [...document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]')];
const syncTheme = () => {
  const dark = document.documentElement.dataset.theme === 'dark';
  themeBtns.forEach((b) => b.setAttribute('aria-checked', String(dark)));
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0C1214' : '#FFFFFF');
};
syncTheme();
themeBtns.forEach((b) => b.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('solace-theme', next); } catch (e) { /* private mode: the choice just isn't remembered */ }
  syncTheme();
  window.dispatchEvent(new Event('solace-theme'));
}));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Header: solid once the page scrolls past the top of an over-hero layout */
const header = document.querySelector<HTMLElement>('[data-header]');
if (header?.dataset.over) {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  const update = () => {
    const limit = hero ? hero.offsetHeight - header.offsetHeight : 40;
    header.classList.toggle('is-scrolled', window.scrollY > limit);
  };
  update();
  window.addEventListener('scroll', update, { passive: true });
} else if (header) {
  const update = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  update();
  window.addEventListener('scroll', update, { passive: true });
}

/* Phone menu with focus trap */
const menu = document.querySelector<HTMLElement>('[data-menu]');
const openBtn = document.querySelector<HTMLButtonElement>('[data-menu-open]');
const closeBtns = [...document.querySelectorAll<HTMLElement>('[data-menu-close]')];
if (menu && openBtn && closeBtns.length) {
  const focusables = () => [...menu.querySelectorAll<HTMLElement>('a, button:not([tabindex="-1"])')];
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') close();
    if (e.key !== 'Tab') return;
    const f = focusables();
    const first = f[0];
    const last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };
  const open = () => {
    menu.hidden = false;
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    menu.querySelector<HTMLElement>('.menu-close')?.focus();
  };
  const close = () => {
    menu.hidden = true;
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    document.removeEventListener('keydown', onKey);
    openBtn.focus();
  };
  openBtn.addEventListener('click', open);
  closeBtns.forEach((b) => b.addEventListener('click', close));
}

/* Headlines whose words rise in one by one: wrap each word, keeping inner spans like .fade */
if (!reduceMotion) {
  document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
    let i = 0;
    const walk = (node: Node) => {
      [...node.childNodes].forEach((child) => {
        if (child.nodeType === Node.ELEMENT_NODE) { walk(child); return; }
        if (child.nodeType !== Node.TEXT_NODE || !child.textContent?.trim()) return;
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(part); return; }
          const outer = document.createElement('span');
          outer.className = 'sw';
          const inner = document.createElement('span');
          inner.className = 'si';
          inner.style.setProperty('--i', String(i++));
          inner.textContent = part;
          outer.append(inner);
          frag.append(outer);
        });
        child.replaceWith(frag);
      });
    };
    walk(el);
  });
}

/* Reveal on scroll */
// A fully clipped element never reports as intersecting, so clip reveals are
// triggered by watching their parent instead.
/* [data-stagger]: each child with data-reveal gets a growing delay */
document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((box) => {
  [...box.children].forEach((child, i) => (child as HTMLElement).style.setProperty('--d', `${i * 90}ms`));
});

/* Banner: as you scroll away the headline drifts up and fades */
const heroEl = document.querySelector<HTMLElement>('[data-hero]');
if (heroEl && !reduceMotion) {
  const copy = heroEl.querySelector<HTMLElement>('.hs__copy');
  let ticking = false;
  const paint = () => {
    ticking = false;
    const p = Math.min(1, Math.max(0, window.scrollY / (heroEl.offsetHeight * 0.7)));
    if (copy) { copy.style.setProperty('--sy', `${-p * 70}px`); copy.style.opacity = String(1 - p * 1.25); }
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(paint); } }, { passive: true });
  paint();
}

function startReveal() {
const revealEls = [...document.querySelectorAll<HTMLElement>('[data-reveal], [data-clip]')];
if (reduceMotion || !('IntersectionObserver' in window)) {
  revealEls.forEach((el) => el.classList.add('is-in'));
} else {
  const targets = new Map<Element, HTMLElement[]>();
  revealEls.forEach((el) => {
    // Anything that starts fully clipped (image clips, label wipes, rising tiles) is watched via its parent.
    const clipped = el.hasAttribute('data-clip') || getComputedStyle(el).clipPath !== 'none';
    const watch = clipped && el.parentElement ? el.parentElement : el;
    targets.set(watch, [...(targets.get(watch) ?? []), el]);
  });
  // data-reveal="both" also plays out again when the element leaves the screen,
  // drifting up when it leaves at the top and down when it leaves at the bottom.
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const els = targets.get(e.target) ?? [];
      const repeat = els.some((el) => el.dataset.reveal === 'both');
      if (e.isIntersecting) {
        els.forEach((el) => el.classList.remove('is-above'));
        els.forEach((el) => el.classList.add('is-in'));
        if (!repeat) io.unobserve(e.target);
      } else if (repeat) {
        const above = e.boundingClientRect.top < (e.rootBounds?.top ?? 0);
        els.forEach((el) => { el.classList.remove('is-in'); el.classList.toggle('is-above', above); });
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
  targets.forEach((_, watch) => io.observe(watch));
}
}
// While the entrance is playing, hold the scroll reveals until it starts
if (document.documentElement.classList.contains('intro')) document.addEventListener('solace:intro-in', startReveal, { once: true });
else startReveal();

/* Words that light up one by one as the line scrolls through the screen */
const wordLines = [...document.querySelectorAll<HTMLElement>('[data-words]')];
if (wordLines.length && !reduceMotion) {
  let ticking = false;
  const paint = () => {
    ticking = false;
    const vh = window.innerHeight;
    wordLines.forEach((line) => {
      const words = [...line.querySelectorAll<HTMLElement>('.w')];
      const r = line.getBoundingClientRect();
      // 0 when the line's top reaches 85% of the screen, 1 when its bottom reaches 60%
      const start = vh * 0.85;
      const end = vh * 0.6;
      const p = Math.min(1, Math.max(0, (start - r.top) / (start - end + r.height)));
      const lit = Math.round(p * words.length);
      words.forEach((w, i) => w.classList.toggle('is-lit', i < lit));
    });
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(paint); } };
  paint();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
}

/* Stacking cards: a card eases back slightly as the next one slides over it */
const stack = document.querySelector<HTMLElement>('[data-stack]');
if (stack && !reduceMotion) {
  const cards = [...stack.children] as HTMLElement[];
  let ticking = false;
  const paint = () => {
    ticking = false;
    cards.forEach((card, i) => {
      const next = cards[i + 1];
      if (!next) return;
      const a = card.getBoundingClientRect();
      const b = next.getBoundingClientRect();
      const cover = Math.min(1, Math.max(0, (a.bottom - b.top) / a.height));
      card.style.transform = `scale(${1 - cover * 0.05})`;
      card.style.filter = `brightness(${1 - cover * 0.12})`;
    });
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(paint); } };
  paint();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
}

/* Single hero: looping video and a rotating theme word, both stopped by the Pause button */
const single = document.querySelector<HTMLElement>('[data-hero-single]');
if (single) {
  const video = single.querySelector<HTMLVideoElement>('[data-hs-video]');
  const words = [...single.querySelectorAll<HTMLElement>('.hs__word')];
  const pauseBtn = single.querySelector<HTMLButtonElement>('[data-hs-pause]');
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  let i = 0;
  let timer: number | undefined;
  let paused = reduceMotion;
  const next = () => {
    const prev = words[i];
    i = (i + 1) % words.length;
    prev.classList.remove('is-on'); prev.classList.add('is-out');
    words[i].classList.remove('is-out'); words[i].classList.add('is-on');
    window.setTimeout(() => prev.classList.remove('is-out'), 650);
  };
  const run = () => {
    window.clearInterval(timer);
    if (!paused && words.length > 1) timer = window.setInterval(next, 2400);
    if (video && !reduceMotion && !saveData) {
      if (paused) video.pause();
      else video.play().then(() => video.classList.add('is-playing')).catch(() => {});
    }
    if (pauseBtn) { pauseBtn.textContent = paused ? 'Play' : 'Pause'; pauseBtn.setAttribute('aria-pressed', String(paused)); }
  };
  pauseBtn?.addEventListener('click', () => { paused = !paused; run(); });
  if (reduceMotion && pauseBtn) pauseBtn.hidden = true;
  run();
}

/* Hero reveal: night city shown through a splash that follows the pointer */
import './reveal';

/* Flowing glass banner background */
import './flow';

/* Scramble text: headlines marked data-scramble flicker into place */
import './scramble-text';

/* About the studio: spinning word cloud */
import './word-cloud';

/* Work filters */
const filterGroup = document.querySelector<HTMLElement>('[data-filters]');
if (filterGroup) {
  const buttons = [...filterGroup.querySelectorAll<HTMLButtonElement>('[data-filter]')];
  const cards = [...document.querySelectorAll<HTMLElement>('[data-projects] [data-cats]')];
  const empty = document.querySelector<HTMLElement>('[data-empty]');
  const apply = (f: string) => {
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === f)));
    let shown = 0;
    cards.forEach((c) => {
      const match = f === 'all' || (c.dataset.cats ?? '').split('|').includes(f);
      c.hidden = !match;
      if (match) shown++;
    });
    if (empty) empty.hidden = shown > 0;
  };
  buttons.forEach((b) => b.addEventListener('click', () => {
    const f = b.dataset.filter ?? 'all';
    apply(f);
    const url = new URL(location.href);
    if (f === 'all') url.searchParams.delete('filter'); else url.searchParams.set('filter', f);
    history.replaceState(null, '', url);
  }));
  const initial = new URLSearchParams(location.search).get('filter');
  if (initial && buttons.some((b) => b.dataset.filter === initial)) apply(initial);
}

/* Contact form: client-side validation, then sent to Formspree, which emails the studio */
const form = document.querySelector<HTMLFormElement>('[data-form]');
if (form) {
  // Links like /contact/?service=photography tick that option
  const wanted = new URLSearchParams(location.search).get('service');
  if (wanted) form.querySelectorAll<HTMLInputElement>(`input[data-service="${CSS.escape(wanted)}"]`).forEach((i) => { i.checked = true; });
  const moreBox = form.querySelector<HTMLDetailsElement>('[data-more]');
  if (moreBox && moreBox.querySelector('input:checked')) moreBox.open = true;
  // "Other" pill: ticking it opens a box where they describe what they need
  const otherPill = form.querySelector<HTMLInputElement>('input[data-service="other"]');
  const otherWrap = form.querySelector<HTMLElement>('[data-other]');
  const otherText = form.querySelector<HTMLTextAreaElement>('#f-other');
  const syncOther = (focus = false) => {
    if (!otherPill || !otherWrap) return;
    otherWrap.hidden = !otherPill.checked;
    otherPill.setAttribute('aria-expanded', String(otherPill.checked));
    if (focus && otherPill.checked) otherText?.focus();
  };
  if (otherPill && otherWrap) {
    otherPill.setAttribute('aria-controls', 'f-other-wrap');
    otherPill.addEventListener('change', () => syncOther(true));
    syncOther();
  }
  const status = form.querySelector<HTMLElement>('[data-status]');
  const back = new URLSearchParams(location.search);
  if (status && back.get('sent')) { status.textContent = 'Thanks, your message is on its way. We reply personally.'; }
  if (status && back.get('error')) { status.textContent = 'Sorry, that didn’t send. Please email dani@solaceproduction.com and we’ll reply personally.'; status.classList.add('is-error'); }
  const fields: [string, (v: string) => boolean][] = [
    ['f-name', (v) => v.trim().length > 0],
    ['f-email', (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())],
    ['f-msg', (v) => v.trim().length > 0],
  ];
  // Shows or clears one field's error message
  const check = (id: string, ok: (v: string) => boolean) => {
    const input = form.querySelector<HTMLInputElement | HTMLTextAreaElement>(`#${id}`)!;
    const err = form.querySelector<HTMLElement>(`#${id}-err`)!;
    const valid = ok(input.value);
    input.setAttribute('aria-invalid', String(!valid));
    if (!valid) input.setAttribute('aria-describedby', `${id}-err`); else input.removeAttribute('aria-describedby');
    err.hidden = valid;
    return { input, valid };
  };
  // Once a message is showing, clear it as soon as the visitor fixes the field
  fields.forEach(([id, ok]) => {
    form.querySelector(`#${id}`)?.addEventListener('input', () => {
      if (!form.querySelector<HTMLElement>(`#${id}-err`)!.hidden) check(id, ok);
    });
  });
  form.addEventListener('submit', (e) => {
    let firstBad: HTMLElement | null = null;
    fields.forEach(([id, ok]) => {
      const { input, valid } = check(id, ok);
      if (!valid && !firstBad) firstBad = input;
    });
    if (firstBad) { e.preventDefault(); (firstBad as HTMLElement).focus(); return; }
    const endpoint = form.dataset.endpoint;
    if (!endpoint) {
      e.preventDefault();
      if (status) status.textContent = 'Thanks — online sending isn’t switched on yet. Please email dani@solaceproduction.com and we’ll reply personally.';
      return;
    }
    // Send in the background so the visitor stays on the page; without JavaScript the form posts normally.
    e.preventDefault();
    const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    const say = (text: string, isError = false) => { if (status) { status.textContent = text; status.classList.toggle('is-error', isError); } };
    const fallback = 'Sorry, that didn’t send. Please email dani@solaceproduction.com and we’ll reply personally.';
    if (button) button.disabled = true;
    say('Sending…');
    // The ticked services go as one tidy line ('Websites, Content') instead of a list field
    const data = new FormData(form);
    const otherNeed = (otherText?.value ?? '').trim();
    const needs = data.getAll('needs[]').map((n) => (String(n) === 'Other' && otherNeed ? `Other: ${otherNeed}` : String(n)));
    data.delete('needs[]');
    data.append('needs', needs.length ? needs.join(', ') : 'not specified');
    fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      .then((r) => r.json().then((d) => ({ ok: r.ok && d.ok === true, message: undefined as string | undefined })))
      .then(({ ok, message }) => {
        if (ok) { form.reset(); syncOther(); say(message || 'Thanks, your message is on its way.'); }
        else say(message || fallback, true);
      })
      .catch(() => say(fallback, true))
      .finally(() => { if (button) button.disabled = false; });
  });
}


// WebMCP: let in-browser agents read the studio's public facts and move around the site
(() => {
  const mc = (navigator as any).modelContext;
  if (!mc || typeof mc.registerTool !== 'function') return;
  const text = (t: string) => ({ content: [{ type: 'text', text: t }] });
  const pages: Record<string, string> = { home: '/', work: '/work/', services: '/services/', studio: '/studio/', contact: '/contact/' };
  try {
    mc.registerTool({
      name: 'get_studio_info',
      description: 'Facts about Solace Productions, a creative and digital studio: what it does and how to contact it.',
      inputSchema: { type: 'object', properties: {} },
      execute: async () => text('Solace Productions is a creative and digital studio (web design and development, photography, video and growth work). We design, build and launch websites for local businesses. Email: dani@solaceproduction.com. Site: https://solaceproduction.com'),
    });
    mc.registerTool({
      name: 'list_pages',
      description: 'List the pages of the Solace site with their URLs.',
      inputSchema: { type: 'object', properties: {} },
      execute: async () => text(Object.entries(pages).map(([n, u]) => `${n}: ${location.origin}${u}`).join('\n')),
    });
    mc.registerTool({
      name: 'open_page',
      description: 'Navigate the browser to a page of the Solace site.',
      inputSchema: { type: 'object', properties: { page: { type: 'string', enum: Object.keys(pages), description: 'Which page to open' } }, required: ['page'] },
      execute: async (args: { page?: string }) => {
        const u = pages[args?.page || ''];
        if (!u) return text('Unknown page.');
        location.href = u;
        return text(`Opening ${u}`);
      },
    });
  } catch (e) { /* tool already registered or API unavailable */ }
})();
