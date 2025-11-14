/**
 * Entanglement Controller
 * Manages entangled qubit states and Bell states
 */

class EntanglementController {
    constructor() {
        this.selectedBellState = 'phi-plus';
        this.qubitAState = null;
        this.qubitBState = null;
        this.isEntangled = false;
        this.measurementHistory = [];
        this.measurementCount = 0;
        this.correlationCount = 0;
        this.lastMeasurementA = null;
        this.lastMeasurementB = null;
    }

    /**
     * Create entangled pair (Bell state)
     * @param {string} bellStateType - Type of Bell state
     */
    createEntangledPair(bellStateType = 'phi-plus') {
        this.selectedBellState = bellStateType;
        this.isEntangled = true;

        // Initialize based on Bell state selection
        switch (bellStateType) {
            case 'phi-plus':
                // |Φ⁺⟩ = (|00⟩ + |11⟩)/√2
                this.qubitAState = new QuantumState(1/Math.sqrt(2), 0);
                this.qubitBState = new QuantumState(1/Math.sqrt(2), 0);
                break;
            case 'phi-minus':
                // |Φ⁻⟩ = (|00⟩ - |11⟩)/√2
                this.qubitAState = new QuantumState(1/Math.sqrt(2), 0);
                this.qubitBState = new QuantumState(1/Math.sqrt(2), 0);
                break;
            case 'psi-plus':
                // |Ψ⁺⟩ = (|01⟩ + |10⟩)/√2
                this.qubitAState = new QuantumState(0, 1/Math.sqrt(2));
                this.qubitBState = new QuantumState(1/Math.sqrt(2), 0);
                break;
            case 'psi-minus':
                // |Ψ⁻⟩ = (|01⟩ - |10⟩)/√2
                this.qubitAState = new QuantumState(0, 1/Math.sqrt(2));
                this.qubitBState = new QuantumState(1/Math.sqrt(2), 0);
                break;
        }

        this.resetMeasurements();
        this.updateVisualization();
        return this.getBellStateInfo();
    }

    /**
     * Separate qubits (break entanglement)
     */
    separateQubits() {
        this.isEntangled = false;
        this.qubitAState = new QuantumState(1, 0); // Reset to |0⟩
        this.qubitBState = new QuantumState(1, 0); // Reset to |0⟩
        this.resetMeasurements();
        this.updateVisualization();
    }

    /**
     * Measure qubit A and get result
     * @returns {string} Measurement outcome ('0' or '1')
     */
    measureQubitA() {
        if (!this.isEntangled) {
            return this.qubitAState.measure();
        }

        // Measure qubit A
        const outcomeA = this.qubitAState.measure();
        this.lastMeasurementA = outcomeA;

        // If entangled, qubit B is now determined
        if (this.isEntangled) {
            switch (this.selectedBellState) {
                case 'phi-plus':
                    // If A=0, then B=0; if A=1, then B=1
                    this.lastMeasurementB = outcomeA;
                    break;
                case 'phi-minus':
                    // If A=0, then B=0; if A=1, then B=1
                    this.lastMeasurementB = outcomeA;
                    break;
                case 'psi-plus':
                    // If A=0, then B=1; if A=1, then B=0
                    this.lastMeasurementB = outcomeA === '0' ? '1' : '0';
                    break;
                case 'psi-minus':
                    // If A=0, then B=1; if A=1, then B=0
                    this.lastMeasurementB = outcomeA === '0' ? '1' : '0';
                    break;
            }

            // Track for correlation calculation
            this.measurementHistory.push({ a: outcomeA, b: this.lastMeasurementB });
            this.measurementCount++;
            this.correlationCount++;
        }

        return outcomeA;
    }

    /**
     * Measure qubit B and get result
     * @returns {string} Measurement outcome ('0' or '1')
     */
    measureQubitB() {
        if (!this.isEntangled) {
            return this.qubitBState.measure();
        }

        // If A was already measured, B is determined
        if (this.lastMeasurementA !== null) {
            this.measurementCount++;
            return this.lastMeasurementB;
        }

        // Otherwise measure B and determine A
        const outcomeB = this.qubitBState.measure();
        this.lastMeasurementB = outcomeB;

        switch (this.selectedBellState) {
            case 'phi-plus':
                this.lastMeasurementA = outcomeB;
                break;
            case 'phi-minus':
                this.lastMeasurementA = outcomeB;
                break;
            case 'psi-plus':
                this.lastMeasurementA = outcomeB === '0' ? '1' : '0';
                break;
            case 'psi-minus':
                this.lastMeasurementA = outcomeB === '0' ? '1' : '0';
                break;
        }

        this.measurementHistory.push({ a: this.lastMeasurementA, b: outcomeB });
        this.measurementCount++;
        this.correlationCount++;

        return outcomeB;
    }

    /**
     * Get correlation percentage
     * @returns {number} Percentage (0-100)
     */
    getCorrelationPercentage() {
        if (this.measurementCount === 0) return 0;
        return Math.round((this.correlationCount / this.measurementCount) * 100);
    }

    /**
     * Get Bell state information
     * @returns {Object} Information about current Bell state
     */
    getBellStateInfo() {
        const info = {
            'phi-plus': {
                name: '|Φ⁺⟩ (Phi Plus)',
                formula: '(|00⟩ + |11⟩)/√2',
                description: 'Perfectly correlated: When you measure one qubit as 0, the other is always 0. When you measure 1, the other is always 1.',
                type: 'Perfectly Correlated'
            },
            'phi-minus': {
                name: '|Φ⁻⟩ (Phi Minus)',
                formula: '(|00⟩ - |11⟩)/√2',
                description: 'Anti-correlated: When you measure one qubit as 0, the other is always 0. When you measure 1, the other is always 1 (but with opposite phase).',
                type: 'Perfectly Correlated'
            },
            'psi-plus': {
                name: '|Ψ⁺⟩ (Psi Plus)',
                formula: '(|01⟩ + |10⟩)/√2',
                description: 'Complementary: When you measure one qubit as 0, the other is always 1. When you measure 1, the other is always 0.',
                type: 'Complementary'
            },
            'psi-minus': {
                name: '|Ψ⁻⟩ (Psi Minus)',
                formula: '(|01⟩ - |10⟩)/√2',
                description: 'Complementary Anti: When you measure one qubit as 0, the other is always 1. When you measure 1, the other is always 0 (but with opposite phase).',
                type: 'Complementary'
            }
        };

        return info[this.selectedBellState];
    }

    /**
     * Reset measurements
     */
    resetMeasurements() {
        this.measurementHistory = [];
        this.measurementCount = 0;
        this.correlationCount = 0;
        this.lastMeasurementA = null;
        this.lastMeasurementB = null;
    }

    /**
     * Run Bell test experiment
     * @param {number} shots - Number of measurements
     * @returns {Object} Experiment results
     */
    runBellTest(shots = 1000) {
        const results = {
            shots: shots,
            outcomes: { '00': 0, '01': 0, '10': 0, '11': 0 },
            correlations: 0,
            antiCorrelations: 0
        };

        for (let i = 0; i < shots; i++) {
            // Create fresh entangled pair each shot
            this.createEntangledPair(this.selectedBellState);
            const a = this.measureQubitA();
            const b = this.measureQubitB();
            const outcome = a + b;
            
            results.outcomes[outcome]++;

            // Track correlations
            if (a === b) {
                results.correlations++;
            } else {
                results.antiCorrelations++;
            }
        }

        return results;
    }

    /**
     * Update visualization (to be called by main.js)
     */
    updateVisualization() {
        const qubitAElement = document.getElementById('qubit-a-state');
        const qubitBElement = document.getElementById('qubit-b-state');
        const connectionLine = document.getElementById('connection-line');

        if (qubitAElement) {
            qubitAElement.textContent = this.qubitAState.toDiracNotation();
            if (this.isEntangled) {
                qubitAElement.parentElement.classList.add('entangled');
            } else {
                qubitAElement.parentElement.classList.remove('entangled');
            }
        }

        if (qubitBElement) {
            qubitBElement.textContent = this.qubitBState.toDiracNotation();
            if (this.isEntangled) {
                qubitBElement.parentElement.classList.add('entangled');
            } else {
                qubitBElement.parentElement.classList.remove('entangled');
            }
        }

        if (connectionLine) {
            if (this.isEntangled) {
                connectionLine.classList.add('entangled');
                connectionLine.classList.remove('separated');
            } else {
                connectionLine.classList.add('separated');
                connectionLine.classList.remove('entangled');
            }
        }

        // Update Bell state info
        const infoElement = document.getElementById('bell-state-info');
        if (infoElement && this.isEntangled) {
            const info = this.getBellStateInfo();
            infoElement.innerHTML = `
                <h4>${info.name}</h4>
                <p><strong>Formula:</strong> ${info.formula}</p>
                <p>${info.description}</p>
            `;
        }
    }

    /**
     * Format experiment results for display
     * @param {Object} results - Results from runBellTest
     * @returns {string} HTML formatted results
     */
    formatResults(results) {
        const correlationPercent = Math.round((results.correlations / results.shots) * 100);
        
        return `
            <div class="stat-row">
                <div class="stat-item">
                    <h4>|00⟩ Outcomes</h4>
                    <div class="stat-value">${results.outcomes['00']}</div>
                    <div class="stat-label">${((results.outcomes['00'] / results.shots) * 100).toFixed(1)}%</div>
                </div>
                <div class="stat-item">
                    <h4>|01⟩ Outcomes</h4>
                    <div class="stat-value">${results.outcomes['01']}</div>
                    <div class="stat-label">${((results.outcomes['01'] / results.shots) * 100).toFixed(1)}%</div>
                </div>
                <div class="stat-item">
                    <h4>|10⟩ Outcomes</h4>
                    <div class="stat-value">${results.outcomes['10']}</div>
                    <div class="stat-label">${((results.outcomes['10'] / results.shots) * 100).toFixed(1)}%</div>
                </div>
                <div class="stat-item">
                    <h4>|11⟩ Outcomes</h4>
                    <div class="stat-value">${results.outcomes['11']}</div>
                    <div class="stat-label">${((results.outcomes['11'] / results.shots) * 100).toFixed(1)}%</div>
                </div>
            </div>
            <div class="stat-row">
                <div class="stat-item" style="background: #e7f5ea;">
                    <h4>Correlations (Same Outcome)</h4>
                    <div class="stat-value" style="color: #51cf66;">${results.correlations}</div>
                    <div class="stat-label">${correlationPercent}%</div>
                </div>
                <div class="stat-item" style="background: #ffe0e0;">
                    <h4>Anti-Correlations (Different)</h4>
                    <div class="stat-value" style="color: #ff6b6b;">${results.antiCorrelations}</div>
                    <div class="stat-label">${(100 - correlationPercent)}%</div>
                </div>
            </div>
        `;
    }
}

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = EntanglementController;
}
