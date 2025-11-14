# 2.2.1 Tensor Products for Multi-Qubit States

## Overview
Multiple qubits form composite quantum systems through tensor products. The state space of n qubits is the tensor product of individual qubit spaces, resulting in a 2^n dimensional Hilbert space. This allows for exponentially large quantum state spaces compared to classical systems.

## Tensor Product Fundamentals

### Definition
For two vector spaces V and W, the tensor product V ⊗ W contains vectors of the form:
```math
|v ⊗ w⟩ = \begin{pmatrix} v_1 w \\ v_2 w \\ \vdots \\ v_n w \end{pmatrix}
```

Where v = (v₁, v₂, ..., vₙ)ᵀ and w is similarly structured.

### Qubit Tensor Products
For two qubits |ψ⟩ = α|0⟩ + β|1⟩ and |φ⟩ = γ|0⟩ + δ|1⟩:
```math
|ψ⟩ ⊗ |φ⟩ = αγ|00⟩ + αδ|01⟩ + βγ|10⟩ + βδ|11⟩
```

### Computational Basis
For n qubits, the computational basis is:
```math
\{ |x₁x₂...xₙ⟩ | x_i ∈ \{0,1\} \}
```

Where each |x₁x₂...xₙ⟩ = |x₁⟩ ⊗ |x₂⟩ ⊗ ... ⊗ |xₙ⟩

## Multi-Qubit State Representation

### General Form
An n-qubit state is:
```math
|Ψ⟩ = ∑_{x=0}^{2^n - 1} c_x |x⟩
```

Where ∑|c_x|² = 1 and |x⟩ is the binary representation of x.

### Matrix Representation
In the computational basis, the state vector has 2^n components:
```math
|Ψ⟩ = \begin{pmatrix} c_0 \\ c_1 \\ c_{00} \\ c_{01} \\ \vdots \\ c_{11...1} \end{pmatrix}
```

### Normalization
```math
⟨Ψ|Ψ⟩ = ∑_{x=0}^{2^n - 1} |c_x|² = 1
```

## Separable vs Entangled States

### Product States (Separable)
States that can be written as tensor products:
```math
|Ψ⟩ = |ψ₁⟩ ⊗ |ψ₂⟩ ⊗ ... ⊗ |ψₙ⟩
```

These represent independent qubit systems.

### Entangled States
States that cannot be factored into individual qubit states:
```math
|Ψ⟩ ≠ |ψ₁⟩ ⊗ |ψ₂⟩ ⊗ ... ⊗ |ψₙ⟩
```

Entanglement creates correlations stronger than classical physics allows.

## Two-Qubit Systems

### Basis States
The four computational basis states:
- |00⟩ = |0⟩ ⊗ |0⟩
- |01⟩ = |0⟩ ⊗ |1⟩
- |10⟩ = |1⟩ ⊗ |0⟩
- |11⟩ = |1⟩ ⊗ |1⟩

### General Two-Qubit State
```math
|Ψ⟩ = a|00⟩ + b|01⟩ + c|10⟩ + d|11⟩
```

With |a|² + |b|² + |c|² + |d|² = 1

### Separable Two-Qubit States
```math
|Ψ⟩ = (α|0⟩ + β|1⟩) ⊗ (γ|0⟩ + δ|1⟩) = αγ|00⟩ + αδ|01⟩ + βγ|10⟩ + βδ|11⟩
```

## Partial Trace and Reduced Density Matrices

### Partial Trace
For a two-qubit state ρ_AB, the reduced density matrix for qubit A is:
```math
ρ_A = Tr_B(ρ_AB)
```

### Explicit Calculation
For |Ψ⟩ = ∑_{ij} c_{ij} |i⟩_A |j⟩_B:
```math
ρ_A = ∑_j ⟨j|_B ⟨Ψ|Ψ⟩ |j⟩_B = ∑_j (∑_i c_{ij} |i⟩_A)(∑_k c_{kj}^* ⟨k|_A)
```

### Purity Test
A state is separable if and only if its reduced density matrices are pure states.

## Multi-Qubit Gates

### Single-Qubit Gates
Act on individual qubits:
```math
U ⊗ I |Ψ⟩, \quad I ⊗ U |Ψ⟩
```

### Two-Qubit Gates
- **CNOT gate**: |x y⟩ → |x, x⊕y⟩
- **CZ gate**: |x y⟩ → (-1)^{xy} |x y⟩
- **Swap gate**: |x y⟩ → |y x⟩

### Controlled Gates
General form: if control qubit is |1⟩, apply U to target; otherwise do nothing.

## Quantum Correlations

### Classical Correlations
Can be explained by shared classical information or local hidden variables.

### Quantum Correlations
Violate Bell inequalities and cannot be explained classically.

### Entanglement Measures
- **Concurrence**: C(ρ) = √(2(1 - Tr(ρ_A²)))
- **Entanglement entropy**: S(ρ_A) = -Tr(ρ_A log ρ_A)
- **Schmidt coefficients**: Singular values of state vector

## Applications

### Quantum Information Processing
- **Quantum teleportation**: Transfer quantum states using entanglement
- **Superdense coding**: Encode two classical bits in one qubit
- **Quantum cryptography**: Secure communication protocols

### Quantum Algorithms
- **Multi-qubit operations**: Building blocks for quantum algorithms
- **Quantum Fourier transform**: Requires multi-qubit operations
- **Amplitude amplification**: Uses controlled operations

## Exercises

1. **Tensor product calculation**: Compute |+⟩ ⊗ |-⟩ explicitly
2. **State normalization**: Normalize the state |00⟩ + |11⟩ + |01⟩
3. **Separability test**: Determine if |Ψ⟩ = (1/√2)(|00⟩ + |11⟩) is separable
4. **Reduced density matrix**: Compute ρ_A for |Ψ⟩ = (1/√2)(|00⟩ + |11⟩)
5. **CNOT application**: Apply CNOT gate to |+⟩ ⊗ |0⟩

## Advanced Topics

### Higher-Order Tensor Products
- **Associativity**: (V ⊗ W) ⊗ U = V ⊗ (W ⊗ U)
- **Distributivity over direct sums**: V ⊗ (W ⊕ U) = V ⊗ W ⊕ V ⊗ U

### Symmetric and Antisymmetric States
- **Symmetric subspace**: Even under particle exchange
- **Antisymmetric subspace**: Odd under particle exchange
- **Bose vs Fermi statistics**: Bosons vs fermions

### Multipartite Entanglement
- **GHZ states**: |GHZ⟩ = (1/√2)(|000⟩ + |111⟩)
- **W states**: |W⟩ = (1/√3)(|001⟩ + |010⟩ + |100⟩)
- **Entanglement classes**: Different types of multipartite entanglement

## Further Reading
- "Quantum Computation and Quantum Information" (Nielsen & Chuang), Chapter 4
- "Introduction to Quantum Information Science" by Masahito Hayashi
- Qiskit textbook: Multiple Qubits and Entanglement