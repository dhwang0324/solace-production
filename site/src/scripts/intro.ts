/* Entrance (no loading screen): on the first page of a visit the chrome background forms from left to right,
   then the header, headline, figure and cards fade in, and the sections below fade in as they are scrolled to.
   The head script in Base.astro adds html.intro; this hands off once the banner picture is ready (or after a short wait). */
const root = document.documentElement;
if (root.classList.contains('intro')) {
  let done = false;
  const go = () => {
    if (done) return;
    done = true;
    root.classList.add('intro-in');
    document.dispatchEvent(new Event('solace:intro-in'));
    window.setTimeout(() => root.classList.remove('intro'), 800);
    // Once the chrome has formed, drop the veil so the live banner runs untouched
    window.setTimeout(() => root.classList.add('intro-formed'), 3600);
  };
  const px = window.innerWidth * Math.min(window.devicePixelRatio || 1, 2);
  const big = px > 2200 ? '/hero/glass-4096.webp' : px > 1300 ? '/hero/glass-2560.webp' : '/hero/glass-1600.webp';
  const im = new Image();
  im.onload = im.onerror = go;
  im.src = big;
  window.setTimeout(go, 2500); // never keep a visitor waiting
}
