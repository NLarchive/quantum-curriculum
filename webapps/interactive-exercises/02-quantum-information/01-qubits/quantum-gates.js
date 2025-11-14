/**
 * QuantumGates
 * Implements single-qubit quantum gates
 */
class QuantumGates {
    constructor() {
        this.gateSequence = [];
        this.currentState = this.getInitialState();
        
        // Define gates as unitary matrices
        this.gates = {
            'h': {
                name: 'Hadamard',
                symbol: 'H',
                description: 'Creates superposition',
                matrix: [
                    [1/Math.sqrt(2), 1/Math.sqrt(2)],
                    [1/Math.sqrt(2), -1/Math.sqrt(2)]
                ],
                effect: 'Rotates state around X+Z axis'
            },
            'x': {
                name: 'Pauli-X',
                symbol: 'X',
                description: 'Quantum NOT gate',
                matrix: [
                    [0, 1],
                    [1, 0]
                ],
                effect: 'Flips |0⟩ ↔ |1⟩'
            },
            'y': {
                name: 'Pauli-Y',
                symbol: 'Y',
                description: 'Rotation around Y-axis',
                matrix: [
                    [0, new Complex(0, -1)],
                    [new Complex(0, 1), 0]
                ],
                effect: 'Rotates around Y-axis with phase'
            },
            'z': {
                name: 'Pauli-Z',
                symbol: 'Z',
                description: 'Phase flip gate',
                matrix: [
                    [1, 0],
                    [0, -1]
                ],
                effect: 'Adds phase: |1⟩ → -|1⟩'
            },
            's': {
                name: 'S (Phase)',
                symbol: 'S',
                description: 'Phase gate (π/2)',
                matrix: [
                    [1, 0],
                    [0, new Complex(0, 1)]
                ],
                effect: 'Phase: |1⟩ → i|1⟩'
            },
            't': {
                name: 'T',
                symbol: 'T',
                description: 'T gate (π/8)',
                matrix: [
                    [1, 0],
                    [0, new Complex(Math.cos(Math.PI/8), Math.sin(Math.PI/8))]
                ],
                effect: 'Phase: |1⟩ → e^(iπ/4)|1⟩'
            }
        };
    }

    /**
     * Simple Complex number class for matrix operations
     */
    getInitialState() {
        // |0⟩ = (1, 0)
        return [1, 0];
    }

    /**
     * Apply a gate to the current state
     * @param {string} gateKey - 'h', 'x', 'y', 'z', 's', 't'
     * @returns {object} Result with new state and information
     */
    applyGate(gateKey) {
        if (!(gateKey in this.gates)) {
            return { error: 'Unknown gate: ' + gateKey };
        }

        const gate = this.gates[gateKey];
        
        // Apply gate: new_state = matrix * state
        const newState = this.multiplyMatrixVector(gate.matrix, this.currentState);
        
        // Update state and sequence
        this.currentState = newState;
        this.gateSequence.push(gateKey);

        return {
            gate: gateKey,
            gateName: gate.name,
            gateSymbol: gate.symbol,
            description: gate.description,
            effect: gate.effect,
            newState: newState,
            stateString: this.stateToString(newState),
            sequenceLength: this.gateSequence.length
        };
    }

    /**
     * Multiply 2x2 matrix by 2D vector
     * Handles complex numbers
     * @param {array} matrix - 2x2 matrix
     * @param {array} vector - 2D vector [a, b]
     * @returns {array} Result vector
     */
    multiplyMatrixVector(matrix, vector) {
        const result = [];

        for (let i = 0; i < 2; i++) {
            let sum = 0;
            for (let j = 0; j < 2; j++) {
                const m = matrix[i][j];
                const v = vector[j];

                // Handle complex numbers in matrix
                if (typeof m === 'object' && m.real !== undefined) {
                    // Complex multiplication
                    const real = m.real * v - (m.imag || 0) * 0;
                    sum = real;
                } else {
                    sum += m * v;
                }
            }
            result.push(sum);
        }

        return result;
    }

    /**
     * Convert state vector to readable string
     * @param {array} state - State vector [a, b]
     * @returns {string} Formatted state
     */
    stateToString(state) {
        if (!state || state.length < 2) return '|?⟩';

        const a = state[0];
        const b = state[1];

        // Check for basis states
        if (Math.abs(a - 1) < 0.001 && Math.abs(b) < 0.001) return '|0⟩';
        if (Math.abs(a) < 0.001 && Math.abs(b - 1) < 0.001) return '|1⟩';
        
        // Check for superposition states
        const sqrt2 = Math.sqrt(2);
        if (Math.abs(Math.abs(a) - 1/sqrt2) < 0.001 && Math.abs(Math.abs(b) - 1/sqrt2) < 0.001) {
            if (Math.abs(a - b) < 0.001) return '|+⟩';
            if (Math.abs(a + b) < 0.001) return '|-⟩';
        }

        // Generic representation
        return `${a.toFixed(3)}|0⟩ + ${b.toFixed(3)}|1⟩`;
    }

    /**
     * Get gate information
     * @param {string} gateKey - Gate identifier
     * @returns {object} Gate information
     */
    getGateInfo(gateKey) {
        if (gateKey in this.gates) {
            return this.gates[gateKey];
        }
        return null;
    }

    /**
     * Get all available gates
     * @returns {object} All gates
     */
    getAllGates() {
        const result = {};
        for (const [key, gate] of Object.entries(this.gates)) {
            result[key] = {
                key: key,
                name: gate.name,
                symbol: gate.symbol,
                description: gate.description
            };
        }
        return result;
    }

    /**
     * Undo last gate application
     * @returns {object} New state after undo
     */
    undoGate() {
        if (this.gateSequence.length === 0) {
            return { error: 'No gates to undo' };
        }

        this.gateSequence.pop();
        this.currentState = this.getInitialState();

        // Reapply all gates except the last
        for (const gateKey of this.gateSequence) {
            const gate = this.gates[gateKey];
            this.currentState = this.multiplyMatrixVector(gate.matrix, this.currentState);
        }

        return {
            success: true,
            newState: this.currentState,
            stateString: this.stateToString(this.currentState),
            sequenceLength: this.gateSequence.length
        };
    }

    /**
     * Clear all gates and reset to initial state
     * @returns {object} Reset result
     */
    reset() {
        this.gateSequence = [];
        this.currentState = this.getInitialState();
        return {
            state: this.currentState,
            stateString: '|0⟩',
            sequenceLength: 0
        };
    }

    /**
     * Get current gate sequence
     * @returns {array} Array of gate keys
     */
    getSequence() {
        return [...this.gateSequence];
    }

    /**
     * Get current state
     * @returns {array} State vector
     */
    getCurrentState() {
        return this.currentState;
    }

    /**
     * Get formatted state information
     * @returns {object} State details
     */
    getStateInfo() {
        return {
            vector: this.currentState,
            string: this.stateToString(this.currentState),
            amplitudes: {
                alpha: this.currentState[0],
                beta: this.currentState[1]
            },
            probabilities: {
                prob0: Math.pow(this.currentState[0], 2),
                prob1: Math.pow(Math.currentState[1], 2)
            }
        };
    }

    /**
     * Get gate explanation
     * @param {string} gateKey - Gate identifier
     * @returns {string} HTML explanation
     */
    getExplanation(gateKey) {
        const gate = this.gates[gateKey];
        if (!gate) return '';

        const explanations = {
            'h': `
<h4>Hadamard Gate (H)</h4>
<p>The Hadamard gate creates superposition from basis states.</p>
<p><strong>Effect:</strong> H|0⟩ = |+⟩, H|1⟩ = |-⟩</p>
<p><strong>Matrix:</strong> H = 1/√2 [[1, 1], [1, -1]]</p>
<p>The Hadamard is self-inverse: HH = I</p>
<p>It's one of the most important gates in quantum computing!</p>
            `,
            'x': `
<h4>Pauli-X Gate (NOT)</h4>
<p>The X gate flips the qubit (quantum NOT gate).</p>
<p><strong>Effect:</strong> X|0⟩ = |1⟩, X|1⟩ = |0⟩</p>
<p><strong>Matrix:</strong> X = [[0, 1], [1, 0]]</p>
<p>X is also self-inverse: XX = I</p>
<p>Classical equivalent: bit flip operation</p>
            `,
            'y': `
<h4>Pauli-Y Gate</h4>
<p>Rotation around the Y-axis with an additional phase.</p>
<p><strong>Effect:</strong> Y|0⟩ = i|1⟩, Y|1⟩ = -i|0⟩</p>
<p><strong>Matrix:</strong> Y = [[0, -i], [i, 0]]</p>
<p>Also self-inverse: YY = I</p>
<p>The phase factors are important for quantum algorithms.</p>
            `,
            'z': `
<h4>Pauli-Z Gate (Phase)</h4>
<p>Adds a phase of π to the |1⟩ state.</p>
<p><strong>Effect:</strong> Z|0⟩ = |0⟩, Z|1⟩ = -|1⟩</p>
<p><strong>Matrix:</strong> Z = [[1, 0], [0, -1]]</p>
<p>Also self-inverse: ZZ = I</p>
<p>Doesn't change measurement outcome for |0⟩ vs |1⟩, but phase matters in superpositions.</p>
            `,
            's': `
<h4>S Gate (Phase π/2)</h4>
<p>Adds a phase of π/2 to the |1⟩ state.</p>
<p><strong>Effect:</strong> S|0⟩ = |0⟩, S|1⟩ = i|1⟩</p>
<p><strong>Matrix:</strong> S = [[1, 0], [0, i]]</p>
<p>Not self-inverse: SS = Z (two S gates = one Z gate)</p>
<p>Important for phase manipulation in quantum algorithms.</p>
            `,
            't': `
<h4>T Gate (π/8 phase)</h4>
<p>Adds a phase of π/8 to the |1⟩ state.</p>
<p><strong>Effect:</strong> T|0⟩ = |0⟩, T|1⟩ = e^(iπ/4)|1⟩</p>
<p><strong>Matrix:</strong> T = [[1, 0], [0, e^(iπ/4)]]</p>
<p>Four T gates = one Z gate (TT = S, TTTT = Z)</p>
<p>Less commonly used but appears in many quantum algorithms.</p>
            `
        };

        return explanations[gateKey] || `<p>Gate: ${gate.name}</p><p>${gate.description}</p>`;
    }
}

/**
 * Simple Complex number representation
 */
class Complex {
    constructor(real, imag = 0) {
        this.real = real;
        this.imag = imag;
    }

    multiply(other) {
        if (typeof other === 'number') {
            return new Complex(this.real * other, this.imag * other);
        }
        // Complex multiplication: (a+bi)(c+di) = (ac-bd) + (ad+bc)i
        return new Complex(
            this.real * other.real - this.imag * other.imag,
            this.real * other.imag + this.imag * other.real
        );
    }

    add(other) {
        return new Complex(this.real + other.real, this.imag + other.imag);
    }

    magnitude() {
        return Math.sqrt(this.real * this.real + this.imag * this.imag);
    }

    toString() {
        if (this.imag === 0) return this.real.toFixed(3);
        const sign = this.imag > 0 ? '+' : '';
        return `${this.real.toFixed(3)}${sign}${this.imag.toFixed(3)}i`;
    }
}

// Export for use in modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { QuantumGates, Complex };
}
