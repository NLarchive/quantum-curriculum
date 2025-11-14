# Curriculum Navigation and Task Tracking Guide

## Quick Links

**Master Learning Path:**
- `../index.md` — Complete 11-chapter curriculum outline with all topics and subtopics

**Curriculum Content by Chapter:**
- [Chapter 0: Prerequisites](./00-prerequisites/) — Math, physics, environment setup (70% done)
- [Chapter 1: Introduction](./01-introduction/) — ✅ Fundamentals of quantum computing (100% done)
- [Chapter 2: Quantum Information](./02-quantum-information/) — ✅ Qubits and states (100% done)
- [Chapter 3: Gates and Circuits](./03-quantum-gates-circuits/) — ✅ Building quantum circuits (100% done)
- [Chapter 4: Quantum Algorithms](./04-quantum-algorithms/) — ✅ Key algorithms (100% done)
- [Chapter 5: Quantum Hardware](./05-quantum-hardware/) — ✅ Hardware platforms (100% done)
- [Chapter 6: Error Correction](./06-error-correction/) — ✅ Noise and mitigation (100% done)
- [Chapter 7: Programming](./07-programming/) — ✅ Qiskit and tools (100% done)
- [Chapter 8: Advanced Concepts](./08-advanced-concepts/) — Compilers, cryptography, architecture (30% planned)
- [Chapter 9: Industry Applications](./09-industry-applications/) — Business cases (30% planned)
- [Chapter 10: Community](./10-community/) — Continuous learning (25% planned)
- [Appendices](./11-appendices/) — ✅ References and capstone projects (100% done)

## Task Tracking

**Master State File:**
- `.tasks-project-state/curriculum/quantum-curriculum-master-state.json` — Overview of entire project with timeline, metrics, and roadmap

**Chapter-Level Task Trackers (Layer 1):**
Each chapter has a dedicated task file tracking all subsections and exercises.

| Chapter | Task File | Status | Completion |
|---------|-----------|--------|------------|
| 0 | N/A (see content) | In Progress | 70% |
| 1 | `01_introduction/intro_tasks.json` | Completed | 100% |
| 2 | `02_quantum_information/chapter2_tasks.json` | Completed | 100% |
| 3 | `03_quantum_gates_circuits/chapter3_tasks.json` | Completed | 100% |
| 4 | `04_quantum_algorithms/chapter4_tasks.json` | Completed | 100% |
| 5 | `05_quantum_hardware/chapter5_tasks.json` | Completed | 100% |
| 6 | `06_error_correction/chapter6_tasks.json` | Completed | 100% |
| 7 | `07_programming/chapter7_tasks.json` | Completed | 100% |
| 8 | `08_advanced/chapter8_tasks.json` | Planned | 0% |
| 9 | `09_industry/chapter9_tasks.json` | Planned | 0% |
| 10 | `10_community/chapter10_tasks.json` | Planned | 0% |
| 11 | `11_appendices/chapter11_tasks.json` | Completed | 100% |

**Section-Level Task Trackers (Layer 2, Example):**
- `01_introduction/01_what_is_qc_tasks.json` — Tracks Section 1.1 subtasks

**Root Curriculum Tracker (Layer 0):**
- `quantum-curriculum_root.json` — High-level project overview

## How to Use the Task System

### For Learners
1. Start with **Chapter 0** (prerequisites) and ensure your environment is set up
2. Work through **Chapters 1-7** sequentially (fully scaffolded)
3. Attempt exercises at basic, intermediate, and advanced levels
4. Reference appendices as needed
5. Plan capstone project from Appendix D

### For Instructors/Project Managers
1. Open `quantum-curriculum-master-state.json` for a full project snapshot
2. Check chapter-level task files (`chapter*_tasks.json`) for specific section progress
3. Update task statuses as content is created or reviewed
4. Use the task hierarchy to assign work to contributors

### For Contributors
1. Review the master state file for overall project needs
2. Claim a pending task (e.g., "Chapter 8.1: Compilers")
3. Update the corresponding chapter task file when starting
4. Mark task as "In Progress" or "Completed" when done
5. Maintain layer and hierarchy metadata in all new task files

## Task Status Meanings

| Status | Definition |
|--------|-----------|
| `Not Started` | Task is planned but work has not begun |
| `In Progress` | Actively being worked on |
| `On Hold` | Paused; waiting for blocker resolution |
| `Blocked` | Cannot proceed due to dependency |
| `Completed` | Finished and verified |
| `Cancelled` | Will not be done |
| `Pending Review` | Done but awaiting approval |

## Project Metrics

- **Total Chapters:** 11 (0 prerequisite + 1-10 core + 11 appendices)
- **Chapters Complete:** 8 (Chapters 1-7, 11)
- **Chapters In Progress:** 1 (Chapter 0)
- **Chapters Planned:** 3 (Chapters 8-10)
- **Total Content Files:** 87 (all created)
- **Total Exercises:** 200+ (85 drafted, more in notebooks)
- **Task Files Created:** 16 (covering all layers)

## Current Timeline

| Phase | Target | Status |
|-------|--------|--------|
| Content Scaffold (Ch. 1-7, 11) | Nov 12, 2025 | ✅ Completed |
| Environment Setup (Ch. 0) | Nov 15, 2025 | ⏳ 70% |
| Jupyter Notebooks (Ch. 1-4) | Dec 1, 2025 | ⏳ Pending |
| Chapter 8-10 Detail | Jan 20, 2026 | ⏳ Pending |
| Solution Guides | Dec 20, 2025 | ⏳ Pending |
| Capstone Projects | Jan 30, 2026 | ⏳ Pending |
| **Full Project Completion** | **Mar 31, 2026** | ⏳ On Track |

## Questions and Support

- **What should I read first?** Start with `../index.md` for the learning path, then Chapter 0.
- **Where are exercises?** Each section has an `exercises.md` file; Jupyter notebooks coming soon.
- **How do I track progress?** Open any chapter task file (`.json`) to see completion status.
- **Can I contribute?** Yes! See pending tasks in master state file and claim a chapter or section.

---

**Curriculum Maintained and Tracked Via Task Hierarchy**  
For detailed progress and next steps, see `quantum-curriculum-master-state.json`
