# # Quantum Computing Interactive Exercises

A comprehensive collection of interactive learning tools for the quantum computing curriculum, organized by subject area.

## Overview

This directory contains interactive HTML applications designed to help learners master quantum computing concepts through hands-on exercises, quizzes, and visualizations.

## Structure

### Prerequisites (00-prerequisites/)

#### Mathematics (01-mathematics/)
- **Linear Algebra**: Vector operations, matrices, eigenvalues, and eigenvectors
- **Complex Numbers**: Complex arithmetic, Argand diagrams, and polar forms
- **Probability Theory**: Probability distributions and statistical foundations

#### Computer Science & Physics (02-computer-science-physics/)

##### Algorithms & Complexity (01-algorithms-complexity/)
1. **Computational Complexity**: Time and space complexity analysis
2. **Complexity Classes**: P, NP, BQP, and other complexity classes
3. **Algorithm Paradigms**: Divide and conquer, dynamic programming, greedy algorithms
4. **Quantum Algorithm Foundations**: Superposition, QFT, amplitude amplification
5. **Complexity Theory Results**: P vs NP, circuit complexity, communication complexity
6. **Quantum Advantages**: Exponential, polynomial, and superpolynomial speedups
7. **Exercises**: Practice problems on algorithms and complexity
8. **Applications**: Real-world applications in cryptography, optimization, and ML

##### Classical Physics (02-classical-physics/)
1. **Mechanics**: Newtonian mechanics, conservation laws, harmonic oscillators
2. **Electromagnetism**: Electric/magnetic fields, Maxwell equations, EM waves
3. **Wave Phenomena**: Interference, diffraction, standing waves
4. **Thermodynamics**: Laws of thermodynamics, entropy, statistical mechanics
5. **Optics**: Geometric optics, physical optics, polarization
6. **Quantum-Classical Connection**: Blackbody radiation, photoelectric effect, wave-particle duality
7. **Exercises**: Practice problems on classical physics concepts
8. **Applications**: Classical physics principles in quantum computing

### Core Curriculum

#### Introduction (01-introduction/)
- **Classical vs Quantum Computing**: Fundamental differences and advantages
- **Superposition Simulator**: Interactive superposition visualization

#### Quantum Information (02-quantum-information/)
- Coming soon...

#### Quantum Gates & Circuits (03-quantum-gates-circuits/)
- Coming soon...

## Key Features

- **Quiz Components**: Multiple-choice questions with instant feedback
- **Meta Tags**: Proper SEO optimization with descriptions
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Clean UI**: Dark theme with intuitive navigation
- **Modular Structure**: Each topic is independently accessible

## Main Index

The `index.html` file dynamically displays all available exercises with:
- App cards showing title, icon, and description
- Navigation breadcrumbs
- Organized by curriculum section
- Full responsiveness

## Accessing Apps

Visit `index.html` to see the complete catalog of all interactive exercises with links to each one.

## 📚 Overview

This directory contains modular, interactive web-based exercises for learning quantum computing from fundamentals to advanced concepts. Each exercise is designed to be educational, interactive, visual, practical, and accessible across all devices.

## 🏗️ Architecture

### Separation of Concerns

Each exercise follows a clean architecture with separated files:

```
exercise-folder/
├── index.html              # Structure only (semantic HTML)
├── styles.css              # Exercise-specific styles
├── module-1.js             # Feature-specific logic
├── module-2.js             # Another feature
└── main.js                 # Coordinator/controller
```

### Shared Resources

Common functionality is centralized in the `shared/` directory:

```
shared/
├── styles/
│   └── common.css          # Shared CSS framework
└── js/
    ├── quantum-state.js         # Quantum state calculations
    ├── visualization-utils.js   # UI generation utilities
    ├── quiz-interaction.js      # Quiz engine
    ├── animation-controller.js  # Animation manager
    └── measurement-simulator.js # Measurement experiments
```

## 🎨 Shared CSS Framework (`common.css`)

### CSS Variables

```css
--primary-color: #667eea
--secondary-color: #764ba2
--spacing-sm: 8px
--spacing-md: 16px
--spacing-lg: 24px
--border-radius: 8px
--shadow-sm: 0 2px 4px rgba(0,0,0,0.1)
--transition-base: 0.3s ease
```

### Reusable Components

| Component | Class | Usage |
|-----------|-------|-------|
| Cards | `.card`, `.card-header`, `.card-body` | Content containers |
| Buttons | `.btn-primary`, `.btn-secondary`, `.btn-success` | Interactive buttons |
| Feedback | `.feedback-box`, `.feedback-success`, `.feedback-error` | User feedback |
| Tables | `.comparison-table` | Data comparison |
| Visualizers | `.visualizer`, `.state-box` | Quantum state display |
| Forms | `.form-group`, `.input-field` | User inputs |
| Stats | `.stat-box`, `.stats-row` | Progress tracking |
| Badges | `.badge`, `.badge-difficulty` | Labels |

### Responsive Breakpoints

- **Mobile First**: Base styles for < 480px
- **Small Tablets**: 768px+
- **Desktop**: 1024px+
- **Large Desktop**: 1440px+

### Animations

- `pulse`: Attention-grabbing
- `fadeIn`: Smooth entrance
- `slideIn`: Side entrance
- `slideUp`: Bottom entrance

## 🔧 Shared JavaScript Modules

### 1. QuantumState (`quantum-state.js`)

Manages quantum state calculations:

```javascript
const state = new QuantumState(alpha, beta);
state.normalize();
const prob0 = state.getProbability0();
const prob1 = state.getProbability1();
const outcome = state.measure();
state.collapse('0');
const notation = state.toDiracNotation();

// Predefined states
QuantumState.ZERO;  // |0⟩
QuantumState.ONE;   // |1⟩
QuantumState.PLUS;  // |+⟩
QuantumState.MINUS; // |-⟩
```

### 2. VisualizationUtils (`visualization-utils.js`)

UI generation utilities:

```javascript
VisualizationUtils.createProbabilityBars('container-id', prob0, prob1);
VisualizationUtils.updateProgressBar('bar-id', percentage);
VisualizationUtils.showFeedback('container-id', message, 'success');
VisualizationUtils.hideFeedback('container-id');
VisualizationUtils.createStateBox(state, 'custom-class');
VisualizationUtils.animateElement('element-id', 'fadeIn', 500);
VisualizationUtils.formatNumber(12345.67, 2);
```

### 3. QuizManager (`quiz-interaction.js`)

Quiz and interaction handling:

```javascript
const quiz = new QuizManager();
const isCorrect = quiz.checkAnswer(
    questionId, 
    userAnswer, 
    correctAnswer, 
    feedbackContainerId,
    { correct: 'Great!', incorrect: 'Try again' }
);
const score = quiz.getScore(); // { score, total, percentage }
quiz.reset();
```

**InteractionHandler** for UI interactions:

```javascript
InteractionHandler.toggle('element-id');
InteractionHandler.toggleState(element, 'state1', 'state2');
InteractionHandler.addClickHandler('btn-id', callback, 300);
InteractionHandler.disableTemporarily('btn-id', 1000);
InteractionHandler.updateText('element-id', 'New text');
```

### 4. AnimationController (`animation-controller.js`)

Complex animations:

```javascript
const animator = new AnimationController();
animator.animateStateTransition('element-id', fromState, toState, 1000, onUpdate, onComplete);
animator.pulse('element-id', 3, 500);
animator.crossFade('from-id', 'to-id', 500);
animator.slide('element-id', 'up', true, 500);
animator.rotate('element-id', 360, 1000);
animator.countUp('element-id', 0, 100, 1000, 2);
animator.stagger(['id1', 'id2'], 'fadeIn', 100);
animator.shake('element-id');
```

### 5. MeasurementSimulator (`measurement-simulator.js`)

Quantum measurement experiments:

```javascript
const simulator = new MeasurementSimulator();
const results = simulator.runExperiment(quantumState, 1000, 'Z');
// results: { outcomes, probability0, probability1, error0, error1 }

const sequential = simulator.runSequentialMeasurements(state, ['Z', 'X']);
const stats = simulator.getStatistics();
simulator.visualizeResults('container-id');
const csv = simulator.exportCSV();
```

**EntanglementAnalyzer** for entangled states:

```javascript
const bellState = EntanglementAnalyzer.createBellState('phi+');
const measurement = EntanglementAnalyzer.measureEntangledPair(bellState);
EntanglementAnalyzer.visualizeEntanglement('container-id', bellState);
```

## 📱 Mobile-First Design

### Touch Optimization

- **Minimum touch targets**: 44px × 44px
- **Swipe gestures**: Implemented for navigation
- **Pinch zoom**: Enabled for visualizations
- **Tap feedback**: Immediate visual response

### Responsive Patterns

```css
/* Mobile-first base styles */
.element { font-size: 16px; }

/* Tablet and up */
@media (min-width: 768px) {
    .element { font-size: 18px; }
}

/* Desktop and up */
@media (min-width: 1024px) {
    .element { font-size: 20px; }
}
```

### Performance

- **Lazy loading**: Images and heavy components
- **Debouncing**: Input handlers (300ms default)
- **Animation optimization**: `requestAnimationFrame`
- **Minimal reflows**: Batch DOM updates

## 🎓 Educational Principles

### Multiple Learning Perspectives

Each exercise includes:

1. **Visual**: Animations, diagrams, color-coded states
2. **Logical**: Step-by-step explanations, flowcharts
3. **Kinesthetic**: Interactive sliders, drag-and-drop
4. **Verbal**: Detailed textual explanations, tooltips

### Progressive Disclosure

- Start with simple concepts
- Gradually introduce complexity
- "Why does this matter?" sections
- Real-world applications

### Immediate Feedback

- Visual confirmation on interactions
- Explanatory feedback (not just "correct/incorrect")
- Error prevention (validation before submission)
- Progress tracking

## 🔨 Creating New Exercises

### Template Structure

1. **Create folder**: `curriculum-path/exercise-name/`
2. **Copy template files**:
   - `index.html` (structure)
   - `styles.css` (specific styles)
   - `main.js` (controller)
3. **Link shared resources**:
   ```html
   <link rel="stylesheet" href="../../shared/styles/common.css">
   <script src="../../shared/js/quantum-state.js"></script>
   ```
4. **Create feature modules**: One JS file per logical feature
5. **Test responsiveness**: 320px to 2560px

### Naming Conventions

- **Files**: `kebab-case.js` (e.g., `bit-state-manager.js`)
- **Classes**: `PascalCase` (e.g., `BitStateManager`)
- **Functions**: `camelCase` (e.g., `toggleBit()`)
- **Constants**: `UPPER_SNAKE_CASE` (e.g., `MAX_QUBITS`)

### Module Pattern

```javascript
/**
 * Feature Name
 * Description of what this module does
 */

class FeatureName {
    constructor() {
        // Initialize
    }

    /**
     * Method description
     * @param {type} paramName - Description
     * @returns {type} Description
     */
    methodName(paramName) {
        // Implementation
    }
}

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = FeatureName;
}
```

## ♿ Accessibility

### ARIA Labels

```html
<button aria-label="Toggle quantum state">Toggle</button>
<div role="alert" aria-live="polite">Feedback</div>
<input aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">
```

### Keyboard Navigation

- **Tab**: Navigate between interactive elements
- **Enter/Space**: Activate buttons
- **Arrow keys**: Navigate sliders
- **Escape**: Close modals

### Screen Reader Support

- Semantic HTML (`<header>`, `<main>`, `<section>`)
- Descriptive link text
- Alt text for images
- ARIA live regions for dynamic content

## 🧪 Testing Checklist

- [ ] **Functionality**: All interactions work correctly
- [ ] **Mobile (320px-767px)**: Touch targets, readable text
- [ ] **Tablet (768px-1023px)**: Layout adapts
- [ ] **Desktop (1024px+)**: Full features visible
- [ ] **Keyboard navigation**: All controls accessible
- [ ] **Screen reader**: Content makes sense
- [ ] **Performance**: Smooth animations (60fps)
- [ ] **Cross-browser**: Chrome, Firefox, Safari, Edge

## 📊 Exercise Status

| Exercise | Refactored | Mobile-Ready | Accessibility |
|----------|-----------|--------------|---------------|
| Classical vs Quantum | ✅ | ✅ | ✅ |
| Superposition | ⏳ | ⏳ | ⏳ |
| Entanglement | ⏳ | ⏳ | ⏳ |
| Measurement | ⏳ | ⏳ | ⏳ |
| Qubits | ⏳ | ⏳ | ⏳ |

## 🤝 Contributing

1. Follow the architectural patterns
2. Use shared modules when possible
3. Create focused, single-purpose modules
4. Document with JSDoc comments
5. Test on multiple devices
6. Ensure accessibility compliance

## 📖 Resources

- [Web Content Accessibility Guidelines (WCAG)](https://www.w3.org/WAI/WCAG21/quickref/)
- [Mobile Web Best Practices](https://www.w3.org/TR/mobile-bp/)
- [JavaScript Best Practices](https://github.com/ryanmcdermott/clean-code-javascript)
- [CSS Guidelines](https://cssguidelin.es/)

## 📝 License

Educational use only. Part of the Quantum Computing Curriculum project.

---

**Last Updated**: December 2024  
**Version**: 2.0 (Modular Architecture)
