# 2.3.3 Expectation Values (Introduction to Observables)

## Overview
Expectation values provide the connection between quantum theory and experimental measurements. They represent the average outcome of many identical measurements on identically prepared quantum systems. Observables are the physical quantities we can measure.

## Observables

### Hermitian Operators
- **Definition**: A† = A (self-adjoint)
- **Real eigenvalues**: λ_i ∈ ℝ
- **Orthogonal eigenvectors**: ⟨λ_i|λ_j⟩ = δ_ij
- **Spectral decomposition**: A = ∑ λ_i |λ_i⟩⟨λ_i|

### Physical Observables
- **Position**: X, with eigenvalues x ∈ ℝ
- **Momentum**: P, with eigenvalues p ∈ ℝ
- **Energy**: H (Hamiltonian)
- **Angular momentum**: L_x, L_y, L_z

### Pauli Observables (Qubits)
- **Z**: |0⟩⟨0| - |1⟩⟨1| (computational basis)
- **X**: |+⟩⟨+| - |-⟩⟨-| (superposition basis)
- **Y**: |+i⟩⟨+i| - |-i⟩⟨-i| (circular basis)

## Expectation Values

### Definition
For observable A and state |ψ⟩:
```math
\langle A \rangle = \langle \psi | A | \psi \rangle
```

### Properties
- **Real**: ⟨A⟩ ∈ ℝ for Hermitian A
- **Linear**: ⟨αA + βB⟩ = α⟨A⟩ + β⟨B⟩
- **Variance**: Var(A) = ⟨A²⟩ - ⟨A⟩² ≥ 0

### Measurement Interpretation
- **Ensemble average**: Average over many measurements
- **Statistical mean**: Center of measurement distribution
- **Predictive power**: What we expect to measure

## Single-Qubit Expectation Values

### Pauli Z
```math
\langle Z \rangle = \langle \psi | Z | \psi \rangle = |α|² - |β|²
```

For Bloch vector (x,y,z):
```math
\langle Z \rangle = z
```

### Pauli X
```math
\langle X \rangle = \langle \psi | X | \psi \rangle = 2 \Re(α* β)
```

For Bloch vector:
```math
\langle X \rangle = x
```

### Pauli Y
```math
\langle Y \rangle = \langle \psi | Y | \psi \rangle = 2 \Im(α* β)
```

For Bloch vector:
```math
\langle Y \rangle = y
```

## Multi-Qubit Expectation Values

### Product Observables
For A ⊗ B:
```math
\langle A \otimes B \rangle = \langle \psi | A \otimes B | \psi \rangle
```

### Correlation Functions
- **Connected correlations**: ⟨AB⟩ - ⟨A⟩⟨B⟩
- **Entanglement witnesses**: Detect quantum correlations
- **Bell inequalities**: Test local realism

### Bell Observables
For CHSH inequality:
```math
\langle A_1 B_1 + A_1 B_2 + A_2 B_1 - A_2 B_2 \rangle \leq 2 \quad \text{(classical)}
```
Quantum systems can achieve up to 2√2 ≈ 2.828

## Variance and Uncertainty

### Variance Definition
```math
\sigma_A^2 = \langle A^2 \rangle - \langle A \rangle^2
```

### Heisenberg Uncertainty Principle
For position X and momentum P:
```math
\sigma_X \sigma_P \geq \frac{\hbar}{2}
```

For qubits (Pauli observables):
```math
\sigma_X \sigma_Y \geq \frac{1}{2} |\langle [X,Y] \rangle| = \frac{1}{2}
```

### Measurement Precision
- **Shot noise**: √N scaling for N measurements
- **Heisenberg limit**: 1/N scaling with entanglement
- **Quantum metrology**: Enhanced precision using quantum states

## Mixed States

### Density Matrix Expectation Values
For mixed state ρ:
```math
\langle A \rangle = \Tr(\rho A)
```

### Properties
- **Convex combination**: ⟨A⟩_mixed = ∑ p_i ⟨A⟩_i
- **Linearity**: ⟨αA + βB⟩ = α⟨A⟩ + β⟨B⟩
- **Variance**: More complex for mixed states

## Applications in Quantum Computing

### Variational Algorithms
- **VQE**: Minimize ⟨H⟩ over parameterized states
- **QAOA**: Optimize expectation values for combinatorial problems
- **Classical optimization**: Gradient-based parameter updates

### Quantum Simulation
- **Time evolution**: ⟨ψ(t)|H|ψ(t)⟩
- **Ground state energy**: Minimize ⟨H⟩
- **Dynamic correlations**: ⟨A(t)B(0)⟩

### Benchmarking
- **Fidelity**: ⟨ψ|ρ|ψ⟩ for state ρ
- **Process fidelity**: Overlap with ideal operation
- **Error rates**: ⟨E⟩ where E is error observable

## Practical Calculation

### Qiskit Estimator
```python
from qiskit.primitives import Estimator
from qiskit.quantum_info import SparsePauliOp

estimator = Estimator()
observable = SparsePauliOp.from_list([("ZZ", 1.0), ("XX", 0.5)])

# For a quantum circuit
job = estimator.run([circuit], [observable])
result = job.result()
expectation_value = result.values[0]
```

### Error Mitigation
- **Readout errors**: Correct measurement errors
- **Gate errors**: Mitigate imperfect operations
- **Coherence errors**: Account for decoherence

## Exercises

1. **Pauli expectations**: For |ψ⟩ = (1/√2)|0⟩ + (1/√2)|1⟩, compute ⟨X⟩, ⟨Y⟩, ⟨Z⟩
2. **Variance calculation**: Find Var(Z) for |ψ⟩ = cosθ|0⟩ + sinθ|1⟩
3. **Bell correlations**: Compute ⟨XX⟩ + ⟨YY⟩ for |Φ⁺⟩
4. **Uncertainty principle**: Verify σ_X σ_Z ≥ 1/2 for |+⟩ state
5. **Mixed state**: Calculate ⟨Z⟩ for ρ = (1/2)(|0⟩⟨0| + |1⟩⟨1|)

## Advanced Topics

### Higher Moments
- **Cumulants**: Connected moments
- **Distribution reconstruction**: Full probability distribution
- **Quantum state estimation**: From measurement statistics

### Time-Correlated Measurements
- **Dynamic structure factor**: Fourier transform of correlations
- **Quantum transport**: Current correlations
- **Nonequilibrium dynamics**: Time-dependent expectation values

### Quantum Information Quantities
- **Von Neumann entropy**: S(ρ) = -Tr(ρ log ρ)
- **Mutual information**: I(A:B) = S(A) + S(B) - S(AB)
- **Conditional entropy**: S(A|B) = S(AB) - S(B)

## Further Reading
- "Introduction to Quantum Mechanics" by Leonard Susskind, Chapter 5
- "Quantum Computation and Quantum Information" (Nielsen & Chuang), Chapter 2
- Qiskit tutorials: Primitives and expectation values