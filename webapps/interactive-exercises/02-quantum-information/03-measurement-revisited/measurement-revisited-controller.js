/**
 * Measurement Revisited Controller
 * Advanced measurement topics: projectors, expectation values, observables
 */

class MeasurementRevisitedController {
    constructor() {
        this.state = [1, 0]; // Start with |0⟩
        this.measurementHistory = [];
    }

    /**
     * Define observable with matrix representation
     */
    getObservable(name) {
        const observables = {
            'Z': {
                name: 'Pauli-Z',
                matrix: [[1, 0], [0, -1]],
                eigenvalues: [1, -1],
                eigenstates: ['|0⟩', '|1⟩']
            },
            'X': {
                name: 'Pauli-X',
                matrix: [[0, 1], [1, 0]],
                eigenvalues: [1, -1],
                eigenstates: ['|+⟩', '|-⟩']
            },
            'Y': {
                name: 'Pauli-Y',
                matrix: [[0, {real: 0, imag: -1}], [{real: 0, imag: 1}, 0]],
                eigenvalues: [1, -1],
                eigenstates: ['|+i⟩', '|-i⟩']
            }
        };
        return observables[name];
    }

    /**
     * Calculate expectation value ⟨ψ|O|ψ⟩
     */
    calculateExpectationValue(observable) {
        const O = observable.matrix;
        
        // For real eigenstates: ⟨O⟩ = Σᵢ |⟨i|ψ⟩|² eigenvalueᵢ
        let expectation = 0;
        for (let i = 0; i < observable.eigenvalues.length; i++) {
            const prob = this.getEigenstateProbability(observable, i);
            expectation += prob * observable.eigenvalues[i];
        }
        return expectation;
    }

    /**
     * Get probability of measuring each eigenvalue
     */
    getMeasurementProbabilities(observable) {
        const probs = [];
        for (let i = 0; i < observable.eigenvalues.length; i++) {
            probs.push({
                eigenvalue: observable.eigenvalues[i],
                eigenstate: observable.eigenstates[i],
                probability: this.getEigenstateProbability(observable, i)
            });
        }
        return probs;
    }

    /**
     * Get probability of eigenstate
     */
    getEigenstateProbability(observable, index) {
        // Simplified for |0⟩ and |1⟩ basis
        if (observable.name === 'Pauli-Z') {
            return index === 0 ? this.state[0]**2 : this.state[1]**2;
        }
        // For X and Y: |+⟩ = (|0⟩ + |1⟩)/√2, |-⟩ = (|0⟩ - |1⟩)/√2
        const coeff = 1/Math.sqrt(2);
        const plus_coeff = coeff * this.state[0] + coeff * this.state[1];
        const minus_coeff = coeff * this.state[0] - coeff * this.state[1];
        
        return index === 0 ? plus_coeff**2 : minus_coeff**2;
    }

    /**
     * Perform measurement with projection
     */
    measureWithProjection(observable) {
        const probs = this.getMeasurementProbabilities(observable);
        const rand = Math.random();
        let cumulative = 0;
        
        for (let i = 0; i < probs.length; i++) {
            cumulative += probs[i].probability;
            if (rand < cumulative) {
                const measurement = {
                    observable: observable.name,
                    eigenvalue: probs[i].eigenvalue,
                    eigenstate: probs[i].eigenstate,
                    probability: probs[i].probability,
                    timestamp: new Date().getTime()
                };
                
                this.measurementHistory.push(measurement);
                return measurement;
            }
        }
    }

    /**
     * Calculate variance of observable
     */
    calculateVariance(observable) {
        const E = this.calculateExpectationValue(observable);
        const probs = this.getMeasurementProbabilities(observable);
        
        let variance = 0;
        for (let i = 0; i < probs.length; i++) {
            const eigenvalue = observable.eigenvalues[i];
            variance += probs[i].probability * (eigenvalue - E)**2;
        }
        return variance;
    }

    /**
     * Calculate uncertainty
     */
    calculateUncertainty(observable) {
        return Math.sqrt(this.calculateVariance(observable));
    }

    /**
     * Create superposition state
     */
    setSuperpositionState(prob0) {
        const sqrt_prob0 = Math.sqrt(prob0);
        const sqrt_prob1 = Math.sqrt(1 - prob0);
        this.state = [sqrt_prob0, sqrt_prob1];
    }

    /**
     * Reset state
     */
    reset() {
        this.state = [1, 0];
        this.measurementHistory = [];
    }
}

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MeasurementRevisitedController;
}
