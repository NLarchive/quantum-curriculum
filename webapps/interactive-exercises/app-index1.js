// App Index Configuration
const appsData = {
    'mathematics': [
        {
            name: 'Linear Algebra',
            path: '00-prerequisites/01-mathematics/01-linear-algebra/linear-algebra-refactored.html',
            description: 'Learn vectors, matrices, eigenvalues, and eigenvectors. Essential for quantum mechanics and quantum computing.',
            icon: '📊'
        },
        {
            name: 'Complex Numbers',
            path: '00-prerequisites/01-mathematics/02-complex-numbers/complex-numbers.html',
            description: 'Master complex numbers, Argand diagrams, and complex operations. Critical for quantum amplitudes.',
            icon: '🔢'
        },
        {
            name: 'Probability Theory',
            path: '00-prerequisites/01-mathematics/03-probability-theory/probability-theory.html',
            description: 'Understand probability distributions, expectation values, and statistical foundations.',
            icon: '🎲'
        }
    ],
    'algorithms-complexity': [
        {
            name: 'Computational Complexity',
            path: '00-prerequisites/02-computer-science-physics/01-algorithms-complexity/01-computational-complexity/computational-complexity.html',
            description: 'Explore time and space complexity, problem types, and decision vs optimization problems.',
            icon: '⏱️'
        },
        {
            name: 'Complexity Classes',
            path: '00-prerequisites/02-computer-science-physics/01-algorithms-complexity/02-complexity-classes/complexity-classes.html',
            description: 'Learn about P, NP, BQP, and other complexity classes. Understand quantum complexity.',
            icon: '🏛️'
        },
        {
            name: 'Algorithm Paradigms',
            path: '00-prerequisites/02-computer-science-physics/01-algorithms-complexity/03-algorithm-paradigms/algorithm-paradigms.html',
            description: 'Study divide and conquer, dynamic programming, greedy algorithms, and randomized approaches.',
            icon: '🔧'
        },
        {
            name: 'Quantum Algorithm Foundations',
            path: '00-prerequisites/02-computer-science-physics/01-algorithms-complexity/04-quantum-algorithm-foundations/quantum-algorithm-foundations.html',
            description: 'Understand superposition, quantum Fourier transform, and quantum walks.',
            icon: '🌊'
        },
        {
            name: 'Complexity Theory Results',
            path: '00-prerequisites/02-computer-science-physics/01-algorithms-complexity/05-complexity-theory-results/complexity-theory-results.html',
            description: 'Explore P vs NP, circuit complexity, and communication complexity.',
            icon: '🧩'
        },
        {
            name: 'Quantum Advantages',
            path: '00-prerequisites/02-computer-science-physics/01-algorithms-complexity/06-quantum-advantages/quantum-advantages.html',
            description: 'Discover exponential, polynomial, and superpolynomial speedups in quantum computing.',
            icon: '⚡'
        },
        {
            name: 'Exercises: Algorithms & Complexity',
            path: '00-prerequisites/02-computer-science-physics/01-algorithms-complexity/07-exercises/exercises.html',
            description: 'Practice problems on complexity analysis, algorithm design, and quantum speedups.',
            icon: '✏️'
        },
        {
            name: 'Applications in Quantum Computing',
            path: '00-prerequisites/02-computer-science-physics/01-algorithms-complexity/08-applications/applications.html',
            description: 'See how complexity theory applies to cryptography, optimization, and machine learning.',
            icon: '🎯'
        }
    ],
    'classical-physics': [
        {
            name: 'Mechanics',
            path: '00-prerequisites/02-computer-science-physics/02-classical-physics/01-mechanics/mechanics.html',
            description: 'Master Newtonian mechanics, conservation laws, and harmonic oscillators.',
            icon: '🚀'
        },
        {
            name: 'Electromagnetism',
            path: '00-prerequisites/02-computer-science-physics/02-classical-physics/02-electromagnetism/electromagnetism.html',
            description: 'Learn electric and magnetic fields, Maxwell equations, and electromagnetic waves.',
            icon: '⚡'
        },
        {
            name: 'Wave Phenomena',
            path: '00-prerequisites/02-computer-science-physics/02-classical-physics/03-wave-phenomena/wave-phenomena.html',
            description: 'Understand interference, diffraction, and standing waves.',
            icon: '〰️'
        },
        {
            name: 'Thermodynamics',
            path: '00-prerequisites/02-computer-science-physics/02-classical-physics/04-thermodynamics/thermodynamics.html',
            description: 'Study the laws of thermodynamics, entropy, and statistical mechanics.',
            icon: '🔥'
        },
        {
            name: 'Optics',
            path: '00-prerequisites/02-computer-science-physics/02-classical-physics/05-optics/optics.html',
            description: 'Explore geometric optics, physical optics, and polarization.',
            icon: '💡'
        },
        {
            name: 'Quantum-Classical Connection',
            path: '00-prerequisites/02-computer-science-physics/02-classical-physics/06-quantum-classical-connection/quantum-classical-connection.html',
            description: 'Bridge classical and quantum physics: blackbody radiation, photoelectric effect, wave-particle duality.',
            icon: '🌉'
        },
        {
            name: 'Exercises: Classical Physics',
            path: '00-prerequisites/02-computer-science-physics/02-classical-physics/07-exercises/exercises.html',
            description: 'Practice problems on mechanics, waves, thermodynamics, and quantum connections.',
            icon: '✏️'
        },
        {
            name: 'Applications in Quantum Computing',
            path: '00-prerequisites/02-computer-science-physics/02-classical-physics/08-applications/applications.html',
            description: 'Learn how classical physics principles enable quantum computing implementations.',
            icon: '🎯'
        }
    ],
    'introduction': [
        {
            name: 'Classical vs Quantum Computing',
            path: '01-introduction/01-what-is-quantum-computing/classical-vs-quantum.html',
            description: 'Understand the fundamental differences between classical and quantum computers.',
            icon: '⚖️'
        },
        {
            name: 'Superposition Simulator',
            path: '01-introduction/02-foundational-quantum-mechanics/01-superposition/superposition.html',
            description: 'Visualize and experiment with quantum superposition.',
            icon: '👁️'
        }
    ],
    'quantum-information': [],
    'gates-circuits': []
};

// Function to create app card HTML
function createAppCard(app) {
    return `
        <div class="app-card">
            <div class="app-icon">${app.icon}</div>
            <h3 class="app-title">${app.name}</h3>
            <p class="app-description">${app.description}</p>
            <p class="app-path">${app.path}</p>
            <a href="${app.path}" class="app-link">Open Exercise →</a>
        </div>
    `;
}

// Function to populate grid
function populateGrid(gridId, apps) {
    const grid = document.getElementById(gridId);
    if (!grid) return;

    if (apps.length === 0) {
        grid.innerHTML = '<div class="empty-state"><p>Coming soon...</p></div>';
        return;
    }

    grid.innerHTML = apps.map(app => createAppCard(app)).join('');
}

// Populate all grids
document.addEventListener('DOMContentLoaded', function() {
    populateGrid('mathematics-grid', appsData.mathematics);
    populateGrid('algorithms-complexity-grid', appsData['algorithms-complexity']);
    populateGrid('classical-physics-grid', appsData['classical-physics']);
    populateGrid('introduction-grid', appsData.introduction);
    populateGrid('quantum-info-grid', appsData['quantum-information']);
    populateGrid('gates-circuits-grid', appsData['gates-circuits']);
});
