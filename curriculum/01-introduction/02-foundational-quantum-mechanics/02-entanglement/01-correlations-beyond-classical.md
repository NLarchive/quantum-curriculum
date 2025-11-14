# 1.2.2.1 Correlations Beyond Classical Physics

## Overview
Entanglement is a uniquely quantum phenomenon where particles become correlated in ways that cannot be explained by classical physics. Measuring one entangled particle instantly determines the state of the other, regardless of distance - Einstein called this "spooky action at a distance."

## Classical Correlations

### Independent Systems
- **Product states**: P(A,B) = P(A) × P(B)
- **Local realism**: Properties exist independently of measurement
- **No instantaneous communication**: Information cannot travel faster than light

### Classical Correlations
- **Joint probabilities**: Can be explained by shared classical information
- **Bell inequalities**: Upper bounds on correlations from local hidden variable theories
- **Screening off**: Correlations explained by common causes

## Quantum Entanglement

### Definition
Two or more particles are entangled if their quantum state cannot be written as a product of individual states:
```math
|\psi\rangle \neq |\psi_1\rangle \otimes |\psi_2\rangle
```

### EPR Paradox
- **Einstein-Podolsky-Rosen**: Quantum mechanics must be incomplete
- **Hidden variables**: Undiscovered classical properties determine outcomes
- **Locality**: No faster-than-light communication

### Bell's Theorem
- **Bell inequalities**: Constraints on correlations from local theories
- **Violation**: Quantum mechanics violates Bell inequalities
- **Experimental verification**: Aspect experiments confirm quantum predictions

## Bell States

### Maximally Entangled States
The four Bell states form a complete orthonormal basis:

```math
|\Phi^+\rangle = \frac{|00\rangle + |11\rangle}{\sqrt{2}}
|\Phi^-\rangle = \frac{|00\rangle - |11\rangle}{\sqrt{2}}
|\Psi^+\rangle = \frac{|01\rangle + |10\rangle}{\sqrt{2}}
|\Psi^-\rangle = \frac{|01\rangle - |10\rangle}{\sqrt{2}}
```

### Properties
- **Maximal entanglement**: Cannot be written as product states
- **Perfect correlations**: Measurement outcomes perfectly correlated
- **Singlet state**: |Ψ⁻⟩ has anti-correlated measurements

## Creating Entanglement

### Circuit Construction
```python
# Qiskit example
from qiskit import QuantumCircuit

qc = QuantumCircuit(2)
qc.h(0)  # Put first qubit in superposition
qc.cx(0, 1)  # Entangle with CNOT
# Result: |00⟩ + |11⟩ = |Φ⁺⟩
```

### Physical Creation
- **Parametric down-conversion**: Photon pair creation
- **Atomic cascades**: Emission of entangled photons
- **Superconducting circuits**: Microwave-driven entanglement

## Measurement and Correlations

### Perfect Correlations
For |Φ⁺⟩ = (|00⟩ + |11⟩)/√2:
- If first qubit measures 0, second is guaranteed to measure 0
- If first qubit measures 1, second is guaranteed to measure 1

### Statistical Correlations
- **Hidden variables**: No local classical model can reproduce correlations
- **CHSH inequality**: ⟨A₁B₁ + A₁B₂ + A₂B₁ - A₂B₂⟩ ≤ 2 (classical)
- **Quantum violation**: Tsirelson bound: ≤ 2√2 ≈ 2.828

## Applications in Quantum Computing

### Quantum Teleportation
- **Protocol**: Transfer quantum state using entanglement and classical bits
- **Requirements**: Shared entangled pair + 2 classical bits
- **No-cloning**: Cannot copy unknown quantum states

### Superdense Coding
- **Capacity**: Encode 2 classical bits in 1 qubit using entanglement
- **Protocol**: Local operations on entangled qubit
- **Efficiency**: Doubles classical communication capacity

### Quantum Cryptography
- **E91 protocol**: Entanglement-based key distribution
- **Security**: Guaranteed by quantum mechanics
- **Detection**: Eavesdropping disturbs entanglement

## Multi-Qubit Entanglement

### GHZ States
Greenberger-Horne-Zeilinger states:
```math
|\text{GHZ}\rangle = \frac{|000\rangle + |111\rangle}{\sqrt{2}}
```

### W States
```math
|\text{W}\rangle = \frac{|001\rangle + |010\rangle + |100\rangle}{\sqrt{3}}
```

### Entanglement Measures
- **Concurrence**: Measure of pairwise entanglement
- **Entanglement entropy**: Von Neumann entropy of reduced density matrix
- **Schmidt coefficients**: Singular values of state vector

## Decoherence and Entanglement

### Environmental Interaction
- **Dephasing**: Loss of relative phase information
- **Amplitude damping**: Energy dissipation
- **Entanglement sudden death**: Sudden loss of entanglement

### Protection Strategies
- **Dynamical decoupling**: Rapid pulse sequences
- **Error correction**: Quantum error-correcting codes
- **Topological protection**: Anyon-based qubits

## Experimental Tests

### Bell Tests
- **CHSH inequality**: Tests local hidden variable theories
- **Loophole-free**: Closes detection and locality loopholes
- **Cosmic Bell tests**: Tests with space-separated particles

### Device-Independent Protocols
- **Self-testing**: Certify quantum devices without trusting them
- **Randomness expansion**: Generate certifiable random bits
- **Quantum key distribution**: Device-independent security

## Philosophical Implications

### Realism vs Quantum Mechanics
- **Local realism**: Properties exist independently, no faster-than-light effects
- **Quantum non-locality**: Measurement outcomes correlated beyond classical limits
- **Copenhagen interpretation**: Measurement causes collapse

### Information vs Reality
- **It from bit**: Information as fundamental (Wheeler)
- **QBism**: Quantum states as states of knowledge
- **Many-worlds**: All outcomes occur in parallel universes

## Exercises

1. **Bell state creation**: Show how to create |Φ⁺⟩ using Hadamard and CNOT gates
2. **Correlation calculation**: For |Ψ⁺⟩, compute the correlation ⟨σ_z ⊗ σ_z⟩
3. **CHSH inequality**: Derive the classical bound and quantum violation
4. **Teleportation protocol**: Outline the steps for quantum teleportation

## Applications in Technology

### Quantum Networks
- **Quantum repeaters**: Extend entanglement over long distances
- **Quantum internet**: Global quantum communication network
- **Distributed quantum computing**: Networked quantum processors

### Sensing and Metrology
- **Quantum radar**: Enhanced sensitivity using entanglement
- **Atomic clocks**: Entangled atoms for better precision
- **Gravitational wave detection**: Squeezed states and entanglement

### Quantum Computing
- **Error correction**: Entanglement for syndrome extraction
- **Quantum algorithms**: Many algorithms require entanglement
- **Quantum advantage**: Entanglement enables computational speedup

## Further Reading
- "Speakable and Unspeakable in Quantum Mechanics" by J.S. Bell
- "Quantum Computation and Quantum Information" (Nielsen & Chuang), Chapter 4
- "The Quantum Challenge" by George Greenstein and Arthur Zajonc