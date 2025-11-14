/**
 * BasisSelector
 * Handles measurement basis selection and visualization
 */
class BasisSelector {
    constructor() {
        this.selectedBasis = 'z';
        this.basisDefinitions = {
            'z': {
                name: 'Z-Basis (Computational)',
                symbol: 'σz',
                symbol_html: 'σ<sub>z</sub>',
                description: 'Standard computational basis',
                eigenstates: ['|0⟩', '|1⟩'],
                probabilities: {
                    'plus': { '0': 0.5, '1': 0.5 },
                    'minus': { '0': 0.0, '1': 1.0 }
                },
                details: 'Measures |0⟩ and |1⟩ states. For superposition |+⟩ = (|0⟩ + |1⟩)/√2, both outcomes equally likely.'
            },
            'x': {
                name: 'X-Basis (Hadamard)',
                symbol: 'σx',
                symbol_html: 'σ<sub>x</sub>',
                description: 'Hadamard/balanced basis',
                eigenstates: ['|+⟩', '|-⟩'],
                probabilities: {
                    'plus': { '+': 1.0, '-': 0.0 },
                    'minus': { '+': 0.0, '-': 1.0 }
                },
                details: 'Measures |+⟩ and |-⟩ states. For superposition |+⟩, always measures |+⟩ (eigenstate with eigenvalue +1).'
            },
            'y': {
                name: 'Y-Basis',
                symbol: 'σy',
                symbol_html: 'σ<sub>y</sub>',
                description: 'Imaginary basis',
                eigenstates: ['|+i⟩', '|-i⟩'],
                probabilities: {
                    'plus': { '+i': 0.5, '-i': 0.5 },
                    'minus': { '+i': 0.5, '-i': 0.5 }
                },
                details: 'Measures |+i⟩ and |-i⟩ states. For superposition |+⟩, both outcomes equally likely.'
            }
        };
    }

    /**
     * Select a measurement basis
     * @param {string} basis - 'z', 'x', or 'y'
     */
    selectBasis(basis) {
        const basisLower = basis.toLowerCase();
        if (basisLower in this.basisDefinitions) {
            this.selectedBasis = basisLower;
            return true;
        }
        return false;
    }

    /**
     * Get selected basis
     * @returns {string} Selected basis
     */
    getSelectedBasis() {
        return this.selectedBasis;
    }

    /**
     * Get basis definition
     * @param {string} basis - 'z', 'x', or 'y' (uses selected if not specified)
     * @returns {object} Basis definition
     */
    getBasisDefinition(basis = null) {
        const targetBasis = basis ? basis.toLowerCase() : this.selectedBasis;
        return this.basisDefinitions[targetBasis] || this.basisDefinitions['z'];
    }

    /**
     * Get all available bases
     * @returns {object} All basis definitions
     */
    getAllBases() {
        return Object.keys(this.basisDefinitions).map(key => ({
            key: key,
            ...this.basisDefinitions[key]
        }));
    }

    /**
     * Get probability of outcome in basis
     * @param {string} initialState - 'plus' or 'minus'
     * @param {string} basis - 'z', 'x', or 'y'
     * @returns {object} Probabilities for each outcome
     */
    getProbabilities(initialState = 'plus', basis = null) {
        const targetBasis = basis ? basis.toLowerCase() : this.selectedBasis;
        const basisDef = this.basisDefinitions[targetBasis];
        
        if (initialState === 'plus') {
            return basisDef.probabilities.plus;
        } else if (initialState === 'minus') {
            return basisDef.probabilities.minus;
        }
        
        return basisDef.probabilities.plus;
    }

    /**
     * Get expected measurement outcome
     * Returns which eigenstate is measured given initial state and basis
     * @param {string} initialState - 'plus' or 'minus'
     * @param {string} basis - 'z', 'x', or 'y'
     * @returns {string|null} Measured state or null if probabilistic
     */
    getExpectedOutcome(initialState = 'plus', basis = null) {
        const targetBasis = basis ? basis.toLowerCase() : this.selectedBasis;
        const probs = this.getProbabilities(initialState, targetBasis);
        
        // Check if measurement is deterministic (probability 1)
        for (const [outcome, prob] of Object.entries(probs)) {
            if (prob === 1.0) {
                return outcome;
            }
        }
        
        // If probabilistic, return null
        return null;
    }

    /**
     * Get textual explanation of measurement in basis
     * @param {string} basis - 'z', 'x', or 'y'
     * @param {string} initialState - 'plus' or 'minus'
     * @returns {string} Explanation
     */
    getExplanation(basis = null, initialState = 'plus') {
        const targetBasis = basis ? basis.toLowerCase() : this.selectedBasis;
        const basisDef = this.basisDefinitions[targetBasis];
        
        let explanation = `Measuring in ${basisDef.name}:\n\n`;
        explanation += `${basisDef.details}\n\n`;
        
        // Add probability information
        if (initialState === 'plus') {
            explanation += `For initial state |+⟩:\n`;
            const probs = basisDef.probabilities.plus;
            for (const [outcome, prob] of Object.entries(probs)) {
                const percentage = (prob * 100).toFixed(1);
                explanation += `  • ${outcome}: ${percentage}%\n`;
            }
        } else if (initialState === 'minus') {
            explanation += `For initial state |-⟩:\n`;
            const probs = basisDef.probabilities.minus;
            for (const [outcome, prob] of Object.entries(probs)) {
                const percentage = (prob * 100).toFixed(1);
                explanation += `  • ${outcome}: ${percentage}%\n`;
            }
        }
        
        return explanation;
    }

    /**
     * Visualize basis measurement relationship
     * Shows how different bases relate to each other
     * @returns {string} HTML visualization
     */
    getVisualization() {
        const bases = this.getAllBases();
        let html = '<div class="basis-visualization">';
        
        for (const basis of bases) {
            const selected = basis.key === this.selectedBasis ? 'selected' : '';
            html += `
                <div class="basis-viz-card ${selected}">
                    <h4>${basis.name}</h4>
                    <p class="basis-symbol">${basis.symbol_html}</p>
                    <p class="basis-description">${basis.description}</p>
                    <div class="basis-eigenstates">
                        Eigenstates: ${basis.eigenstates.join(', ')}
                    </div>
                </div>
            `;
        }
        
        html += '</div>';
        return html;
    }

    /**
     * Get measurement outcome for |+⟩ in basis
     * Simulates actual measurement
     * @param {string} basis - 'z', 'x', or 'y'
     * @returns {object} Outcome with details
     */
    measurePlusState(basis = null) {
        const targetBasis = basis ? basis.toLowerCase() : this.selectedBasis;
        const basisDef = this.basisDefinitions[targetBasis];
        
        // Get probabilities for |+⟩ state
        const probs = basisDef.probabilities.plus;
        const outcomes = Object.keys(probs);
        const probValues = Object.values(probs);
        
        // Random selection based on probabilities
        const random = Math.random();
        let cumulative = 0;
        let selectedOutcome = outcomes[0];
        
        for (let i = 0; i < outcomes.length; i++) {
            cumulative += probValues[i];
            if (random < cumulative) {
                selectedOutcome = outcomes[i];
                break;
            }
        }
        
        // Return detailed result
        return {
            outcome: selectedOutcome,
            basis: targetBasis.toUpperCase(),
            basisName: basisDef.name,
            probability: probs[selectedOutcome],
            eigenstate: selectedOutcome === '0' || selectedOutcome === '+' || selectedOutcome === '+i' 
                ? basisDef.eigenstates[0]
                : basisDef.eigenstates[1],
            explanation: this.getOutcomeExplanation(selectedOutcome, targetBasis)
        };
    }

    /**
     * Get detailed explanation for specific outcome
     * @param {string} outcome - The measurement outcome
     * @param {string} basis - 'z', 'x', or 'y'
     * @returns {string} Detailed explanation
     */
    getOutcomeExplanation(outcome, basis) {
        const basisDef = this.basisDefinitions[basis];
        
        const explanations = {
            'z': {
                '0': 'Measured state |0⟩. The qubit is now in the definite |0⟩ state. Subsequent Z-basis measurements will always return |0⟩.',
                '1': 'Measured state |1⟩. The qubit is now in the definite |1⟩ state. Subsequent Z-basis measurements will always return |1⟩.'
            },
            'x': {
                '+': 'Measured state |+⟩ (eigenstate of X). The superposition was preserved! The qubit remains in |+⟩ state.',
                '-': 'Measured state |-⟩. The qubit is now in the |-⟩ state.'
            },
            'y': {
                '+i': 'Measured state |+i⟩. The qubit is now in the |+i⟩ state.',
                '-i': 'Measured state |-i⟩. The qubit is now in the |-i⟩ state.'
            }
        };
        
        return explanations[basis]?.[outcome] || 'Measurement completed.';
    }

    /**
     * Get comparison of measurement probabilities across bases
     * Shows how same state behaves differently in different bases
     * @returns {object} Comparison data
     */
    getComparisonTable() {
        const comparison = {
            headers: ['Basis', 'Outcome 1', 'Outcome 2', 'Probability 1', 'Probability 2'],
            rows: []
        };
        
        const bases = this.getAllBases();
        
        for (const basis of bases) {
            const probs = basis.probabilities.plus;
            const eigenstates = basis.eigenstates;
            const outcomes = Object.keys(probs);
            
            const p1 = (probs[outcomes[0]] * 100).toFixed(1);
            const p2 = (probs[outcomes[1]] * 100).toFixed(1);
            
            comparison.rows.push({
                basis: basis.name,
                outcome1: eigenstates[0],
                outcome2: eigenstates[1],
                prob1: p1 + '%',
                prob2: p2 + '%'
            });
        }
        
        return comparison;
    }

    /**
     * Educational insight: why basis matters
     * @returns {string} Educational explanation
     */
    getEducationalInsight() {
        return `
<h4>Why Basis Matters</h4>
<p>
The remarkable thing about quantum mechanics is that the same quantum state |+⟩ 
gives different statistical results when measured in different bases:
</p>
<ul>
<li><strong>Z-basis:</strong> 50% chance of |0⟩, 50% chance of |1⟩</li>
<li><strong>X-basis:</strong> 100% chance of |+⟩ (it's an eigenstate!)</li>
<li><strong>Y-basis:</strong> 50% chance of |+i⟩, 50% chance of |-i⟩</li>
</ul>
<p>
This is not because the state is "secretly" one outcome or another (hidden variables).
It's because the state |+⟩ is a genuine superposition, and different measurements 
reveal different aspects of it.
</p>
        `;
    }
}

// Export for use in modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = BasisSelector;
}
