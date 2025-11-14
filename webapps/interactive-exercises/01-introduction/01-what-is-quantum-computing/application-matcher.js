/**
 * Application Matcher
 * Handles matching quantum applications to advantages
 */

class ApplicationMatcher {
    constructor() {
        this.selectedApp = null;
        this.matches = {
            'drug-discovery': {
                advantage: 'Superposition',
                explanation: 'Drug discovery benefits from superposition to explore multiple molecular configurations simultaneously.',
                realWorld: 'Companies like IBM and Google are using quantum computers to simulate protein folding and drug interactions.'
            },
            'cryptography': {
                advantage: 'Exponential Speedup',
                explanation: 'Shor\'s algorithm provides exponential speedup for factoring large numbers, breaking RSA encryption.',
                realWorld: 'This is why the NSA and other agencies are developing post-quantum cryptography standards.'
            },
            'optimization': {
                advantage: 'Interference',
                explanation: 'Quantum interference amplifies correct solutions and cancels incorrect ones in optimization problems.',
                realWorld: 'Used for logistics optimization, portfolio management, and supply chain routing.'
            },
            'simulation': {
                advantage: 'Entanglement',
                explanation: 'Entangled qubits can naturally model correlated quantum systems like molecules and materials.',
                realWorld: 'Quantum simulators can predict material properties for batteries, superconductors, and catalysts.'
            }
        };
        
        this.userAnswers = {};
    }

    /**
     * Select application
     * @param {string} appId 
     */
    selectApplication(appId) {
        this.selectedApp = appId;
        
        // Update UI to show selection
        document.querySelectorAll('.app-button').forEach(btn => {
            btn.classList.remove('selected');
        });
        
        const button = document.querySelector(`[data-app="${appId}"]`);
        if (button) {
            button.classList.add('selected');
        }

        // Show information about this application
        this.displayApplicationInfo(appId);
    }

    /**
     * Display application information
     * @param {string} appId 
     */
    displayApplicationInfo(appId) {
        const match = this.matches[appId];
        if (!match) return;

        const info = `
            <h4><i class="fas fa-info-circle"></i> ${this.formatAppName(appId)}</h4>
            <p><strong>Best Quantum Advantage:</strong> ${match.advantage}</p>
            <p><strong>Why:</strong> ${match.explanation}</p>
            <p><strong>Real-World Example:</strong> ${match.realWorld}</p>
        `;

        if (typeof VisualizationUtils !== 'undefined') {
            VisualizationUtils.showFeedback('app-info', info, 'info');
        }
    }

    /**
     * Submit user's match
     * @param {string} appId 
     * @param {string} selectedAdvantage 
     * @returns {boolean}
     */
    submitMatch(appId, selectedAdvantage) {
        const match = this.matches[appId];
        const isCorrect = match && match.advantage === selectedAdvantage;
        
        this.userAnswers[appId] = {
            selected: selectedAdvantage,
            correct: match.advantage,
            isCorrect
        };

        return isCorrect;
    }

    /**
     * Check all answers
     * @returns {Object}
     */
    checkAllAnswers() {
        const total = Object.keys(this.matches).length;
        const answered = Object.keys(this.userAnswers).length;
        const correct = Object.values(this.userAnswers).filter(a => a.isCorrect).length;
        
        return {
            total,
            answered,
            correct,
            percentage: answered > 0 ? (correct / total * 100).toFixed(1) : 0,
            complete: answered === total
        };
    }

    /**
     * Get detailed feedback
     * @returns {string}
     */
    getFeedback() {
        const results = this.checkAllAnswers();
        
        if (!results.complete) {
            return 'Please match all applications before submitting.';
        }

        if (results.correct === results.total) {
            return `<strong><i class="fas fa-trophy"></i> Perfect!</strong> You correctly matched all ${results.total} applications. You understand how quantum advantages apply to real-world problems!`;
        } else if (results.correct >= results.total / 2) {
            return `<strong><i class="fas fa-check"></i> Good job!</strong> You got ${results.correct} out of ${results.total} correct. Review the incorrect matches to understand the relationships better.`;
        } else {
            return `<strong><i class="fas fa-book"></i> Keep learning!</strong> You got ${results.correct} out of ${results.total} correct. Take time to understand how each quantum property enables different applications.`;
        }
    }

    /**
     * Format application name for display
     * @param {string} appId 
     * @returns {string}
     */
    formatAppName(appId) {
        return appId.split('-').map(word => 
            word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' ');
    }

    /**
     * Reset matcher
     */
    reset() {
        this.selectedApp = null;
        this.userAnswers = {};
        document.querySelectorAll('.app-button').forEach(btn => {
            btn.classList.remove('selected');
        });
    }

    /**
     * Get all applications list
     * @returns {Array}
     */
    getApplications() {
        return Object.keys(this.matches).map(id => ({
            id,
            name: this.formatAppName(id),
            advantage: this.matches[id].advantage
        }));
    }

    /**
     * Get all quantum advantages
     * @returns {Array}
     */
    getAdvantages() {
        return [
            { id: 'superposition', name: 'Superposition', description: 'Multiple states at once' },
            { id: 'entanglement', name: 'Entanglement', description: 'Correlated qubits' },
            { id: 'interference', name: 'Interference', description: 'Amplify correct answers' },
            { id: 'exponential', name: 'Exponential Speedup', description: 'Faster than classical' }
        ];
    }
}

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ApplicationMatcher;
}
