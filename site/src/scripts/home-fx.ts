/* Home page motion: scroll parallax, word light-up, count-up, tilt, magnetic buttons, pointer parallax in the banner, process tracker.
   Everything is skipped for reduced motion (CSS shows the final state). */
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (!reduce) {
  /* Scroll parallax + sculpture rotation */
  const par = [...document.querySelectorAll<HTMLElement>('[data-par]')];
  const words = [...document.querySelectorAll<HTMLElement>('[data-lit]')];
  let tick = false;
  const onScroll = () => {
    tick = false;
    const vh = window.innerHeight;
    par.forEach((el) => {
      const r = el.parentElement!.getBoundingClientRect();
      const c = (r.top + r.height / 2 - vh / 2) / vh; // -1..1 around the screen centre
      el.style.setProperty('--py', String(Math.round(c * -parseFloat(el.dataset.par || '0') * 400)));
      if (el.dataset.rot) el.style.setProperty('--pr', String(Math.round(c * parseFloat(el.dataset.rot) * 10) / 10));
    });
    words.forEach((line) => {
      const ws = [...line.querySelectorAll<HTMLElement>('.w')];
      const r = line.getBoundingClientRect();
      const start = vh * 0.85, end = vh * 0.55;
      const p = Math.min(1, Math.max(0, (start - r.top) / (start - end + r.height)));
      const lit = Math.round(p * ws.length);
      ws.forEach((w, i) => w.classList.toggle('is-lit', i < lit));
    });
  };
  const req = () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } };
  window.addEventListener('scroll', req, { passive: true });
  window.addEventListener('resize', req);
  onScroll();

  /* Count-up when a fact row comes into view */
  const counts = [...document.querySelectorAll<HTMLElement>('[data-count]')];
  if (counts.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const el = e.target as HTMLElement;
      const end = parseInt(el.dataset.count || '0', 10);
      const from = end > 1000 ? end - 40 : 0;
      const t0 = performance.now();
      const run = (now: number) => {
        const k = Math.min(1, (now - t0) / 1400);
        el.textContent = String(Math.round(from + (end - from) * (1 - Math.pow(1 - k, 3))));
        if (k < 1) requestAnimationFrame(run);
      };
      el.textContent = String(from);
      requestAnimationFrame(run);
    }), { threshold: 0.6 });
    counts.forEach((c) => io.observe(c));
  }

  /* Process tracker follows the cards as they scroll */
  document.querySelectorAll<HTMLElement>('[data-prc-row]').forEach((row) => {
    const main = row.closest('.prc__main')!.closest('.prc__in')!;
    const dot = main.querySelector<HTMLElement>('.prc__dot');
    const line = main.querySelector<HTMLElement>('.prc__track i');
    const n = row.querySelectorAll('.pcard').length;
    const upd = () => {
      const max = row.scrollWidth - row.clientWidth;
      const f = max > 0 ? row.scrollLeft / max : 0;
      const idx = Math.min(n, Math.round(f * (n - 1)) + 1);
      if (dot) dot.textContent = '0' + idx;
      line?.style.setProperty('--p', `${Math.round(f * 100)}%`);
    };
    row.addEventListener('scroll', upd, { passive: true });
    upd();
  });

  if (fine) {
    /* Tilt toward the pointer */
    document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        el.classList.add('is-tilt');
        el.style.setProperty('--ry', `${(x * 8).toFixed(2)}deg`);
        el.style.setProperty('--rx', `${(-y * 8).toFixed(2)}deg`);
      });
      el.addEventListener('pointerleave', () => { el.classList.remove('is-tilt'); el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); });
    });

    /* Magnetic buttons */
    document.querySelectorAll<HTMLElement>('[data-magnet], .ha__cta').forEach((el) => {
      el.setAttribute('data-magnet', '');
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${((e.clientX - (r.left + r.width / 2)) * 0.25).toFixed(1)}px`);
        el.style.setProperty('--my', `${((e.clientY - (r.top + r.height / 2)) * 0.35).toFixed(1)}px`);
      });
      el.addEventListener('pointerleave', () => { el.style.setProperty('--mx', '0px'); el.style.setProperty('--my', '0px'); });
    });

    /* Banner: the figure and the cards drift with the pointer at different depths */
    const hero = document.querySelector<HTMLElement>('[data-flow-hero]');
    const fig = hero?.querySelector<HTMLElement>('.ha__figure');
    const cards = [...(hero?.querySelectorAll<HTMLElement>('.ha__card') ?? [])];
    if (hero && (fig || cards.length)) {
      let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
      const frame = () => {
        cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
        if (fig) { fig.style.left = `calc(50% + ${(cx * 18).toFixed(2)}px)`; fig.style.bottom = `calc(-4% + ${(cy * -8).toFixed(2)}px)`; }
        cards.forEach((c, i) => { c.style.translate = `${(-cx * (14 + i * 6)).toFixed(2)}px ${(-cy * (8 + i * 4)).toFixed(2)}px`; });
        raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.002 ? requestAnimationFrame(frame) : 0;
      };
      hero.addEventListener('pointermove', (e) => {
        const r = hero.getBoundingClientRect();
        tx = (e.clientX - r.left) / r.width - 0.5; ty = (e.clientY - r.top) / r.height - 0.5;
        if (!raf) raf = requestAnimationFrame(frame);
      });
      hero.addEventListener('pointerleave', () => { tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(frame); });
    }
  }
}
