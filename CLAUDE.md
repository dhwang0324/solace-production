# Solace Production — solaceproduction.com

Website for Solace, a creative and digital studio. Static site built with **Astro** in `site/` (npm, Node 22). The old single-page site in `solace-html/` is kept for reference only and is no longer deployed.

## Structure
| Page | URL | File |
|---|---|---|
| Home | `/` | `site/src/pages/index.astro` |
| Work | `/work/` | `site/src/pages/work/index.astro` |
| Case study | `/work/<slug>/` | `site/src/pages/work/[slug].astro` (data: `site/src/data/projects.ts`) |
| Services | `/services/` | `site/src/pages/services.astro` (content: `site/src/data/services.ts`, supplied by the user. Prices are NOT shown any more (2026-11): calls to action like "Start a project" / "Request a quote" instead. The price fields (launch offer $0 setup / $100 a month, regular $500 / $150) stay in `services.ts` but are unused; don't show prices without asking) |
| Studio | `/studio/` | `site/src/pages/studio.astro` |
| Contact | `/contact/` | `site/src/pages/contact.astro` (form posts to Formspree, `https://formspree.io/f/mdegplov`, which emails dani@solaceproduction.com and keeps copies in its dashboard; honeypot field `_gotcha`; the ticked services are sent as one `needs` line) |

- Design rules: `docs/design-system.md`. Tokens and base styles: `site/src/styles/global.css` (use tokens, not new hex values).
- Shared components in `site/src/components/` (Header, Footer (compact dark), HeroSingle, Services, Process, ProjectFeature, Shot, Placeholder). Shared copy in `site/src/data/site.ts`.
- Fonts: Hanken Grotesk + IBM Plex Mono, self-hosted via @fontsource.
- Projects live on the site: Kitchen 121 (added 2026-12-01, https://kitchen121.com/, Web design/development + Photography; only those facts are confirmed, industry shown as Restaurant), Nail Xpress and Guerrero Boxing Gym. The home page shows the first three in `projects.ts` order (all of them for now).
- Project pages (2026-12-07, layout H): title, summary, a facts strip, then `ProjectTabs.astro` with three tabs and no "All" tab: Desktop (cover + detail screenshots) and Mobile (phone) hold small contained thumbnails that open in a viewer; Details holds information only, never photos: stats, case study text, then two rows of two columns (Palette | Typography, Key features | Pages). Typography is each client site's real fonts shown as specimens (font files in `site/public/fonts/work/`, declared in `src/styles/work-fonts.css`, all open-licence); features and pages are read from the live sites and the user confirms them. Then Next project. No full-width banner. Palettes for Nail Xpress and Kitchen 121 come from those sites' own stylesheet variables (names and hex in `projects.ts`).
- Project facts in `projects.ts` must be confirmed by the user; leave fields out until then. `draft: true` keeps a project off the site (Guerrero Boxing Gym is published; the user confirmed they are done with it).
- Project images are real site screenshots in `site/src/assets/work/<slug>/` (cover, detail-1, detail-2, phone), rendered by `Shot.astro` (AVIF/WebP). Guerrero’s site used temporary Pexels footage/photos; the user confirmed on 2026-10-15 that its images are now Solace’s own. Still present them as screenshots of the website. Hero images are still placeholders (the Studio banner is the AI seagull photo).
- Homepage "About the studio": statement on the left, a drag-to-turn word cloud on the right (`site/src/scripts/word-cloud.ts`, ported from a Framer component; words come from `serviceGroups` in `site.ts`; static under reduced motion).
- `animations/` (outside `site/`, never deployed by itself): saved, documented animation code to reuse — `twist-ribbon/` (3D card ribbon banner, removed from the site), `word-cloud-sphere/` (live in About the studio) and `scramble-text/` (flickering text reveal; removed from the homepage banner title on 2026-11-29 at the user's request — don't put the pixelated typewriter effect back on "Digital Presence"). Read `animations/README.md` before building a similar effect; add new ones there with a README.
- Homepage banner layout (2026-12-09): `HeroSingle.astro` `agency` prop (used on the home page): "Creative Agency" headline, about line, a blindfold-free figure with a white chalk line over the eyes (`site/public/hero/agency-figure.webp`, AI-generated fictional person, cut out locally), services list and three placeholder image cards (`agency-1/2/3.jpg`, supplied by the user "for now"), over the same flowing glass + blue tint. The about line ("Building stunning websites that every client can be proud of…") is draft copy. The old centred title/rotating words block is still in the component for the non-agency layout.
- Home sections (2026-12-09): the home page below the banner is `site/src/components/HomeSections.astro` (What we do, statement with glass sculpture, process cards, belief + "See our work" card + approach card, three fact rows, closing call to action), from the Claude Design "Home sections" board. The old home sections (About statement, Selected work, Services, Process) were removed from the home page at the user's request (the components still exist). Facts shown must stay true: founded 2026, 3 sites launched, 4 services; update the "3" if projects change.
- Entrance animation (2026-12-09, back without a loading screen): on the first page of a visit the chrome background forms left to right (a paper veil slides across, `veil-lr` in `global.css`), then the header, headline, figure, about text, services and cards fade in, and sections below fade in on scroll. Once per visit (sessionStorage `solace-intro`), not on reduced motion; `?intro` forces it, `?nointro` skips it. Code: head script in `Base.astro`, `site/src/scripts/intro.ts`, CSS at the end of `global.css`.
- Loading screen: removed on 2026-12-08 at the user's request (the spinning chrome S, loading bar and curtain intro). The code is saved in `animations/preloader-intro/` with a README on how to put it back; don't add a loading screen again without asking.
- Mascot: the Solace robot was removed from the site on 2026-11-30 at the user's request (404 page, contact page, form success). The originals are kept in `animations/mascot/` (with a README); don't put it back without asking.
- Commands: `cd site && npm ci`, `npm run dev`, `npm run build` (output `site/dist/`).

## Deployment
Claude Code edits → GitHub → Hostinger.
- `.github/workflows/deploy.yml` runs on every push to `main` that changes `site/` or the workflow (or manually from the Actions tab): it runs `npm ci && npm run build` in `site/` and uploads `site/dist/` to Hostinger over FTP. A manual run with `check_only` lists the server folders without uploading.
- **Pushing to `main` is a production deploy.** Do day-to-day work on a `claude/*` branch; only merge or push to `main` when the user says to deploy.
- The upload overwrites changed files and deletes files that were removed from `site/dist/` since the last deploy. It does not touch anything else on the server (e.g. `.htaccess`).
- Credentials are GitHub repository secrets `FTP_HOST`, `FTP_USERNAME`, `FTP_PASSWORD` (optional variable `FTP_SERVER_DIR`). The workflow reads the FTP login folder's absolute path with `PWD` (currently `/public_html`, which is the web root) and uploads there; a relative `./` breaks folder deletion in the FTP action, and `public_html/` relative to the login would create a nested folder. Never put credentials in the repo.
- After a deploy, check the run in the repo's Actions tab, then hard-refresh the site.

## Rules
- Inspect the relevant code before changing it; make the smallest change that does the job.
- Never invent clients, testimonials, stats, prices or awards.
- Keep the site responsive (check ~1440px and ~390px wide, no sideways scrolling) and accessible (alt text, labelled form fields).
- No force-push, history rewrites or branch deletion.

## Higgsfield (AI media) — user's standing rule
Use Higgsfield only when custom generated media materially improves the result; the site must stand on its typography, layout and identity without it.
- **Never start anything that may spend credits without explicit approval.** If unsure whether a call costs credits, assume it does and ask.
- Before any paid generation, state: what and why, recommended model, resolution, duration (video), number of generations, credits each, total credits, and the exact prompt. Then wait for approval.
- Never auto-regenerate, upscale, make variations, extend clips or switch models after a flawed result: explain the problem and ask first.
- Cheapest validation first: concept → still image → low-cost video test → final high-quality generation.
- Never let generated media stand in for real client work, products, people, places or facts, or invent testimonials, awards, results or claims.
- Generated assets follow the normal flow: work branch first, nothing deployed without the user saying "deploy".
- Free without approval (no credits): checking balance, browsing capabilities and models, planning concepts, writing prompts, estimating cost.

## Known issues
- Contact form: switched on 2026-11-23 from the PHP `mail()` handler (its test message never arrived) to Formspree (`https://formspree.io/f/mdegplov`, created by the user; `site/public/send-message.php` was removed). Confirmed working 2026-11-23: a test message arrived by email once it was marked "not spam" in Formspree (the first test landed in Formspree's Spam tab, so check that tab if an expected enquiry is missing). Re-test after any change to the form. If Formspree ever fails, the form tells visitors to email dani@solaceproduction.com.
- Homepage banner (2026-11-25): a light hero with the user's glass-ribbon picture (`site/public/hero/glass-1600/2560/4096.webp, the 4K one made by a Higgsfield upscale on 2026-11-25 (2 credits)`) warped live in WebGL so it flows like water and bends/ripples under the pointer (`site/src/scripts/flow.ts`, `HeroSingle.astro` `flow` prop, `Base lightHero` keeps the header dark; notes in `animations/flow-glass/`). Reduced motion shows the still. Blue accent (2026-12-07, concept 2b): the chrome is tinted blue by a colour-blend overlay at 45% (`.hs__media::before` in `HeroSingle.astro`, tokens `--azure`, `--azure-mid`, `--azure-light`); the strip under the header is masked clear so the menu bar looks unchanged. The user supplied the picture; confirm they have the right to use it on the live site. Before that the banner was one looping video (restored 2026-10-17 after the day/night cursor-fade banner; that version is in `animations/hero-reveal/` and git history, commits 7b13cf5 to 5d04f9f, and `HeroSingle.astro` still supports it through the `reveal` prop) (`HeroSingle.astro`; `site/public/hero/technology.mp4/.webm`, smoothed to 48 fps, poster `site/src/assets/hero/technology-poster.jpg`; Higgsfield: Kling 3.0 Std 8 s from a GPT Image 2.5 still) with the words Design / Technology / Creative / Growth rotating under the title. A twisting 3D card-ribbon banner (three.js) was tried on 2026-10-15 and removed at the user's request; it is in git history (commits 25cc43d to c9994e0). The Studio page banner is an AI-generated seagull photo (Higgsfield GPT Image 2.5, 4K, `site/src/assets/studio/seagulls.jpg`, added 2026-10-23); other studio/hero images are still placeholders.
