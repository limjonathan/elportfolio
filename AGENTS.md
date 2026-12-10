# AGENTS.md — emily-lim-portfolio

## Purpose
Ultra-premium personal portfolio for Emily Lim, Legal Administrative Assistant
(Philadelphia, PA). Single-page, zero-build vanilla HTML/CSS/JS with a GSAP
motion layer (CDN, all plugins free).

## Layout
```
index.html          # semantic single-page structure + inline SVG icon sprite
css/style.css       # original design system (tokens, base, components)
css/redesign.css    # "Editorial Luxe" redesign layer (dark theme, motion polish,
                    #   marquee, portrait frame, timeline progress, method section,
                    #   focus visibility, GSAP guards)
js/app.js           # theme manager + GSAP motion + scrollspy + drawer focus/
                    #   Escape handling + skills Flip filter + form validation
assets/images/      # ComfyUI-generated portrait + texture (webp, optimized)
SPEC.md / PLAN.md   # original spec and plan
```

## Sections
Hero → marquee → About → **Method** (`#method`, case-file workflow) →
Experience timeline → Skills → Education → Contact → Footer.

## Commands
- Dev: `python3 -m http.server 8000` from project root
- Lighthouse: `npx lighthouse http://127.0.0.1:8000/ --only-categories=accessibility,performance`

## Architecture decisions
- Zero build system (SPEC boundary). GSAP 3.13 via jsDelivr CDN `<script defer>`
  — core + ScrollTrigger + Flip + SplitText (all free since 2024).
- Theme: `data-theme` attr on `<html>`, set by inline head script pre-paint
  (FOUC guard), persisted in localStorage, follows `prefers-color-scheme` when
  no stored preference.
- Dark mode = token inversion in `css/redesign.css` (`--color-primary` flips
  navy→ivory). Surfaces that must NOT invert (hero, contact, footer) are pinned
  to constants there.
- All entrance/reveal animation initial states are set by GSAP at runtime, never
  in CSS — no-JS users see full content.
- `prefers-reduced-motion`: GSAP layer fully skipped (gsap.matchMedia), marquee
  falls back to static wrap.

## Critical gotchas (learned the hard way)
1. **CSS transitions on transform/opacity corrupt GSAP tweens.** GSAP writes
   per-frame; the CSS transition lags each write and poisons the captured end
   state (elements animate 1→0 and stick). Guard list lives in
   `redesign.css` §"GSAP conflict guard" — extend it for any new GSAP target.
2. **Full-page screenshots hide scroll-triggered content** — CDP captures
   beyond viewport without firing scroll. Verify with a scrolling script.
3. **SplitText needs word wrappers** (`type: 'lines,words,chars'`) or chars
   break mid-word on narrow viewports.
4. **Hero timeline must be created inside `document.fonts.ready.then()`** —
   Playfair Display metrics change line breaks; splitting before font load
   misplaces chars.
5. **Never use `transform` for static layout offsets on animated elements.**
   The method section's stair-step uses `margin-top` so GSAP can own `y`.
6. **Fixed-colour surfaces must pin their own text colours.** The scrolled
   header, contact section, and footer are navy in both themes; letting them
   inherit `--color-bg-base` inverts them to dark-on-dark. Same for
   `visibility:hidden` containers: focus() only works after the reveal
   transition has started, so defer it (~80ms) and re-check state.
7. **Nav capacity:** six links need ~1000px. Below 991px the drawer takes over;
   shrinking type instead causes the wordmark to wrap to three lines.

## Conventions
- No raw hex in component styles — resolve through CSS variables (SPEC rule).
- Responsive down to 320px; no horizontal overflow.
- Lighthouse gates: a11y ≥ 95 (currently 100), performance ≥ 90 (96).
- Any content/section change → append dated entry to CHANGELOG.md.
