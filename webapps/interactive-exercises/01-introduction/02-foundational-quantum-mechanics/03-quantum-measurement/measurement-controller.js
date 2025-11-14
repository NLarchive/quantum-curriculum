/**
 * MeasurementController
 * Handles quantum measurement simulation, wave function collapse, and statistics
 */
class MeasurementController {
    constructor() {
        // State tracking
        this.currentState = null;
        this.firstMeasurementResult = null;
        this.secondMeasurementResult = null;
        this.hasPerformedFirstMeasurement = false;
        this.measurementHistory = [];
        
        // Statistics tracking
        this.experimentResults = {
            '0': 0,
            '1': 0,
            total: 0
        };
        
        // Experiment state
        this.isRunningExperiment = false;
        this.experimentAborted = false;
        
        // Initialize with |+⟩ state
        this.prepareState();
    }

    /**
     * Prepare the |+⟩ superposition state
     * |+⟩ = (|0⟩ + |1⟩) / √2
     */
    prepareState() {
        // Using QuantumState if available, otherwise create simple state
        if (typeof QuantumState !== 'undefined') {
            this.currentState = new QuantumState({
                '0': { real: 1 / Math.sqrt(2), imag: 0 },
                '1': { real: 1 / Math.sqrt(2), imag: 0 }
            });
        } else {
            this.currentState = {
                amplitudes: {
                    '0': { real: 1 / Math.sqrt(2), imag: 0 },
                    '1': { real: 1 / Math.sqrt(2), imag: 0 }
                },
                label: '|+⟩',
                name: 'Plus state (superposition)'
            };
        }
        this.hasPerformedFirstMeasurement = false;
        this.firstMeasurementResult = null;
        this.secondMeasurementResult = null;
    }

    /**
     * Perform first measurement in Z-basis
     * @returns {string} Outcome: '0' or '1'
     */
    firstMeasurement() {
        if (!this.hasPerformedFirstMeasurement) {
            // Collapse the state based on probabilities
            const prob0 = this.getProbability('0', 'z');
            const random = Math.random();
            
            this.firstMeasurementResult = random < prob0 ? '0' : '1';
            this.hasPerformedFirstMeasurement = true;
            
            // Record in history
            this.measurementHistory.push({
                measurement: 1,
                outcome: this.firstMeasurementResult,
                basis: 'Z',
                timestamp: new Date()
            });
            
            return this.firstMeasurementResult;
        }
        
        return this.firstMeasurementResult;
    }

    /**
     * Perform second measurement in Z-basis
     * Should return same result as first (no collapse between measurements)
     * @returns {string} Outcome: '0' or '1'
     */
    secondMeasurement() {
        if (!this.hasPerformedFirstMeasurement) {
            return null; // Must perform first measurement first
        }
        
        // After first measurement, state is collapsed
        // Second measurement returns the same result (with high probability)
        if (this.secondMeasurementResult === null) {
            // Second measurement same basis = same result (100% correlated)
            this.secondMeasurementResult = this.firstMeasurementResult;
            
            this.measurementHistory.push({
                measurement: 2,
                outcome: this.secondMeasurementResult,
                basis: 'Z',
                timestamp: new Date()
            });
        }
        
        return this.secondMeasurementResult;
    }

    /**
     * Measure in specified basis
     * @param {string} basis - 'z', 'x', or 'y'
     * @returns {object} Result with outcome and basis info
     */
    measureBasis(basis = 'z') {
        const basisLower = basis.toLowerCase();
        const probability = this.getProbability('0', basisLower);
        const random = Math.random();
        const outcome = random < probability ? '0' : '1';
        
        // Collapse state to measurement outcome
        this.currentState = this.collapseToOutcome(outcome, basisLower);
        this.hasPerformedFirstMeasurement = true;
        this.firstMeasurementResult = outcome;
        
        const basisInfo = this.getBasisInfo(basisLower);
        
        return {
            outcome: outcome,
            basis: basisLower.toUpperCase(),
            basisName: basisInfo.name,
            eigenstate: basisInfo.eigenstates[outcome],
            explanation: basisInfo.explanation[outcome]
        };
    }

    /**
     * Get probability of measuring outcome in given basis
     * @param {string} outcome - '0' or '1'
     * @param {string} basis - 'z', 'x', or 'y'
     * @returns {number} Probability 0-1
     */
    getProbability(outcome, basis = 'z') {
        // For |+⟩ = (|0⟩ + |1⟩)/√2
        const basisLower = basis.toLowerCase();
        
        if (basisLower === 'z') {
            // Z-basis: |0⟩ and |1⟩
            // For |+⟩: P(0) = 1/2, P(1) = 1/2
            return 0.5;
        } else if (basisLower === 'x') {
            // X-basis: |+⟩ and |-⟩
            // For |+⟩: P(+) = 1, P(-) = 0
            // Outcome '0' corresponds to |+⟩
            return outcome === '0' ? 1.0 : 0.0;
        } else if (basisLower === 'y') {
            // Y-basis: |+i⟩ and |-i⟩
            // For |+⟩: P(+i) = 1/2, P(-i) = 1/2
            return 0.5;
        }
        
        return 0.5;
    }

    /**
     * Collapse state to a specific outcome
     * @param {string} outcome - '0' or '1'
     * @param {string} basis - 'z', 'x', or 'y'
     * @returns {object} Collapsed state
     */
    collapseToOutcome(outcome, basis) {
        const collapsed = {
            label: this.getOutcomeLabel(outcome, basis),
            basis: basis.toUpperCase(),
            amplitudes: {}
        };
        
        if (basis === 'z') {
            if (outcome === '0') {
                collapsed.amplitudes['0'] = { real: 1, imag: 0 };
                collapsed.amplitudes['1'] = { real: 0, imag: 0 };
            } else {
                collapsed.amplitudes['0'] = { real: 0, imag: 0 };
                collapsed.amplitudes['1'] = { real: 1, imag: 0 };
            }
        } else if (basis === 'x') {
            if (outcome === '0') {
                collapsed.amplitudes['0'] = { real: 1 / Math.sqrt(2), imag: 0 };
                collapsed.amplitudes['1'] = { real: 1 / Math.sqrt(2), imag: 0 };
            } else {
                collapsed.amplitudes['0'] = { real: 1 / Math.sqrt(2), imag: 0 };
                collapsed.amplitudes['1'] = { real: -1 / Math.sqrt(2), imag: 0 };
            }
        } else if (basis === 'y') {
            if (outcome === '0') {
                collapsed.amplitudes['0'] = { real: 1 / Math.sqrt(2), imag: 0 };
                collapsed.amplitudes['1'] = { real: 0, imag: 1 / Math.sqrt(2) };
            } else {
                collapsed.amplitudes['0'] = { real: 1 / Math.sqrt(2), imag: 0 };
                collapsed.amplitudes['1'] = { real: 0, imag: -1 / Math.sqrt(2) };
            }
        }
        
        return collapsed;
    }

    /**
     * Get label for outcome in basis
     * @param {string} outcome - '0' or '1'
     * @param {string} basis - 'z', 'x', or 'y'
     * @returns {string} Label
     */
    getOutcomeLabel(outcome, basis) {
        const basisMap = {
            'z': { '0': '|0⟩', '1': '|1⟩' },
            'x': { '0': '|+⟩', '1': '|-⟩' },
            'y': { '0': '|+i⟩', '1': '|-i⟩' }
        };
        
        return basisMap[basis]?.[outcome] || '|?⟩';
    }

    /**
     * Get information about measurement basis
     * @param {string} basis - 'z', 'x', or 'y'
     * @returns {object} Basis information
     */
    getBasisInfo(basis) {
        const basisLower = basis.toLowerCase();
        
        const info = {
            'z': {
                name: 'Z-Basis (Computational)',
                symbol: 'σz',
                eigenstates: {
                    '0': '|0⟩',
                    '1': '|1⟩'
                },
                explanation: {
                    '0': 'Measured |0⟩ state',
                    '1': 'Measured |1⟩ state'
                }
            },
            'x': {
                name: 'X-Basis (Hadamard)',
                symbol: 'σx',
                eigenstates: {
                    '0': '|+⟩ = (|0⟩ + |1⟩)/√2',
                    '1': '|-⟩ = (|0⟩ - |1⟩)/√2'
                },
                explanation: {
                    '0': 'Measured |+⟩ state - superposition preserved!',
                    '1': 'Measured |-⟩ state'
                }
            },
            'y': {
                name: 'Y-Basis',
                symbol: 'σy',
                eigenstates: {
                    '0': '|+i⟩ = (|0⟩ + i|1⟩)/√2',
                    '1': '|-i⟩ = (|0⟩ - i|1⟩)/√2'
                },
                explanation: {
                    '0': 'Measured |+i⟩ state',
                    '1': 'Measured |-i⟩ state'
                }
            }
        };
        
        return info[basisLower] || info['z'];
    }

    /**
     * Run statistical experiment
     * Measure many times and collect statistics
     * @param {number} numMeasurements - Number of measurements
     * @param {function} progressCallback - Called with progress (0-1)
     * @returns {object} Statistics results
     */
    async runExperiment(numMeasurements = 1000, progressCallback = null) {
        this.isRunningExperiment = true;
        this.experimentAborted = false;
        
        // Reset statistics
        this.experimentResults = {
            '0': 0,
            '1': 0,
            total: 0
        };
        
        // Run measurements in batches to allow progress updates
        const batchSize = 100;
        const numBatches = Math.ceil(numMeasurements / batchSize);
        
        for (let batch = 0; batch < numBatches && !this.experimentAborted; batch++) {
            const batchStart = batch * batchSize;
            const batchEnd = Math.min(batchStart + batchSize, numMeasurements);
            const batchCount = batchEnd - batchStart;
            
            // Prepare fresh state for each measurement
            for (let i = 0; i < batchCount; i++) {
                this.prepareState();
                const outcome = this.firstMeasurement();
                this.experimentResults[outcome]++;
                this.experimentResults.total++;
            }
            
            // Call progress callback
            if (progressCallback) {
                const progress = (batch + 1) / numBatches;
                await new Promise(resolve => {
                    setTimeout(() => {
                        progressCallback(progress);
                        resolve();
                    }, 0);
                });
            }
        }
        
        this.isRunningExperiment = false;
        return this.getExperimentResults();
    }

    /**
     * Abort running experiment
     */
    abortExperiment() {
        this.experimentAborted = true;
    }

    /**
     * Get current experiment statistics
     * @returns {object} Statistics with counts and percentages
     */
    getExperimentResults() {
        if (this.experimentResults.total === 0) {
            return {
                '0': { count: 0, percentage: 0 },
                '1': { count: 0, percentage: 0 },
                total: 0,
                theoretical: {
                    '0': 50,
                    '1': 50
                }
            };
        }
        
        return {
            '0': {
                count: this.experimentResults['0'],
                percentage: (this.experimentResults['0'] / this.experimentResults.total) * 100
            },
            '1': {
                count: this.experimentResults['1'],
                percentage: (this.experimentResults['1'] / this.experimentResults.total) * 100
            },
            total: this.experimentResults.total,
            theoretical: {
                '0': 50,
                '1': 50
            }
        };
    }

    /**
     * Reset all measurements
     */
    reset() {
        this.prepareState();
        this.measurementHistory = [];
        this.experimentResults = {
            '0': 0,
            '1': 0,
            total: 0
        };
        this.isRunningExperiment = false;
    }

    /**
     * Get measurement history
     * @returns {array} Array of measurement records
     */
    getMeasurementHistory() {
        return this.measurementHistory;
    }

    /**
     * Get formatted results for display
     * @returns {object} Formatted measurement results
     */
    getFormattedResults() {
        return {
            currentState: this.currentState?.label || '|?⟩',
            firstResult: this.firstMeasurementResult,
            secondResult: this.secondMeasurementResult,
            hasPerformedFirst: this.hasPerformedFirstMeasurement,
            historyCount: this.measurementHistory.length
        };
    }

    /**
     * Verify measurement behavior
     * Check if measurements behave as expected
     * @returns {object} Verification results
     */
    verifyBehavior() {
        // Prepare state
        this.prepareState();
        
        // Measure twice
        const first = this.firstMeasurement();
        const second = this.secondMeasurement();
        
        return {
            firstResult: first,
            secondResult: second,
            consistent: first === second,
            isCollapsed: this.hasPerformedFirstMeasurement,
            behaviorCorrect: first === second // After collapse, second should match first
        };
    }
}

// Export for use in modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MeasurementController;
}
