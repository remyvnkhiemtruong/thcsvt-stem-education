# VVK STEM Portal

Offline-first bilingual (**Vietnamese & English**) interactive STEM and Mathematics simulation portal featuring **120 PhET HTML5 simulations**, curated and packaged for **Vo Van Kiet High School**.

- **Repository:** https://github.com/remyvnkhiemtruong/vvk-stem-portal
- **Live Site:** https://remyvnkhiemtruong.github.io/vvk-stem-portal/
- **Tech Stack:** HTML5, CSS3, Vanilla JavaScript, PWA (Service Worker), Node.js (local server & integrity checker)
- **Author:** Truong Minh Khiem (`RemyVN`) · Vo Van Kiet High School

---

## Features

- **100% Offline & Zero Tracking:** Runs directly from a local hard drive, USB flash drive (~1.08 GB), or classroom LAN with tracking disabled (`?yotta=false`).
- **Bilingual Vietnamese / English:** Each simulation bundles independent Vietnamese (`index_vi.html`) and English (`index_en.html`) builds with instant language switching in both the portal and pop-up player.
- **Smart Relevance Search:** Tokenized, accent-insensitive search across Vietnamese titles, English titles, and scientific concepts ranked by relevance.
- **Subject & Grade Filtering:**
  - **Physics (52):** Mechanics, Waves & Sound, Electricity & Magnetism, Optics, Thermodynamics & Quantum.
  - **Mathematics (39):** Arithmetic, Fractions, Algebra, Graphing, Trigonometry, Probability & Statistics.
  - **Chemistry (21):** Atomic Structure, Molecules, Solutions, Acids & Bases, States of Matter.
  - **Biology (4):** Gene Expression, Cell Membrane, Natural Selection, Neurons.
  - **Earth & Space (4):** Orbits, Greenhouse Effect, Kepler's Laws, Solar System.
  - **Grade Levels:** Primary (1–5), Lower Secondary (6–9), Upper Secondary (10–12), University.
- **Classroom & Projector Mode:** Fullscreen player, screenshot capture, and 3 visual themes (**Light**, **Dark**, **Projector High Contrast**).
- **Personalization, Accessibility & PWA:** Bookmarks, Recently Played history, full keyboard navigation with focus traps, `prefers-reduced-motion`, and installable PWA (`manifest.json` + `sw.js`).

---

## Directory Structure

```text
vvk-stem-portal/
├── index.html                  # Main VVK STEM Portal interface
├── manifest.json               # PWA manifest
├── sw.js                       # Offline caching Service Worker
├── assets/
│   ├── css/styles.css          # Responsive themes (light/dark/projector) & a11y styles
│   ├── js/sims-data.js         # Catalog metadata & bilingual keywords for 120 simulations
│   ├── js/app.js               # Search ranking, filtering, modal player & bookmarks
│   └── img/LogoVVK.png         # Optimized school logo (< 110 KB)
├── scripts/
│   ├── check-catalog.js        # Automated catalog & file integrity verification
│   └── serve.js                # Zero-dependency static HTTP server for LAN classrooms
├── <simulation-id>/            # 120 self-contained HTML5 simulation folders (index_vi.html & index_en.html)
├── LICENSE                     # Dual license (MIT + PhET CC BY 4.0)
└── NOTICE                      # Attribution & PhET modification notices
```

---

## Getting Started

### Option 1 — Open Directly (Offline / USB)
Open `index.html` directly in any modern browser (Chrome, Edge, Firefox, Safari).

### Option 2 — Serve Over Classroom LAN
```bash
git clone https://github.com/remyvnkhiemtruong/vvk-stem-portal.git
cd vvk-stem-portal
npm start
# or: node scripts/serve.js
```
Open `http://localhost:3000` (or the teacher's LAN IP, e.g. `http://192.168.1.x:3000`).

---

## Verification

```bash
npm run check
# or: node scripts/check-catalog.js
```

Verifies all 120 simulation IDs, presence of `index_vi.html` and `index_en.html`, zero orphaned directories, and absence of stray tracker files (`gtm.js`).

---

## Attribution & License

- **PhET Interactive Simulations:** Copyright © University of Colorado Boulder (https://phet.colorado.edu), licensed under **CC BY 4.0**.
- **Portal UI & Engine:** Licensed under the **MIT License**. See [LICENSE](LICENSE) and [NOTICE](NOTICE) for full details.
