# Piyush Majhi — Software Engineer & Data Systems Portfolio
### Concept: *"Noise → Signal"*

A performance-first, high-craft developer portfolio built with **Vite 6, React 18, TypeScript, Tailwind CSS v4, Three.js, GSAP ScrollTrigger, and Lenis**.

---

## 🚀 Concept & Architecture

The whole site represents one continuous scroll journey through a signal processing & data engineering pipeline:

| Stage | Section | 3D State | Meaning |
|---|---|---|---|
| **0** | **Hero** | Noisy particle cloud with clean sky-blue sine wave threading through it | Noise |
| **1** | **About + Skills** | Crossing the **Bronze** glass plane into a structured lattice | Foundations |
| **2** | **Work + Experience** | Crossing the **Silver** plane into a Star-Schema constellation (hub + spokes) | Build |
| **3** | **Achievements + Contact** | Crossing the **Gold** plane into a warm, calm luminous ring | Ship |

---

## 📁 Project Structure

```
d:/portfolioSDE/
├── src/
│   ├── components/            # Isolated, accessible UI components
│   │   ├── AboutSkills.tsx    # Bio, Education & 3-layer architecture stack
│   │   ├── AchievementsCertificates.tsx # Honors & accessible cert modal
│   │   ├── CommandPalette.tsx # Terminal-styled quick launcher (Cmd/Ctrl + K)
│   │   ├── Contact.tsx        # Direct reachout, live IST clock & footer
│   │   ├── Cursor.tsx         # Interactive fine-pointer tracking follower
│   │   ├── Experience.tsx     # Codtech internship instrument-panel metric grid
│   │   ├── Hero.tsx           # Instant FCP hero with LCP H1 & proof strip
│   │   ├── Nav.tsx            # Floating glass nav & scroll progress rail
│   │   └── Work.tsx           # Sticky-stacked cards & bespoke SVG diagrams
│   ├── data/                  # Typed content files
│   │   ├── achievements.ts    # Hackathons, sports & competitive programming
│   │   ├── certificates.ts    # Verified credential URLs and metadata
│   │   ├── experience.ts      # Professional roles and quantified metrics
│   │   ├── profile.ts         # Profile details, bio & verified links
│   │   ├── projects.ts        # PrepMind, EDW, Paryatak Suraksha details
│   │   └── skills.ts          # Foundations, Build, and Ship skill layers
│   ├── lib/                   # Utility helpers
│   │   ├── scroll.ts          # Lenis smooth scroll synced with GSAP
│   │   └── signalLock.tsx     # Character-scramble reveal micro-detail
│   ├── scene/                 # 3D WebGL runtime
│   │   ├── layouts.ts         # Procedural layout generator (noise, lattice, star-schema, ring)
│   │   ├── quality.ts         # Dynamic device tiering (high / medium / low / none)
│   │   ├── shaders.ts         # Custom GLSL particle & glass plane shaders
│   │   ├── SignalScene.tsx    # Single persistent WebGL Canvas
│   │   └── state.ts           # Plain mutable ref state (zero per-frame React re-renders)
│   ├── styles/
│   │   └── tokens.css         # Design system tokens (--bg-0, --signal, etc.)
│   ├── App.tsx                # App root orchestrating scroll & stage scrubs
│   ├── index.css              # Tailwind v4 import & custom font declarations
│   └── main.tsx               # React DOM entry point
├── public/                    # Static assets
├── DECISIONS.md               # Technical & design decision log
├── index.html                 # Semantic HTML entry with preload tags
├── package.json               # Lightweight, pruned dependency manifest
├── tsconfig.json              # Strict TypeScript configuration
└── vite.config.ts             # Vite bundler config with 3D code-splitting
```

---

## ⚡ Performance Budget & Optimization

- **Initial JS Bundle**: **113.36 kB gzipped** (well within the **≤ 120 kB** budget).
- **Post-LCP 3D Chunk**: Isolated into `three-scene.js` and lazily initialized during `requestIdleCallback(timeout: 1500)`.
- **Zero Per-Frame React State**: Frame animations read directly from mutable refs.
- **Accessibility**: Skip links, ARIA dialogs with focus trapping, and graceful `prefers-reduced-motion` fallbacks.

---

## 🛠️ Development & Build Commands

```bash
# Install dependencies
npm install

# Start local development server with HMR
npm run dev

# Build production bundle with type checking
npm run build

# Preview production build locally
npm run preview
```
