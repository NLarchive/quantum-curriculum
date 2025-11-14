# 2.1.1 Mathematical Representation of Qubits

## Overview
A qubit (quantum bit) is the fundamental unit of quantum information. Unlike classical bits that can only be 0 or 1, qubits can exist in superposition states that represent both possibilities simultaneously. This section explores the mathematical formalism for describing qubit states.

## Vector Space Representation

### Hilbert Space
- **Complex vector space**: Qubits live in ℂ²
- **Dimension**: 2-dimensional complex Hilbert space
- **Inner product**: ⟨ψ|φ⟩ = ψ* φ (complex conjugate)
- **Norm**: ||ψ|| = √⟨ψ|ψ⟩ = 1 for valid states

### Basis States
- **Computational basis**: {|0⟩, |1⟩}
- **Column vectors**:
  ```math
  |0⟩ = \begin{pmatrix} 1 \\ 0 \end{pmatrix}, \quad |1⟩ = \begin{pmatrix} 0 \\ 1 \end{pmatrix}
  ```

### General Qubit State
Any single-qubit state can be written as:
```math
|ψ⟩ = α|0⟩ + β|1⟩ = \begin{pmatrix} α \\ β \end{pmatrix}
```

Where α, β ∈ ℂ and satisfy the normalization condition:
```math
|α|² + |β|² = 1
```

## Complex Amplitudes

### Probability Amplitudes
- **α, β**: Complex numbers called probability amplitudes
- **Probabilities**: P(0) = |α|², P(1) = |β|²
- **Global phase**: |ψ⟩ and e^{iθ}|ψ⟩ represent the same physical state
- **Relative phase**: Phase difference between α and β matters

### Polar Form
Any complex number z = x + iy can be written as:
```math
z = re^{iθ} = r(cos θ + i sin θ)
```

Where:
- r = |z| = √(x² + y²) (magnitude)
- θ = arg(z) = tan⁻¹(y/x) (phase)

### Qubit in Polar Form
```math
|ψ⟩ = √p |0⟩ + √(1-p) e^{iφ} |1⟩
```

Where:
- p = |α|² (probability of measuring 0)
- φ = arg(β) - arg(α) (relative phase)

## Bloch Sphere Parameterization

### Spherical Coordinates
The Bloch sphere represents qubit states as points on a unit sphere:
```math
|ψ⟩ = cos(θ/2) |0⟩ + e^{iφ} sin(θ/2) |1⟩
```

Where:
- **θ**: Polar angle (0 ≤ θ ≤ π)
- **φ**: Azimuthal angle (0 ≤ φ < 2π)

### Bloch Vector
Every qubit state corresponds to a 3D real vector:
```math
\vec{r} = (sin θ cos φ, sin θ sin φ, cos θ)
```

The state can be written as:
```math
|ψ⟩ = cos(θ/2) |0⟩ + e^{iφ} sin(θ/2) |1⟩
```

### Special States
- **North pole**: |0⟩ = (θ=0, φ=0)
- **South pole**: |1⟩ = (θ=π, φ=0)
- **Equator**: Superposition states with θ=π/2
- **|+⟩ state**: (θ=π/2, φ=0) = (|0⟩ + |1⟩)/√2
- **|-⟩ state**: (θ=π/2, φ=π) = (|0⟩ - |1⟩)/√2

## Density Matrix Representation

### Definition
The density matrix ρ for pure state |ψ⟩ is:
```math
ρ = |ψ⟩⟨ψ| = \begin{pmatrix} |α|² & αβ* \\ α*β & |β|² \end{pmatrix}
```

### Properties
- **Hermitian**: ρ† = ρ
- **Unit trace**: Tr(ρ) = 1
- **Positive semidefinite**: All eigenvalues ≥ 0
- **Pure state**: Tr(ρ²) = 1

### Bloch Vector from Density Matrix
For single qubit:
```math
\vec{r} = (⟨X⟩, ⟨Y⟩, ⟨Z⟩)
```

Where ⟨X⟩ = Tr(ρX), etc.

## Measurement and Probabilities

### Computational Basis Measurement
For state |ψ⟩ = α|0⟩ + β|1⟩:
- P(measure 0) = |α|²
- P(measure 1) = |β|²
- Post-measurement state: |0⟩ or |1⟩

### Expectation Values
The expectation value of observable A is:
```math
⟨A⟩ = ⟨ψ|A|ψ⟩
```

For Pauli matrices:
- ⟨Z⟩ = |α|² - |β|² = cos θ
- ⟨X⟩ = 2 Re(α*β) = sin θ cos φ
- ⟨Y⟩ = 2 Im(α*β) = sin θ sin φ

## Qubit Operations

### Unitary Evolution
Quantum gates are unitary matrices U with U†U = I:
```math
|ψ⟩ → U|ψ⟩
```

### Pauli Gates
- **X (NOT)**: |0⟩ ↔ |1⟩
- **Y**: |0⟩ → i|1⟩, |1⟩ → -i|0⟩
- **Z**: |1⟩ → -|1⟩ (phase flip)

### Rotation Gates
- **Rx(θ)**: Rotation around X-axis by θ
- **Ry(θ)**: Rotation around Y-axis by θ
- **Rz(θ)**: Rotation around Z-axis by θ

## Physical Realizations

### Abstract Qubit Model
All physical implementations must satisfy:
- **Two-level system**: Two distinct states
- **Superposition**: Coherent linear combinations
- **Unitary evolution**: Deterministic time evolution
- **Measurement**: Projective measurement capability

### Common Platforms
- **Superconducting circuits**: LC oscillator states
- **Trapped ions**: Electronic states of ions
- **Photons**: Polarization or path degrees of freedom
- **Spins**: Electron or nuclear spins in magnetic fields

## Exercises

1. **State normalization**: Normalize the state α|0⟩ + β|1⟩ where α = 1+2i, β = 3
2. **Probability calculation**: For |ψ⟩ = (1/√3)|0⟩ + √(2/3)|1⟩, find P(0) and P(1)
3. **Bloch coordinates**: Convert |ψ⟩ = (1/√2)|0⟩ + i/√2|1⟩ to θ, φ
4. **Expectation values**: Compute ⟨X⟩, ⟨Y⟩, ⟨Z⟩ for the |+⟩ state
5. **Phase effects**: Show that |ψ⟩ and e^{iθ}|ψ⟩ represent the same physical state

## Advanced Topics

### Geometric Phase
- **Berry phase**: Phase acquired during adiabatic evolution
- **Applications**: Topological quantum computing
- **Measurement**: Interferometric detection

### Decoherence
- **T1 time**: Amplitude damping time
- **T2 time**: Phase coherence time
- **Dephasing**: Loss of relative phase information

### Qubit Control
- **Pulse sequences**: Shaped electromagnetic pulses
- **Optimal control**: Numerically optimized control fields
- **Composite pulses**: Robustness against control errors

## Further Reading
- "Introduction to Quantum Mechanics" by David J. Griffiths, Chapter 11
- "Quantum Computation and Quantum Information" (Nielsen & Chuang), Chapter 2
- Qiskit textbook: Single Qubits and Measurements