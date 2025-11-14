# 3.2.3 Toffoli Gate (CCNOT): Universal Classical Computation

## Overview
The Toffoli gate, also known as the Controlled-Controlled-NOT (CCNOT) gate, is a three-qubit gate that performs a NOT operation on the target qubit when both control qubits are in the |1⟩ state. It is universal for classical computation and plays a crucial role in quantum computing as a building block for complex quantum algorithms.

## Matrix Representation

### 8×8 Matrix
```math
\text{Toffoli} = \begin{pmatrix} 
1 & 0 & 0 & 0 & 0 & 0 & 0 & 0 \\
0 & 1 & 0 & 0 & 0 & 0 & 0 & 0 \\
0 & 0 & 1 & 0 & 0 & 0 & 0 & 0 \\
0 & 0 & 0 & 1 & 0 & 0 & 0 & 0 \\
0 & 0 & 0 & 0 & 1 & 0 & 0 & 0 \\
0 & 0 & 0 & 0 & 0 & 1 & 0 & 0 \\
0 & 0 & 0 & 0 & 0 & 0 & 0 & 1 \\
0 & 0 & 0 & 0 & 0 & 0 & 1 & 0 
\end{pmatrix}
```

### Action on Basis States
- |000⟩ → |000⟩
- |001⟩ → |001⟩
- |010⟩ → |010⟩
- |011⟩ → |011⟩
- |100⟩ → |100⟩
- |101⟩ → |101⟩
- |110⟩ → |111⟩  (both controls on, target flipped)
- |111⟩ → |110⟩  (both controls on, target flipped)

## Truth Table

```
Control1 | Control2 | Target | Output
    0    |    0    |   0    |   000
    0    |    0    |   1    |   001
    0    |    1    |   0    |   010
    0    |    1    |   1    |   011
    1    |    0    |   0    |   100
    1    |    0    |   1    |   101
    1    |    1    |   0    |   111
    1    |    1    |   1    |   110
```

## Classical Universality

### Reversible Computing
- **Toffoli gate**: Universal for reversible classical computation
- **NAND gate**: Universal for irreversible classical computation
- **Turing completeness**: Can simulate any classical algorithm

### Logic Operations
- **AND gate**: Toffoli with target initialized to 0
- **XOR gate**: Multiple Toffoli gates
- **Adder circuits**: Building blocks for arithmetic

## Properties

### Unitarity
- **Self-inverse**: Toffoli† = Toffoli
- **Order 2**: Toffoli² = I
- **Hermitian**: Real unitary matrix

### Controlled Operation
- **Two controls**: Both must be |1⟩
- **One target**: Flipped conditionally
- **AND operation**: Target = Target ⊕ (Control1 ∧ Control2)

### Decomposition
Can be decomposed into CNOT and single-qubit gates, though inefficiently.

## Applications

### Quantum Algorithms
- **Shor's algorithm**: Modular arithmetic
- **Grover's algorithm**: Oracle construction
- **Quantum simulation**: Many-body interactions

### Error Correction
- **Fault-tolerant gates**: Building block for error correction
- **Logical operations**: Operations on encoded qubits
- **Magic state distillation**: T-gate preparation

### Quantum Arithmetic
- **Adders**: Quantum ripple-carry adders
- **Multipliers**: Quantum multiplication circuits
- **Comparators**: Quantum comparison operations

## Circuit Representation

### Qiskit Implementation
```python
from qiskit import QuantumCircuit

qc = QuantumCircuit(3)
qc.ccx(0, 1, 2)  # Toffoli: controls=0,1 target=2
qc.toffoli(0, 1, 2)  # Alternative syntax
```

### Circuit Symbol
- **Controls**: Two filled circles on control qubits
- **Target**: Circle with cross on target qubit
- **Lines**: Connect all three qubits

## Physical Implementation

### Superconducting Qubits
- **Decomposition**: Break into two-qubit gates
- **Ancilla qubits**: Additional qubits for decomposition
- **Direct implementation**: Three-qubit operations

### Trapped Ions
- **Geometric phases**: Laser control for three ions
- **Collective operations**: Global laser pulses
- **High fidelity**: Precise control possible

### Photonic Systems
- **Linear optics**: Interferometric networks
- **Measurement-based**: Cluster state computation
- **Resource intensive**: Requires many photons

## Decomposition Strategies

### Basic Decomposition
```math
\text{Toffoli} = (H \otimes I \otimes I) \cdot \text{CCX} \cdot (H \otimes I \otimes I)
```

### Efficient Decomposition
- **15 CNOT gates**: Standard decomposition
- **Ancilla-free**: No additional qubits needed
- **Depth optimization**: Parallel execution

### Fault-Tolerant Decomposition
- **T gates**: 16 T gates + Clifford gates
- **Magic states**: Distilled T states
- **Error correction**: Encoded implementations

## Exercises

1. **Truth table**: Verify Toffoli action on all 8 computational basis states
2. **Classical universality**: Show how Toffoli can implement AND gate
3. **Decomposition**: Find a decomposition of Toffoli using CNOT and single-qubit gates
4. **Quantum advantage**: Explain why Toffoli enables universal quantum computation
5. **Circuit construction**: Build a quantum adder using Toffoli gates

## Advanced Topics

### Multi-Controlled Gates
- **MCT**: Multi-controlled Toffoli
- **V-chain**: Linear arrangement of controls
- **Gray code**: Efficient control arrangements

### Relative Phase Toffoli
- **Controlled-controlled-Z**: Diagonal version
- **Phase operations**: Relative phase shifts
- **Stabilizer codes**: Error correction applications

### Quantum Chemistry Applications
- **Fermion operators**: Jordan-Wigner mapping
- **Molecular integrals**: Two-electron integrals
- **Correlation energy**: Many-body perturbation theory

## Further Reading
- "Quantum Computation and Quantum Information" (Nielsen & Chuang), Section 4.3
- Qiskit documentation: Multi-controlled gates
- "Reversible Computing" by Perumalla