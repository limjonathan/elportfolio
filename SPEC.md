# Spec: Emily Lim - Professional Legal Portfolio

> **2026-08 Redesign note:** This spec was updated for the "Editorial Luxe"
> redesign. Original palette/typography retained; motion system, dark theme,
> and generated imagery added. See CHANGELOG.md and AGENTS.md for details.

## Objective
To build an ultra-premium, highly polished personal portfolio website for **Emily Lim**, a Legal Administrative Assistant (LAA) based in Philadelphia, PA. The site will highlight her extensive expertise in corporate law, civil litigation, court proceedings, and immigration law, along with her academic foundation in Criminal Justice from Temple University. 

The visual identity must align with the legal profession—evoking **trust, precision, sophistication, and dedication**.

---

## Visual Design & Theme System
To avoid the generic "AI aesthetic" (such as neon-purple gradients, generic card grids, and heavy box-shadows) and standard template vibes, we will adopt a customized, high-end design system tailored to the legal sector.

### Palette (Sophisticated Executive)
- **Primary (Deep Navy):** `#0E1B2F` (Represents trust, wisdom, and corporate authority)
- **Secondary (Champagne Gold):** `#C5A880` (Represents prestige, refinement, and quality)
- **Accent (Warm Slate):** `#4A5568` (Used for borders, muted texts, and structures)
- **Background (Soft Cream / Off-White):** `#FBFBF9` (Warm, editorial, readable background)
- **Card Background (Crisp White):** `#FFFFFF` (High contrast, elegant cards)
- **Text Primary (Off-Black/Midnight):** `#1A202C` (Optimal readability)
- **Text Secondary (Muted Navy):** `#2D3748`

### Typography (Editorial & Authoritative)
- **Headings (Serif):** `Playfair Display` or `Cinzel` (Google Fonts) – classic, elegant, literary, and evocative of traditional legal and academic documents.
- **Body & Controls (Sans-Serif):** `Inter` or `Montserrat` (Google Fonts) – clean, highly readable, and professional.

### Motion & Micro-interactions (redesign)
- GSAP 3.13 (CDN, no build step): SplitText hero reveal, ScrollTrigger batch
  section reveals, scrub-drawn timeline progress line, Flip-animated skills
  filter reflow, magnetic CTAs, portrait parallax.
- All motion gated behind `prefers-reduced-motion` (static fallbacks).
- CSS transitions on transform/opacity are forbidden on GSAP-animated targets
  (see AGENTS.md gotcha #1); hover polish keeps color/shadow transitions only.

## Theme System (redesign)
- Light (default): navy `#0E1B2F` + champagne gold `#C5A880` + cream `#FBFBF9`.
- Dark: midnight navy surfaces `#0B1422`/`#111F33`, ivory `#EAE2D0` headings,
  brightened gold. Toggle in header, persisted, system-aware, FOUC-guarded.
- Hero, contact section, and footer stay deep navy in both themes (pinned).

## Imagery (redesign)
- Portrait and architectural texture generated locally via ComfyUI
  (DreamShaperXL Lightning), stored as optimized WebP in `assets/images/`.

---

## Tech Stack & Commands
- **Core:** HTML5 (Semantic elements), CSS3 (Modern Flexbox/Grid, Custom Properties), JavaScript (Vanilla ES6+).
- **Icons:** Inline optimized custom SVGs for maximum control and zero dependency footprint.
- **Fonts:** Imported directly from Google Fonts.
- **Dev Command:** `python3 -m http.server 8000` (Zero complex Node toolings required, preventing worm propagation or setup failures).

---

## Project Structure
```
emily-lim-portfolio/
├── SPEC.md                      # This specification
├── index.html                   # Main page layout & semantic structure
├── css/
│   └── style.css                # Custom premium CSS & design system variables
├── js/
│   └── app.js                   # Timeline animations, skills filter, form handling, and interactions
└── assets/
    ├── icons/                   # Custom optimized SVG icons
    └── images/                  # Bio photo placeholder or generated visual accents
```

---

## Core Sections & Features

1. **Hero Header (The Verdict):**
   - High-impact, editorial-style layout.
   - Elegant headline: *"Precision in Administration, Dedication to the Law."*
   - Brief professional intro: *"Legal Administrative Assistant specializing in Corporate Law, Civil Litigation, and Court Proceedings. Empowering top-tier legal teams with meticulous document preparation, case coordination, and organizational leadership."*
   - Call to Actions (CTAs): "View Experience" (Primary Gold button), "Download Résumé" (Secondary Outline button), and a sleek modal or action to contact.

2. **Executive Bio / About:**
   - Left side: Elegant portrait container with gold borders and slate shadows.
   - Right side: Biographical copy framing her journey. Emphasizes her Bachelor of Arts in Criminal Justice from Temple University, her transition into Paralegal and LAA roles, her commitment to peer mentoring, organizational management, and public/corporate legal compliance.

3. **Career Timeline / Experience:**
   - A beautiful vertical timeline tracking her progression:
     - **Legal Administrative Assistant** at *Potter Anderson & Corroon LLP* (Nov 2025 - Present)
       - Focusing on Corporate Law, Civil Litigation, and Legal Compliance.
     - **Legal Assistant Paralegal** at *Sachs Law Group* (Jan 2022 - Nov 2025)
       - Working in Criminal, Court Proceedings, and Immigration Law.
     - **Clerical Assistant** at *Sachs Law Group* (Feb 2019 - Mar 2020)
       - Laying the administrative foundations.
   - Interactive detail expansion: clicking a role highlights its core accomplishments.

4. **Skills Matrix (Interactive Grid):**
   - Filter tabs: `All`, `Legal Practice`, `Administrative & Compliance`, `Soft Skills & Mentoring`.
   - Category tags:
     - **Legal Practice:** Corporate Law, Civil Litigation, Criminal Law, Criminal Procedure, Court Proceedings, Immigration Law.
     - **Administrative & Compliance:** Legal Document Preparation, Legal Compliance, Court Cases, Court Filing & Scheduling, Microsoft Word.
     - **Soft Skills & Mentoring:** Peer Mentoring, Communication, Organization Skills, Leadership.
   - Clicking a filter smoothly fades and filters out the tags.

5. **Academic Background / Credentials:**
   - Clean, double-column or elegant card layout highlighting her BA in Criminal Justice/Law Enforcement Administration from Temple University (2020 - 2025).
   - Highlights her coursework: Criminal Law, Criminal Procedure, Juvenile Court, Federal Courts.

6. **Contact / Inquiry Desk:**
   - Elegant, grid-based layout.
   - Real-working, interactive contact form styled like a formal consultation/inquiry request.
   - Success state with formal messaging.
   - Includes real Contact details (mocked gracefully) and LinkedIn links.

---

## Boundaries
- **Always:** Use custom CSS properties for themes. Validate all inputs on the contact form. Maintain responsive integrity down to 320px screen width. Maintain a clean, premium, and distraction-free layout (no annoying popups, excessive floating emojis, or typical "developer portfolio" traits).
- **Ask first:** Installing external packages or build systems (we will stick to pure HTML/CSS/JS).
- **Never:** Use raw hex colors in styling blocks (always resolve through CSS variables). Include any Lorem Ipsum or generic AI copy. Use heavy third-party framework wrappers.

---

## Success Criteria
- [ ] 100% responsive layout matching 320px, 768px, 1024px, 1440px widths.
- [ ] Accessibility score > 95% (verified with screen reader navigation and contrast ratios).
- [ ] Dynamic interactive features (Skills filter, dynamic timeline animations, contact form validator) perform smoothly without layout shift.
- [ ] Pure static architecture loaded instantly.
- [ ] Visually stunning, high-contrast, professional "editorial/firm" aesthetic.
- [ ] No placeholder or unstyled sections.
