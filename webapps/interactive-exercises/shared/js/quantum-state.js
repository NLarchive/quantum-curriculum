/**
 * Quantum State Manager
 * Handles quantum state calculations and transformations
 */

class QuantumState {
    /**
     * Create a quantum state
     * @param {number} alpha - Amplitude for |0⟩
     * @param {number} beta - Amplitude for |1⟩
     */
    constructor(alpha = 1, beta = 0) {
        this.alpha = alpha;
        this.beta = beta;
        this.normalize();
    }

    /**
     * Normalize the state to ensure |α|² + |β|² = 1
     */
    normalize() {
        const magnitude = Math.sqrt(this.alpha ** 2 + this.beta ** 2);
        if (magnitude > 0) {
            this.alpha /= magnitude;
            this.beta /= magnitude;
        }
    }

    /**
     * Get probability of measuring |0⟩
     * @returns {number} Probability between 0 and 1
     */
    getProbability0() {
        return this.alpha ** 2;
    }

    /**
     * Get probability of measuring |1⟩
     * @returns {number} Probability between 0 and 1
     */
    getProbability1() {
        return this.beta ** 2;
    }

    /**
     * Perform a measurement and collapse the state
     * @returns {string} '0' or '1'
     */
    measure() {
        const rand = Math.random();
        return rand < this.getProbability0() ? '0' : '1';
    }

    /**
     * Collapse state to definite value
     * @param {string} outcome - '0' or '1'
     */
    collapse(outcome) {
        if (outcome === '0') {
            this.alpha = 1;
            this.beta = 0;
        } else {
            this.alpha = 0;
            this.beta = 1;
        }
    }

    /**
     * Create state from probabilities
     * @param {number} prob0 - Probability of |0⟩ (0 to 1)
     * @returns {QuantumState}
     */
    static fromProbability(prob0) {
        const alpha = Math.sqrt(prob0);
        const beta = Math.sqrt(1 - prob0);
        return new QuantumState(alpha, beta);
    }

    /**
     * Get Dirac notation representation
     * @returns {string}
     */
    toDiracNotation() {
        const epsilon = 1e-10;
        
        // Check for basis states with epsilon tolerance
        if (Math.abs(this.beta) < epsilon) return '|0⟩';
        if (Math.abs(this.alpha) < epsilon) return '|1⟩';
        
        // Format amplitudes
        const alphaStr = this.alpha.toFixed(3);
        const betaAbsStr = Math.abs(this.beta).toFixed(3);
        const betaSign = this.beta < -epsilon ? '-' : '+';
        
        return `${alphaStr}|0⟩ ${betaSign} ${betaAbsStr}|1⟩`;
    }

    /**
     * Common quantum states
     */
    static get ZERO() {
        return new QuantumState(1, 0);
    }

    static get ONE() {
        return new QuantumState(0, 1);
    }

    static get PLUS() {
        return new QuantumState(1 / Math.sqrt(2), 1 / Math.sqrt(2));
    }

    static get MINUS() {
        return new QuantumState(1 / Math.sqrt(2), -1 / Math.sqrt(2));
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = QuantumState;
}
