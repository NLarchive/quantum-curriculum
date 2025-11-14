/**
 * Measurement Simulator
 * Simulates quantum measurements with statistical analysis
 */

class MeasurementSimulator {
    constructor() {
        this.results = [];
        this.experiments = [];
    }

    /**
     * Run measurement experiment
     * @param {QuantumState} state - Quantum state to measure
     * @param {number} shots - Number of measurements
     * @param {string} basis - Measurement basis ('Z', 'X', 'Y')
     * @returns {Object} Measurement results
     */
    runExperiment(state, shots = 1000, basis = 'Z') {
        const results = {
            basis,
            shots,
            outcomes: { '0': 0, '1': 0 },
            timestamp: new Date()
        };

        // Apply basis transformation if needed
        const measuredState = this.applyBasisTransform(state, basis);

        // Perform measurements
        for (let i = 0; i < shots; i++) {
            const outcome = measuredState.measure();
            results.outcomes[outcome]++;
        }

        // Calculate statistics
        results.probability0 = results.outcomes['0'] / shots;
        results.probability1 = results.outcomes['1'] / shots;
        results.expectedP0 = measuredState.getProbability0();
        results.expectedP1 = measuredState.getProbability1();
        results.error0 = Math.abs(results.probability0 - results.expectedP0);
        results.error1 = Math.abs(results.probability1 - results.expectedP1);

        this.results.push(results);
        return results;
    }

    /**
     * Apply measurement basis transformation
     * @param {QuantumState} state 
     * @param {string} basis 
     * @returns {QuantumState}
     */
    applyBasisTransform(state, basis) {
        if (basis === 'Z') {
            return state;
        }

        // For X basis: apply Hadamard
        if (basis === 'X') {
            const newAlpha = (state.alpha + state.beta) / Math.sqrt(2);
            const newBeta = (state.alpha - state.beta) / Math.sqrt(2);
            return new QuantumState(newAlpha, newBeta);
        }

        // For Y basis: apply S†H
        if (basis === 'Y') {
            const newAlpha = (state.alpha - state.beta) / Math.sqrt(2);
            const newBeta = (state.alpha + state.beta) / Math.sqrt(2);
            return new QuantumState(newAlpha, newBeta);
        }

        return state;
    }

    /**
     * Run sequential measurements
     * @param {QuantumState} initialState 
     * @param {Array<string>} bases - Array of measurement bases
     * @returns {Object}
     */
    runSequentialMeasurements(initialState, bases = ['Z', 'Z']) {
        const results = {
            initialState: initialState.toDiracNotation(),
            measurements: []
        };

        let currentState = initialState;

        bases.forEach((basis, index) => {
            const measurement = {
                step: index + 1,
                basis,
                stateBefore: currentState.toDiracNotation(),
                outcome: null,
                stateAfter: null
            };

            // Apply basis transformation
            const measuredState = this.applyBasisTransform(currentState, basis);
            
            // Perform measurement
            measurement.outcome = measuredState.measure();
            
            // Collapse state
            currentState = measuredState.collapse(measurement.outcome);
            measurement.stateAfter = currentState.toDiracNotation();

            results.measurements.push(measurement);
        });

        return results;
    }

    /**
     * Get statistical summary
     * @returns {Object}
     */
    getStatistics() {
        if (this.results.length === 0) {
            return null;
        }

        const latest = this.results[this.results.length - 1];
        const avgError = (latest.error0 + latest.error1) / 2;

        return {
            totalExperiments: this.results.length,
            latestResult: latest,
            averageError: avgError,
            convergence: avgError < 0.05 ? 'Good' : 'Fair'
        };
    }

    /**
     * Clear all results
     */
    reset() {
        this.results = [];
        this.experiments = [];
    }

    /**
     * Export results as CSV
     * @returns {string}
     */
    exportCSV() {
        const headers = 'Basis,Shots,Outcome0,Outcome1,Prob0,Prob1,Expected0,Expected1,Error0,Error1\n';
        const rows = this.results.map(r => 
            `${r.basis},${r.shots},${r.outcomes['0']},${r.outcomes['1']},${r.probability0.toFixed(4)},${r.probability1.toFixed(4)},${r.expectedP0.toFixed(4)},${r.expectedP1.toFixed(4)},${r.error0.toFixed(4)},${r.error1.toFixed(4)}`
        ).join('\n');
        
        return headers + rows;
    }

    /**
     * Visualize results as histogram
     * @param {string} containerId 
     */
    visualizeResults(containerId) {
        const container = document.getElementById(containerId);
        if (!container || this.results.length === 0) return;

        const latest = this.results[this.results.length - 1];
        
        const html = `
            <div class="measurement-histogram">
                <h4>Measurement Results (${latest.shots} shots, ${latest.basis} basis)</h4>
                <div class="histogram-bars">
                    <div class="histogram-bar">
                        <div class="bar" style="height: ${latest.probability0 * 200}px; background: var(--primary-color);">
                            <span>${latest.outcomes['0']}</span>
                        </div>
                        <label>|0⟩ (${(latest.probability0 * 100).toFixed(1)}%)</label>
                    </div>
                    <div class="histogram-bar">
                        <div class="bar" style="height: ${latest.probability1 * 200}px; background: var(--secondary-color);">
                            <span>${latest.outcomes['1']}</span>
                        </div>
                        <label>|1⟩ (${(latest.probability1 * 100).toFixed(1)}%)</label>
                    </div>
                </div>
                <div class="histogram-expected">
                    <small>Expected: |0⟩ = ${(latest.expectedP0 * 100).toFixed(1)}%, |1⟩ = ${(latest.expectedP1 * 100).toFixed(1)}%</small>
                </div>
            </div>
        `;
        
        container.innerHTML = html;
    }
}

/**
 * Entanglement Analyzer
 * Analyzes and visualizes entangled quantum states
 */
class EntanglementAnalyzer {
    /**
     * Create Bell state
     * @param {string} type - 'phi+', 'phi-', 'psi+', 'psi-'
     * @returns {Object}
     */
    static createBellState(type) {
        const states = {
            'phi+': {
                name: 'Φ⁺',
                equation: '(|00⟩ + |11⟩) / √2',
                amplitudes: { '00': 1/Math.sqrt(2), '01': 0, '10': 0, '11': 1/Math.sqrt(2) }
            },
            'phi-': {
                name: 'Φ⁻',
                equation: '(|00⟩ - |11⟩) / √2',
                amplitudes: { '00': 1/Math.sqrt(2), '01': 0, '10': 0, '11': -1/Math.sqrt(2) }
            },
            'psi+': {
                name: 'Ψ⁺',
                equation: '(|01⟩ + |10⟩) / √2',
                amplitudes: { '00': 0, '01': 1/Math.sqrt(2), '10': 1/Math.sqrt(2), '11': 0 }
            },
            'psi-': {
                name: 'Ψ⁻',
                equation: '(|01⟩ - |10⟩) / √2',
                amplitudes: { '00': 0, '01': 1/Math.sqrt(2), '10': -1/Math.sqrt(2), '11': 0 }
            }
        };

        return states[type] || states['phi+'];
    }

    /**
     * Measure entangled pair
     * @param {Object} bellState 
     * @returns {Object}
     */
    static measureEntangledPair(bellState) {
        const amplitudes = bellState.amplitudes;
        const outcomes = Object.keys(amplitudes);
        const probabilities = outcomes.map(outcome => 
            Math.pow(Math.abs(amplitudes[outcome]), 2)
        );

        // Select outcome based on probabilities
        const rand = Math.random();
        let cumulative = 0;
        let selectedOutcome = outcomes[0];

        for (let i = 0; i < probabilities.length; i++) {
            cumulative += probabilities[i];
            if (rand <= cumulative) {
                selectedOutcome = outcomes[i];
                break;
            }
        }

        return {
            outcome: selectedOutcome,
            qubit1: selectedOutcome[0],
            qubit2: selectedOutcome[1],
            correlation: selectedOutcome[0] === selectedOutcome[1] ? 'correlated' : 'anti-correlated'
        };
    }

    /**
     * Visualize entangled state
     * @param {string} containerId 
     * @param {Object} bellState 
     */
    static visualizeEntanglement(containerId, bellState) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const html = `
            <div class="entanglement-viz">
                <h4>Bell State: |${bellState.name}⟩ = ${bellState.equation}</h4>
                <div class="entangled-qubits">
                    <div class="qubit-box">
                        <div class="qubit-circle"></div>
                        <label>Qubit A</label>
                    </div>
                    <div class="entanglement-line"></div>
                    <div class="qubit-box">
                        <div class="qubit-circle"></div>
                        <label>Qubit B</label>
                    </div>
                </div>
                <div class="amplitude-table">
                    <table>
                        <thead>
                            <tr><th>Outcome</th><th>Amplitude</th><th>Probability</th></tr>
                        </thead>
                        <tbody>
                            ${Object.entries(bellState.amplitudes).map(([outcome, amp]) => `
                                <tr>
                                    <td>|${outcome}⟩</td>
                                    <td>${amp.toFixed(3)}</td>
                                    <td>${(Math.pow(amp, 2) * 100).toFixed(1)}%</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;

        container.innerHTML = html;
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { MeasurementSimulator, EntanglementAnalyzer };
}
