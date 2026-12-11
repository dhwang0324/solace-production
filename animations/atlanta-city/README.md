# Atlanta city (live on the home page)
Floating 3D geometric city drawn on a 2D canvas (isometric projection). Live code: `site/src/components/AtlantaCity.astro` + `site/src/scripts/atlanta-city.ts`.
- Builds up from the ground as you scroll through a pinned section (`.atl-track` is 230vh, `.atl` is sticky); then cars, clouds, Ferris wheel, helicopter orbiting in 3D; drag to turn. Reduced motion: finished city, no pin.
- Colours come from CSS custom properties on `.atl` (Solace tokens, light + dark). Layout F is live ("Local to" left, "Atlanta." right).
- `design-variants.html`: the standalone design page with layouts A-F (split, centred, giant word night, framed panel, words behind, words left and right). Open it in a browser.
- The layout of the landmarks follows an AI-generated Atlanta picture supplied by the user, rebuilt in code; nothing is cut from the image. Atlanta as the base was stated by the user.
