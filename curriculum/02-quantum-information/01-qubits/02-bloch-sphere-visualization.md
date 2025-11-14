# 2.1.2 Visualizing Qubit States: The Bloch Sphere

## Overview
The Bloch sphere provides a geometric representation of single-qubit quantum states. Every pure qubit state can be represented as a point on the surface of a unit sphere in 3D space. This visualization helps build intuition about quantum states, measurements, and operations.

## Geometric Interpretation

### Unit Sphere in 3D Space
- **Center**: Origin (0,0,0)
- **Radius**: 1 (unit sphere)
- **Surface**: All pure qubit states
- **Interior**: Mixed states (density matrices)

### Coordinate System
- **Z-axis**: From south pole (|1⟩) to north pole (|0⟩)
- **X-axis**: Real axis in equatorial plane
- **Y-axis**: Imaginary axis in equatorial plane

### State Representation
Every point on the sphere corresponds to a unique qubit state:
```math
\vec{r} = (x, y, z) \quad \text{with} \quad x^2 + y^2 + z^2 = 1
```

The corresponding quantum state is:
```math
|ψ⟩ = \cos(\theta/2) |0⟩ + e^{i\phi} \sin(\theta/2) |1⟩
```

Where:
- θ = cos⁻¹(z)
- φ = tan⁻¹(y/x)

## Special Points and States

### Poles
- **North pole (0,0,1)**: |0⟩ state
  - θ = 0, φ = 0
  - Probability of measuring 0: 100%
  - Probability of measuring 1: 0%

- **South pole (0,0,-1)**: |1⟩ state
  - θ = π, φ = 0
  - Probability of measuring 0: 0%
  - Probability of measuring 1: 100%

### Equatorial Plane (z = 0)
- **X-axis (1,0,0)**: |+⟩ = (|0⟩ + |1⟩)/√2
  - Equal superposition with zero relative phase
  - θ = π/2, φ = 0

- **Y-axis (0,1,0)**: |+i⟩ = (|0⟩ + i|1⟩)/√2
  - Equal superposition with π/2 relative phase
  - θ = π/2, φ = π/2

- **Negative X-axis (-1,0,0)**: |-⟩ = (|0⟩ - |1⟩)/√2
  - Equal superposition with π relative phase
  - θ = π/2, φ = π

- **Negative Y-axis (0,-1,0)**: |-i⟩ = (|0⟩ - i|1⟩)/√2
  - Equal superposition with 3π/2 relative phase
  - θ = π/2, φ = 3π/2

## Measurement Interpretation

### Z-Basis Measurement
- **Measurement direction**: Along the Z-axis
- **Eigenstates**: North/south poles
- **Probability**: Distance from equatorial plane
- **Formula**: P(0) = (1 + z)/2, P(1) = (1 - z)/2

### X-Basis Measurement
- **Measurement direction**: Along the X-axis
- **Eigenstates**: Positive/negative X-axis points
- **Probability**: Distance from YZ plane
- **Formula**: P(+) = (1 + x)/2, P(-) = (1 - x)/2

### Y-Basis Measurement
- **Measurement direction**: Along the Y-axis
- **Eigenstates**: Positive/negative Y-axis points
- **Probability**: Distance from XZ plane
- **Formula**: P(+i) = (1 + y)/2, P(-i) = (1 - y)/2

## Quantum Operations as Rotations

### Pauli Rotations
- **X gate**: 180° rotation around X-axis
- **Y gate**: 180° rotation around Y-axis
- **Z gate**: 180° rotation around Z-axis

### General Rotations
- **Rx(θ)**: Rotation by θ around X-axis
- **Ry(θ)**: Rotation by θ around Y-axis
- **Rz(θ)**: Rotation by θ around Z-axis

### Hadamard Gate
- **Rotation**: 180° around axis in XZ plane
- **Axis**: (1,0,1)/√2 direction
- **Effect**: |0⟩ → |+⟩, |1⟩ → |-⟩

## Phase and Interference

### Relative Phase
- **Geometric meaning**: Azimuthal angle φ
- **Physical effect**: Determines interference patterns
- **Measurement**: Only affects off-diagonal measurements

### Global Phase
- **Not geometrically represented**: All points on sphere
- **Physical irrelevance**: Doesn't affect measurement probabilities
- **Mathematical artifact**: e^{iθ}|ψ⟩ = |ψ⟩ physically

## Mixed States

### Interior Points
- **Density matrices**: ρ with Tr(ρ²) < 1
- **Geometric representation**: Points inside the sphere
- **Purity**: Distance from surface indicates mixedness

### Depolarizing Channel
- **Effect**: Shrinks Bloch vector toward center
- **Physical meaning**: Random Pauli errors
- **Completely mixed**: Center point (I/2)

## Applications in Quantum Computing

### State Preparation
- **Arbitrary state**: Rotate from |0⟩ to desired point
- **Circuit construction**: Sequence of rotations
- **Pulse sequences**: Physical control implementation

### Quantum Algorithms
- **Grover iteration**: Reflections over planes
- **Amplitude amplification**: Geometric interpretation
- **Phase estimation**: Phase determination from rotations

### Error Analysis
- **State fidelity**: Overlap between states
- **Process tomography**: Characterize quantum operations
- **Benchmarking**: Performance metrics

## Interactive Visualization

### Qiskit Bloch Sphere
```python
from qiskit.visualization import plot_bloch_vector
from qiskit import QuantumCircuit
import numpy as np

# Create a quantum circuit
qc = QuantumCircuit(1)
qc.ry(np.pi/4, 0)  # Rotate around Y by π/4

# Plot the state on Bloch sphere
plot_bloch_vector([0, 0, np.cos(np.pi/4)])  # Should show point at z = cos(π/4)
```

### Online Demos
- **IBM Quantum Experience**: Interactive Bloch sphere
- **Quirk**: Real-time quantum circuit simulation
- **Quantum Flytrap**: Educational quantum mechanics

## Exercises

1. **State plotting**: Plot the following states on the Bloch sphere:
   - |0⟩
   - |1⟩
   - |+⟩
   - |-⟩
   - (1/√2)|0⟩ + i/√2|1⟩

2. **Measurement probabilities**: For a state at (x,y,z) = (0.6, 0.8, 0), calculate:
   - P(0) and P(1) in Z basis
   - P(+) and P(-) in X basis
   - P(+i) and P(-i) in Y basis

3. **Rotation effects**: Starting from |0⟩, apply Ry(π/2) and describe the final position

4. **Phase effects**: Show that states with different relative phases but same |α|² lie on the same latitude

5. **Circuit construction**: Design a circuit to prepare the state corresponding to point (0, 1/√2, 1/√2)

## Advanced Topics

### Higher-Dimensional Generalizations
- **Bloch ball**: For mixed states
- **Generalized Bloch vectors**: For qudits (d-level systems)
- **Symmetric informationally complete (SIC) states**: Optimal state tomography

### Quantum State Estimation
- **Quantum tomography**: Reconstruct density matrix
- **Compressed sensing**: Efficient state estimation
- **Bayesian methods**: Statistical state estimation

### Geometric Quantum Computing
- **Holonomic quantum computing**: Geometric phases for gates
- **Berry phase**: Adiabatic geometric phase
- **Fault-tolerant gates**: Topologically protected operations

## Further Reading
- "Quantum Computation and Quantum Information" (Nielsen & Chuang), Section 2.2
- "Introduction to Quantum Information Science" by Masahito Hayashi
- Qiskit documentation: Bloch sphere visualization