/**
 * Computational Power Calculator
 * Calculates and visualizes computational power differences
 */

class ComputationalPowerCalculator {
    constructor() {
        this.currentBitCount = 3;
    }

    /**
     * Update computational power visualization
     * @param {number} n - Number of bits/qubits
     */
    updatePower(n) {
        this.currentBitCount = n;
        
        const classical = Math.pow(2, n);
        const quantum = Math.pow(2, n);
        const advantage = quantum; // Simultaneous vs sequential

        // Update DOM
        document.getElementById('bitCount').textContent = n;
        document.getElementById('classicalStates').textContent = this.formatNumber(classical);
        document.getElementById('quantumStates').textContent = this.formatNumber(quantum);
        document.getElementById('advantage').textContent = this.formatNumber(advantage);

        // Update progress bar
        const barWidth = Math.min(100, (Math.log2(advantage) / 20) * 100);
        const progressBar = document.getElementById('quantumBar');
        if (progressBar && typeof VisualizationUtils !== 'undefined') {
            VisualizationUtils.updateProgressBar('quantumBar', barWidth);
        }

        // Add milestone highlights
        this.highlightMilestones(n);
    }

    /**
     * Format large numbers with commas
     * @param {number} num 
     * @returns {string}
     */
    formatNumber(num) {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(2) + 'M';
        } else if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num.toString();
    }

    /**
     * Highlight important milestones
     * @param {number} n 
     */
    highlightMilestones(n) {
        const milestones = {
            8: 'This is about the processing power of early 8-bit computers!',
            16: 'Modern computers typically work with 64-bit processors.',
            20: 'At 20 qubits, quantum computers can represent over 1 million states simultaneously!'
        };

        if (milestones[n]) {
            if (typeof VisualizationUtils !== 'undefined') {
                VisualizationUtils.showFeedback('power-feedback', 
                    `<i class="fas fa-star"></i> <strong>Milestone!</strong> ${milestones[n]}`, 
                    'success');
            }
        }
    }

    /**
     * Get comparison explanation
     * @returns {Object}
     */
    getComparison() {
        const n = this.currentBitCount;
        const states = Math.pow(2, n);
        
        return {
            classical: `A ${n}-bit classical computer can represent ONE of ${this.formatNumber(states)} possible states at any given time.`,
            quantum: `A ${n}-qubit quantum computer can represent ALL ${this.formatNumber(states)} states SIMULTANEOUSLY through superposition.`,
            advantage: `This means quantum computers can explore ${this.formatNumber(states)} possibilities in parallel, leading to exponential speedup for certain problems.`
        };
    }

    /**
     * Calculate time advantage for specific algorithms
     * @param {string} algorithm - 'search' or 'factoring'
     * @returns {Object}
     */
    calculateTimeAdvantage(algorithm) {
        const n = this.currentBitCount;
        const N = Math.pow(2, n);
        
        const advantages = {
            'search': {
                classical: N,
                quantum: Math.sqrt(N),
                name: 'Grover\'s Search'
            },
            'factoring': {
                classical: Math.exp(Math.pow(Math.log(N), 1/3)),
                quantum: Math.pow(Math.log(N), 3),
                name: 'Shor\'s Factoring'
            }
        };

        const algo = advantages[algorithm];
        return {
            algorithm: algo.name,
            classicalTime: this.formatNumber(algo.classical),
            quantumTime: this.formatNumber(algo.quantum),
            speedup: (algo.classical / algo.quantum).toFixed(2) + 'x'
        };
    }
}

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ComputationalPowerCalculator;
}
