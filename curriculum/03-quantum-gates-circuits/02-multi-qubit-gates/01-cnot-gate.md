# 3.2.1 Controlled-NOT (CNOT) Gate: The Entangler

## Overview
The Controlled-NOT (CNOT) gate is the most important two-qubit gate in quantum computing. It performs a NOT operation on the target qubit conditional on the control qubit being in the |1⟩ state. The CNOT gate is essential for creating entanglement and is a key building block for quantum algorithms.

## Matrix Representation

### Computational Basis
```math
\text{CNOT} = \begin{pmatrix} 
1 & 0 & 0 & 0 \\
0 & 1 & 0 & 0 \\
0 & 0 & 0 & 1 \\
0 & 0 & 1 & 0 
\end{pmatrix}
```

### Action on Basis States
- |00⟩ → |00⟩ (control off, target unchanged)
- |01⟩ → |01⟩ (control off, target unchanged)
- |10⟩ → |11⟩ (control on, target flipped)
- |11⟩ → |10⟩ (control on, target flipped)

### Truth Table
```
Control | Target | Output
   0    |   0    |   00
   0    |   1    |   01
   1    |   0    |   11
   1    |   1    |   10
```

## Entanglement Creation

### Bell State Preparation
```python
from qiskit import QuantumCircuit

qc = QuantumCircuit(2)
qc.h(0)      # Put control in superposition
qc.cx(0, 1)  # Entangle with CNOT
# Result: |00⟩ + |11⟩ = |Φ⁺⟩
```

### Mechanism
- **Superposition input**: H|0⟩ = |+⟩ = (|0⟩ + |1⟩)/√2
- **Conditional operation**: CNOT creates correlation
- **Entangled output**: Cannot be written as product state

## Properties

### Unitarity
- **Unitary matrix**: CNOT† CNOT = I
- **Reversible**: CNOT is its own inverse
- **Hermitian**: CNOT† = CNOT

### Controlled Operation
- **Control qubit**: Qubit 0 (first qubit)
- **Target qubit**: Qubit 1 (second qubit)
- **Conditional logic**: If control = 1, then target = NOT(target)

### Commutation Relations
- **With single-qubit gates**: Depends on which qubit
- **CNOT algebra**: Basis for quantum circuit identities

## Bloch Sphere Effect

### Product States
- **|00⟩**: No change
- **|01⟩**: No change
- **|10⟩**: Target flipped (X gate on target)
- **|11⟩**: Target flipped (X gate on target)

### Entangled States
- **Bell states**: CNOT|Φ⁺⟩ = |Φ⁺⟩ (eigenstate)
- **Phase kickback**: Control qubit phase depends on target
- **Measurement correlation**: Outcomes perfectly correlated

## Applications

### Quantum Algorithms
- **Deutsch-Jozsa**: Oracle implementation
- **Grover's algorithm**: Amplitude amplification
- **Shor's algorithm**: Modular exponentiation

### Error Correction
- **Bit flip code**: Error syndrome extraction
- **Steane code**: CSS code construction
- **Surface code**: Lattice surgery operations

### Quantum Communication
- **Quantum teleportation**: Entanglement distribution
- **Superdense coding**: Information encoding
- **Quantum repeaters**: Entanglement swapping

## Circuit Representation

### Qiskit Implementation
```python
from qiskit import QuantumCircuit

qc = QuantumCircuit(2)
qc.cx(0, 1)  # CNOT with control=0, target=1
qc.cnot(0, 1)  # Alternative syntax
```

### Circuit Symbol
- **Control**: Filled circle on control qubit
- **Target**: Circle with cross on target qubit
- **Line**: Connects control and target

## Physical Implementation

### Superconducting Qubits
- **Cross-resonance**: Microwave drive on target, modulated by control
- **CZ + single qubits**: Decompose CNOT into CZ and single-qubit gates
- **Direct CNOT**: Two-qubit microwave pulses

### Trapped Ions
- **Molmer-Sorensen**: Bichromatic laser beams
- **Geometric phases**: Laser phase control
- **High fidelity**: >99.9% typical

### Photonic Systems
- **Linear optics**: Beam splitters and phase shifters
- **Measurement-based**: Teleportation protocols
- **Probabilistic**: Success probability < 1

## Variants and Extensions

### Controlled-Controlled-NOT (Toffoli)
- **CCNOT**: Three-qubit gate
- **Universal gate**: Can implement any logic operation
- **Reversible computing**: Classical reversible gate

### Controlled Phase Gates
- **CZ**: Controlled-Z gate
- **CPhase**: Controlled phase rotation
- **Applications**: Quantum Fourier transform

### Multi-Control Gates
- **MCX**: Multi-controlled X gate
- **Ancilla qubits**: Additional control qubits
- **Decomposition**: Efficient circuit constructions

## Exercises

1. **Truth table**: Verify CNOT action on all computational basis states
2. **Bell state**: Show that CNOT|H⊗I|00⟩ = |Φ⁺⟩
3. **Entanglement**: Prove that CNOT creates entanglement from product states
4. **Inverse operation**: Show that CNOT² = I
5. **Circuit construction**: Build a circuit that implements CNOT using CZ and H gates

## Advanced Topics

### CNOT Decomposition
```math
\text{CNOT} = (I \otimes |0⟩⟨0|) + (X \otimes |1⟩⟨1|)
```

### Quantum Circuit Identities
- **CNOT cancellation**: CNOT CNOT = I
- **Commutation rules**: How CNOT interacts with other gates
- **Normal forms**: Standard circuit representations

### Error Analysis
- **Gate errors**: Imperfect CNOT operations
- **Leakage**: Population of higher energy states
- **Crosstalk**: Unintended interactions between qubits

## Further Reading
- "Quantum Computation and Quantum Information" (Nielsen & Chuang), Section 4.3
- Qiskit documentation: Two-qubit gates
- "Quantum Computing: A Gentle Introduction" by Rieffel and Polak