# @riff7 — Personal Portfolio

A restrained, dark/light mode bento-grid layout study built with semantic HTML5 and utility-first Tailwind CSS classes driven by Vite. This project serves as an honest, real-time public record of my front-end development learning journey after high school.

## 🎨 Color Palette

This project relies on a deeply muted, high-contrast monochrome system that handles light/dark switches smoothly using Tailwind's `class` mechanism:

### Dark Mode (Default)
- ⬛ **Background:** `#0b0b0b` — Deep true-dark canvas level.
- 📦 **Card Layer:** `#121212` — Primary container background.
- 📂 **Inner Layer:** `#181818` / `#080808` — Subtle offset blocks and code terminal depth.
- ⚪ **Text Main:** `#ffffff` — Crisp contrast for headers and primary data.
- 🩶 **Text Muted:** `#8e8e8e` — Soft grey for body text and readable descriptions.
- 🖤 **Border / Trim:** `#222222` / `#555555` — Structural lines keeping elements aligned without distraction.

### Light Mode
- ⬜ **Background:** `#f9f9f9` — Soft off-white studio level.
- 📦 **Card Layer:** `#ffffff` — Pure white container background.
- 📂 **Inner Layer:** `#f1f1f1` — Light grey framing accents.
- ⚫ **Text Main:** `#121212` — Clean dark charcoal readability layout.
- 🩶 **Text Muted:** *(add hex token, e.g. `#666666`)*
- 🖤 **Border / Trim:** *(add hex token, e.g. `#e5e5e5`)*

## 🛠️ The Stack & Tools

### Core Development
- **HTML5:** Semantic structure, accessible layout sections.
- **CSS3:** Strict alignment, flexbox components, and 2-column explicit grid architectures.
- **JavaScript (ES6+):** Restrained UI interaction logic and state structure.

### Frameworks & Libraries
- **React.js:** Single-direction component design and lifecycle structures.
- **Tailwind CSS:** Fast utility-first UI building and spacing tests.

### Environment & Tools
- **Git, GitHub & GitHub Actions:** Version control, safe branch tracking, remote staging, and automated deploys (`.github/workflows/deploy.yml`).
- **Claude / VS Code:** Daily code writing environment.

## 📐 Project Structure

```text
├── .github/
│   └── workflows/
│       └── deploy.yml           # CI/CD deployment workflow
├── public/
│   └── favicon.svg              # Public favicon asset
├── src/
│   ├── assets/                  # Media storage
│   │   ├── portrait.jpg         # Portrait file
│   │   └── portrait-light.jpg   # Portrait file for light theme
│   ├── components/              # Modular layout system
│   │   ├── App.jsx              # Interface loop and state manager
│   │   ├── Header.jsx           # Navigation and dark/light switcher button
│   │   ├── HeroGrid.jsx         # Personal intro bento blocks
│   │   ├── Main.jsx             # React initialization mount anchor
│   │   └── ProjectsAndAbout.jsx # Selected work feed, tool stack metrics & footer
│   ├── styles/
│   │   └── style.css            # Tailwind injection layers
│   └── utils/
│       ├── helpers.js           # Email helper utilities
│       └── useTheme.js          # Light/dark theme hook
├── .gitignore                   # Ignored files and build artifacts
├── index.html                   # Core entry point linking to src/components/Main.jsx
├── package.json                 # Application version and dependencies
├── package-lock.json            # Locked node dependency state
├── postcss.config.js            # PostCSS automation compiler settings
├── README.md                    # Updated technical metadata
├── tailwind.config.js           # Design engine configuration maps
└── vite.config.js               # Active React plugin build configurations
