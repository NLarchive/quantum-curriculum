# Linear Algebra for Quantum Computing

## Overview
Linear algebra forms the mathematical foundation of quantum computing. Quantum states, gates, and measurements are all described using linear algebraic concepts.

## Key Concepts

### Vectors and Vector Spaces
- **Column vectors** represent quantum states: |ψ⟩ = [α, β]^T
- **Vector spaces** over complex numbers (ℂ^n)
- **Inner products** and norms: ⟨ψ|φ⟩, ||ψ||

### Matrices and Linear Transformations
- **Square matrices** represent quantum gates
- **Unitary matrices**: U†U = I (preserve quantum probabilities)
- **Hermitian matrices** represent observables

### Eigenvalues and Eigenvectors
- **Eigenvalue equation**: A|v⟩ = λ|v⟩
- **Spectral decomposition**: A = ∑ λ_i |v_i⟩⟨v_i|
- **Measurement outcomes** are eigenvalues

## Essential Operations

### Vector Operations
```math
|ψ⟩ = α|0⟩ + β|1⟩ = \begin{pmatrix} α \\ β \end{pmatrix}
```

### Matrix Multiplication
```math
U|ψ⟩ = \begin{pmatrix} u_{11} & u_{12} \\ u_{21} & u_{22} \end{pmatrix} \begin{pmatrix} α \\ β \end{pmatrix}
```

### Inner Products
```math
⟨φ|ψ⟩ = φ* ψ = ∑ φ_i* ψ_i
```

## Quantum-Specific Concepts

### Tensor Products
For multi-qubit systems:
```math
|ψ⟩ ⊗ |φ⟩ = |ψφ⟩
```

### Dirac Notation
- **Bra**: ⟨ψ| (row vector, conjugate)
- **Ket**: |ψ⟩ (column vector)
- **Bra-ket**: ⟨ψ|φ⟩ (inner product)

### Orthonormal Bases
- Computational basis: {|0⟩, |1⟩}
- Hadamard basis: {|+⟩, |-⟩}
- General basis: {|u⟩, |v⟩}

## Important Theorems

### Spectral Theorem
Every Hermitian matrix can be diagonalized with real eigenvalues.

### Singular Value Decomposition
Any matrix A can be written as A = U Σ V†.

## Applications in Quantum Computing

- **State evolution**: |ψ(t)⟩ = U(t)|ψ(0)⟩
- **Measurement**: Probabilities from |⟨i|ψ⟩|²
- **Entanglement**: Cannot be written as tensor product
- **Quantum algorithms**: Linear algebra operations

## Common Quantum Gates as Matrices

### Pauli Gates
```math
X = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \quad
Y = \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix}, \quad
Z = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}
```

### Hadamard Gate
```math
H = \frac{1}{\sqrt{2}} \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}
```

## Exercises

1. **Verify unitarity**: Show that H†H = I
2. **Compute inner products**: Find ⟨0|1⟩, ⟨+|H|0⟩
3. **Matrix multiplication**: Apply X gate to |+⟩ state
4. **Tensor products**: Create 2-qubit computational basis states

## Further Reading
- "Linear Algebra and Its Applications" by Gilbert Strang
- "Introduction to Linear Algebra for Quantum Computing" (online resources)
- Qiskit textbook sections on linear algebra