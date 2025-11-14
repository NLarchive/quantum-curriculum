# 1.2.3.1 Probability and Collapse

## Overview
Quantum measurement is the process by which quantum systems interact with classical measuring devices. Unlike classical measurement, quantum measurement is inherently probabilistic and causes the quantum state to collapse to one of the possible outcomes.

## The Measurement Process

### Born Rule
The probability of measuring eigenvalue λ_i when the system is in state |ψ⟩ is:
```math
P(\lambda_i) = |\langle \lambda_i | \psi \rangle|^2
```

### Projection Postulate
After measurement yielding λ_i, the state collapses to:
```math
|\psi\rangle \rightarrow \frac{|\lambda_i\rangle \langle \lambda_i | \psi \rangle}{\sqrt{P(\lambda_i)}}
```

### Measurement Bases
- **Computational basis**: {|0⟩, |1⟩} - measures in Z direction
- **X basis**: {|+⟩, |-⟩} - measures in X direction
- **Y basis**: {|+i⟩, |-i⟩} - measures in Y direction

## Expectation Values

### Definition
The expectation value of observable A in state |ψ⟩ is:
```math
\langle A \rangle = \langle \psi | A | \psi \rangle
```

### Properties
- **Real valued**: ⟨A⟩ ∈ ℝ for Hermitian operators
- **Variance**: Var(A) = ⟨A²⟩ - ⟨A⟩² ≥ 0
- **Uncertainty principle**: σ_A σ_B ≥ |⟨[A,B]⟩|/2

### Measurement Statistics
- **Mean**: Average of many measurements approaches ⟨A⟩
- **Variance**: Spread of measurement outcomes
- **Higher moments**: Characterize distribution shape

## Measurement in Different Bases

### Z-Basis Measurement
For state |ψ⟩ = α|0⟩ + β|1⟩:
- P(0) = |α|²
- P(1) = |β|²
- Post-measurement: |0⟩ or |1⟩

### X-Basis Measurement
Express |ψ⟩ in X basis:
```math
|ψ⟩ = \frac{α + β}{\sqrt{2}} |+\rangle + \frac{α - β}{\sqrt{2}} |-\rangle
```
- P(+) = |⟨+|ψ⟩|² = |(α + β)/√2|²
- P(-) = |⟨-|ψ⟩|² = |(α - β)/√2|²

### General Measurement
Any measurement can be described by:
- **Measurement operators**: {M_i} with ∑ M_i† M_i = I
- **Probabilities**: P(i) = ⟨ψ|M_i† M_i|ψ⟩
- **Post-measurement state**: M_i|ψ⟩ / √P(i)

## Wave Function Collapse

### Copenhagen Interpretation
- **Collapse**: Measurement causes instantaneous state change
- **Randomness**: Outcome fundamentally unpredictable
- **Observer effect**: Measurement disturbs the system

### Decoherence Theory
- **Environmental interaction**: System entangles with environment
- **Effective collapse**: Appears as if wave function collapsed
- **Classical emergence**: Large systems behave classically

### Many-Worlds Interpretation
- **No collapse**: All outcomes occur in parallel universes
- **Branching**: Measurement creates multiple worlds
- **Interference**: Between different branches

## Practical Measurement

### Quantum Circuits
```python
# Qiskit measurement
from qiskit import QuantumCircuit

qc = QuantumCircuit(1, 1)  # 1 qubit, 1 classical bit
qc.h(0)  # Create superposition
qc.measure(0, 0)  # Measure qubit 0 into classical bit 0
```

### Measurement Statistics
- **Shot noise**: Statistical uncertainty from finite samples
- **Readout errors**: Imperfect measurement devices
- **State preparation errors**: Imperfect initial states

### Error Mitigation
- **Zero-noise extrapolation**: Amplify and subtract errors
- **Probabilistic error cancellation**: Apply inverse error operations
- **Readout error correction**: Calibrate measurement errors

## Observables and Hermitian Operators

### Hermitian Operators
- **Self-adjoint**: A† = A
- **Real eigenvalues**: λ_i ∈ ℝ
- **Orthogonal eigenvectors**: ⟨λ_i|λ_j⟩ = δ_ij

### Pauli Observables
- **Z**: {|0⟩, |1⟩} with eigenvalues ±1
- **X**: {|+⟩, |-⟩} with eigenvalues ±1
- **Y**: {|+i⟩, |-i⟩} with eigenvalues ±1

### Multi-Qubit Observables
- **Tensor products**: Z ⊗ Z measures both qubits in Z basis
- **Entangled measurements**: Correlated outcomes
- **Bell measurements**: Project onto Bell states

## Applications in Quantum Computing

### Quantum State Tomography
- **Complete characterization**: Determine full density matrix
- **Measurement bases**: Need multiple measurement settings
- **Overcomplete sets**: More measurements than necessary

### Quantum Process Tomography
- **Gate characterization**: Determine what operation was performed
- **Input states**: Prepare various input states
- **Measurement bases**: Measure in different bases

### Benchmarking
- **Fidelity**: Overlap between prepared and target states
- **Process fidelity**: How well gate matches ideal operation
- **Randomized benchmarking**: Average performance over random sequences

## Philosophical Implications

### Measurement Problem
- **When does collapse occur?**: Consciousness? Environment?
- **Von Neumann chain**: Measurement apparatus becomes quantum
- **Quantum-classical boundary**: Where does quantum behavior end?

### Reality and Information
- **Information interpretation**: Quantum states represent knowledge
- **Epistemic view**: Probabilities represent ignorance
- **Ontic view**: Quantum states represent physical reality

### Free Will and Determinism
- **Deterministic evolution**: Schrödinger equation is deterministic
- **Probabilistic outcomes**: Measurement outcomes are random
- **Hidden variables?**: Are there undiscovered deterministic variables?

## Exercises

1. **Born rule**: For |ψ⟩ = (1/√2)|0⟩ + (1/√2)|1⟩, find P(0) and P(1) in Z and X bases
2. **Expectation values**: Compute ⟨Z⟩ and ⟨X⟩ for |+⟩ state
3. **Variance calculation**: Find Var(Z) for |ψ⟩ = cosθ|0⟩ + sinθ|1⟩
4. **Measurement simulation**: Simulate 1000 measurements of |+⟩ in Z basis

## Advanced Topics

### Weak Measurement
- **Partial collapse**: Only partial information extracted
- **Weak values**: Anomalous values outside eigenvalue range
- **Applications**: Quantum metrology, fundamental tests

### Continuous Measurement
- **Quantum trajectories**: Stochastic evolution under measurement
- **Quantum jumps**: Sudden state changes
- **Quantum optics**: Photon counting and homodyne detection

### Quantum Non-Demolition Measurements
- **QND observables**: Measurement doesn't disturb subsequent measurements
- **Back-action evasion**: Measure without disturbing conjugate variables
- **Applications**: Quantum sensing and metrology

## Further Reading
- "Introduction to Quantum Mechanics" by Leonard Susskind
- "Quantum Computation and Quantum Information" (Nielsen & Chuang), Chapter 2
- "The Quantum Challenge" by George Greenstein