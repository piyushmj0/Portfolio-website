# Technical & Design Decisions Log

This document tracks all design, architecture, and implementation decisions made during the "Noise → Signal" portfolio redesign for **Piyush Majhi**.

---

## Decision 1: Architecture & Project Scaffold
- **Decision**: Scaffold the project directly in the root directory using Vite 6 + React 18.3 + TypeScript + Tailwind CSS v4.
- **Rationale**: Eliminates in-browser Babel compilation and unpurged 3MB CDN CSS from the legacy site. Provides instant HMR, tree-shaking, and code splitting.
- **Migration Strategy**: Preserved existing certificate data, certificate image URLs, social links, and the custom PM monogram SVG logo. Archived legacy files in `legacy/`.

## Decision 2: Content Truth & Verified Links
- **Decision**: Strict adherence to §6 content facts. All real links extracted directly from Piyush's LaTeX resume:
  - `PrepMind`:
    - GitHub: `https://github.com/piyushmj0/prepmind`
    - Live Demo: `https://prepmind2001.netlify.app`
  - `Enterprise Data Warehouse (EDW)`:
    - GitHub: `https://github.com/piyushmj0/Data-ware-House`
    - Live Demo: `https://github.com/piyushmj0/Data-ware-House`
  - `Paryatak Suraksha`:
    - GitHub: `https://github.com/piyushmj0/codeslayer`
    - Live Demo: `https://paryatak-suraksha07.netlify.app/`
  - `LeetCode Profile`:
    - URL: `https://leetcode.com/u/xiaoyan2004/`
  - `LinkedIn`:
    - URL: `https://lnk.ink/Pmj0044`
  - `Resume`: Configured to Piyush's Google Drive link: `https://drive.google.com/file/d/1_ClU0NInOT8a68TqcSTC-JiR-svFpaoe/view?usp=drive_link`.
  - `Phone Number`: Omitted from public DOM in strict accordance with Brief §6 & §9.

## Decision 3: Fonts & Self-Hosting
- **Decision**: Use `@fontsource/geist-sans` for display & body (500 for display with `-0.04em` tracking, 400 for body), `@fontsource/geist-mono` for metrics & mono labels (`0.14em` tracking, `tabular-nums`), and `@fontsource/instrument-serif` for italic accents.
- **Rationale**: Self-hosted fonts eliminate Google Fonts render-blocking, reduce layout shifts, and allow preloading of critical above-the-fold weights.

## Decision 4: 3D Scene Architecture & Performance Budget
- **Decision**: Single fixed `<Canvas>` element behind content (`pointer-events: none`). Procedural particle layouts (noise+sine, lattice, star-schema, ring) generated on-the-fly and stored as vertex attributes. Zero GLB / heavy 3D asset downloads.
- **Chunk Splitting**: The Three.js / R3F runtime is isolated into a separate lazy-loaded chunk (`three-scene`), imported via `React.lazy()` during `requestIdleCallback(timeout: 1500)`.
- **Resulting JS Budget**:
  - Initial JS bundle: **112.96 kB gzipped** (under the ≤120 kB budget).
  - 3D chunk: 223.13 kB gzipped (loaded asynchronously post-LCP).

## Decision 5: Scroll & Stage Orchestration
- **Decision**: Lenis smooth scroll synchronized directly to GSAP ScrollTrigger via `lenis.on('scroll', ScrollTrigger.update)`.
- **Stage Progression**: Plain mutable ref object `sceneState.targetStage` smoothly scrubs from `0.0` (Noise & Sine) to `1.0` (Bronze Lattice), `2.0` (Silver Star-Schema), and `3.0` (Gold Ring). Zero per-frame React state re-renders.

## Decision 6: Micro-interactions & Accessibility
- **Signature "Signal Lock" Reveal**: Digits and mono metrics scramble briefly before locking to final values upon viewport intersection.
- **Custom Cursor**: Fine pointers only (`pointer: fine`), disabled on touch devices and `prefers-reduced-motion`. Expands with a "VIEW" badge on project cards.
- **Command Palette**: Accessible with `Ctrl/Cmd + K`, keyboard-navigable (`↑`, `↓`, `Enter`, `Esc`), fully focus-trapped.
- **Certificate Modal**: Restyled with proper ARIA semantics (`role="dialog"`, `aria-modal="true"`), keyboard Esc dismissal, and focus trapping.
- **Removed Anti-patterns**: Completely eliminated `scroll-snap-type: y mandatory` and 150+ twinkling DOM divs from the legacy codebase.
