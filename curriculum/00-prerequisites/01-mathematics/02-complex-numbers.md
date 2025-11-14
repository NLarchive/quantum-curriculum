# Complex Numbers in Quantum Computing

## Overview
Complex numbers are fundamental to quantum mechanics and quantum computing. They enable the description of quantum amplitudes and phases.

## Basic Concepts

### Definition
A complex number z has the form:
```math
z = a + bi
```
where:
- **a** is the real part: Re(z) = a
- **b** is the imaginary part: Im(z) = b
- **i** is the imaginary unit: i² = -1

### Polar Form
```math
z = r e^{iθ} = r (cos θ + i sin θ)
```
where:
- **r** = |z| = √(a² + b²) is the magnitude
- **θ** = arg(z) = tan⁻¹(b/a) is the argument (phase)

## Operations

### Addition and Subtraction
```math
(a + bi) + (c + di) = (a + c) + (b + d)i
(a + bi) - (c + di) = (a - c) + (b - d)i
```

### Multiplication
```math
(a + bi)(c + di) = (ac - bd) + (ad + bc)i
```

### Division
```math
\frac{a + bi}{c + di} = \frac{a + bi}{c + di} \cdot \frac{c - di}{c - di} = \frac{(ac + bd) + (bc - ad)i}{c² + d²}
```

### Complex Conjugate
```math
z* = a - bi
```
For polar form: (r e^{iθ})* = r e^{-iθ}

## Quantum Applications

### Quantum Amplitudes
Qubit states use complex amplitudes:
```math
|ψ⟩ = α|0⟩ + β|1⟩
```
where α, β ∈ ℂ and |α|² + |β|² = 1

### Phase Information
The argument (phase) θ carries important quantum information:
- **Global phase**: e^{iθ}|ψ⟩ = |ψ⟩ (physically equivalent)
- **Relative phase**: Important for interference and algorithms

### Inner Products
```math
⟨φ|ψ⟩ = ∑ φ_i* ψ_i
```
The complex conjugate ensures the inner product is linear in the second argument.

## Euler's Formula

### Fundamental Identity
```math
e^{iθ} = cos θ + i sin θ
```

### Important Special Cases
```math
e^{iπ} = -1
e^{iπ/2} = i
e^{iπ/4} = \frac{1 + i}{\sqrt{2}}
```

## Quantum Gates and Phases

### Phase Gates
- **Z gate**: |1⟩ → -|1⟩ = e^{iπ}|1⟩
- **S gate**: |1⟩ → i|1⟩ = e^{iπ/2}|1⟩
- **T gate**: |1⟩ → e^{iπ/4}|1⟩

### Rotation Gates
```math
R_z(θ) = \begin{pmatrix} e^{-iθ/2} & 0 \\ 0 & e^{iθ/2} \end{pmatrix}
```

## Complex Vector Spaces

### Hilbert Space
Quantum states live in complex Hilbert spaces ℂ^n

### Unitary Transformations
Preserve inner products: ⟨Uψ|Uφ⟩ = ⟨ψ|φ⟩

### Hermitian Operators
Self-adjoint: A† = A, with real eigenvalues

## Exercises

1. **Basic operations**: Compute (2 + 3i) + (1 - 4i), (1 + i)(2 - i)
2. **Polar form**: Convert 1 + i to polar form
3. **Quantum amplitudes**: Verify normalization: |α|² + |β|² = 1 for α = 1/√2, β = i/√2
4. **Phase computation**: Find the phase of e^{iπ/3}

## Common Complex Numbers in Quantum Computing

| Expression | Value | Common Use |
|------------|-------|------------|
| i | i | Imaginary unit |
| -i | -i | Phase rotations |
| 1/√2 | 0.707... | Hadamard amplitudes |
| e^{iπ/4} | (1+i)/√2 | T gate phase |
| e^{iπ/2} | i | S gate phase |

## Further Reading
- "Visual Complex Analysis" by Tristan Needham
- "Complex Variables and Applications" by James Ward Brown
- Online resources: Khan Academy complex numbers