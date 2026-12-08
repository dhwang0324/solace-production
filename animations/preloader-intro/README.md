# Preloader intro (loading screen)

Removed from the live site on 2026-12-08 at the owner's request. Saved here so it can come back.

## What it was
A full-screen intro shown once per visit (first page a visitor lands on; not on page switches, refreshes, back/forward or with reduced motion):
- The chrome blade S spun about seven fast turns and stopped upright (CSS only, ~2.3 s).
- A thin bar and a percentage counted real loading progress: fonts, the banner picture (the exact size the live banner needs) and the window `load` event. It never finished before ~2.5 s.
- At 100% the loader faded at once and the chrome banner formed from left to right (a paper-coloured veil with a soft left edge slid across the banner; transform only, so it stayed smooth over the WebGL canvas). The header, headline and buttons then faded in, and the scroll reveals waited for the `solace:intro-in` event.
- Safety nets: it always ended after ~9 s; `?intro` forced it, `?nointro` skipped it.

## Files
- `Preloader.astro`: the markup, the inline SVG of the S, and all the CSS (loader, spin, bar, veil, entrance timings). It was rendered right after `<body>` in `Base.astro`.
- `intro.ts`: the progress counter and the hand-off (adds `intro-in`, dispatches `solace:intro-in`, adds `intro-formed`). It was imported first in `scripts/main.ts`.
- `head-script.html`: the small inline script for `Base.astro`'s `<head>` that decides whether to show it (adds `html.intro`, remembers it in `sessionStorage` key `solace-intro`).

## How to put it back
1. Copy `Preloader.astro` to `site/src/components/` and `intro.ts` to `site/src/scripts/`.
2. In `Base.astro`: import and render `<Preloader />` after `<body>`, and paste `head-script.html` into the `<head>` after the `js` class script.
3. In `scripts/main.ts`: `import './intro';` at the top, and wrap the end of the file as `if (document.documentElement.classList.contains('intro')) document.addEventListener('solace:intro-in', startReveal, { once: true }); else startReveal();` instead of calling `startReveal();`.
4. The blue tint on the banner (`.hs__media::before` in `HeroSingle.astro`) sits under the veil, so it works with the intro as it is.

## Lessons
- Animating a CSS mask or blur over a WebGL canvas stuttered; a transform-only veil was smooth.
- Don't leave a pause at 100%: fade the loader and start the reveal in the same moment.
