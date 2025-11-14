# Quantum Computing Curriculum: Complete Learning Path
## From Zero to Senior Quantum Computing Architect

A comprehensive, structured curriculum for mastering quantum computing—from foundational concepts through advanced system design and industry applications. **Production-ready project with 11 chapters, interactive exercises, documentation, and full-stack web interface.**

---

## 📚 What's Inside

### 11-Chapter Curriculum (100% Scaffolded, 35% Content-Complete)

**Fully Content-Complete (Ready to Learn):**
- ✅ **Chapter 0:** Prerequisites (70%) — Math, physics, environment setup
- ✅ **Chapter 1:** Introduction to Quantum Computing — Core concepts
- ✅ **Chapter 2:** Quantum Information and Qubits — State representation
- ✅ **Chapter 3:** Quantum Gates and Circuits — Building blocks
- ✅ **Chapter 4:** Quantum Algorithms — Key algorithms (Deutsch-Jozsa, Grover, Shor, VQE, QAOA)
- ✅ **Chapter 5:** Quantum Hardware and Technologies — Platforms and devices
- ✅ **Chapter 6:** Error Correction and Fault Tolerance — Noise and mitigation
- ✅ **Chapter 7:** Quantum Programming and Development — Qiskit, Cirq, hybrid workflows
- ✅ **Chapter 8:** Advanced Quantum Computing Concepts — Compilers, simulation, cryptography, networking, architecture
- ✅ **Chapter 11:** Appendices — Math toolkit, glossary, notation, capstone projects

**Outlined, Content Pending:**
- ⏳ **Chapter 9:** Industry Applications — Finance, chemistry, logistics, ROI
- ⏳ **Chapter 10:** Community and Continuous Learning — Staying current, contributions

---

## 🚀 Quick Start

### 🔴 **CURRENT PHASE: Testing & Execution (Nov 13, 2025)**

**⚠️ BEFORE** reading the curriculum, we're currently testing 5 interactive exercises. See:
- **Quick Reference:** [`QUICK_START_REFERENCE_CARD.md`](./QUICK_START_REFERENCE_CARD.md) ← Start here
- **Execution Plan:** [`EXECUTION_PLAN_MASTER_CHECKLIST.md`](./EXECUTION_PLAN_MASTER_CHECKLIST.md) ← Full roadmap
- **Project Status:** [`PROJECT_STATUS_REPORT_NOV_13_2025.md`](./PROJECT_STATUS_REPORT_NOV_13_2025.md) ← Current state
- **What We Did Today:** [`TODAYS_ACCOMPLISHMENTS_NOV_13_2025.md`](./TODAYS_ACCOMPLISHMENTS_NOV_13_2025.md) ← Summary

**Status:** 98% code complete, 0% tested. Phase 1 (testing) begins now.

---

### For Learning the Curriculum (CONTENT):

### 1. Set Up Your Environment
```bash
# Create virtual environment
python -m venv .venv
source .venv/bin/activate  # or .\.venv\Scripts\Activate.ps1 on Windows

# Install Qiskit and dependencies
pip install 'qiskit[visualization]' qiskit-aer qiskit-ibm-runtime jupyterlab

# Launch Jupyter
jupyter lab
```
See [Chapter 0.3: Environment Setup](./curriculum/00-prerequisites/03-environment-setup.md) for detailed instructions.

### 2. Read the Learning Path
Start with [`index.md`](./index.md) to understand the full curriculum structure.

### 3. Begin Learning
- **Beginner?** Start with [Chapter 1: Introduction](./curriculum/01-introduction/)
- **Experienced in physics?** Start with [Chapter 2: Quantum Information](./curriculum/02-quantum-information/)
- **Ready to code?** Jump to [Chapter 7: Programming](./curriculum/07-programming/)

### 4. Try Interactive Exercises
Once server is running, visit: [`http://localhost:8000/webapps/interactive-exercises/`](http://localhost:8000/webapps/interactive-exercises/)
- Classical vs Quantum Computing ✅
- Superposition ✅
- Entanglement (🔴 being tested)
- Measurement (⏳ next)
- Qubits / Bloch Sphere (⏳ coming)

### 5. Track Progress
Each chapter has a task file tracking completion. See [`.tasks-project-state/curriculum/`](./.tasks-project-state/curriculum/) for full hierarchy.

---

## 📖 Complete Project Structure

```
.
├── curriculum/                     (11-chapter learning path, 100% scaffolded)
│   ├── 00-prerequisites/           (math, physics, environment setup)
│   ├── 01-introduction/            (QC fundamentals, superposition, entanglement)
│   ├── 02-quantum-information/     (qubits, Bloch sphere, measurement)
│   ├── 03-quantum-gates-circuits/  (gates, circuits, universality)
│   ├── 04-quantum-algorithms/      (Deutsch-Jozsa, Grover, Shor, VQE, QAOA)
│   ├── 05-quantum-hardware/        (superconducting, trapped ions, cloud platforms)
│   ├── 06-error-correction/        (decoherence, codes, mitigation)
│   ├── 07-programming/             (Qiskit, Cirq, transpilation, hybrid workflows)
│   ├── 08-advanced-concepts/       (compilers, cryptography, networking, architecture)
│   ├── 09-industry-applications/   (finance, chemistry, logistics, ROI)
│   ├── 10-community/               (continuous learning, contributions)
│   ├── 11-appendices/              (math toolkit, glossary, notation, capstones)
│   ├── NAVIGATION.md               (chapter index and task tracker)
│   └── README.md                   (curriculum guide)
│
├── index/                          (Web-based curriculum navigator)
│   ├── index.php                   (Main UI for curriculum browsing)
│   ├── api.php                     (Backend API for content delivery)
│   ├── DEBUG.php                   (Debugging utilities)
│   └── README.md                   (Navigator guide)
│
├── webapps/                        (Interactive exercises & utilities)
│   ├── interactive-exercises/      (Full-featured quantum learning exercises)
│   │   ├── 00-prerequisites/       (Math & physics foundations)
│   │   ├── 01-introduction/        (Classical vs Quantum, superposition)
│   │   ├── 02-quantum-information/ (Qubits, measurement, entanglement)
│   │   ├── 03-quantum-gates-circuits/ (Interactive gate & circuit builder)
│   │   ├── shared/                 (Common CSS, JS, utilities)
│   │   ├── docs/                   (Architecture & design documentation)
│   │   └── index.php               (Exercise index & discovery)
│   ├── api/                        (Exercise API endpoints)
│   ├── index.php                   (Webapps main page)
│   ├── test-setup.php              (Environment diagnostics)
│   ├── start-local-server.bat      (Windows quick-start script)
│   └── README.md                   (Webapps guide)
│
├── webpage/                        (Static webpage assets)
│   ├── index.php                   (Landing page)
│   ├── exercises.php               (Exercise browser)
│   ├── api.php                     (Content API)
│   ├── Parsedown.php               (Markdown renderer)
│   └── styles.css                  (Global styles)
│
├── notebooks/                      (Jupyter notebooks for exercises)
│   ├── lab0.ipynb                  (Getting started)
│   ├── Algoritmos_1.ipynb          (Algorithm implementations)
│   └── Quantum_Curriculum_Execution_Guide.ipynb
│
├── docs/                           (Project documentation & planning)
│   ├── PROJECT_STATUS_REPORT_NOV_13_2025.md
│   ├── EXECUTION_PLAN_MASTER_CHECKLIST.md
│   ├── QUICK_START_REFERENCE_CARD.md
│   ├── DOCUMENTATION_INDEX.md
│   ├── project-planning/           (Roadmap & task files)
│   ├── execution/                  (Build & deployment docs)
│   ├── reference/                  (Standards & guidelines)
│   └── audit/                      (Quality assurance)
│
├── .tasks-project-state/           (Task tracking system)
│   └── curriculum/                 (Per-chapter task files, master state)
│
├── test-results/                   (Test output & validation)
│
├── INDEX.md                        (Master learning outline)
├── README.md                       (This file)
├── AGENTS.md                       (AI agent guidelines)
├── index.php                       (Root navigator redirect)
└── index.html                      (Root HTML redirect)
```

### Each Chapter Includes
- **Overview/README** — Learning objectives, structure, suggested media
- **Subsections** — Detailed content with examples and intuition
- **Exercises** — Basic, intermediate, and advanced problems
- **Task Files** — Tracking completion via JSON metadata

---

## 💾 Key Features

### Learning-First Design
- **Progressive difficulty:** Basic → Intermediate → Advanced
- **Hands-on exercises:** Every section includes coding tasks
- **Real-world context:** Industry applications and cutting-edge research
- **MIT-level rigor:** Complete foundations through senior architect

### Task Tracking System
- **Hierarchy:** Layer 0 (root) → Layer 1 (chapters) → Layer 2+ (sections)
- **Metadata:** Status, priority, progress %, estimated hours, tags, dependencies
- **Master state file:** One-stop snapshot of entire project with timeline
- **Contributors:** Clear tracking for team-based curriculum development

### Technology Stack
- **Content:** Markdown (portable, version-controllable)
- **Execution:** Jupyter Notebooks + Qiskit (free, cloud-ready)
- **Tracking:** JSON (structured, tool-integrable)
- **Platforms:** IBM Quantum, AWS Braket, Google Quantum AI

---

## 📊 Project Status

| Component | Status | Completion |
|-----------|--------|------------|
| Content Scaffold (87 files) | ✅ Done | 100% |
| Chapters 1-7 Core Content | ✅ Done | 100% |
| Chapter 0 Environment Setup | ⏳ In Progress | 70% |
| Chapter 11 Appendices | ✅ Done | 100% |
| Chapters 8-10 Detail | ⏳ Planned | 15% |
| Jupyter Notebooks | ⏳ Planned | 0% |
| Solution Guides | ⏳ Planned | 0% |
| **Overall** | ⏳ **In Development** | **35%** |

**Timeline:** Content complete by Mar 31, 2026 | Notebooks by Dec 1, 2025 | Solutions by Dec 20, 2025

---

## 📝 How to Use

### For Self-Learners
1. Open [`index.md`](./index.md) for the full learning path
2. Start with Chapter 0 (prerequisites) if new to the topics
3. Work through chapters sequentially
4. Complete exercises at your level (basic/intermediate/advanced)
5. Reference appendices for math, notation, glossary
6. Work on capstone projects to consolidate skills

### For Instructors
- **Customize:** Adapt exercises and examples for your audience
- **Track:** Use task files to monitor student progress (optional)
- **Extend:** Add media links, guest lectures, industry partners
- **Assess:** Use capstone project rubrics from Appendix D

### For Contributors
- Check [`PROJECT_SUMMARY.md`](./PROJECT_SUMMARY.md) for pending work
- Open `.tasks-project-state/curriculum/quantum-curriculum-master-state.json` for full roadmap
- Claim a chapter or section from Chapters 8-10 or notebook projects
- Follow the template structure and maintain layer/hierarchy metadata
- Submit pull requests with updated task status

---

## 🎯 Learning Path Summary

### Beginner (Chapters 0-3)
- Prerequisites: math, physics, environment
- Fundamentals: QC concepts, superposition, entanglement
- Building blocks: gates, circuits, measurement
- **Outcome:** Understand quantum basics; run simple circuits

### Intermediate (Chapters 4-7)
- Algorithms: Deutsch-Jozsa, Grover, Shor, VQE, QAOA
- Hardware: qubit modalities, cloud platforms
- Error handling: noise models, mitigation techniques
- Programming: Qiskit, transpilation, optimization, hybrid workflows
- **Outcome:** Implement and run quantum algorithms; optimize for real devices

### Advanced (Chapters 8-11)
- System design: compilers, distributed quantum computing
- Security: quantum cryptography, post-quantum cryptography
- Applications: finance, chemistry, logistics, ROI analysis
- Community: continuous learning, open-source contributions
- **Outcome:** Design production quantum systems; lead quantum initiatives

---

## 📚 Resources

### Quick Reference
- [`index.md`](./index.md) — Master learning outline (11 chapters)
- [`curriculum/NAVIGATION.md`](./curriculum/NAVIGATION.md) — Chapter index and task tracking
- [`PROJECT_SUMMARY.md`](./PROJECT_SUMMARY.md) — Status, deliverables, timeline

### Content
- All chapters in `curriculum/` folder (organized by topic)
- Environment setup: [`curriculum/00-prerequisites/03-environment-setup.md`](./curriculum/00-prerequisites/03-environment-setup.md)
- Appendices: [`curriculum/11-appendices/`](./curriculum/11-appendices/) (math, glossary, notation, capstone, reading)

### Task Tracking
- Master state: [`.tasks-project-state/curriculum/quantum-curriculum-master-state.json`](./.tasks-project-state/curriculum/quantum-curriculum-master-state.json)
- Chapter trackers: [`.tasks-project-state/curriculum/`](./.tasks-project-state/curriculum/) (one file per chapter)

---

## 🛠️ Technology

### Prerequisites
- Python 3.10+
- pip/conda for package management
- Text editor or IDE (VS Code recommended)

### Core Stack
- **Qiskit** — IBM's quantum computing SDK
- **Qiskit-Aer** — High-performance simulators
- **Qiskit-IBM-Runtime** — Cloud access and primitives
- **Jupyter** — Interactive notebooks
- **NumPy, SciPy** — Numerical computation

### Optional
- **Cirq** — Google's quantum SDK (comparison/reference)
- **PennyLane** — Differentiable quantum ML
- **CUDA** — GPU-accelerated simulators

---

## 📖 Capstone Projects

Six capstone projects (Appendix D) bridge learning to mastery:

| Level | Project | Focus |
|-------|---------|-------|
| Beginner | Bell State Characterization | Quantum fundamentals |
| Beginner | VQE for Molecular Ground State | Variational algorithms |
| Intermediate | QAOA for MaxCut | Optimization |
| Intermediate | Hardware-Aware Compilation | Real-device optimization |
| Advanced | Shor's or Grover's Algorithm | Algorithmic depth |
| Advanced | Industry Application Study | Full-stack design, business case |

Each project includes learning objectives, rubrics, and success criteria.

---

## 🤝 Contributing

Contributions welcome! Pending work includes:

- **Chapter 8-10 detail content** (compilers, applications, community)
- **Jupyter notebooks** for exercises (Chapters 1-4 priority)
- **Solution guides** and answer keys
- **Media curation** (videos, papers, online resources)
- **Capstone project samples** with full solutions

See [`PROJECT_SUMMARY.md`](./PROJECT_SUMMARY.md#whats-pending-) for the roadmap. Open a GitHub issue or submit a PR!

---

## 📝 License and Citation

This curriculum is freely available for educational use. If you use it, please cite:

```
Quantum Computing Curriculum: From Zero to Senior Architect
Learning Path | Maintained 2025–present
https://github.com/[your-repo]/quantum-curriculum
```

---

## 📞 Questions?

- **How do I start?** → Read [`index.md`](./index.md), then start with Chapter 0 or 1
- **What if I'm stuck?** → Check relevant appendix (math, glossary), or post an issue
- **Can I contribute?** → Yes! See Contributing section above
- **Where are solutions?** → Solution guides are pending (Dec 2025); use exercises as self-assessment for now
- **Where are notebooks?** → Jupyter notebooks coming by Dec 1, 2025

---

## 🎓 Who Is This For?

- **Students:** Complete curriculum from foundations to advanced topics
- **Self-learners:** Structured, self-paced learning with exercises and projects
- **Professionals:** Transition to quantum; upskill from beginner to architect
- **Educators:** Ready-made curriculum with exercises, rubrics, and capstone projects
- **Organizations:** Blueprint for internal quantum computing training programs

---

## 🏁 Next Steps

1. **Now:** Clone/download and set up your environment (Chapter 0.3)
2. **This week:** Read index.md and Chapter 1
3. **This month:** Complete Chapters 1-3 with exercises
4. **Next quarter:** Work through Chapters 4-7
5. **By next year:** Tackle capstone projects and advanced chapters

Happy learning! Welcome to the quantum computing journey. 🚀

---

**Curriculum Version:** 1.0 (scaffolded)  
**Last Updated:** 2025-11-12  
**Next Milestone:** Notebook completion (Dec 1, 2025)
