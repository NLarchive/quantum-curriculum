# Interactive Exercises & Educational Tools

The `webapps/` directory contains **hands-on learning tools** for the quantum computing curriculum—interactive visualizations, simulators, quizzes, and educational exercises organized by curriculum chapter. Part of the three-part interface: **curriculum content** → **interactive exercises** → **web navigator**.

## 📋 What Is This Directory?

The `webapps/` folder provides **interactive, visual learning experiences** that complement the curriculum content:
- **Visualizations** — Bloch sphere, quantum states, gate operations
- **Simulators** — Run quantum circuits, measure states, explore algorithms
- **Quizzes** — Self-assess understanding with instant feedback
- **Exercises** — Hands-on problems aligned with each curriculum chapter
- **API Integration** — Automatic exercise discovery and cataloging

Designed for learners who benefit from interactive, visual explanations beyond reading text.

---

## 🚀 Quick Start

### Option 1: Double-click to start (Windows)
1. Double-click `start-local-server.bat`
2. Your browser automatically opens to the navigator
3. Browse exercises by subject or curriculum chapter

### Option 2: Manual setup
1. Open a terminal in the `webapps` folder
2. Run: `php -S localhost:8000 -t .`
3. Open: `http://localhost:8000/index.php`

### Option 3: From project root
1. Open terminal in `d:\teach\QUANTUM`
2. Run: `php -S localhost:8000 -t webapps`
3. Open: `http://localhost:8000/`

## 🔗 How This Fits in the Project

The webapps are one of **three main interfaces** for the curriculum:

1. **`../curriculum/`** — Content: 11 chapters with detailed theory and exercises
2. **`webapps/`** (This directory) — Interaction: Visualizations, simulators, quizzes
3. **`../index/`** — Navigation: Web interface for browsing and discovering content

**Typical learning flow:**
- Read curriculum chapter → Try interactive exercise → Assess with quiz

**Related directories:**
- **`../curriculum/`** — Content referenced by exercises
- **`../index/`** — Web navigator with links to exercises
- **`../docs/`** — Project documentation

---

## 📁 Directory Structure

### Root Files
- **`index.php`** — Main exercise navigator (server-side)
- **`index.html`** — Client-side exercise browser (alternate)
- **`test-setup.php`** — PHP environment diagnostics
- **`generate-apps-json.php`** — Generate offline exercise cache
- **`start-local-server.bat`** — Windows quick-start script
- **`apps.json`** — Cached exercise metadata

### Directories

#### `interactive-exercises/` — Interactive Learning Tools
Full-featured quantum computing exercises with visualizations, quizzes, and simulators:

- **`00-prerequisites/`** — Math & physics fundamentals
  - `01-mathematics/` — Linear algebra, complex numbers, probability
  - `02-computer-science-physics/` — Classical physics, algorithms, complexity

- **`01-introduction/`** — Quantum computing basics
  - Classical vs Quantum Computing
  - Superposition simulator
  - Foundational quantum mechanics
  - History of quantum computing

- **`02-quantum-information/`** — Qubits and quantum states
  - Qubit basics and Bloch sphere
  - Multi-qubit systems
  - Measurement and collapse

- **`03-quantum-gates-circuits/`** — Gate construction & simulation
  - Single-qubit gates (Pauli, Hadamard, Phase, Rotation)
  - Multi-qubit gates (CNOT, CZ, Toffoli, SWAP)
  - Quantum circuit builder
  - Interactive gate visualizer

- **`shared/`** — Shared resources & utilities
  - `styles/common.css` — Unified CSS framework
  - `js/quantum-state.js` — Quantum state calculations
  - `js/visualization-utils.js` — UI generation
  - `js/quiz-interaction.js` — Quiz engine
  - `js/animation-controller.js` — Smooth animations
  - `js/measurement-simulator.js` — Quantum experiments

- **`docs/`** — Developer documentation
  - Architecture & design patterns
  - Component guidelines
  - Module documentation

- **`index.php`** — Exercise discovery & listing
- **`README.md`** — Comprehensive exercise guide

#### `api/` — API Endpoints
- **`scan-apps.php`** — Dynamic exercise discovery
- **`api-exercises.php`** — Exercise metadata API

#### `webpage/` — Static web interface
- Alternative HTML-based navigator
- Markdown rendering utilities
- Content delivery API

## How It Works

### Exercise Discovery
The system dynamically scans the `interactive-exercises` directory and extracts:
- **Title** — From `<title>` tag or `<h1>` fallback
- **Description** — From `<meta name="description">` tag or `<p>` fallback
- **Metadata** — Category, difficulty level, prerequisites
- **Organization** — Hierarchical by curriculum chapter

### Content Delivery
1. **Static Generation** (Offline mode)
   - Run `generate-apps-json.php` to create `apps.json`
   - Exercises work without PHP server
   - Fast loading, no network calls

2. **Dynamic Scanning** (Online mode)
   - PHP server calls `api/scan-apps.php`
   - Real-time exercise discovery
   - Automatic catalog updates
   - Metadata caching for performance

### Exercise Structure
Each exercise includes:
- **Interactive components** — Sliders, buttons, visualizations
- **Visual feedback** — Real-time state updates, animations
- **Educational guidance** — Explanations, hints, "why does this matter?"
- **Quizzes** — Self-assessment with instant feedback
- **Progressive complexity** — Basic → Intermediate → Advanced
- **Responsive design** — Works on desktop, tablet, mobile

## Key Features

### 🎓 Educational
- **Multi-modal learning**: Visual, logical, kinesthetic, verbal approaches
- **Immediate feedback**: Interactive quizzes with explanations
- **Progressive difficulty**: Scaffolded from basics to advanced
- **Real-world context**: Industry applications and use cases

### 🖥️ Technical
- **Zero-dependency exercises**: HTML, CSS, JavaScript only
- **Shared utilities**: Reusable quantum simulation modules
- **Mobile-optimized**: Touch-friendly, responsive design
- **Accessible**: WCAG 2.1 AA compliant, keyboard navigation

### 🔧 Developer-Friendly
- **Modular architecture**: Clean separation of concerns
- **Template system**: Easy to create new exercises
- **Well-documented**: JSDoc comments, architecture guides
- **Standardized components**: Reusable CSS classes and JS functions

### 📱 Responsive & Accessible
- **Mobile-first design** — Optimized for all screen sizes
- **Touch targets** — 44px × 44px minimum
- **Keyboard navigation** — Full keyboard control
- **Screen reader support** — ARIA labels and semantic HTML
- **Color contrast** — WCAG AA compliant

## Troubleshooting

### "Local file detected" message
- You opened `index.html` via `file://` protocol
- Either run a PHP server, or generate local cache:
  - Run: `php generate-apps-json.php`
  - Refresh `index.html`

### "Invalid JSON" errors
- PHP server not running when accessing API
- Check that PHP is installed and in PATH
- Run `test-setup.php` to diagnose

### No exercises found
- HTML files may not have proper metadata
- Check that `interactive-exercises` directory exists
- Run `generate-apps-json.php` to see what it finds

## JavaScript File Organization

**Updated: November 13, 2025** - All JavaScript files have been organized and cleaned.

### 📄 Documentation Files
- **`interactive-exercises/JAVASCRIPT_ORGANIZATION.md`** — Complete reference guide
- **`interactive-exercises/CLEANUP_SUMMARY.md`** — Recent cleanup summary
- **`interactive-exercises/cleanup-duplicates.ps1`** — Duplicate file removal script

### 🎯 File Naming Standards

Each exercise follows a consistent structure:

| File Type | Pattern | Purpose | Example |
|-----------|---------|---------|---------|
| **Entry Point** | `main.js` | Initializes components | `main.js` |
| **Controller** | `{feature}-controller.js` | State & logic | `superposition-controller.js` |
| **Game** | `{topic}-game.js` | Game mechanics | `mechanics-game.js` |
| **Quiz** | `{topic}-quiz.js` | Quiz functionality | `history-quiz.js` |
| **Visualizer** | `{component}-visualizer.js` | Rendering | `argand-visualizer.js` |
| **Calculator** | `{function}-calculator.js` | Computations | `eigenvalue-calculator.js` |
| **Matcher** | `{feature}-matcher.js` | Matching games | `application-matcher.js` |
| **Selector** | `{feature}-selector.js` | UI selection | `basis-selector.js` |
| **Builder** | `{feature}-builder.js` | Construction | `circuit-builder.js` |

### 📦 Modular Structure (Classical Physics Pattern)
For game-based exercises:
- `modules/state.js` — Game state management
- `modules/target.js` — Target/scenario generation  
- `modules/scoring.js` — Scoring and evaluation
- `modules/ui.js` — UI rendering and updates

### ✅ Cleanup Status
- **6 duplicate files identified** and ready for removal
- **All modules have games/quizzes** as appropriate
- **Consistent naming** across all exercises
- **Complete documentation** available

### 🧹 Running the Cleanup
To remove duplicate legacy files:
```powershell
cd webapps\interactive-exercises
.\cleanup-duplicates.ps1
```

See `JAVASCRIPT_ORGANIZATION.md` for complete details.

---

## Development

To add new exercises:
1. Create HTML file in appropriate subdirectory under `interactive-exercises`
2. Include `<title>` and `<meta name="description">` tags
3. Follow naming conventions from `JAVASCRIPT_ORGANIZATION.md`
4. Create `main.js` as entry point
5. Use component files for specific functionality
6. The index will automatically discover it

## Requirements

- PHP 7.0+ for server-side scanning
- Modern web browser
- For local development: PHP CLI in system PATH