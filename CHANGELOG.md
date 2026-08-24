# Changelog

## 2026-08-24 — "Editorial Luxe" redesign

### Added
- Dark/light theme system: `data-theme` token inversion, header toggle,
  localStorage persistence, `prefers-color-scheme` default, pre-paint FOUC
  guard (`css/redesign.css`, `index.html` head script, `js/app.js` §1).
- GSAP motion layer via CDN (core, ScrollTrigger, Flip, SplitText — all free):
  split-text hero entrance, batch section reveals, scroll-drawn gold timeline
  progress line with per-role activation, portrait parallax, magnetic CTAs,
  gold underline nav sweeps. All gated behind `prefers-reduced-motion`.
- Practice-area marquee strip under hero (pure CSS loop, pauses on hover,
  static wrap under reduced motion).
- ComfyUI-generated assets (DreamShaperXL Lightning, local instance):
  `assets/images/emily-portrait.webp` (65KB) and `texture-columns.webp`
  (74KB); portrait framed with offset gold border, parallax, and EL badge.
- Project AGENTS.md (architecture, commands, GSAP gotchas).

### Changed
- Hero primary CTA: champagne gold on navy (was navy-on-navy, invisible).
- Skills filter: FLIP-animated grid reflow replaces timed fade (graceful
  fallback without GSAP).
- Contact-method labels h4 → h3 (heading order), removed invalid
  `role="address"`, fixed aria-label/visible-text mismatches (a11y 90 → 100).
- Footer text colors pinned (footer is a fixed dark surface; theme tokens
  were inverting it in dark mode).
- Fixed pre-existing "Core Core Legal Skills" typo.

### Fixed
- CSS transition / GSAP conflict that froze hero CTAs at opacity 0
  (transition-property narrowed on `.btn`, `.timeline-card`, `.skill-card`,
  `.contact-method-card`, `.hero__scroll-down`).
- SplitText mid-word breaks on mobile (words+chars splitting).
- Mobile scroll-indicator overlapping stacked CTAs (hidden ≤768px).
- Dark-mode inversions: contact section surface, method cards, form inputs,
  course tags, scrollbar, selection.

### Verification
- Lighthouse: Accessibility 100, Performance 96, Best-Practices 100, SEO 100.
- Playwright QA: zero console errors; skills filter (5/12 legal cards);
  theme toggle round-trip; no horizontal overflow at 320/375/1440px;
  reduced-motion static fallback confirmed; timeline progress scrub + card
  reveals confirmed at scroll.
