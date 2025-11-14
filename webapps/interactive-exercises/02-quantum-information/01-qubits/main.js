/**
 * Qubits Exercise - Main Orchestration
 * Coordinates all interactive elements: representations, Bloch sphere, and gates
 */

let qubitRepresentations;
let blochSphereController;
let quantumGates;

/**
 * Initialize all qubits exercise components
 */
function initializeQubitsExercise() {
    // Create controller instances
    qubitRepresentations = new QubitRepresentations();
    quantumGates = new QuantumGates();
    
    // Initialize 3D Bloch sphere
    initializeBlochSphere();
    
    // Initialize each section
    initializeRepresentationsSection();
    initializeGatesSection();
    
    // Set up keyboard accessibility
    setupKeyboardAccessibility();
}

/**
 * Initialize 3D Bloch Sphere
 */
function initializeBlochSphere() {
    // Wait for Three.js to be available
    if (typeof THREE === 'undefined') {
        console.warn('Three.js not loaded - Bloch sphere visualization unavailable');
        const container = document.querySelector('.bloch-canvas-container');
        if (container) {
            container.innerHTML = '<p style="color: #999; text-align: center; padding: 40px;">3D visualization requires WebGL support</p>';
        }
        return;
    }

    try {
        blochSphereController = new BlochSphereController('bloch-canvas');
        
        // Set up controls
        const thetaSlider = document.getElementById('theta-slider');
        const phiSlider = document.getElementById('phi-slider');
        const thetaValue = document.getElementById('theta-value');
        const phiValue = document.getElementById('phi-value');
        const autoRotateBtn = document.getElementById('auto-rotate-btn');
        const resetBlochBtn = document.getElementById('reset-bloch-btn');
        const blochInfo = document.getElementById('bloch-info');

        if (thetaSlider) {
            thetaSlider.addEventListener('input', () => {
                const theta = parseFloat(thetaSlider.value);
                const phi = parseFloat(phiSlider.value);
                blochSphereController.setAngles(theta, phi);
                thetaValue.textContent = theta + '°';
                updateBlochInfo();
            });
        }

        if (phiSlider) {
            phiSlider.addEventListener('input', () => {
                const theta = parseFloat(thetaSlider.value);
                const phi = parseFloat(phiSlider.value);
                blochSphereController.setAngles(theta, phi);
                phiValue.textContent = phi + '°';
                updateBlochInfo();
            });
        }

        if (autoRotateBtn) {
            autoRotateBtn.addEventListener('click', () => {
                const isRotating = blochSphereController.toggleAutoRotate();
                autoRotateBtn.classList.toggle('active', isRotating);
                autoRotateBtn.textContent = isRotating ? '⏸ Stop Rotation' : '▶ Auto Rotate';
            });
        }

        if (resetBlochBtn) {
            resetBlochBtn.addEventListener('click', () => {
                blochSphereController.reset();
                thetaSlider.value = 90;
                phiSlider.value = 0;
                thetaValue.textContent = '90°';
                phiValue.textContent = '0°';
                updateBlochInfo();
            });
        }

        const explainBlochBtn = document.getElementById('explain-bloch-btn');
        if (explainBlochBtn) {
            explainBlochBtn.addEventListener('click', () => {
                const explanation = `
<h4>Bloch Sphere</h4>
<p>The Bloch sphere is a geometric representation of all possible single-qubit states.</p>

<h5>Key Features:</h5>
<ul>
<li><strong>North Pole (θ=0°, φ=0°):</strong> |0⟩ basis state</li>
<li><strong>South Pole (θ=180°, φ=0°):</strong> |1⟩ basis state</li>
<li><strong>Equator (θ=90°):</strong> Superposition states</li>
<li><strong>Equator (φ=0°):</strong> |+⟩ state</li>
<li><strong>Equator (φ=180°):</strong> |-⟩ state</li>
</ul>

<h5>Coordinates:</h5>
<p>A point on the sphere is defined by:</p>
<ul>
<li><strong>θ (theta):</strong> Polar angle (0° to 180°)</li>
<li><strong>φ (phi):</strong> Azimuthal angle (0° to 360°)</li>
</ul>

<h5>State Vector:</h5>
<p>The red arrow shows the current quantum state. Its position on the sphere 
determines the measurement probabilities: P(|0⟩) = cos²(θ/2), P(|1⟩) = sin²(θ/2)</p>

<h5>Quantum Gates:</h5>
<p>Gates rotate this vector around different axes of the Bloch sphere.</p>
                `;
                showFeedback(blochInfo, explanation, 'info');
            });
        }

        updateBlochInfo();

    } catch (error) {
        console.error('Failed to initialize Bloch sphere:', error);
        const container = document.querySelector('.bloch-canvas-container');
        if (container) {
            container.innerHTML = '<p style="color: #d32f2f; text-align: center; padding: 40px;">Error loading 3D visualization: ' + error.message + '</p>';
        }
    }
}

/**
 * Update Bloch sphere information display
 */
function updateBlochInfo() {
    if (!blochSphereController) return;

    const blochInfo = document.getElementById('bloch-info');
    const state = blochSphereController.getStateFromCoordinates();
    const coords = blochSphereController.getCoordinates();

    let html = `
<p><strong>θ:</strong> ${coords.theta.toFixed(0)}° | 
<strong>φ:</strong> ${coords.phi.toFixed(0)}°</p>
<p><strong>P(|0⟩):</strong> ${(state.prob0 * 100).toFixed(1)}% | 
<strong>P(|1⟩):</strong> ${(state.prob1 * 100).toFixed(1)}%</p>
<p><strong>Vector:</strong> (${coords.x.toFixed(2)}, ${coords.y.toFixed(2)}, ${coords.z.toFixed(2)})</p>
    `;

    blochInfo.innerHTML = html;
}

/**
 * Initialize Exercise 1: Qubit Representations
 */
function initializeRepresentationsSection() {
    const state0Btn = document.getElementById('state-0-btn');
    const state1Btn = document.getElementById('state-1-btn');
    const statePlusBtn = document.getElementById('state-plus-btn');
    const stateMinusBtn = document.getElementById('state-minus-btn');
    const explainReprBtn = document.getElementById('explain-repr-btn');

    const vectorDisplay = document.getElementById('vector-display');
    const ketDisplay = document.getElementById('ket-display');
    const probDisplay = document.getElementById('prob-display');

    const displayState = (stateKey) => {
        qubitRepresentations.setCurrentState(stateKey);
        
        // Vector display
        const vector = qubitRepresentations.getVectorRepresentation();
        vectorDisplay.innerHTML = `
<p>α = ${vector.amplitude0.toFixed(3)}</p>
<p>β = ${vector.amplitude1.toFixed(3)}</p>
<p>Vector: ${vector.formatted}</p>
        `;

        // Ket display
        const ket = qubitRepresentations.getKetNotation();
        ketDisplay.innerHTML = `
<p><strong>${ket.name}</strong></p>
<p>${ket.ket}</p>
<p><em>${ket.description}</em></p>
        `;

        // Probability display
        const prob = qubitRepresentations.getProbabilities();
        probDisplay.innerHTML = `
<p>P(measure 0) = ${prob.prob0_fraction} = ${prob.prob0_percentage}</p>
<p>P(measure 1) = ${prob.prob1_fraction} = ${prob.prob1_percentage}</p>
        `;

        // Update Bloch sphere if available
        if (blochSphereController) {
            const bloch = qubitRepresentations.getBlochCoordinates();
            blochSphereController.setAngles(bloch.theta, bloch.phi);
            updateBlochInfo();
        }

        AnimationController?.pulse(event.target);
    };

    if (state0Btn) {
        state0Btn.addEventListener('click', () => displayState('0'));
    }
    if (state1Btn) {
        state1Btn.addEventListener('click', () => displayState('1'));
    }
    if (statePlusBtn) {
        statePlusBtn.addEventListener('click', () => displayState('plus'));
    }
    if (stateMinusBtn) {
        stateMinusBtn.addEventListener('click', () => displayState('minus'));
    }

    if (explainReprBtn) {
        explainReprBtn.addEventListener('click', () => {
            const explanation = qubitRepresentations.getExplanation();
            showFeedback(document.querySelector('.representation-display'), explanation, 'info');
        });
    }

    // Show initial state
    displayState('0');
}

/**
 * Initialize Exercise 3: Quantum Gates
 */
function initializeGatesSection() {
    const gateZBtn = document.getElementById('gate-z-btn');
    const gateXBtn = document.getElementById('gate-x-btn');
    const gateYBtn = document.getElementById('gate-y-btn');
    const gateHBtn = document.getElementById('gate-h-btn');
    const gateSBtn = document.getElementById('gate-s-btn');
    const gateTBtn = document.getElementById('gate-t-btn');
    const undoBtn = document.getElementById('undo-gate-btn');
    const clearBtn = document.getElementById('clear-gates-btn');
    const explainGatesBtn = document.getElementById('explain-gates-btn');

    const gateResult = document.getElementById('gate-result');
    const sequenceDisplay = document.getElementById('gate-sequence-display');

    const applyGate = (gateKey) => {
        const result = quantumGates.applyGate(gateKey);
        
        if (result.error) {
            showFeedback(gateResult, result.error, 'error');
            return;
        }

        // Show result
        gateResult.classList.remove('empty');
        gateResult.innerHTML = `
Applied: <strong>${result.gateSymbol}</strong> (${result.gateName})<br>
New state: <strong>${result.stateString}</strong>
        `;

        // Update sequence display
        updateSequenceDisplay();

        // Animate
        AnimationController?.pulse(event.target);
    };

    if (gateZBtn) gateZBtn.addEventListener('click', () => applyGate('z'));
    if (gateXBtn) gateXBtn.addEventListener('click', () => applyGate('x'));
    if (gateYBtn) gateYBtn.addEventListener('click', () => applyGate('y'));
    if (gateHBtn) gateHBtn.addEventListener('click', () => applyGate('h'));
    if (gateSBtn) gateSBtn.addEventListener('click', () => applyGate('s'));
    if (gateTBtn) gateTBtn.addEventListener('click', () => applyGate('t'));

    if (undoBtn) {
        undoBtn.addEventListener('click', () => {
            const result = quantumGates.undoGate();
            if (result.error) {
                showFeedback(gateResult, result.error, 'warning');
                return;
            }
            
            gateResult.innerHTML = `Undid gate. State: <strong>${result.stateString}</strong>`;
            updateSequenceDisplay();
            AnimationController?.fade(undoBtn);
        });
    }

    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            quantumGates.reset();
            gateResult.classList.add('empty');
            gateResult.innerHTML = '';
            sequenceDisplay.innerHTML = '';
            AnimationController?.fade(clearBtn);
        });
    }

    if (explainGatesBtn) {
        explainGatesBtn.addEventListener('click', () => {
            const explanation = `
<h4>Quantum Gates</h4>
<p>Single-qubit gates are unitary transformations that modify the quantum state.</p>
<p>All gates are reversible (unitary), unlike classical logic gates.</p>

<h5>Pauli Gates:</h5>
<ul>
<li><strong>X:</strong> Quantum NOT - flips |0⟩ ↔ |1⟩</li>
<li><strong>Y:</strong> Rotation around Y-axis with phase</li>
<li><strong>Z:</strong> Phase flip - adds phase to |1⟩</li>
</ul>

<h5>Other Gates:</h5>
<ul>
<li><strong>H (Hadamard):</strong> Creates superposition</li>
<li><strong>S:</strong> Phase gate π/2</li>
<li><strong>T:</strong> Phase gate π/8</li>
</ul>

<p>These universal gates can be combined to create any single-qubit transformation!</p>
            `;
            showFeedback(sequenceDisplay, explanation, 'info');
        });
    }
}

/**
 * Update gate sequence display
 */
function updateSequenceDisplay() {
    const sequenceDisplay = document.getElementById('gate-sequence-display');
    const sequence = quantumGates.getSequence();

    if (sequence.length === 0) {
        sequenceDisplay.innerHTML = '';
        return;
    }

    let html = '';
    for (let i = 0; i < sequence.length; i++) {
        const gateKey = sequence[i];
        const gate = quantumGates.getGateInfo(gateKey);
        html += `<div class="gate-badge">${gate.symbol}</div>`;
        if (i < sequence.length - 1) {
            html += '<div class="gate-arrow">→</div>';
        }
    }

    sequenceDisplay.innerHTML = html;
}

/**
 * Show feedback message
 * @param {Element} container - Container element
 * @param {string} message - Message HTML or text
 * @param {string} type - 'success', 'info', 'warning', 'error'
 */
function showFeedback(container, message, type = 'info') {
    if (!container) return;

    container.classList.remove('success', 'info', 'warning', 'error');
    container.classList.add(type, 'show');
    container.innerHTML = message;

    // Auto-hide after 8 seconds for info messages
    if (type === 'info') {
        setTimeout(() => {
            container.classList.remove('show');
        }, 8000);
    }
}

/**
 * Set up keyboard accessibility
 */
function setupKeyboardAccessibility() {
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                button.click();
            }
        });
    });
}

/**
 * Initialize on DOM ready
 */
document.addEventListener('DOMContentLoaded', () => {
    // Check if Three.js is loaded
    if (typeof THREE === 'undefined') {
        console.warn('Three.js library not loaded');
    }

    initializeQubitsExercise();

    // Render math if KaTeX available
    if (typeof renderMathInElement !== 'undefined') {
        renderMathInElement(document.body, {
            delimiters: [
                { left: '$$', right: '$$', display: true },
                { left: '$', right: '$', display: false }
            ]
        });
    }
});

/**
 * Cleanup on page unload
 */
window.addEventListener('beforeunload', () => {
    if (blochSphereController) {
        blochSphereController.dispose();
    }
});

/**
 * Export for testing
 */
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        qubitRepresentations,
        blochSphereController,
        quantumGates,
        initializeQubitsExercise
    };
}
