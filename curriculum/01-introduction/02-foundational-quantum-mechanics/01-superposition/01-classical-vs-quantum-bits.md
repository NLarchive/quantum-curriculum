# 1.2.1.1 Classical vs. Quantum Bits

## Overview
The fundamental difference between classical and quantum computing begins with the basic unit of information. Classical bits are constrained to definite 0 or 1 values, while quantum bits (qubits) can exist in superposition states that represent both possibilities simultaneously.

## Classical Bits

### Definition and Properties
- **Binary states**: A bit b ∈ {0, 1}
- **Deterministic**: State is always definite
- **Copying**: Perfect cloning possible
- **Measurement**: Non-destructive, can read multiple times

### Operations
- **Logic gates**: AND, OR, NOT, XOR
- **Irreversible**: Information can be lost (e.g., AND gate loses input information)
- **Boolean algebra**: Operations follow classical logic rules

### Computational Model
- **Turing machine**: Sequential processing
- **Memory**: Definite storage of information
- **Parallelism**: Multiple processors working independently

## Quantum Bits (Qubits)

### Mathematical Representation
A qubit is represented as a normalized complex vector in 2-dimensional Hilbert space:
```math
|\psi\rangle = \alpha|0\rangle + \beta|1\rangle
```
where |α|² + |β|² = 1, and α, β ∈ ℂ

### Superposition Principle
- **Linear combinations**: Any normalized sum of basis states
- **Complex amplitudes**: Probability amplitudes are complex numbers
- **Global phase**: |ψ⟩ and e^{iθ}|ψ⟩ represent the same physical state

### Bloch Sphere Visualization
- **Unit sphere**: All pure qubit states lie on surface of unit sphere
- **Polar angle θ**: Determines |α|² = cos²(θ/2), |β|² = sin²(θ/2)
- **Azimuthal angle φ**: Determines relative phase between amplitudes

## Key Differences

### Information Capacity
- **Classical bit**: 1 bit of information
- **Qubit**: 2 real parameters (θ, φ) → infinite classical bits needed to specify

### Measurement
- **Classical**: Deterministic readout, no state change
- **Quantum**: Probabilistic outcome, state collapses to eigenstate

### Operations
- **Classical**: Irreversible, information-destroying operations allowed
- **Quantum**: Unitary operations only, always reversible

### Cloning
- **Classical**: Perfect copying possible
- **Quantum**: No-cloning theorem - cannot perfectly copy unknown quantum states

## Computational Implications

### Parallelism
- **Classical**: Multiple operations on different data
- **Quantum**: Single operation on superposition of all possibilities

### Interference
- **Classical**: No interference between computational paths
- **Quantum**: Amplitudes can interfere constructively or destructively

### Entanglement
- **Classical**: Correlations limited by classical physics
- **Quantum**: Stronger-than-classical correlations possible

## Practical Examples

### Classical Coin Flip
- **States**: Heads (0) or Tails (1)
- **Fair coin**: Equal probability 1/2 each
- **Measurement**: Deterministic outcome

### Quantum Coin Flip
- **States**: |H⟩ = |0⟩, |T⟩ = |1⟩
- **Superposition**: (|H⟩ + |T⟩)/√2
- **Measurement**: 50% probability each, state collapses

### Polarization Example
- **Classical light**: Horizontal or vertical polarization
- **Quantum light**: Arbitrary polarization angles
- **Superposition**: Light polarized at 45° contains both H and V components

## Bloch Sphere Geometry

### Basis States
- **|0⟩**: North pole (θ = 0)
- **|1⟩**: South pole (θ = π)
- **|+⟩ = (|0⟩ + |1⟩)/√2**: Equator, φ = 0
- **|-⟩ = (|0⟩ - |1⟩)/√2**: Equator, φ = π

### Rotations
- **X-rotation**: Moves around equator
- **Y-rotation**: Changes azimuthal angle
- **Z-rotation**: Changes relative phase

## Exercises

1. **State representation**: Write down the qubit state with θ = π/2, φ = π/4
2. **Probability calculation**: For |ψ⟩ = (1/√3)|0⟩ + √(2/3)|1⟩, find P(0) and P(1)
3. **Bloch coordinates**: Convert |ψ⟩ = (1/√2)|0⟩ + i/√2|1⟩ to θ, φ
4. **Reversibility**: Explain why quantum operations must be unitary

## Quantum vs Classical Computation

### Algorithmic Advantages
- **Grover's search**: √N speedup over classical search
- **Shor's factoring**: Exponential speedup for factoring
- **Quantum simulation**: Direct simulation of quantum systems

### Current Limitations
- **Decoherence**: Quantum states lose coherence over time
- **Measurement**: Collapses superposition, destroying quantum advantage
- **Error rates**: Current quantum devices have significant errors

### Hybrid Approaches
- **Variational algorithms**: Classical optimization of quantum circuits
- **Quantum-inspired algorithms**: Classical algorithms using quantum principles
- **Error mitigation**: Classical post-processing to reduce quantum errors

## Further Reading
- "Introduction to Quantum Mechanics" by David J. Griffiths
- "Quantum Computation and Quantum Information" (Nielsen & Chuang), Chapter 2
- Qiskit textbook: Single Qubits and Measurements
