/* Intro: real loading progress (fonts, banner picture, window load) drawn as a bar and a percentage.
   The chrome S spins once and stops (CSS); when the count reaches 100 the curtain lifts and the page comes in. */
const root = document.documentElement;
const pl = document.querySelector<HTMLElement>('[data-preloader]');

if (pl && root.classList.contains('intro')) {
  const fill = pl.querySelector<HTMLElement>('[data-pl-fill]')!;
  const num = pl.querySelector<HTMLElement>('[data-pl-num]')!;
  const MIN = 2450; // the spin takes 2.3s, so never finish before it has stopped and been seen
  const t0 = performance.now();
  let target = 8;
  let shown = 0;
  let done = false;
  const bump = (v: number) => { target = Math.max(target, v); };

  // Milestones that really happen while the page loads
  if (document.readyState !== 'loading') bump(30);
  document.addEventListener('DOMContentLoaded', () => bump(30), { once: true });
  document.fonts?.ready.then(() => bump(40));
  // Background first: the still, then the exact size the live banner will use, so nothing pops in when the curtain lifts
  const px = window.innerWidth * Math.min(window.devicePixelRatio || 1, 2);
  const big = px > 2200 ? '/hero/glass-4096.webp' : px > 1300 ? '/hero/glass-2560.webp' : '/hero/glass-1600.webp';
  const load = (src: string) => new Promise<void>((res) => { const im = new Image(); im.onload = im.onerror = () => res(); im.src = src; });
  load('/hero/glass-1600.webp').then(() => bump(55));
  Promise.race([load(big), new Promise((r) => window.setTimeout(r, 4500))]).then(() => bump(88));
  const loaded = () => bump(100);
  if (document.readyState === 'complete') loaded(); else window.addEventListener('load', loaded, { once: true });

  const finish = () => {
    if (done) return;
    done = true;
    num.textContent = '100';
    fill.style.transform = 'scaleX(1)';
    // No pause at 100: the loader fades at once while the chrome starts to form behind it
    window.setTimeout(() => {
      pl.classList.add('pl--out', 'pl--fade');
      root.classList.add('intro-in');
      document.dispatchEvent(new Event('solace:intro-in'));
      window.setTimeout(() => { root.classList.remove('intro'); pl.remove(); }, 800);
      // Once the chrome has formed, drop the veil so the live banner runs untouched
      window.setTimeout(() => root.classList.add('intro-formed'), 4000);
    }, 120);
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
