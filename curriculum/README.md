# Quantum Computing Curriculum: 11-Chapter Learning Path

The complete learning content for mastering quantum computing—from foundational mathematics through advanced system design and industry applications. This directory contains **11 progressive chapters** (0–10) plus **appendices**, each with learning objectives, detailed theory, hands-on exercises, and assessments.

## 📋 What Is This Directory?

The `curriculum/` folder is the **core learning content** of the entire project. It contains:
- **11 sequential chapters** (0–10) with interconnected topics
- **Detailed explanations** of quantum concepts with intuition and mathematics
- **Hands-on exercises** at basic, intermediate, and advanced levels
- **Practical guidance** on tools, platforms, and real-world applications
- **Task tracking** via JSON metadata for progress monitoring
- **Navigation index** (`NAVIGATION.md`) for quick chapter lookup

Each chapter is independently browsable but designed to build progressively toward senior architect-level competence.

---

## 📚 Chapter Overview

### **Chapter 0: Prerequisites** (70% complete)
Essential mathematical and computational foundations:
- **0.1 Mathematics**: Linear algebra, complex numbers, probability, calculus, Fourier analysis
- **0.2 Computer Science & Physics**: Algorithms, complexity (P/NP/BQP), classical physics
- **0.3 Environment Setup**: Python, conda, Jupyter, Qiskit installation

**Why it matters**: Provides the mathematical vocabulary and tools needed for quantum concepts.

### **Chapter 1: Introduction to Quantum Computing** (100% complete)
Core quantum concepts and foundational principles:
- **1.1 What is Quantum Computing?**: Classical vs quantum, advantages, applications
- **1.2 Quantum Mechanics Concepts**: Superposition, entanglement, measurement
- **1.3 History & Evolution**: Key milestones and current landscape

**Outcome**: Understand quantum advantage and when to apply it.

### **Chapter 2: Quantum Information and Qubits** (100% complete)
Quantum bits and state representation:
- **2.1 Qubits**: Mathematical representation, Dirac notation, Bloch sphere
- **2.2 Multi-Qubit Systems**: Tensor products, entangled states (Bell, GHZ)
- **2.3 Measurement Revisited**: Projection postulate, observables, expectation values

**Outcome**: Manipulate and visualize quantum states mathematically.

### **Chapter 3: Quantum Gates and Circuits** (100% complete)
Quantum operations and circuit design:
- **3.1 Single-Qubit Gates**: Pauli (X, Y, Z), Hadamard, Phase, Rotation gates
- **3.2 Multi-Qubit Gates**: CNOT, CZ, Toffoli, SWAP for entanglement
- **3.3 Universality**: What makes a gate set universal
- **3.4 Circuit Construction**: Building and representing quantum circuits

**Outcome**: Design basic quantum circuits and understand gate composition.

### **Chapter 4: Quantum Algorithms** (100% complete)
Key algorithms demonstrating quantum advantage:
- **4.1 Foundational**: Deutsch-Jozsa, Simon's, Grover's, Shor's factoring
- **4.2 Simulation**: Simulating molecular and material properties
- **4.3 Machine Learning**: VQE (variational), QAOA (optimization), neural networks
- **4.4 Primitives**: Quantum Fourier Transform (QFT), Phase Estimation (QPE)

**Outcome**: Implement canonical quantum algorithms and understand speedups.

### **Chapter 5: Quantum Hardware and Technologies** (100% complete)
Physical quantum systems and platforms:
- **5.1 Qubit Modalities**: Superconducting, trapped ions, photonic, topological, neutral atoms
- **5.2 Processor Characteristics**: Connectivity, coherence, gate fidelity, quantum volume
- **5.3 Cloud Platforms**: IBM Quantum, AWS Braket, Azure Quantum, Google Quantum AI

**Outcome**: Choose appropriate hardware for your application.

### **Chapter 6: Error Correction and Fault Tolerance** (100% complete)
Noise, decoherence, and mitigation:
- **6.1 Error Sources**: Decoherence, gate errors, measurement errors
- **6.2 QEC Principles**: Redundancy, stabilizer codes, Shor/surface codes
- **6.3 Fault Tolerance**: Threshold theorem, logical qubits, NISQ mitigation (ZNE, PEC)

**Outcome**: Design error-resistant quantum systems and mitigate noise on real hardware.

### **Chapter 7: Quantum Programming and Development** (100% complete)
Software tools and optimization:
- **7.1 Languages & SDKs**: Qiskit, Cirq, PennyLane, Q#, OpenQASM
- **7.2 Qiskit Runtime**: Sampler primitive, Estimator primitive, session management
- **7.3 Optimization**: Transpilation, pass managers, layout/routing, pulse control
- **7.4 Hybrid Workflows**: Classical-quantum integration, iterative optimization

**Outcome**: Write production-quality quantum programs on real hardware.

### **Chapter 8: Advanced Quantum Computing Concepts** (100% scaffolded, 30% detailed)
Senior architect topics:
- **8.1 Quantum Compilers**: Advanced transpilation, hardware-aware compilation
- **8.2 High-Performance Simulation**: Classical simulators, distributed QC, fault-tolerant emulation
- **8.3 Cryptography**: QKD protocols, post-quantum cryptography (PQC)
- **8.4 Quantum Networking**: Quantum internet, repeaters, entanglement distribution
- **8.5 System Architecture**: Scalability, error mitigation vs correction, full-stack design

**Outcome**: Design complete quantum computing systems.

### **Chapter 9: Industry Applications** (15% complete)
Real-world quantum solutions:
- **9.1 Problem Formulation**: Identifying quantum-advantaged problems
- **9.2 End-to-End Architecture**: Finance, chemistry/pharma, logistics applications
- **9.3 Resource Estimation**: Qubit/gate requirements, ROI analysis

**Outcome**: Architect quantum solutions for business problems.

### **Chapter 10: Community and Continuous Learning** (10% complete)
Staying current in quantum:
- **10.1 Learning Resources**: Journals, preprints (arXiv), conferences, workshops
- **10.2 Contributing**: Open-source contributions, community engagement

**Outcome**: Navigate the rapidly evolving quantum landscape.

### **Chapter 11: Appendices** (100% complete)
Reference materials and capstones:
- **A: Mathematical Toolkit** — Linear algebra identities, tensor products, common results
- **B: Glossary** — 100+ quantum computing terms and definitions
- **C: Notation & Conventions** — Dirac notation, matrix conventions, basis choices
- **D: Capstone Projects** — 6 projects (Bell state → industry application)
- **E: Further Reading** — Textbooks, lecture series, landmark papers

**Outcome**: Reference and capstone resource for all learners.

---

## 🔗 How This Fits in the Project

The curriculum content is accessed through **three interfaces**:

1. **Web Navigator** (`../index/`) — Browse chapters via PHP web interface
   - Recommended for beginners and self-learners
   - Fast navigation, cross-linked content
   - Integrated exercise links

2. **Direct File Access** — Open markdown files in your editor
   - Recommended for contributors and offline use
   - Full control, no dependencies
   - Version-control friendly

3. **Interactive Exercises** (`../webapps/interactive-exercises/`) — Hands-on learning
   - Visualizations, simulations, quizzes
   - Aligned with chapter topics
   - Immediate feedback

**Related directories:**
- **`../index/`** — Web interface for browsing this curriculum
- **`../webapps/`** — Interactive exercises referenced in chapters
- **`../docs/`** — Project planning and documentation
- **`../.tasks-project-state/`** — Task tracking for chapters

---

## 📖 How to Use This Curriculum

### For Self-Learners
1. Check your background:
   - **No quantum background?** → Start with Chapter 0
   - **Physics degree?** → Skim Chapter 0, start with Chapter 1
   - **Already know quantum?** → Jump to Chapter 4 or 7

2. Follow chapters sequentially
3. Complete exercises at your level (basic → intermediate → advanced)
4. Use appendices for math references and glossary
5. Work on capstone projects to consolidate skills

### For Instructors
- Each chapter includes learning objectives and suggested media
- Exercises are adaptable to your audience
- Use capstone rubrics (Appendix D) for grading
- Track student progress with optional task files

### For Contributors
- Check `../docs/EXECUTION_PLAN_MASTER_CHECKLIST.md` for pending work
- Chapters 8–10 need expanded content
- Jupyter notebooks are planned for Chapters 1–4
- Submit PRs with task metadata updates

---

## 🗺️ Navigation

- **Master Outline**: `../INDEX.md` (11-chapter overview with prerequisites)
- **Chapter Index**: `NAVIGATION.md` (Quick reference for all chapters)
- **Quality Standards**: `../docs/reference/CONTENT_QUALITY_CHECKLIST.md`
- **Task Tracking**: `../.tasks-project-state/curriculum/` (Per-chapter JSON files)

---

## 📊 Project Status (Nov 13, 2025)

| Chapter | Content | Status | Exercises | Notebooks |
|---------|---------|--------|-----------|----------|
| 0 | Prerequisites | 70% | ⏳ | ⏳ |
| 1–4 | Foundational | ✅ 100% | ⏳ Testing | 📅 Dec 1 |
| 5–7 | Core Algorithms | ✅ 100% | ⏳ Testing | 📅 Dec 1 |
| 8 | Advanced | 30% | ⏳ | 📅 Jan 1 |
| 9–10 | Applications | 15% | ⏳ | 📅 Jan 15 |
| 11 | Appendices | ✅ 100% | ✅ | N/A |
| **Overall** | | **35%** | **20%** | **0%** |

**Next Milestones**:
- Phase 1 (Nov–Dec): Test interactive exercises
- Phase 2 (Dec): Complete Jupyter notebooks for Chapters 1–4
- Phase 3 (Jan): Expand Chapters 8–10, add solution guides

---

## 🚀 Getting Started Now

### Option 1: Web Navigator
```bash
cd d:\teach\QUANTUM
php -S localhost:8000 -t index
# Then open: http://localhost:8000/index.php
```

### Option 2: Read Locally
1. Open `../INDEX.md` for master outline
2. Navigate to chapters in this folder
3. Read `README.md` in each chapter for structure

### Option 3: Try Interactive Exercises
```bash
cd d:\teach\QUANTUM\webapps
php -S localhost:8000
# Then open: http://localhost:8000/interactive-exercises/
```

---

## 📚 Current Progress (Nov 13, 2025)
- Chapters 0–9 feature full content, exercises, and practitioner guidance.
- Chapter 10 is in progress; section outlines exist and detailed authoring is scheduled next.
- Appendices A–E provide mathematical references, glossaries, notation, capstone guides, and further reading.

## ❓ Questions?

- **Which chapter should I read?** → See the chapter overview above
- **How long will this take?** → 100–200 hours for beginner → architect
- **Can I contribute?** → Yes! Check `../docs/EXECUTION_PLAN_MASTER_CHECKLIST.md`
- **Where are solutions?** → Coming by Dec 20, 2025
