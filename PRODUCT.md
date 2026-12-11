# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Owners of local businesses (restaurants, nail salons, boxing and fitness gyms and similar) deciding whether to hire a studio for their website. They arrive from search or a referral, want to see real finished work, understand what they get, and start a project through the contact form.

## Product Purpose
solaceproduction.com is the website of Solace, a creative and digital studio founded in 2026. It shows real client sites, explains the four services (Websites, Content, Social Media, Marketing / Branding) and turns visitors into project enquiries. Success is a visitor sending the contact form (Formspree, emails dani@solaceproduction.com).

## Positioning
Fast launch and a low-cost start for local businesses: a small studio that goes from first sketch to a live site, and also handles the photography, social media and branding around it. The launch offer exists, but prices are never shown on the site (calls to action like "Start a project" instead).

## Operating Context
Astro static site in `site/` (Node 22), deployed to Hostinger by GitHub Actions over FTP; pushing to `main` is a production deploy. Light and dark themes (saved in localStorage `solace-theme`, default follows the system); reduced motion is supported. Design rules: `docs/design-system.md`; token styles: `site/src/styles/global.css`, `dark.css`. Project rules and history: `CLAUDE.md`.

## Capabilities and Constraints
- Pages: Home, Work (case studies: Kitchen 121, Nail Xpress, Guerrero Boxing Gym), Services, Studio, Contact.
- Home facts shown must stay true: founded 2026, 3 sites launched, 4 services.
- Never invent clients, testimonials, stats, prices or awards; project facts must be confirmed by the user before they appear.
- Do not show prices.
- Effects removed at the user's request stay removed unless asked (see CLAUDE.md): mascot, loading screen, scramble-text title.
- Undecided: Atlanta as the stated base and service area, phone, address and social profiles (fields left empty in `site.ts` until confirmed), Terms page text.

## Brand Commitments
Name: SOLACE (wordmark in Hanken Grotesk, tracked uppercase). Fonts: Hanken Grotesk and IBM Plex Mono. Palette tokens only (see `docs/design-system.md`); no colours outside them. Voice: plain, direct, local-business-friendly.

## Evidence on Hand
Real site screenshots in `site/src/assets/work/<slug>/` for the three client projects. Generated media (ChatGPT service photos, AI banner picture, AI Atlanta city reference) is atmosphere only, not client work; rights to the AI banner and city pictures are unconfirmed. No testimonials, awards or statistics exist; do not fabricate any.

## Product Principles
1. Real work over decoration: client sites are the proof.
2. Honest content only; unconfirmed facts stay out.
3. Short, plain words for busy local business owners.
4. The site stands on typography, layout and identity without generated media.
5. Motion is functional and always has a reduced-motion state.

## Accessibility & Inclusion
Responsive (check about 1440 and 390 wide, no sideways scroll), alt text on content images, labelled form fields, visible focus, reduced-motion respected, contrast per `docs/design-system.md` §4.
