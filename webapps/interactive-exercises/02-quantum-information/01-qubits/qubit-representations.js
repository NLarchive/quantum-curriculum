/**
 * QubitRepresentations
 * Handles different mathematical representations of qubits
 */
class QubitRepresentations {
    constructor() {
        this.currentState = null;
        this.states = {
            '0': {
                name: '|0⟩ (Computational basis)',
                ket: '|0⟩',
                vector: [1, 0],
                alpha: 1,
                beta: 0,
                prob0: 100,
                prob1: 0,
                description: 'Basis state zero',
                bloch: { theta: 0, phi: 0 }
            },
            '1': {
                name: '|1⟩ (Computational basis)',
                ket: '|1⟩',
                vector: [0, 1],
                alpha: 0,
                beta: 1,
                prob0: 0,
                prob1: 100,
                description: 'Basis state one',
                bloch: { theta: 180, phi: 0 }
            },
            'plus': {
                name: '|+⟩ (Superposition)',
                ket: '|+⟩ = (|0⟩ + |1⟩)/√2',
                vector: [1/Math.sqrt(2), 1/Math.sqrt(2)],
                alpha: 1/Math.sqrt(2),
                beta: 1/Math.sqrt(2),
                prob0: 50,
                prob1: 50,
                description: 'Superposition of 0 and 1',
                bloch: { theta: 90, phi: 0 }
            },
            'minus': {
                name: '|-⟩ (Superposition)',
                ket: '|-⟩ = (|0⟩ - |1⟩)/√2',
                vector: [1/Math.sqrt(2), -1/Math.sqrt(2)],
                alpha: 1/Math.sqrt(2),
                beta: -1/Math.sqrt(2),
                prob0: 50,
                prob1: 50,
                description: 'Superposition with phase difference',
                bloch: { theta: 90, phi: 180 }
            }
        };
        
        this.setCurrentState('0');
    }

    /**
     * Set the current state
     * @param {string} stateKey - Key of state ('0', '1', 'plus', 'minus')
     */
    setCurrentState(stateKey) {
        if (stateKey in this.states) {
            this.currentState = this.states[stateKey];
            return true;
        }
        return false;
    }

    /**
     * Get current state information
     * @returns {object} Current state object
     */
    getCurrentState() {
        return this.currentState;
    }

    /**
     * Get all available states
     * @returns {object} All states
     */
    getAllStates() {
        return this.states;
    }

    /**
     * Get vector representation
     * @param {string} stateKey - (optional) specific state
     * @returns {array} [real, imag] components for each basis
     */
    getVectorRepresentation(stateKey = null) {
        const state = stateKey ? this.states[stateKey] : this.currentState;
        if (!state) return null;

        return {
            components: state.vector,
            formatted: `[${state.alpha.toFixed(3)}, ${state.beta.toFixed(3)}]^T`,
            amplitude0: state.alpha,
            amplitude1: state.beta
        };
    }

    /**
     * Get ket notation
     * @param {string} stateKey - (optional) specific state
     * @returns {string} Ket notation string
     */
    getKetNotation(stateKey = null) {
        const state = stateKey ? this.states[stateKey] : this.currentState;
        if (!state) return null;

        return {
            ket: state.ket,
            name: state.name,
            description: state.description
        };
    }

    /**
     * Get probability information
     * @param {string} stateKey - (optional) specific state
     * @returns {object} Probabilities for measuring 0 and 1
     */
    getProbabilities(stateKey = null) {
        const state = stateKey ? this.states[stateKey] : this.currentState;
        if (!state) return null;

        const prob0 = state.prob0;
        const prob1 = state.prob1;

        return {
            prob0: prob0,
            prob1: prob1,
            prob0_fraction: this.getProbabilityFraction(prob0),
            prob1_fraction: this.getProbabilityFraction(prob1),
            prob0_percentage: prob0.toFixed(1) + '%',
            prob1_percentage: prob1.toFixed(1) + '%'
        };
    }

    /**
     * Get probability as fraction
     * @param {number} percentage - Probability percentage
     * @returns {string} Fraction representation
     */
    getProbabilityFraction(percentage) {
        const fractions = {
            0: '0',
            50: '1/2',
            100: '1'
        };
        return fractions[percentage] || percentage.toFixed(1) + '%';
    }

    /**
     * Get matrix representation (for showing density matrix)
     * @param {string} stateKey - (optional) specific state
     * @returns {array} 2x2 density matrix
     */
    getDensityMatrix(stateKey = null) {
        const state = stateKey ? this.states[stateKey] : this.currentState;
        if (!state) return null;

        const a = state.alpha;
        const b = state.beta;

        // |ψ⟩⟨ψ| density matrix
        return [
            [a * a, a * b],
            [b * a, b * b]
        ];
    }

    /**
     * Get Bloch sphere coordinates
     * @param {string} stateKey - (optional) specific state
     * @returns {object} Bloch coordinates (theta, phi, r)
     */
    getBlochCoordinates(stateKey = null) {
        const state = stateKey ? this.states[stateKey] : this.currentState;
        if (!state) return null;

        return {
            theta: state.bloch.theta,
            phi: state.bloch.phi,
            r: 1,
            theta_rad: (state.bloch.theta * Math.PI) / 180,
            phi_rad: (state.bloch.phi * Math.PI) / 180
        };
    }

    /**
     * Get Bloch vector components
     * @param {string} stateKey - (optional) specific state
     * @returns {object} x, y, z components
     */
    getBlochVector(stateKey = null) {
        const bloch = this.getBlochCoordinates(stateKey);
        if (!bloch) return null;

        const theta = bloch.theta_rad;
        const phi = bloch.phi_rad;

        return {
            x: Math.sin(theta) * Math.cos(phi),
            y: Math.sin(theta) * Math.sin(phi),
            z: Math.cos(theta),
            formatted: `(${(Math.sin(theta) * Math.cos(phi)).toFixed(3)}, ${(Math.sin(theta) * Math.sin(phi)).toFixed(3)}, ${Math.cos(theta).toFixed(3)})`
        };
    }

    /**
     * Get full mathematical representation as HTML
     * @param {string} stateKey - (optional) specific state
     * @returns {string} HTML formatted representation
     */
    getFullRepresentation(stateKey = null) {
        const state = stateKey ? this.states[stateKey] : this.currentState;
        if (!state) return '';

        const ket = this.getKetNotation(stateKey);
        const vector = this.getVectorRepresentation(stateKey);
        const prob = this.getProbabilities(stateKey);
        const bloch = this.getBlochCoordinates(stateKey);

        let html = `
<div class="full-representation">
    <h4>${ket.name}</h4>
    
    <div class="rep-subsection">
        <strong>Ket Notation:</strong><br>
        $\\psi = ${ket.ket}$
    </div>
    
    <div class="rep-subsection">
        <strong>Vector Form:</strong><br>
        $|\\psi\\rangle = \\begin{pmatrix} ${state.alpha.toFixed(3)} \\\\ ${state.beta.toFixed(3)} \\end{pmatrix}$
    </div>
    
    <div class="rep-subsection">
        <strong>Measurement Probabilities:</strong><br>
        P(0) = |α|² = ${prob.prob0_percentage}<br>
        P(1) = |β|² = ${prob.prob1_percentage}
    </div>
    
    <div class="rep-subsection">
        <strong>Bloch Sphere:</strong><br>
        θ = ${bloch.theta}°, φ = ${bloch.phi}°
    </div>
</div>
        `;

        return html;
    }

    /**
     * Compare two states
     * @param {string} state1Key - First state key
     * @param {string} state2Key - Second state key
     * @returns {object} Comparison
     */
    compareStates(state1Key, state2Key) {
        const state1 = this.states[state1Key];
        const state2 = this.states[state2Key];

        if (!state1 || !state2) return null;

        const prob1 = this.getProbabilities(state1Key);
        const prob2 = this.getProbabilities(state2Key);

        return {
            state1: state1.name,
            state2: state2.name,
            prob0_same: prob1.prob0 === prob2.prob0,
            prob1_same: prob1.prob1 === prob2.prob1,
            prob0_diff: Math.abs(prob1.prob0 - prob2.prob0),
            prob1_diff: Math.abs(prob1.prob1 - prob2.prob1),
            orthogonal: this.areOrthogonal(state1Key, state2Key)
        };
    }

    /**
     * Check if two states are orthogonal
     * @param {string} state1Key - First state key
     * @param {string} state2Key - Second state key
     * @returns {boolean} True if orthogonal
     */
    areOrthogonal(state1Key, state2Key) {
        const vec1 = this.getVectorRepresentation(state1Key);
        const vec2 = this.getVectorRepresentation(state2Key);

        if (!vec1 || !vec2) return false;

        // Inner product
        const dotProduct = vec1.amplitude0 * vec2.amplitude0 + 
                          vec1.amplitude1 * vec2.amplitude1;

        return Math.abs(dotProduct) < 1e-10;
    }

    /**
     * Get educational explanation
     * @param {string} stateKey - (optional) specific state
     * @returns {string} HTML explanation
     */
    getExplanation(stateKey = null) {
        const state = stateKey ? this.states[stateKey] : this.currentState;
        if (!state) return '';

        const explanations = {
            '0': `<h4>State |0⟩</h4>
<p>This is a basis state - a definite, classical state. If you measure this qubit, 
you will always get outcome 0.</p>
<p>In vector form: |0⟩ = (1, 0)^T</p>
<p>On the Bloch sphere, |0⟩ is at the north pole.</p>`,
            
            '1': `<h4>State |1⟩</h4>
<p>The other basis state - equally definite as |0⟩. Measurement always gives 1.</p>
<p>In vector form: |1⟩ = (0, 1)^T</p>
<p>On the Bloch sphere, |1⟩ is at the south pole.</p>`,
            
            'plus': `<h4>State |+⟩</h4>
<p>A superposition state: equal combination of |0⟩ and |1⟩.</p>
<p>Ket: |+⟩ = (|0⟩ + |1⟩)/√2</p>
<p>Measurement gives 50% chance of 0, 50% chance of 1.</p>
<p>On the Bloch sphere, |+⟩ is on the equator, pointing in the +X direction.</p>`,
            
            'minus': `<h4>State |-⟩</h4>
<p>Another superposition: |0⟩ minus |1⟩ (with a negative phase).</p>
<p>Ket: |-⟩ = (|0⟩ - |1⟩)/√2</p>
<p>Measurement probabilities are the same as |+⟩ (50/50), but the phase matters for gates.</p>
<p>On the Bloch sphere, |-⟩ is on the equator, pointing in the -X direction.</p>`
        };

        return explanations[stateKey] || explanations['0'];
    }
}

// Export for use in modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = QubitRepresentations;
}
