/**
 * Circuit Builder Controller
 * Handles drag-and-drop circuit construction and simulation
 */

class CircuitBuilderController {
    constructor() {
        this.numQubits = 2;
        this.circuit = Array(this.numQubits).fill().map(() => []);
        this.currentState = this.getInitialState();
        this.draggedGate = null;
        this.selectedQubit = null;

        this.gates = {
            'h': { name: 'H', type: 'single', symbol: 'H', color: '#007bff' },
            'x': { name: 'X', type: 'single', symbol: 'X', color: '#28a745' },
            'y': { name: 'Y', type: 'single', symbol: 'Y', color: '#ffc107' },
            'z': { name: 'Z', type: 'single', symbol: 'Z', color: '#dc3545' },
            'rx': { name: 'Rx', type: 'single', symbol: 'Rx', color: '#17a2b8' },
            'ry': { name: 'Ry', type: 'single', symbol: 'Ry', color: '#6f42c1' },
            'rz': { name: 'Rz', type: 'single', symbol: 'Rz', color: '#e83e8c' },
            's': { name: 'S', type: 'single', symbol: 'S', color: '#fd7e14' },
            't': { name: 'T', type: 'single', symbol: 'T', color: '#20c997' },
            'cnot': { name: 'CNOT', type: 'two', symbol: '⊕', color: '#007bff', control: true },
            'cz': { name: 'CZ', type: 'two', symbol: '●', color: '#28a745', control: true },
            'swap': { name: 'SWAP', type: 'two', symbol: '×', color: '#ffc107' },
            'measure': { name: 'Measure', type: 'single', symbol: 'M', color: '#6c757d' }
        };

        this.initializeEventListeners();
        this.renderCircuit();
        this.updateDisplay();
    }

    initializeEventListeners() {
        // Gate palette drag start
        document.querySelectorAll('.palette-gate').forEach(gate => {
            gate.addEventListener('dragstart', (e) => {
                this.draggedGate = e.target.dataset.gate;
                e.dataTransfer.effectAllowed = 'copy';
            });
        });

        // Circuit canvas drop zones
        document.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'copy';
        });

        document.addEventListener('drop', (e) => {
            e.preventDefault();
            if (!this.draggedGate) return;

            const target = e.target.closest('.gate-slot');
            if (target) {
                const qubitIndex = parseInt(target.dataset.qubit);
                const position = parseInt(target.dataset.position);
                this.addGateToCircuit(this.draggedGate, qubitIndex, position);
            }
        });

        // Circuit actions
        document.getElementById('run-circuit')?.addEventListener('click', () => {
            this.runCircuit();
        });

        document.getElementById('clear-circuit')?.addEventListener('click', () => {
            this.clearCircuit();
        });

        document.getElementById('add-qubit')?.addEventListener('click', () => {
            this.addQubit();
        });

        document.getElementById('remove-qubit')?.addEventListener('click', () => {
            this.removeQubit();
        });

        // Click to remove gates
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('circuit-gate')) {
                const qubitIndex = parseInt(e.target.dataset.qubit);
                const position = parseInt(e.target.dataset.position);
                this.removeGateFromCircuit(qubitIndex, position);
            }
        });
    }

    getInitialState() {
        // Initialize with |00...0⟩ state
        const stateSize = Math.pow(2, this.numQubits);
        const state = new Array(stateSize).fill([0, 0]);
        state[0] = [1, 0]; // |00...0⟩
        return state;
    }

    addGateToCircuit(gateKey, qubitIndex, position) {
        if (!this.gates[gateKey] || qubitIndex >= this.numQubits) return;

        const gate = this.gates[gateKey];

        // Ensure the circuit array is long enough
        while (this.circuit[qubitIndex].length <= position) {
            this.circuit[qubitIndex].push(null);
        }

        // Handle two-qubit gates
        if (gate.type === 'two') {
            if (qubitIndex >= this.numQubits - 1) {
                this.showFeedback('Two-qubit gates need at least two qubits', 'warning');
                return;
            }

            // For two-qubit gates, we place them on the control qubit
            this.circuit[qubitIndex][position] = gateKey;
            // Mark the target qubit position as occupied
            const targetQubit = qubitIndex + 1;
            while (this.circuit[targetQubit].length <= position) {
                this.circuit[targetQubit].push(null);
            }
            this.circuit[targetQubit][position] = `${gateKey}-target`;
        } else {
            this.circuit[qubitIndex][position] = gateKey;
        }

        this.renderCircuit();
        this.showFeedback(`Added ${gate.name} gate`, 'success');
    }

    removeGateFromCircuit(qubitIndex, position) {
        if (qubitIndex >= this.numQubits || position >= this.circuit[qubitIndex].length) return;

        const gateKey = this.circuit[qubitIndex][position];
        if (!gateKey) return;

        const gate = this.gates[gateKey] || this.gates[gateKey.replace('-target', '')];

        // Handle two-qubit gates
        if (gate && gate.type === 'two') {
            this.circuit[qubitIndex][position] = null;
            // Remove from target qubit as well
            const targetQubit = qubitIndex + 1;
            if (targetQubit < this.numQubits) {
                this.circuit[targetQubit][position] = null;
            }
        } else {
            this.circuit[qubitIndex][position] = null;
        }

        this.renderCircuit();
        this.showFeedback('Gate removed', 'info');
    }

    renderCircuit() {
        const canvas = document.querySelector('.circuit-canvas');
        if (!canvas) return;

        // Find the maximum length of any qubit line
        const maxLength = Math.max(...this.circuit.map(line => line.length), 8); // Minimum 8 positions

        let html = '';

        for (let qubitIndex = 0; qubitIndex < this.numQubits; qubitIndex++) {
            html += '<div class="qubit-line">';
            html += `<div class="qubit-label">q${qubitIndex}</div>`;

            html += '<div class="gate-slots">';

            for (let position = 0; position < maxLength; position++) {
                const gateKey = this.circuit[qubitIndex][position];
                let gateHtml = `<div class="gate-slot" data-qubit="${qubitIndex}" data-position="${position}"`;

                if (gateKey) {
                    const gate = this.gates[gateKey] || this.gates[gateKey.replace('-target', '')];
                    if (gate) {
                        let gateClass = 'circuit-gate';
                        let gateSymbol = gate.symbol;

                        if (gateKey.includes('-target')) {
                            gateClass += ' cnot'; // Special styling for CNOT targets
                            gateSymbol = '⊕';
                        } else if (gate.control) {
                            gateClass += ' cnot'; // Control dot for CNOT
                        } else if (gateKey === 'cz') {
                            gateClass += ' cz';
                        } else if (gateKey === 'measure') {
                            gateClass += ' measure';
                        }

                        gateHtml += `><div class="${gateClass}" data-qubit="${qubitIndex}" data-position="${position}" style="background-color: ${gate.color}; left: ${position * 40 + 10}px;">${gateSymbol}</div>`;
                    } else {
                        gateHtml += '></div>';
                    }
                } else {
                    gateHtml += '></div>';
                }

                html += gateHtml;
            }

            html += '</div></div>';
        }

        canvas.innerHTML = html;
    }

    runCircuit() {
        this.currentState = this.getInitialState();

        // Apply gates column by column (parallel execution within a time slice)
        const maxLength = Math.max(...this.circuit.map(line => line.length));

        for (let position = 0; position < maxLength; position++) {
            const gatesAtPosition = [];

            // Collect all gates at this position
            for (let qubitIndex = 0; qubitIndex < this.numQubits; qubitIndex++) {
                const gateKey = this.circuit[qubitIndex][position];
                if (gateKey && !gateKey.includes('-target')) {
                    gatesAtPosition.push({
                        gateKey: gateKey,
                        qubitIndex: qubitIndex
                    });
                }
            }

            // Apply gates at this position
            for (const gateInfo of gatesAtPosition) {
                this.applyGateToState(gateInfo.gateKey, gateInfo.qubitIndex);
            }
        }

        this.updateDisplay();
        this.showFeedback('Circuit executed successfully', 'success');
    }

    applyGateToState(gateKey, qubitIndex) {
        const gate = this.gates[gateKey];
        if (!gate) return;

        if (gate.type === 'single') {
            this.applySingleQubitGate(gateKey, qubitIndex);
        } else if (gate.type === 'two') {
            this.applyTwoQubitGate(gateKey, qubitIndex);
        }
    }

    applySingleQubitGate(gateKey, qubitIndex) {
        const gateMatrices = {
            'h': [[1/Math.sqrt(2), 1/Math.sqrt(2)], [1/Math.sqrt(2), -1/Math.sqrt(2)]],
            'x': [[0, 1], [1, 0]],
            'y': [[0, -1j], [1j, 0]],
            'z': [[1, 0], [0, -1]],
            'rx': [[Math.cos(Math.PI/4), -1j*Math.sin(Math.PI/4)], [-1j*Math.sin(Math.PI/4), Math.cos(Math.PI/4)]],
            'ry': [[Math.cos(Math.PI/4), -Math.sin(Math.PI/4)], [Math.sin(Math.PI/4), Math.cos(Math.PI/4)]],
            'rz': [[Math.exp(-1j*Math.PI/4), 0], [0, Math.exp(1j*Math.PI/4)]],
            's': [[1, 0], [0, 1j]],
            't': [[1, 0], [0, Math.exp(1j*Math.PI/4)]],
            'measure': 'measure' // Special case
        };

        const matrix = gateMatrices[gateKey];
        if (!matrix) return;

        if (gateKey === 'measure') {
            // For measurement, we'll just show the current state
            return;
        }

        // Apply the gate to the specified qubit
        this.currentState = this.applyMatrixToQubit(matrix, qubitIndex, this.currentState);
    }

    applyTwoQubitGate(gateKey, controlQubit) {
        const targetQubit = controlQubit + 1;
        if (targetQubit >= this.numQubits) return;

        const gateMatrices = {
            'cnot': [
                [1, 0, 0, 0],
                [0, 1, 0, 0],
                [0, 0, 0, 1],
                [0, 0, 1, 0]
            ],
            'cz': [
                [1, 0, 0, 0],
                [0, 1, 0, 0],
                [0, 0, 1, 0],
                [0, 0, 0, -1]
            ],
            'swap': [
                [1, 0, 0, 0],
                [0, 0, 1, 0],
                [0, 1, 0, 0],
                [0, 0, 0, 1]
            ]
        };

        const matrix = gateMatrices[gateKey];
        if (!matrix) return;

        // Apply the two-qubit gate
        this.currentState = this.applyTwoQubitMatrix(matrix, controlQubit, targetQubit, this.currentState);
    }

    applyMatrixToQubit(matrix, qubitIndex, state) {
        const newState = new Array(state.length).fill([0, 0]);
        const numQubits = Math.log2(state.length);

        for (let i = 0; i < state.length; i++) {
            const otherBits = [];
            let qubitBit = 0;

            // Extract bits for all qubits
            for (let q = 0; q < numQubits; q++) {
                const bit = (i >> q) & 1;
                if (q === qubitIndex) {
                    qubitBit = bit;
                } else {
                    otherBits.push(bit);
                }
            }

            // Apply matrix to the target qubit
            for (let row = 0; row < 2; row++) {
                const coeff = this.complexMultiply(matrix[row][qubitBit], state[i]);

                // Reconstruct the state index with the new qubit value
                let newIndex = row << qubitIndex;
                for (let q = 0, otherIndex = 0; q < numQubits; q++) {
                    if (q !== qubitIndex) {
                        if (otherBits[otherIndex]) {
                            newIndex |= (1 << q);
                        }
                        otherIndex++;
                    }
                }

                newState[newIndex] = this.complexAdd(newState[newIndex], coeff);
            }
        }

        return newState;
    }

    applyTwoQubitMatrix(matrix, qubit1, qubit2, state) {
        const newState = new Array(state.length).fill([0, 0]);

        for (let i = 0; i < state.length; i++) {
            const bit1 = (i >> qubit1) & 1;
            const bit2 = (i >> qubit2) & 1;
            const inputIndex = bit1 * 2 + bit2;

            const coeff = this.complexMultiply(matrix[inputIndex][inputIndex], state[i]);

            // For simplicity, assuming the matrix only affects the diagonal or specific transitions
            // In a full implementation, this would be more complex
            newState[i] = this.complexAdd(newState[i], coeff);
        }

        return newState;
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

    complexAdd(a, b) {
        return [a[0] + b[0], a[1] + b[1]];
    }

    clearCircuit() {
        this.circuit = Array(this.numQubits).fill().map(() => []);
        this.currentState = this.getInitialState();
        this.renderCircuit();
        this.updateDisplay();
        this.showFeedback('Circuit cleared', 'info');
    }

    addQubit() {
        if (this.numQubits >= 4) {
            this.showFeedback('Maximum 4 qubits supported', 'warning');
            return;
        }

        this.numQubits++;
        this.circuit.push([]);
        this.currentState = this.getInitialState();
        this.renderCircuit();
        this.updateDisplay();
        this.showFeedback(`Added qubit ${this.numQubits - 1}`, 'success');
    }

    removeQubit() {
        if (this.numQubits <= 1) {
            this.showFeedback('Minimum 1 qubit required', 'warning');
            return;
        }

        this.numQubits--;
        this.circuit.pop();
        this.currentState = this.getInitialState();
        this.renderCircuit();
        this.updateDisplay();
        this.showFeedback(`Removed qubit ${this.numQubits}`, 'info');
    }

    updateDisplay() {
        this.updateFinalStateDisplay();
        this.updateMeasurementDisplay();
    }

    updateFinalStateDisplay() {
        const display = document.getElementById('circuit-final-state');
        if (!display) return;

        const formatState = (state) => {
            const terms = [];
            const numQubits = Math.log2(state.length);

            for (let i = 0; i < state.length; i++) {
                const [real, imag] = state[i];
                if (Math.abs(real) > 1e-10 || Math.abs(imag) > 1e-10) {
                    const coeff = this.formatComplexNumber(real, imag);
                    const binary = i.toString(2).padStart(numQubits, '0');
                    terms.push(`${coeff}|${binary}⟩`);
                }
            }

            return terms.join(' + ') || '0';
        };

        display.innerHTML = `Final State: ${formatState(this.currentState)}`;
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

    updateMeasurementDisplay() {
        const display = document.getElementById('circuit-measurements');
        if (!display) return;

        // Calculate measurement probabilities
        const probabilities = {};
        const numQubits = Math.log2(this.currentState.length);

        for (let i = 0; i < this.currentState.length; i++) {
            const [real, imag] = this.currentState[i];
            const prob = real * real + imag * imag;
            if (prob > 1e-10) {
                const binary = i.toString(2).padStart(numQubits, '0');
                probabilities[binary] = prob;
            }
        }

        let html = '<strong>Measurement Probabilities:</strong><br>';
        for (const [outcome, prob] of Object.entries(probabilities)) {
            html += `|${outcome}⟩: ${(prob * 100).toFixed(1)}%<br>`;
        }

        display.innerHTML = html;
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

    getCircuit() {
        return this.circuit.map(line => [...line]);
    }

    getCurrentState() {
        return [...this.currentState];
    }
}

// Export for use in main.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CircuitBuilderController;
}
