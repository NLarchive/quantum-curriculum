/**
 * Superposition State Controller
 * Manages superposition state visualization and probability adjustments
 */

class SuperpositionController {
    constructor() {
        this.currentProbability0 = 0.5;
        this.state = null;
        this.updateState();
    }

    /**
     * Update quantum state based on probability
     */
    updateState() {
        this.state = QuantumState.fromProbability(this.currentProbability0);
    }

    /**
     * Set probability of |0⟩
     * @param {number} prob0 - Probability (0 to 1)
     */
    setProbability(prob0) {
        this.currentProbability0 = Math.max(0, Math.min(1, prob0));
        this.updateState();
        this.updateVisualization();
    }

    /**
     * Update visualization elements
     */
    updateVisualization() {
        const prob0 = this.state.getProbability0();
        const prob1 = this.state.getProbability1();

        // Update probability displays
        const prob0Element = document.getElementById('prob-0-value');
        const prob1Element = document.getElementById('prob-1-value');
        
        if (prob0Element) prob0Element.textContent = (prob0 * 100).toFixed(1) + '%';
        if (prob1Element) prob1Element.textContent = (prob1 * 100).toFixed(1) + '%';

        // Update probability bars
        VisualizationUtils.createProbabilityBars('probability-bars', prob0, prob1);

        // Update state visualization
        this.updateStateCircles(prob0, prob1);

        // Update Dirac notation
        const diracElement = document.getElementById('dirac-notation');
        if (diracElement) {
            diracElement.textContent = this.state.toDiracNotation();
        }
    }

    /**
     * Update state circle visualizations
     * @param {number} prob0 
     * @param {number} prob1 
     */
    updateStateCircles(prob0, prob1) {
        const circle0 = document.getElementById('state-circle-0');
        const circle1 = document.getElementById('state-circle-1');
        const circleBoth = document.getElementById('state-circle-both');

        if (circle0) circle0.style.opacity = prob0;
        if (circle1) circle1.style.opacity = prob1;
        if (circleBoth) {
            // Show superposition circle only when both probabilities are significant
            circleBoth.style.opacity = Math.min(prob0, prob1) * 2;
        }
    }

    /**
     * Perform measurement and visualize collapse
     */
    performMeasurement() {
        const outcome = this.state.measure();
        const outcomeInt = parseInt(outcome);
        
        // Collapse the state
        this.state.collapse(outcome);
        this.currentProbability0 = outcomeInt === 0 ? 1 : 0;

        // Show result with animation
        this.showMeasurementResult(outcomeInt);

        // Update visualization
        this.updateVisualization();

        return outcomeInt;
    }

    /**
     * Show measurement result with animation
     * @param {number} outcome - 0 or 1
     */
    showMeasurementResult(outcome) {
        const resultElement = document.getElementById('measurement-result');
        if (!resultElement) return;

        resultElement.className = `measurement-result collapsed-${outcome}`;
        resultElement.innerHTML = `
            <i class="fas fa-${outcome === 0 ? 'arrow-down' : 'arrow-up'}"></i>
            Measured: |${outcome}⟩
            <p style="font-size: 0.7em; margin-top: 10px;">State has collapsed to a definite value!</p>
        `;

        if (typeof AnimationController !== 'undefined') {
            const animator = new AnimationController();
            animator.pulse('measurement-result', 2, 600);
        }
    }

    /**
     * Reset to superposition
     */
    reset() {
        this.currentProbability0 = 0.5;
        this.updateState();
        this.updateVisualization();

        const resultElement = document.getElementById('measurement-result');
        if (resultElement) {
            resultElement.innerHTML = '';
            resultElement.className = 'measurement-result';
        }
    }

    /**
     * Get explanation based on current state
     * @returns {string}
     */
    getExplanation() {
        const prob0 = this.state.getProbability0();
        
        if (prob0 === 1) {
            return 'The qubit is in the definite state |0⟩. It will always measure as 0.';
        } else if (prob0 === 0) {
            return 'The qubit is in the definite state |1⟩. It will always measure as 1.';
        } else if (Math.abs(prob0 - 0.5) < 0.01) {
            return 'The qubit is in equal superposition |+⟩. It has 50% chance of measuring 0 or 1.';
        } else {
            return `The qubit is in superposition with ${(prob0 * 100).toFixed(1)}% chance of |0⟩ and ${((1 - prob0) * 100).toFixed(1)}% chance of |1⟩.`;
        }
    }

    /**
     * Create custom state from amplitudes
     * @param {number} alpha - Real amplitude for |0⟩
     * @param {number} beta - Real amplitude for |1⟩
     */
    createCustomState(alpha, beta) {
        this.state = new QuantumState(alpha, beta);
        this.currentProbability0 = this.state.getProbability0();
        this.updateVisualization();

        return {
            prob0: this.state.getProbability0(),
            prob1: this.state.getProbability1(),
            dirac: this.state.toDiracNotation()
        };
    }
}

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SuperpositionController;
}
