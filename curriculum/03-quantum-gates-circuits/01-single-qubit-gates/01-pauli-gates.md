# 3.1.1 Pauli Gates (X, Y, Z): Basic Rotations and Flips

## Overview
The Pauli gates are the most fundamental single-qubit quantum gates. Named after Wolfgang Pauli, these gates correspond to rotations around the X, Y, and Z axes of the Bloch sphere and perform basic bit flip and phase flip operations.

## Pauli-X Gate (Bit Flip)

### Matrix Representation
```math
X = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}
```

### Action on Basis States
- |0⟩ → |1⟩
- |1⟩ → |0⟩

### Bloch Sphere Effect
- **Rotation**: 180° rotation around X-axis
- **Effect**: Flips the Z-component of Bloch vector
- **NOT gate**: Classical bit flip equivalent

### Properties
- **Hermitian**: X† = X
- **Unitary**: X†X = I
- **Order 2**: X² = I
- **Eigenvalues**: ±1 with eigenvectors |+⟩, |-⟩

## Pauli-Y Gate (Bit and Phase Flip)

### Matrix Representation
```math
Y = \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix}
```

### Action on Basis States
- |0⟩ → i|1⟩
- |1⟩ → -i|0⟩

### Bloch Sphere Effect
- **Rotation**: 180° rotation around Y-axis
- **Effect**: Flips both X and Z components
- **Combined operation**: Bit flip + phase flip

### Properties
- **Hermitian**: Y† = Y
- **Unitary**: Y†Y = I
- **Order 4**: Y⁴ = I, Y² = -I
- **Eigenvalues**: ±1 with eigenvectors |+i⟩, |-i⟩

## Pauli-Z Gate (Phase Flip)

### Matrix Representation
```math
Z = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}
```

### Action on Basis States
- |0⟩ → |0⟩
- |1⟩ → -|1⟩

### Bloch Sphere Effect
- **Rotation**: 180° rotation around Z-axis
- **Effect**: Flips the sign of |1⟩ component
- **Phase gate**: Introduces relative phase

### Properties
- **Hermitian**: Z† = Z
- **Unitary**: Z†Z = I
- **Order 2**: Z² = I
- **Eigenvalues**: ±1 with eigenvectors |0⟩, |1⟩

## Commutation Relations

### Pauli Algebra
```math
XY = iZ, \quad YZ = iX, \quad ZX = iY
XYX = -Y, \quad etc.
```

### Anticommutation
```math
\{X,Y\} = XY + YX = 0
\{X,Z\} = XZ + ZX = 0
\{Y,Z\} = YZ + ZY = 0
```

All Pauli matrices anticommute with each other.

## Bloch Sphere Rotations

### General Rotation
Any Pauli gate corresponds to a 180° rotation:
- **X**: Rotation around X-axis by π
- **Y**: Rotation around Y-axis by π
- **Z**: Rotation around Z-axis by π

### Effect on Bloch Vector
For state with Bloch vector \vec{r} = (x, y, z):
- **X gate**: \vec{r} → (-x, y, -z)
- **Y gate**: \vec{r} → (-x, -y, z)
- **Z gate**: \vec{r} → (x, -y, -z)

## Applications

### Quantum Error Correction
- **Bit flip code**: Uses X gates for error correction
- **Phase flip code**: Uses Z gates for error correction
- **Shor code**: Combines both X and Z corrections

### Quantum Algorithms
- **Grover diffusion**: Uses X gates for amplitude amplification
- **QFT**: Uses controlled-Z gates (multi-qubit Pauli operations)
- **VQE**: Pauli measurements for expectation values

### State Preparation
- **|1⟩ state**: Apply X to |0⟩
- **|-⟩ state**: Apply Z to |+⟩
- **Arbitrary states**: Combine with rotation gates

## Circuit Representation

### Qiskit Implementation
```python
from qiskit import QuantumCircuit

qc = QuantumCircuit(1)
qc.x(0)  # Pauli-X gate
qc.y(0)  # Pauli-Y gate
qc.z(0)  # Pauli-Z gate
```

### Circuit Symbols
- **X**: Filled circle with cross
- **Y**: Filled circle with Y
- **Z**: Filled circle with Z

## Physical Implementation

### Superconducting Qubits
- **X gate**: Microwave pulse resonant with |0⟩↔|1⟩ transition
- **Z gate**: Virtual Z gate via phase adjustment
- **Y gate**: Combination of X and Z operations

### Trapped Ions
- **X gate**: Laser pulse for carrier transition
- **Z gate**: AC Stark shift for phase
- **Y gate**: Combination with appropriate phases

### Photonic Qubits
- **X gate**: Waveplate rotation
- **Z gate**: Path length difference
- **Y gate**: Combination of waveplates

## Exercises

1. **Matrix multiplication**: Compute X|0⟩ and Z|1⟩ explicitly
2. **Bloch sphere**: Show how X, Y, Z gates transform the Bloch vector (1,0,0)
3. **Commutation**: Verify that XY = iZ and [X,Y] = 2iZ
4. **Eigenstates**: Find the eigenstates of Y gate
5. **Circuit construction**: Build a circuit that prepares |1⟩ from |0⟩

## Advanced Topics

### Generalized Pauli Gates
- **√X, √Y, √Z**: Fractional rotations
- **Arbitrary Pauli rotations**: e^{-iθσ/2} where σ is Pauli matrix
- **Composite pulses**: Robust implementations

### Decoherence Effects
- **T1 decay**: Amplitude damping (affects X rotations)
- **T2 dephasing**: Phase noise (affects Z rotations)
- **Crosstalk**: Unintended coupling between qubits

### Pulse-Level Control
- **Arbitrary waveform generators**: Custom pulse shapes
- **Optimal control**: Numerically optimized pulses
- **DRAG pulses**: Derivative removal for adiabatic gates

## Further Reading
- "Quantum Computation and Quantum Information" (Nielsen & Chuang), Section 4.2
- Qiskit documentation: Single-qubit gates
- "Introduction to Quantum Computing" by Ray LaPierre