/* Intro: real loading progress (fonts, banner picture, window load) drawn as a bar and a percentage.
   The chrome S spins once and stops (CSS); when the count reaches 100 the curtain lifts and the page comes in. */
const root = document.documentElement;
const pl = document.querySelector<HTMLElement>('[data-preloader]');

if (pl && root.classList.contains('intro')) {
  const fill = pl.querySelector<HTMLElement>('[data-pl-fill]')!;
  const num = pl.querySelector<HTMLElement>('[data-pl-num]')!;
  const MIN = 2900; // the spin takes 2.6s, so never finish before it has stopped and been seen
  const t0 = performance.now();
  let target = 8;
  let shown = 0;
  let done = false;
  const bump = (v: number) => { target = Math.max(target, v); };

  // Milestones that really happen while the page loads
  if (document.readyState !== 'loading') bump(30);
  document.addEventListener('DOMContentLoaded', () => bump(30), { once: true });
  document.fonts?.ready.then(() => bump(62));
  const hero = new Image();
  hero.onload = hero.onerror = () => bump(86);
  hero.src = '/hero/glass-1600.webp';
  const loaded = () => bump(100);
  if (document.readyState === 'complete') loaded(); else window.addEventListener('load', loaded, { once: true });

  const finish = () => {
    if (done) return;
    done = true;
    num.textContent = '100';
    fill.style.transform = 'scaleX(1)';
    window.setTimeout(() => {
      pl.classList.add('pl--out');
      window.setTimeout(() => {
        pl.classList.add('pl--wipe');
        root.classList.add('intro-in');
        document.dispatchEvent(new Event('solace:intro-in'));
        window.setTimeout(() => { root.classList.remove('intro'); pl.remove(); }, 1250);
      }, 380);
    }, 420);
  };

  let last = performance.now();
  const tick = (now: number) => {
    const elapsed = now - t0;
    const dt = Math.min(100, now - last);
    last = now;
    const cap = Math.min(target, (elapsed / MIN) * 100); // never ahead of the clock or of the real progress
    shown += Math.max(0.0, (cap - shown) * (1 - Math.exp(-dt / 140)));
    shown = Math.min(shown, cap, 100);
    const v = Math.floor(shown);
    num.textContent = String(v);
    fill.style.transform = `scaleX(${shown / 100})`;
    if (shown >= 99.6 && target >= 100 && elapsed >= MIN) finish();
    else if (!done) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  // Safety net: never leave a visitor stuck behind the intro
  window.setTimeout(finish, 9000);
}
