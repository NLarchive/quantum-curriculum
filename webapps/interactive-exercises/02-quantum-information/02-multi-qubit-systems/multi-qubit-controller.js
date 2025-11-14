/**
 * Multi-Qubit System Controller
 * Manages two and three-qubit systems, tensor products, and entanglement visualization
 */

class MultiQubitController {
    constructor() {
        this.numQubits = 2;
        this.state = null;
        this.selectedBasis = 'computational';
        this.measurementHistory = [];
        this.initializeState();
    }

    /**
     * Initialize quantum state
     */
    initializeState() {
        // For 2 qubits: |00⟩
        // For 3 qubits: |000⟩
        const size = Math.pow(2, this.numQubits);
        this.state = new Array(size).fill(0);
        this.state[0] = 1;
    }

    /**
     * Get basis states for given number of qubits
     */
    getBasisStates() {
        const numStates = Math.pow(2, this.numQubits);
        const states = [];
        for (let i = 0; i < numStates; i++) {
            states.push({
                index: i,
                label: this.indexToBinaryLabel(i),
                amplitude: this.state[i],
                probability: Math.abs(this.state[i]) ** 2
            });
        }
        return states;
    }

    /**
     * Convert index to binary label
     */
    indexToBinaryLabel(index) {
        return index.toString(2).padStart(this.numQubits, '0');
    }

    /**
     * Create tensor product of two single-qubit states
     */
    createTensorProduct(state1, state2) {
        const result = [];
        for (let i = 0; i < state1.length; i++) {
            for (let j = 0; j < state2.length; j++) {
                result.push(state1[i] * state2[j]);
            }
        }
        return result;
    }

    /**
     * Create Bell state
     */
    createBellState(type) {
        const sqrt2 = Math.sqrt(2);
        let state = new Array(4).fill(0);
        
        switch(type) {
            case 'phi-plus':
                // (|00⟩ + |11⟩)/√2
                state[0] = 1 / sqrt2;
                state[3] = 1 / sqrt2;
                break;
            case 'phi-minus':
                // (|00⟩ - |11⟩)/√2
                state[0] = 1 / sqrt2;
                state[3] = -1 / sqrt2;
                break;
            case 'psi-plus':
                // (|01⟩ + |10⟩)/√2
                state[1] = 1 / sqrt2;
                state[2] = 1 / sqrt2;
                break;
            case 'psi-minus':
                // (|01⟩ - |10⟩)/√2
                state[1] = 1 / sqrt2;
                state[2] = -1 / sqrt2;
                break;
        }
        this.state = state;
        return state;
    }

    /**
     * Create GHZ state for 3 qubits
     */
    createGHZState() {
        const sqrt2 = Math.sqrt(2);
        const state = new Array(8).fill(0);
        state[0] = 1 / sqrt2;  // |000⟩
        state[7] = 1 / sqrt2;  // |111⟩
        this.state = state;
        return state;
    }

    /**
     * Measure complete system
     */
    measureSystem() {
        const probs = this.state.map(amp => Math.abs(amp) ** 2);
        const rand = Math.random();
        let cumulative = 0;
        
        for (let i = 0; i < probs.length; i++) {
            cumulative += probs[i];
            if (rand < cumulative) {
                this.measurementHistory.push({
                    outcome: i,
                    label: this.indexToBinaryLabel(i),
                    timestamp: new Date().getTime()
                });
                
                // Collapse state
                this.state = new Array(this.state.length).fill(0);
                this.state[i] = 1;
                
                return {
                    outcome: i,
                    label: this.indexToBinaryLabel(i),
                    probability: probs[i]
                };
            }
        }
    }

    /**
     * Measure first qubit only
     */
    measureFirstQubit() {
        // Probability of measuring 0 on first qubit
        let prob0 = 0;
        const half = Math.pow(2, this.numQubits - 1);
        
        for (let i = 0; i < half; i++) {
            prob0 += Math.abs(this.state[i]) ** 2;
        }
        
        const rand = Math.random();
        const outcome = rand < prob0 ? 0 : 1;
        
        // Collapse to measured subspace
        const newState = new Array(this.state.length).fill(0);
        const offset = outcome * half;
        
        let norm = 0;
        for (let i = 0; i < half; i++) {
            const idx = offset + i;
            norm += Math.abs(this.state[idx]) ** 2;
        }
        
        norm = Math.sqrt(norm);
        
        for (let i = 0; i < half; i++) {
            const idx = offset + i;
            newState[idx] = this.state[idx] / norm;
        }
        
        this.state = newState;
        
        return {
            qubit: 0,
            outcome: outcome,
            probability: outcome === 0 ? prob0 : 1 - prob0
        };
    }

    /**
     * Calculate entanglement entropy
     */
    calculateEntanglementEntropy() {
        // Trace out second qubit to get reduced density matrix of first qubit
        const half = Math.pow(2, this.numQubits - 1);
        const rho = [[0, 0], [0, 0]];
        
        for (let i = 0; i < half; i++) {
            for (let j = 0; j < half; j++) {
                for (let k = 0; k < half; k++) {
                    rho[i][j] += this.state[i * half + k] * 
                                 Math.conj(this.state[j * half + k]);
                }
            }
        }
        
        // Calculate eigenvalues of reduced density matrix
        const trace = rho[0][0] + rho[1][1];
        const det = rho[0][0] * rho[1][1] - rho[0][1] * rho[1][0];
        
        const lambda1 = (trace + Math.sqrt(trace * trace - 4 * det)) / 2;
        const lambda2 = (trace - Math.sqrt(trace * trace - 4 * det)) / 2;
        
        // Von Neumann entropy: -Σ λᵢ log₂(λᵢ)
        let entropy = 0;
        [lambda1, lambda2].forEach(lambda => {
            if (lambda > 1e-10) {
                entropy -= lambda * Math.log2(lambda);
            }
        });
        
        return entropy;
    }

    /**
     * Check if state is separable
     */
    isSeparable() {
        const entropy = this.calculateEntanglementEntropy();
        return entropy < 1e-6; // Separable if entropy ≈ 0
    }

    /**
     * Get state visualization data
     */
    getVisualizationData() {
        const states = this.getBasisStates();
        return {
            numQubits: this.numQubits,
            states: states,
            maxProbability: Math.max(...states.map(s => s.probability)),
            entropy: this.calculateEntanglementEntropy(),
            isSeparable: this.isSeparable()
        };
    }

    /**
     * Reset state
     */
    reset() {
        this.measurementHistory = [];
        this.initializeState();
    }
}

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MultiQubitController;
}
