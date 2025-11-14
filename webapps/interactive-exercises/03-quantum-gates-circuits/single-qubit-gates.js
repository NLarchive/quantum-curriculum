/**
 * Single-Qubit Gates Controller
 * Handles single-qubit gate operations and visualizations
 */

class SingleQubitGatesController {
    constructor() {
        this.currentState = [1, 0]; // |0⟩ state
        this.gateSequence = [];
        this.gates = {
            'h': {
                name: 'Hadamard',
                matrix: [[1/Math.sqrt(2), 1/Math.sqrt(2)], [1/Math.sqrt(2), -1/Math.sqrt(2)]],
                description: 'Creates superposition from computational basis states'
            },
            'x': {
                name: 'Pauli-X',
                matrix: [[0, 1], [1, 0]],
                description: 'Bit flip operation (NOT gate)'
            },
            'y': {
                name: 'Pauli-Y',
                matrix: [[0, -1j], [1j, 0]],
                description: 'Bit and phase flip operation'
            },
            'z': {
                name: 'Pauli-Z',
                matrix: [[1, 0], [0, -1]],
                description: 'Phase flip operation'
            },
            'rx': {
                name: 'Rx(π/2)',
                matrix: [[Math.cos(Math.PI/4), -1j*Math.sin(Math.PI/4)], [-1j*Math.sin(Math.PI/4), Math.cos(Math.PI/4)]],
                description: 'Rotation around X-axis by π/2'
            },
            'ry': {
                name: 'Ry(π/2)',
                matrix: [[Math.cos(Math.PI/4), -Math.sin(Math.PI/4)], [Math.sin(Math.PI/4), Math.cos(Math.PI/4)]],
                description: 'Rotation around Y-axis by π/2'
            },
            'rz': {
                name: 'Rz(π/2)',
                matrix: [[Math.exp(-1j*Math.PI/4), 0], [0, Math.exp(1j*Math.PI/4)]],
                description: 'Rotation around Z-axis by π/2'
            },
            's': {
                name: 'S',
                matrix: [[1, 0], [0, 1j]],
                description: 'Phase gate (Z^0.5)'
            },
            't': {
                name: 'T',
                matrix: [[1, 0], [0, Math.exp(1j*Math.PI/4)]],
                description: 'π/8 gate (Z^0.25)'
            }
        };

        this.initializeEventListeners();
        this.updateDisplay();
    }

    initializeEventListeners() {
        // State initialization buttons
        document.querySelectorAll('.state-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const state = e.target.dataset.state;
                this.setInitialState(state);
            });
        });

        // Gate buttons
        document.querySelectorAll('.gate-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const gate = e.target.closest('.gate-btn').dataset.gate;
                this.applyGate(gate);
            });
        });

        // Sequence controls
        document.getElementById('clear-sequence')?.addEventListener('click', () => {
            this.clearSequence();
        });

        document.getElementById('reset-state')?.addEventListener('click', () => {
            this.resetState();
        });
    }

    setInitialState(state) {
        switch(state) {
            case '0':
                this.currentState = [1, 0];
                break;
            case '1':
                this.currentState = [0, 1];
                break;
            case '+':
                this.currentState = [1/Math.sqrt(2), 1/Math.sqrt(2)];
                break;
            case '-':
                this.currentState = [1/Math.sqrt(2), -1/Math.sqrt(2)];
                break;
            case '+i':
                this.currentState = [1/Math.sqrt(2), 1j/Math.sqrt(2)];
                break;
            case '-i':
                this.currentState = [1/Math.sqrt(2), -1j/Math.sqrt(2)];
                break;
        }
        this.gateSequence = [];
        this.updateDisplay();
        this.showFeedback('Initial state set to |' + state + '⟩', 'success');
    }

    applyGate(gateKey) {
        if (!this.gates[gateKey]) return;

        const gate = this.gates[gateKey];
        this.currentState = this.matrixVectorMultiply(gate.matrix, this.currentState);
        this.gateSequence.push(gateKey.toUpperCase());

        this.updateDisplay();
        this.showFeedback(`Applied ${gate.name} gate`, 'info');
    }

    matrixVectorMultiply(matrix, vector) {
        const result = [0, 0];
        for (let i = 0; i < 2; i++) {
            for (let j = 0; j < 2; j++) {
                result[i] = this.complexAdd(result[i], this.complexMultiply(matrix[i][j], vector[j]));
            }
        }
        return result;
    }

    complexAdd(a, b) {
        return [a[0] + b[0], a[1] + b[1]];
    }

    complexMultiply(a, b) {
        // Handle both complex numbers and real numbers
        const a_real = Array.isArray(a) ? a[0] : a;
        const a_imag = Array.isArray(a) ? a[1] : 0;
        const b_real = Array.isArray(b) ? b[0] : b;
        const b_imag = Array.isArray(b) ? b[1] : 0;

        return [
            a_real * b_real - a_imag * b_imag,
            a_real * b_imag + a_imag * b_real
        ];
    }

    clearSequence() {
        this.gateSequence = [];
        this.updateDisplay();
        this.showFeedback('Gate sequence cleared', 'info');
    }

    resetState() {
        this.currentState = [1, 0];
        this.gateSequence = [];
        this.updateDisplay();
        this.showFeedback('State reset to |0⟩', 'success');
    }

    updateDisplay() {
        this.updateStateDisplay();
        this.updateMatrixDisplay();
        this.updateSequenceDisplay();
    }

    updateStateDisplay() {
        const display = document.getElementById('current-state-display');
        if (!display) return;

        const [real0, imag0] = this.currentState[0];
        const [real1, imag1] = this.currentState[1];

        const formatComplex = (real, imag) => {
            const r = Math.abs(real) < 1e-10 ? 0 : real.toFixed(3);
            const i = Math.abs(imag) < 1e-10 ? 0 : imag.toFixed(3);

            if (Math.abs(r) < 1e-10 && Math.abs(i) < 1e-10) return '0';
            if (Math.abs(r) < 1e-10) return i === '1' ? 'i' : i === '-1' ? '-i' : `${i}i`;
            if (Math.abs(i) < 1e-10) return r;
            if (i === '1') return `${r} + i`;
            if (i === '-1') return `${r} - i`;
            return i.startsWith('-') ? `${r} - ${i.substring(1)}i` : `${r} + ${i}i`;
        };

        const coeff0 = formatComplex(real0, imag0);
        const coeff1 = formatComplex(real1, imag1);

        display.innerHTML = `|ψ⟩ = ${coeff0}|0⟩ + ${coeff1}|1⟩`;
    }

    updateMatrixDisplay() {
        const display = document.getElementById('gate-matrix-display');
        if (!display) return;

        if (this.gateSequence.length === 0) {
            display.textContent = 'No gates applied yet';
            return;
        }

        // Calculate the cumulative matrix
        let cumulativeMatrix = [[1, 0], [0, 1]]; // Identity

        for (const gateKey of this.gateSequence) {
            const gate = this.gates[gateKey.toLowerCase()];
            if (gate) {
                cumulativeMatrix = this.matrixMultiply(cumulativeMatrix, gate.matrix);
            }
        }

        const formatMatrix = (matrix) => {
            return matrix.map(row =>
                row.map(cell => {
                    if (Array.isArray(cell)) {
                        const [real, imag] = cell;
                        return this.formatComplexNumber(real, imag);
                    }
                    return cell.toFixed(3);
                }).join('  ')
            ).join('\n');
        };

        display.innerHTML = `<pre>${formatMatrix(cumulativeMatrix)}</pre>`;
    }

    matrixMultiply(a, b) {
        const result = [[0, 0], [0, 0]];
        for (let i = 0; i < 2; i++) {
            for (let j = 0; j < 2; j++) {
                for (let k = 0; k < 2; k++) {
                    result[i][j] = this.complexAdd(result[i][j], this.complexMultiply(a[i][k], b[k][j]));
                }
            }
        }
        return result;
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

    updateSequenceDisplay() {
        const display = document.getElementById('sequence-display');
        if (!display) return;

        if (this.gateSequence.length === 0) {
            display.innerHTML = '<span style="color: #999;">No gates applied</span>';
            return;
        }

        const sequenceHtml = this.gateSequence.map((gate, index) => {
            const gateInfo = this.gates[gate.toLowerCase()];
            return `<span class="sequence-gate" title="${gateInfo ? gateInfo.description : ''}">${gate}</span>`;
        }).join('<span class="sequence-arrow">→</span>');

        display.innerHTML = sequenceHtml;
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

    getCurrentState() {
        return [...this.currentState];
    }

    getGateSequence() {
        return [...this.gateSequence];
    }
}

// Export for use in main.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SingleQubitGatesController;
}
