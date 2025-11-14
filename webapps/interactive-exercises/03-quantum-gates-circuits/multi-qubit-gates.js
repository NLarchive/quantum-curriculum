/**
 * Multi-Qubit Gates Controller
 * Handles multi-qubit operations, entanglement, and Bell states
 */

class MultiQubitGatesController {
    constructor() {
        this.qubit1State = [1, 0]; // |0⟩
        this.qubit2State = [1, 0]; // |0⟩
        this.jointState = this.tensorProduct(this.qubit1State, this.qubit2State);
        this.isEntangled = false;

        this.gates = {
            'cnot': {
                name: 'CNOT',
                matrix: [
                    [1, 0, 0, 0],
                    [0, 1, 0, 0],
                    [0, 0, 0, 1],
                    [0, 0, 1, 0]
                ],
                description: 'Controlled-NOT: flips target qubit if control is |1⟩',
                control: 0,
                target: 1
            },
            'cz': {
                name: 'Controlled-Z',
                matrix: [
                    [1, 0, 0, 0],
                    [0, 1, 0, 0],
                    [0, 0, 1, 0],
                    [0, 0, 0, -1]
                ],
                description: 'Controlled-Z: applies Z to target if control is |1⟩',
                control: 0,
                target: 1
            },
            'swap': {
                name: 'SWAP',
                matrix: [
                    [1, 0, 0, 0],
                    [0, 0, 1, 0],
                    [0, 1, 0, 0],
                    [0, 0, 0, 1]
                ],
                description: 'Swaps the states of two qubits',
                control: null,
                target: null
            },
            'fredkin': {
                name: 'Fredkin (CSWAP)',
                matrix: [
                    [1, 0, 0, 0, 0, 0, 0, 0],
                    [0, 1, 0, 0, 0, 0, 0, 0],
                    [0, 0, 1, 0, 0, 0, 0, 0],
                    [0, 0, 0, 1, 0, 0, 0, 0],
                    [0, 0, 0, 0, 1, 0, 0, 0],
                    [0, 0, 0, 0, 0, 0, 1, 0],
                    [0, 0, 0, 0, 0, 1, 0, 0],
                    [0, 0, 0, 0, 0, 0, 0, 1]
                ],
                description: 'Controlled-SWAP: swaps target qubits if control is |1⟩',
                control: 0,
                target: [1, 2]
            }
        };

        this.bellStates = {
            'phi+': {
                name: 'Φ⁺ (Bell state)',
                state: [1/Math.sqrt(2), 0, 0, 1/Math.sqrt(2)],
                description: '|00⟩ + |11⟩'
            },
            'phi-': {
                name: 'Φ⁻ (Bell state)',
                state: [1/Math.sqrt(2), 0, 0, -1/Math.sqrt(2)],
                description: '|00⟩ - |11⟩'
            },
            'psi+': {
                name: 'Ψ⁺ (Bell state)',
                state: [0, 1/Math.sqrt(2), 1/Math.sqrt(2), 0],
                description: '|01⟩ + |10⟩'
            },
            'psi-': {
                name: 'Ψ⁻ (Bell state)',
                state: [0, 1/Math.sqrt(2), -1/Math.sqrt(2), 0],
                description: '|01⟩ - |10⟩'
            }
        };

        this.initializeEventListeners();
        this.updateDisplay();
    }

    initializeEventListeners() {
        // Multi-qubit gate buttons
        document.querySelectorAll('.multi-gate-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const gate = e.target.closest('.multi-gate-btn').dataset.gate;
                this.applyGate(gate);
            });
        });

        // Bell state buttons
        document.querySelectorAll('.bell-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const bellState = e.target.closest('.bell-btn').dataset.bell;
                this.setBellState(bellState);
            });
        });

        // Reset button
        document.getElementById('reset-multi')?.addEventListener('click', () => {
            this.resetStates();
        });
    }

    tensorProduct(state1, state2) {
        const result = [];
        for (let i = 0; i < state1.length; i++) {
            for (let j = 0; j < state2.length; j++) {
                result.push(this.complexMultiply(state1[i], state2[j]));
            }
        }
        return result;
    }

    applyGate(gateKey) {
        if (!this.gates[gateKey]) return;

        const gate = this.gates[gateKey];

        // For 2-qubit gates, work with the joint state
        if (gate.matrix.length === 4) {
            this.jointState = this.matrixVectorMultiply(gate.matrix, this.jointState);
            this.updateIndividualStates();
        } else if (gate.matrix.length === 8) {
            // For 3-qubit gates like Fredkin, we'd need a 3-qubit state
            // For now, show that it's not implemented for 2-qubit system
            this.showFeedback('This gate requires a 3-qubit system', 'warning');
            return;
        }

        this.checkEntanglement();
        this.updateDisplay();
        this.showFeedback(`Applied ${gate.name} gate`, 'info');
    }

    matrixVectorMultiply(matrix, vector) {
        const result = new Array(vector.length).fill(0);
        for (let i = 0; i < matrix.length; i++) {
            for (let j = 0; j < vector.length; j++) {
                result[i] = this.complexAdd(result[i], this.complexMultiply(matrix[i][j], vector[j]));
            }
        }
        return result;
    }

    complexAdd(a, b) {
        return [a[0] + b[0], a[1] + b[1]];
    }

    complexMultiply(a, b) {
        const a_real = Array.isArray(a) ? a[0] : a;
        const a_imag = Array.isArray(a) ? a[1] : 0;
        const b_real = Array.isArray(b) ? b[0] : b;
        const b_imag = Array.isArray(b) ? b[1] : 0;

        return [
            a_real * b_real - a_imag * b_imag,
            a_real * b_imag + a_imag * b_real
        ];
    }

    updateIndividualStates() {
        // Extract individual qubit states from joint state
        // This is an approximation - in reality, entangled states can't be separated
        const norm1 = Math.sqrt(
            Math.pow(this.jointState[0][0], 2) + Math.pow(this.jointState[0][1], 2) +
            Math.pow(this.jointState[2][0], 2) + Math.pow(this.jointState[2][1], 2)
        );
        const norm2 = Math.sqrt(
            Math.pow(this.jointState[1][0], 2) + Math.pow(this.jointState[1][1], 2) +
            Math.pow(this.jointState[3][0], 2) + Math.pow(this.jointState[3][1], 2)
        );

        if (norm1 > 1e-10) {
            this.qubit1State = [
                [this.jointState[0][0]/norm1, this.jointState[0][1]/norm1],
                [this.jointState[2][0]/norm1, this.jointState[2][1]/norm1]
            ];
        }

        if (norm2 > 1e-10) {
            this.qubit2State = [
                [this.jointState[1][0]/norm2, this.jointState[1][1]/norm2],
                [this.jointState[3][0]/norm2, this.jointState[3][1]/norm2]
            ];
        }
    }

    checkEntanglement() {
        // Check if the state is entangled by seeing if it can be written as a product state
        // This is a simplified check - in practice, full entanglement detection is more complex
        const possibleProducts = [
            this.tensorProduct([1, 0], [1, 0]), // |00⟩
            this.tensorProduct([1, 0], [0, 1]), // |01⟩
            this.tensorProduct([0, 1], [1, 0]), // |10⟩
            this.tensorProduct([0, 1], [0, 1]), // |11⟩
            this.tensorProduct([1/Math.sqrt(2), 1/Math.sqrt(2)], [1, 0]), // |+⟩|0⟩
            this.tensorProduct([1/Math.sqrt(2), -1/Math.sqrt(2)], [1, 0]), // |-⟩|0⟩
            // Add more if needed
        ];

        this.isEntangled = true;
        for (const product of possibleProducts) {
            if (this.statesEqual(this.jointState, product)) {
                this.isEntangled = false;
                break;
            }
        }
    }

    statesEqual(state1, state2, tolerance = 1e-10) {
        if (state1.length !== state2.length) return false;
        for (let i = 0; i < state1.length; i++) {
            const [r1, i1] = state1[i];
            const [r2, i2] = state2[i];
            if (Math.abs(r1 - r2) > tolerance || Math.abs(i1 - i2) > tolerance) {
                return false;
            }
        }
        return true;
    }

    setBellState(bellKey) {
        if (!this.bellStates[bellKey]) return;

        const bellState = this.bellStates[bellKey];
        this.jointState = bellState.state;
        this.updateIndividualStates();
        this.checkEntanglement();
        this.updateDisplay();
        this.showFeedback(`Set to ${bellState.name}: ${bellState.description}`, 'success');
    }

    resetStates() {
        this.qubit1State = [1, 0];
        this.qubit2State = [1, 0];
        this.jointState = this.tensorProduct(this.qubit1State, this.qubit2State);
        this.isEntangled = false;
        this.updateDisplay();
        this.showFeedback('States reset to |00⟩', 'success');
    }

    updateDisplay() {
        this.updateQubitDisplays();
        this.updateJointStateDisplay();
        this.updateCorrelationDisplay();
    }

    updateQubitDisplays() {
        // Update visual qubit displays
        const qubit1Display = document.getElementById('qubit1-display');
        const qubit2Display = document.getElementById('qubit2-display');
        const entanglementIndicator = document.getElementById('entanglement-indicator');

        if (qubit1Display) {
            qubit1Display.textContent = this.formatQubitState(this.qubit1State);
            qubit1Display.classList.toggle('entangled', this.isEntangled);
        }

        if (qubit2Display) {
            qubit2Display.textContent = this.formatQubitState(this.qubit2State);
            qubit2Display.classList.toggle('entangled', this.isEntangled);
        }

        if (entanglementIndicator) {
            entanglementIndicator.classList.toggle('entangled', this.isEntangled);
            entanglementIndicator.innerHTML = this.isEntangled ?
                '<i class="fas fa-link"></i> Entangled' :
                '<i class="fas fa-unlink"></i> Product State';
        }
    }

    formatQubitState(state) {
        const [real0, imag0] = state[0];
        const [real1, imag1] = state[1];

        const formatComplex = (real, imag) => {
            const r = Math.abs(real) < 1e-10 ? 0 : real.toFixed(2);
            const i = Math.abs(imag) < 1e-10 ? 0 : imag.toFixed(2);

            if (Math.abs(r) < 1e-10 && Math.abs(i) < 1e-10) return '0';
            if (Math.abs(r) < 1e-10) return i === '1' ? 'i' : i === '-1' ? '-i' : `${i}i`;
            if (Math.abs(i) < 1e-10) return r;
            if (i === '1') return `${r} + i`;
            if (i === '-1') return `${r} - i`;
            return i.startsWith('-') ? `${r} - ${i.substring(1)}i` : `${r} + ${i}i`;
        };

        const coeff0 = formatComplex(real0, imag0);
        const coeff1 = formatComplex(real1, imag1);

        return `${coeff0}|0⟩ + ${coeff1}|1⟩`;
    }

    updateJointStateDisplay() {
        const display = document.getElementById('joint-state-display');
        if (!display) return;

        const formatJointState = (state) => {
            const terms = [];
            const basis = ['00', '01', '10', '11'];

            for (let i = 0; i < state.length; i++) {
                const [real, imag] = state[i];
                if (Math.abs(real) > 1e-10 || Math.abs(imag) > 1e-10) {
                    const coeff = this.formatComplexNumber(real, imag);
                    terms.push(`${coeff}|${basis[i]}⟩`);
                }
            }

            return terms.join(' + ');
        };

        display.innerHTML = `|ψ⟩ = ${formatJointState(this.jointState)}`;
    }

    formatComplexNumber(real, imag) {
        const r = Math.abs(real) < 1e-10 ? 0 : real.toFixed(3);
        const i = Math.abs(imag) < 1e-10 ? 0 : imag.toFixed(3);

        if (Math.abs(r) < 1e-10 && Math.abs(i) < 1e-10) return '0.000';
        if (Math.abs(r) < 1e-10) return i === '1.000' ? 'i' : i === '-1.000' ? '-i' : `${i}i`;
        if (Math.abs(i) < 1e-10) return r;
        if (i === '1.000') return `${r} + i`;
        if (i === '-1.000') return `${r} - i`;
        return i.startsWith('-') ? `${r} - ${i.substring(1)}i` : `${r} + ${i}i`;
    }

    updateCorrelationDisplay() {
        const display = document.getElementById('correlation-display');
        if (!display) return;

        if (!this.isEntangled) {
            display.innerHTML = `
                <p><strong>Product State:</strong> The qubits are independent.</p>
                <p><strong>Measurement:</strong> Measuring one qubit doesn't affect the other.</p>
            `;
            return;
        }

        display.innerHTML = `
            <p><strong>Entangled State:</strong> The qubits are correlated.</p>
            <p><strong>Measurement:</strong> Measuring one qubit instantly determines the other's state.</p>
            <p><strong>Bell State:</strong> This is a maximally entangled state.</p>
        `;
    }

    showFeedback(message, type = 'info') {
        const feedbackBox = document.getElementById('feedback-box');
        if (!feedbackBox) return;

        feedbackBox.textContent = message;
        feedbackBox.className = `feedback-box ${type} show`;

        setTimeout(() => {
            feedbackBox.classList.remove('show');
        }, 3000);
    }

    getJointState() {
        return [...this.jointState];
    }

    isStateEntangled() {
        return this.isEntangled;
    }
}

// Export for use in main.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MultiQubitGatesController;
}
