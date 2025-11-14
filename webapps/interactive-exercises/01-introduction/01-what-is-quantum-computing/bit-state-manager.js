/**
 * Bit State Manager
 * Handles classical bit and qubit state toggling
 */

class BitStateManager {
    constructor() {
        this.classicalBitState = '0';
        this.qubitState = 'superposition';
    }

    /**
     * Toggle classical bit between 0 and 1
     * @param {HTMLElement} element 
     */
    toggleClassicalBit(element) {
        this.classicalBitState = this.classicalBitState === '0' ? '1' : '0';
        element.textContent = this.classicalBitState;
        
        // Add pulse animation
        element.style.transform = 'scale(1.2)';
        setTimeout(() => {
            element.style.transform = 'scale(1)';
        }, 200);
    }

    /**
     * Toggle qubit through states: |0⟩ → |1⟩ → superposition
     * @param {HTMLElement} element 
     */
    toggleQubit(element) {
        const states = {
            'zero': { next: 'one', display: '|1⟩' },
            'one': { next: 'superposition', display: 'Both' },
            'superposition': { next: 'zero', display: '|0⟩ + |1⟩' }
        };

        const currentState = this.qubitState;
        this.qubitState = states[currentState].next;
        
        element.innerHTML = `<span style="position: absolute; font-size: 0.5em;">${states[currentState].display}</span>`;
        
        // Add rotation animation
        element.style.transform = 'rotate(360deg)';
        setTimeout(() => {
            element.style.transform = 'rotate(0deg)';
        }, 500);
    }

    /**
     * Get educational explanation for current state
     * @returns {string}
     */
    getExplanation() {
        if (this.qubitState === 'superposition') {
            return 'The qubit is in superposition - it exists in both |0⟩ and |1⟩ states simultaneously! This is impossible for classical bits.';
        } else if (this.qubitState === 'zero') {
            return 'The qubit has been measured and collapsed to |0⟩. It now behaves like a classical bit.';
        } else {
            return 'The qubit has been measured and collapsed to |1⟩. It now behaves like a classical bit.';
        }
    }
}

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = BitStateManager;
}
