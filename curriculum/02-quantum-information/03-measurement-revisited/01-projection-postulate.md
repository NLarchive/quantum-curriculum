# 2.3.1 The Projection Postulate

## Overview
Quantum measurement is fundamentally different from classical measurement. The projection postulate describes how quantum systems behave when measured: the state collapses to an eigenstate of the measured observable, with probabilities given by the Born rule.

## Measurement Operators

### Projective Measurements
A projective measurement is specified by:
- **Observable**: Hermitian operator A with eigenstates |a_i⟩ and eigenvalues a_i
- **Measurement projectors**: P_i = |a_i⟩⟨a_i|
- **Completeness**: ∑ P_i = I

### Measurement Outcomes
When measuring observable A on state |ψ⟩:
- **Possible outcomes**: {a_i}
- **Probabilities**: P(a_i) = ⟨ψ|P_i|ψ⟩ = |⟨a_i|ψ⟩|²
- **Post-measurement state**: |ψ⟩ → |a_i⟩⟨a_i|ψ⟩ / √P(a_i) = |a_i⟩

### Born Rule
The probability of measuring eigenvalue a_i is:
```math
P(a_i) = \langle \psi | P_i | \psi \rangle = |\langle a_i | \psi \rangle|^2
```

## Computational Basis Measurement

### Z-Basis Measurement
- **Observable**: Z = |0⟩⟨0| - |1⟩⟨1|
- **Eigenvalues**: +1 (|0⟩), -1 (|1⟩)
- **For state |ψ⟩ = α|0⟩ + β|1⟩**:
  - P(0) = |α|²
  - P(1) = |β|²

### X-Basis Measurement
- **Observable**: X = |+⟩⟨+| - |-⟩⟨-|
- **Eigenvalues**: +1 (|+⟩), -1 (|-⟩)
- **Transformation**: Express |ψ⟩ in X basis
- **Probabilities**: P(+) = |⟨+|ψ⟩|², P(-) = |⟨-|ψ⟩|²

### Y-Basis Measurement
- **Observable**: Y = |+i⟩⟨+i| - |-i⟩⟨-i|
- **Eigenvalues**: +1 (|+i⟩), -1 (|-i⟩)
- **Complex amplitudes**: Accounts for phase information

## General Measurement Theory

### POVM (Positive Operator-Valued Measure)
More general than projective measurements:
- **Elements**: {E_i} with E_i ≥ 0, ∑ E_i = I
- **Probabilities**: P(i) = ⟨ψ|E_i|ψ⟩
- **Post-measurement**: Not necessarily to eigenstate

### Examples of POVMs
- **Projective measurements**: E_i = P_i
- **Weak measurements**: Partial information extraction
- **Quantum state estimation**: Optimal measurement strategies

## Measurement in Different Bases

### Basis Change
To measure in basis {|φ_i⟩}:
1. **Apply unitary**: U such that U|φ_i⟩ = |i⟩
2. **Measure in computational basis**
3. **Apply U†** to get back to original basis

### Example: X-Basis Measurement
```math
\text{To measure X: apply H, measure Z, apply H}
```
Since H|+⟩ = |0⟩ and H|-⟩ = |1⟩

### General Procedure
For measuring observable A with eigenstates {|a_i⟩}:
- Find unitary U such that U|a_i⟩ = |i⟩
- Apply U†, measure in computational basis, apply U

## Multi-Qubit Measurements

### Joint Measurements
- **Tensor product observables**: A ⊗ B
- **Correlated measurements**: Entangled measurement bases
- **Bell measurements**: Project onto Bell states

### Partial Measurements
- **Single qubit measurement**: Leaves other qubits in mixture
- **Reduced density matrix**: ρ_remaining = Tr_measured(ρ_total)
- **Entanglement breaking**: Can destroy quantum correlations

## Measurement Statistics

### Expectation Values
The average measurement outcome is:
```math
\langle A \rangle = \sum_i a_i P(a_i) = \langle \psi | A | \psi \rangle
```

### Variance
The spread of measurement outcomes:
```math
\sigma^2 = \langle A^2 \rangle - \langle A \rangle^2
```

### Uncertainty Principle
For incompatible observables A and B:
```math
\sigma_A \sigma_B \geq \frac{1}{2} |\langle [A,B] \rangle|
```

## Practical Measurement

### Quantum Circuit Measurements
```python
from qiskit import QuantumCircuit

qc = QuantumCircuit(2, 2)
qc.h(0)
qc.cx(0, 1)  # Create Bell state
qc.measure_all()  # Measure all qubits
```

### Readout Errors
- **False positives/negatives**: Imperfect measurement
- **Calibration**: Characterize measurement errors
- **Error mitigation**: Post-process results

### Shot Noise
- **Statistical uncertainty**: √N uncertainty for N measurements
- **Confidence intervals**: Statistical analysis of results
- **Error bars**: Uncertainty in expectation values

## Applications

### Quantum State Tomography
- **Complete characterization**: Reconstruct density matrix
- **Multiple measurements**: Different bases required
- **Overcomplete sets**: More measurements than necessary

### Quantum Process Tomography
- **Gate characterization**: Determine what operation was performed
- **Input states**: Prepare various input states
- **Fidelity**: How well gate matches ideal

### Benchmarking
- **Randomized benchmarking**: Average performance over sequences
- **Process fidelity**: Gate quality metric
- **Coherence measures**: How well quantum states are preserved

## Exercises

1. **Z measurement**: For |ψ⟩ = cosθ|0⟩ + sinθ|1⟩, find P(0) and P(1)
2. **X measurement**: Compute probabilities for measuring |+⟩ in X basis
3. **Basis change**: Show how to measure in Y basis using Z measurements
4. **Expectation values**: Calculate ⟨X⟩ and ⟨Z⟩ for |ψ⟩ = (1/√2)|0⟩ + i/√2|1⟩
5. **Variance calculation**: Find Var(Z) for the same state

## Advanced Topics

### Weak Measurements
- **Partial collapse**: Extract partial information
- **Weak values**: Anomalous values outside eigenvalue range
- **Applications**: Quantum metrology, fundamental tests

### Continuous Measurement
- **Quantum trajectories**: Stochastic evolution under monitoring
- **Quantum jumps**: Sudden state changes
- **Applications**: Quantum optics, superconducting circuits

### Measurement-Induced Entanglement
- **Entanglement generation**: Measurement can create entanglement
- **Quantum eraser**: Restore interference by measuring which-path
- **Delayed choice**: Measurement choice after the fact

## Further Reading
- "Quantum Computation and Quantum Information" (Nielsen & Chuang), Chapter 2
- "Introduction to Quantum Information Science" by Masahito Hayashi
- Qiskit documentation: Measurements