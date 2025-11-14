# 3.1.4 Rotation Gates (Rx, Ry, Rz): Arbitrary Rotations

## Overview
Rotation gates provide arbitrary rotations around the X, Y, and Z axes of the Bloch sphere. These gates are essential for quantum state preparation, quantum algorithms, and variational quantum circuits, allowing precise control over quantum states.

## Rotation Gate Definitions

### Rx(θ) - Rotation around X-axis
```math
R_x(\theta) = e^{-i\theta X/2} = \begin{pmatrix} \cos(\theta/2) & -i\sin(\theta/2) \\ -i\sin(\theta/2) & \cos(\theta/2) \end{pmatrix}
```

### Ry(θ) - Rotation around Y-axis
```math
R_y(\theta) = e^{-i\theta Y/2} = \begin{pmatrix} \cos(\theta/2) & -\sin(\theta/2) \\ \sin(\theta/2) & \cos(\theta/2) \end{pmatrix}
```

### Rz(θ) - Rotation around Z-axis
```math
R_z(\theta) = e^{-i\theta Z/2} = \begin{pmatrix} e^{-i\theta/2} & 0 \\ 0 & e^{i\theta/2} \end{pmatrix}
```

## Action on Basis States

### Rx(θ) Effects
- |0⟩ → cos(θ/2)|0⟩ - i sin(θ/2)|1⟩
- |1⟩ → -i sin(θ/2)|0⟩ + cos(θ/2)|1⟩

### Ry(θ) Effects
- |0⟩ → cos(θ/2)|0⟩ - sin(θ/2)|1⟩
- |1⟩ → sin(θ/2)|0⟩ + cos(θ/2)|1⟩

### Rz(θ) Effects
- |0⟩ → e^{-iθ/2}|0⟩
- |1⟩ → e^{iθ/2}|1⟩

## Bloch Sphere Effects

### Geometric Interpretation
- **Rx(θ)**: Rotation by θ around X-axis
- **Ry(θ)**: Rotation by θ around Y-axis
- **Rz(θ)**: Rotation by θ around Z-axis

### Bloch Vector Transformation
For state with Bloch vector \vec{r} = (x, y, z):

- **Rx(θ)**: Rotates around X-axis
- **Ry(θ)**: Rotates around Y-axis  
- **Rz(θ)**: Rotates around Z-axis

### Arbitrary State Preparation
Any single-qubit state can be prepared using Ry and Rz rotations:
```math
|ψ⟩ = R_z(\phi) R_y(\theta) |0⟩
```

## Properties

### Unitarity
- **All rotation gates are unitary**: U†U = I
- **Hermitian for θ = π**: Rx(π) = X, etc.
- **Period**: R_i(2π) = I for all axes

### Commutation Relations
```math
[R_x(\theta), R_y(\phi)] \neq 0, \quad [R_x(\theta), R_z(\phi)] \neq 0
```

Rotation gates around different axes do not commute.

### Special Values
- **Rx(π) = X, Ry(π) = Y, Rz(π) = Z**
- **Rx(π/2) = √X, etc.**
- **Rz(π/2) = S, Rz(π/4) = T**

## Applications

### Quantum State Preparation
- **Arbitrary states**: Use Ry and Rz to prepare any state
- **Variational circuits**: Parameterized state preparation
- **Quantum machine learning**: Ansatz state preparation

### Quantum Algorithms
- **VQE**: Variational quantum eigensolver uses rotation gates
- **QAOA**: Quantum approximate optimization algorithm
- **Quantum simulation**: Time evolution operators

### Pulse-Level Control
- **Arbitrary rotations**: Fundamental for quantum control
- **Composite pulses**: Robust gate implementations
- **Optimal control**: Numerically optimized rotations

## Circuit Representation

### Qiskit Implementation
```python
from qiskit import QuantumCircuit
import numpy as np

qc = QuantumCircuit(1)
qc.rx(np.pi/4, 0)  # Rx(π/4)
qc.ry(np.pi/3, 0)  # Ry(π/3)
qc.rz(np.pi/2, 0)  # Rz(π/2)
```

### Circuit Symbols
- **Rx(θ)**: Box with Rx(θ)
- **Ry(θ)**: Box with Ry(θ)
- **Rz(θ)**: Box with Rz(θ)

## Physical Implementation

### Superconducting Qubits
- **Microwave pulses**: Shaped pulses for arbitrary rotations
- **DRAG pulses**: Derivative removal for adiabatic gates
- **Virtual Z gates**: Software-implemented Z rotations

### Trapped Ions
- **Laser pulses**: Raman transitions for rotations
- **Magnetic fields**: Zeeman splitting for Z rotations
- **Optical pumping**: State preparation and manipulation

### Photonic Systems
- **Electro-optic modulators**: Electric field control
- **Liquid crystal devices**: Variable phase retardation
- **Fiber optic delays**: Path length control

## Mathematical Properties

### Exponential Form
```math
R_i(\theta) = \exp(-i \theta \sigma_i / 2)
```
where σ_i are Pauli matrices.

### Composition Rules
```math
R_i(\theta_1) R_i(\theta_2) = R_i(\theta_1 + \theta_2)
R_i(\theta) R_j(\phi) = R_j(\phi) R_i(\theta) e^{-i\theta\phi/2 [\sigma_i, \sigma_j]/2}
```

### Decomposition
Any unitary can be decomposed using rotation gates and CNOTs.

## Exercises

1. **State preparation**: Prepare |ψ⟩ = cos(π/6)|0⟩ + sin(π/6)|1⟩ using Ry
2. **Rotation composition**: Compute Rx(π/2) Ry(π/2) |0⟩
3. **Bloch sphere**: Show how Ry(θ) moves points on the Bloch sphere
4. **Commutation**: Verify that Rx(π/4) Ry(π/4) ≠ Ry(π/4) Rx(π/4)
5. **Arbitrary state**: Find θ, φ such that Rz(φ) Ry(θ) |0⟩ = |+⟩

## Advanced Topics

### Euler Angle Decomposition
Any single-qubit unitary can be written as:
```math
U = R_z(\phi) R_y(\theta) R_z(\psi)
```

### KAK Decomposition
- **Cartan decomposition**: U = k1 exp(i θ n·σ) k2
- **Canonical form**: Unique representation
- **Synthesis algorithms**: Efficient gate decomposition

### Variational Quantum Circuits
- **Parameterized circuits**: Rotation angles as optimization parameters
- **Expressibility**: Circuit's ability to represent arbitrary states
- **Trainability**: Gradient-based optimization

## Further Reading
- "Quantum Computation and Quantum Information" (Nielsen & Chuang), Section 4.2
- Qiskit documentation: Rotation gates
- "Quantum Circuit Learning" by Mitarai et al.