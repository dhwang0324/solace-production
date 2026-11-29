# SOLACE — Home Page Design: "Chrome Glass" direction

Status: the new banner, About and Selected work sections are live. The glass Services cards, the timeline Process and the closing panel are built in code (`HomeServices.astro`, `Process.astro`) but not deployed; the previous Services and Process blocks are still live (`ProcessClassic.astro`).
Reference canvas: https://claude.ai/artifact/WJPod8PWQuGKYfKzGRLAY9 (private). Base rules: `docs/design-system.md`. This file only covers what is different.

## 1. Idea
Light, silver, glass. The home page takes its look from the glass-ribbon banner picture: soft white and silver surfaces, frosted glass, thin bright edges, with Solace's own colours as the accent. Everything else stays quiet and typographic.

## 2. Colour (tokens only)
| Token | Hex | Use here |
|---|---|---|
| `--paper` | #F5F5F2 | Page background after the banner; the banner fades into it |
| `--ink` | #1F2627 | Text, solid buttons, footer |
| `--navy` | #233036 | Services band |
| `--slate` | #546B7C | Labels |
| `--blue` | #788A95 | Second half of headings (the "fade") |
| `--sky` | #A5C9E1 | Accent: glows, timeline line, bullets, focus on dark |
| `--gray` | #A2A4A5 | Muted text on dark |

One exception: the travelling light in the Process timeline is warm yellow (`#FFD640`, glow `#FFF6C2`). It is used nowhere else.
Soft sky glows (`rgba(165,201,225,.26–.30)` radial gradients) sit behind About and Process, and in the corners of the navy band.

## 3. Typography
Unchanged: Hanken Grotesk for everything readable, IBM Plex Mono for `[ bracket ]` labels and numbers. Section titles use `clamp(30px, 3.4–4.6vw, 46–58px)`, weight 500, tracking −0.025em. Hero title stays `DIGITAL PRESENCE` at 0.3em tracking.

## 4. Surfaces
- **Floating header (home only, before scrolling, ≥761px):** frosted pill, `rgba(255,255,255,.55)`, 1px white border, blur 18px, 24px from the edges. After scrolling it becomes the normal white bar. Phones keep the plain bar.
- **Liquid-glass button (`.btn-glass`, `global.css`):** translucent white gradient, 1px light border, top-edge highlight, blur 14px with saturate 190%. On dark (`.on-dark`) it is white text on a lighter translucent fill. No metal/chrome gradient on buttons (rejected).
- **Solid button:** ink pill (`btn--solid`). Used for the primary action next to a glass one.
- **Glass card (Services):** radius 26px, 1px `rgba(255,255,255,.20)` border, gradient fill `.13 → .03`, blur 16px, inset top highlight.
- **Closing panel:** near-white card, radius 34px, 1px iridescent border (sky → white → lilac → peach → sky), large soft shadow.
- **Images:** no frames, outlines or bezels. Work screenshots only get `border-radius: 12px`.

## 5. Sections (home)
1. **Banner:** the live flowing-glass shader picture. The bottom 78% fades into `--paper`, so there is no hard edge into section 2. Buttons: solid "View work ↗" + glass "Request a quote".
2. **About the studio:** statement only (the word cloud and the atom were dropped), on `--paper` with a soft sky glow at the right.
3. **Selected work:** paper → #E8EDF0 gradient, chips, two project covers with tags (real facts only).
4. **Services (built, not live):** navy band, gradient headline "Your digital presence, built around your business." and three glass cards — Websites, Content, Social Media Content — with the lists supplied by the user (`data/home.ts`). No prices. Buttons: "Start a project", "Request a quote", "Tell us about your project", each linking to `/contact/?service=…`.
5. **Process (built, not live):** horizontal rail with four chrome dots (Understand, Create, Build, Grow) and a yellow light that travels left to right every 6 s. Each dot is a link and grows on hover: About, Work, Services, Contact. On phones the rail is vertical and the light travels down it. Reduced motion: the light stays still.
6. **Closing panel (built, not live):** "Let's build your digital presence.", solid "Request a quote ↗" + glass "Start a project", mascot (hello) on screens ≥1024px.
7. **Footer:** unchanged from the live site (ask row, wordmark, Pages, Contact, © line).

## 6. Motion and accessibility
- Reduced motion: banner shows the still picture; the timeline light is static; the mascot shows its still.
- All dots and buttons are real links with labels; focus rings follow `design-system.md`.
- Check at ~1440px and ~390px; no sideways scrolling.

## 7. Content rules (unchanged)
Only real clients, facts and results. No stats, testimonials, awards or prices unless the user supplies them. Confirm the right to use the supplied glass picture publicly.
