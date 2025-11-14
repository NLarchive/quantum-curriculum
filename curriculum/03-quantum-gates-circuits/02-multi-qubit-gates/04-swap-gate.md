# 3.2.4 SWAP Gate: Exchanging Qubit States

## Overview
The SWAP gate exchanges the states of two qubits. It is a fundamental two-qubit gate that is useful for qubit routing, quantum algorithms, and quantum state manipulation. While not directly creating entanglement, it plays a crucial role in quantum circuit construction and optimization.

## Matrix Representation

### Computational Basis
```math
\text{SWAP} = \begin{pmatrix} 
1 & 0 & 0 & 0 \\
0 & 0 & 1 & 0 \\
0 & 1 & 0 & 0 \\
0 & 0 & 0 & 1 
\end{pmatrix}
```

### Action on Basis States
- |00⟩ → |00⟩
- |01⟩ → |10⟩
- |10⟩ → |01⟩
- |11⟩ → |11⟩

### Truth Table
```
Qubit A | Qubit B | Output
   0    |   0    |   00
   0    |   1    |   10
   1    |   0    |   01
   1    |   1    |   11
```

## Properties

### Unitarity
- **Self-inverse**: SWAP† = SWAP
- **Order 2**: SWAP² = I
- **Hermitian**: Real symmetric matrix

### Symmetric Operation
- **Exchange**: A ↔ B
- **No information loss**: Perfect state transfer
- **Reversible**: Can undo the operation

### Relation to Other Gates
```math
\text{SWAP} = \text{CNOT}_{A,B} \text{CNOT}_{B,A} \text{CNOT}_{A,B}
```

## Applications

### Qubit Routing
- **Circuit layout**: Moving qubits to adjacent positions
- **Hardware constraints**: Limited connectivity
- **Optimization**: Reducing gate count

### Quantum Algorithms
- **QFT implementation**: Qubit ordering
- **State preparation**: Arranging qubit states
- **Measurement**: Positioning qubits for readout

### Quantum Communication
- **State transfer**: Moving quantum information
- **Entanglement swapping**: Connecting entangled pairs
- **Quantum networks**: Routing quantum data

## Circuit Representation

### Qiskit Implementation
```python
from qiskit import QuantumCircuit

qc = QuantumCircuit(2)
qc.swap(0, 1)  # SWAP qubits 0 and 1
```

### Circuit Symbol
- **Cross**: X marks on both qubits
- **Lines**: Connecting the qubits
- **Symmetric**: No control/target distinction

## Physical Implementation

### Superconducting Qubits
- **Three CNOTs**: Standard decomposition
- **Direct SWAP**: Two-qubit operations
- **Pulse sequences**: Microwave control

### Trapped Ions
- **Laser operations**: Ion shuttling
- **Geometric phases**: Coherent transport
- **High fidelity**: Precise control

### Photonic Systems
- **Beam splitters**: Optical routing
- **Fiber switches**: Path selection
- **Delay lines**: Temporal control

## Decomposition

### CNOT Decomposition
```math
\text{SWAP} = \begin{pmatrix} 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 \end{pmatrix}
```

Using CNOT gates:
```python
# SWAP using 3 CNOTs
qc.cx(0, 1)  # CNOT 0→1
qc.cx(1, 0)  # CNOT 1→0  
qc.cx(0, 1)  # CNOT 0→1
```

### Fredkin Gate
- **Controlled SWAP**: Exchange conditional on control
- **Three-qubit gate**: Universal for reversible computing
- **Applications**: Quantum sorting, routing

## Exercises

1. **Basis states**: Verify SWAP action on all computational basis states
2. **Decomposition**: Show that three CNOTs implement SWAP
3. **Entanglement**: Does SWAP create or destroy entanglement? Explain
4. **Composition**: What is SWAP ⊗ SWAP? What about SWAP on entangled states?
5. **Circuit optimization**: Why might SWAP gates be needed in quantum circuits?

## Advanced Topics

### Multi-Qubit SWAP
- **Permutation matrices**: General qubit permutations
- **Routing algorithms**: Optimal qubit movement
- **Parallel SWAPs**: Simultaneous exchanges

### SWAP in Quantum Chemistry
- **Orbital ordering**: Arranging molecular orbitals
- **Second quantization**: Fermion operator ordering
- **Jordan-Wigner**: String of SWAPs for fermions

### Topological Quantum Computing
- **Anyon exchange**: SWAP as braiding operation
- **Topological protection**: Error-resistant operations
- **Surface codes**: Lattice defect movement

## Further Reading
- "Quantum Computation and Quantum Information" (Nielsen & Chuang), Section 4.3
- Qiskit documentation: SWAP gate
- "Quantum Computing: An Applied Approach" by Hidary