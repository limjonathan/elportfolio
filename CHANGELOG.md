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

## 2026-10-20 — Removed obsolete graphify artifacts

- Deleted the generated graphify-out artifact after purging graphify tooling.

## 2026-12-10 — Storytelling, performance, and accessibility pass

### Added
- New section: **"How I Support Legal Teams"** (`#method`) — the four-stage
  case-file workflow (intake → preparation → filing → court readiness) with
  real, role-specific detail. Ordered `<ol>`, folder-tab labels, stair-stepped
  columns on desktop, 2-up on tablet, stacked on mobile.
- Nav entry "Method" in desktop and mobile navigation.
- Scrollspy: the section in view is marked with `aria-current="true"` and
  shows a persistent gold underline.
- Explicit `:focus-visible` styling (2px gold outline, 3px offset) across all
  interactive elements, with a brighter gold on dark surfaces (WCAG 2.2
  SC 2.4.13).
- Mobile drawer focus management: focus moves to the first nav link on open,
  Tab is trapped inside the drawer, Escape closes it and returns focus to the
  hamburger, re-checked after the visibility transition.
- Resource hints: preconnect to fonts.googleapis.com, fonts.gstatic.com and
  cdn.jsdelivr.net.
- New `--color-surface-alt` token (light/dark) for section tone rhythm.

### Changed
- Desktop navigation breakpoint raised 768px → 991px: six links no longer fit
  in the 769–991px band (logo wrapped to three lines, "Inquiry Desk" broke).
- Wordmark pinned to `nowrap`.
- Portrait image now `loading="lazy"` (below the fold; it is not the LCP).

### Fixed
- Dark-mode scrolled header: nav links, logo subtitle and hamburger used
  `--color-bg-base`, which inverts to dark navy — i.e. invisible on the dark
  header. Pinned to cream on that fixed surface.

### Verification
- Lighthouse: Accessibility 100, Performance 97, Best-Practices 100, SEO 100.
- Playwright QA: zero console errors; nav fits at 992/1024/1100/1440 with no
  logo/nav overlap; drawer at 800px; scrollspy reports "Method" in view;
  drawer focus lands on "About", Tab advances to "Method", Escape closes and
  restores focus to the toggle; no horizontal overflow at 320px; method
  section verified in light and dark at 1440, tablet 2-up at 800, stacked at
  375.
