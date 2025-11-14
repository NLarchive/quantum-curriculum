# 2.2.2 Entangled States in Detail

## Overview
Entanglement is a uniquely quantum phenomenon where particles share correlations that cannot be explained by classical physics. When qubits become entangled, measuring one instantly determines the state of the other, regardless of distance. This section explores the most important entangled states and their properties.

## Bell States (Two-Qubit Entanglement)

### The Four Bell States
The maximally entangled two-qubit states form an orthonormal basis:

```math
|\Phi^+\rangle = \frac{1}{\sqrt{2}} (|00\rangle + |11\rangle)
|\Phi^-\rangle = \frac{1}{\sqrt{2}} (|00\rangle - |11\rangle)
|\Psi^+\rangle = \frac{1}{\sqrt{2}} (|01\rangle + |10\rangle)
|\Psi^-\rangle = \frac{1}{\sqrt{2}} (|01\rangle - |10\rangle)
```

### Properties
- **Maximal entanglement**: Cannot be written as product states
- **Perfect correlations**: Measurement outcomes are perfectly correlated
- **Equal superposition**: Equal probability for all basis states
- **Orthogonal**: ⟨Φ⁺|Φ⁻⟩ = 0, etc.

### Creation Circuit
```python
from qiskit import QuantumCircuit

def create_bell_state(state_type):
    qc = QuantumCircuit(2, 2)
    qc.h(0)  # Put first qubit in superposition
    
    if state_type == 'Phi+':
        qc.cx(0, 1)  # CNOT: |00⟩ + |11⟩
    elif state_type == 'Phi-':
        qc.cx(0, 1)
        qc.z(1)     # Phase flip: |00⟩ - |11⟩
    elif state_type == 'Psi+':
        qc.x(1)     # Flip second qubit
        qc.cx(0, 1) # CNOT: |01⟩ + |10⟩
    elif state_type == 'Psi-':
        qc.x(1)
        qc.cx(0, 1)
        qc.z(1)     # Phase flip: |01⟩ - |10⟩
    
    return qc
```

## EPR Paradox and Non-Locality

### Einstein-Podolsky-Rosen Argument
- **Locality**: No faster-than-light communication
- **Reality**: Properties exist independently of measurement
- **Completeness**: Quantum mechanics should be complete

### Bell's Theorem
- **Local hidden variables**: Undiscovered classical properties
- **Bell inequalities**: Constraints on correlations
- **Violation**: Quantum mechanics violates these inequalities

### Experimental Verification
- **Aspect experiments**: First loophole-free Bell tests
- **Cosmic Bell tests**: Space-separated measurements
- **Device-independent**: Security without trusting devices

## GHZ States (Multi-Qubit Entanglement)

### Three-Qubit GHZ State
```math
|\text{GHZ}\rangle = \frac{1}{\sqrt{2}} (|000\rangle + |111\rangle)
```

### Properties
- **True multipartite entanglement**: Not a collection of bipartite entanglements
- **Fragile**: Measuring one qubit destroys all entanglement
- **Applications**: Quantum error correction, quantum communication

### Creation
```python
def create_ghz_state(n_qubits):
    qc = QuantumCircuit(n_qubits)
    qc.h(0)  # Start with superposition
    for i in range(n_qubits - 1):
        qc.cx(i, i + 1)  # Chain of CNOTs
    return qc
```

## W States (Robust Entanglement)

### Three-Qubit W State
```math
|\text{W}\rangle = \frac{1}{\sqrt{3}} (|001\rangle + |010\rangle + |100\rangle)
```

### Properties
- **Robust**: Remains entangled even if one qubit is lost
- **Biseparable**: Can be thought of as having residual entanglement
- **Applications**: Quantum information processing with noise

### Comparison with GHZ
- **GHZ**: All qubits equally important, maximally fragile
- **W**: More robust against particle loss
- **Entanglement type**: Different classes of multipartite entanglement

## Entanglement Measures

### Concurrence (Two Qubits)
For pure state |Ψ⟩ = ∑ c_{ij} |ij⟩:
```math
C(|\Psi\rangle) = |2(c_{00}c_{11} - c_{01}c_{10})|
```

- **Range**: 0 (separable) to 1 (maximally entangled)
- **Bell states**: C = 1

### Entanglement Entropy
For reduced density matrix ρ_A:
```math
S(\rho_A) = -Tr(\rho_A \log_2 \rho_A)
```

- **Range**: 0 (pure state) to log₂(d) (maximally mixed)
- **Bell states**: S = 1 bit

### Negativity
For density matrix ρ:
```math
\mathcal{N}(\rho) = \frac{||\rho^{T_B}||_1 - 1}{2}
```

Where T_B is partial transpose.

## Applications of Entanglement

### Quantum Teleportation
- **Protocol**: Transfer unknown quantum state using entanglement
- **Requirements**: Shared Bell pair + 2 classical bits
- **No-cloning**: Cannot copy unknown quantum states

### Superdense Coding
- **Capacity**: Encode 2 classical bits in 1 qubit
- **Method**: Local operations on entangled qubit
- **Efficiency**: Doubles classical communication capacity

### Quantum Key Distribution
- **BB84 protocol**: Uses single photons (entangled in some variants)
- **E91 protocol**: Uses entangled photon pairs
- **Security**: Guaranteed by quantum mechanics

### Quantum Computing
- **Quantum algorithms**: Many require entanglement
- **Error correction**: Entanglement for syndrome extraction
- **Quantum advantage**: Enables exponential speedup

## Decoherence and Entanglement Dynamics

### Entanglement Sudden Death
- **Phenomenon**: Entanglement disappears suddenly under noise
- **Cause**: Different decoherence rates for different states
- **Implications**: Fragility of quantum correlations

### Entanglement Protection
- **Dynamical decoupling**: Pulse sequences to suppress decoherence
- **Error correction**: Active protection against errors
- **Topological protection**: Geometric protection

## Experimental Entanglement

### Photonic Entanglement
- **Spontaneous parametric down-conversion**: Photon pair creation
- **Polarization entanglement**: Polarization degree of freedom
- **Path entanglement**: Which-path information

### Superconducting Qubits
- **Circuit QED**: Microwave cavity entanglement
- **Transmon qubits**: Josephson junction-based
- **Scalability**: Integrated circuit fabrication

### Trapped Ions
- **Coulomb interaction**: Ion-ion coupling
- **Laser cooling**: Precise state preparation
- **High fidelity**: Excellent control and measurement

## Exercises

1. **Bell state creation**: Write circuits to create all four Bell states
2. **Correlation measurement**: For |Φ⁺⟩, compute ⟨σ_z ⊗ σ_z⟩
3. **Entanglement measures**: Calculate concurrence and entropy for |Ψ⁺⟩
4. **GHZ vs W states**: Compare robustness of GHZ and W states
5. **Teleportation protocol**: Outline the steps for quantum teleportation

## Advanced Topics

### Bound Entanglement
- **States**: Entangled but not distillable
- **PPT criterion**: Positive partial transpose
- **Applications**: Quantum information theory

### Quantum Discord
- **Classical correlations**: Extractable by measurements
- **Quantum discord**: Non-classical correlations
- **Computation**: Difference between total and classical correlations

### Entanglement in Many-Body Systems
- **Area laws**: Entanglement entropy scales with boundary
- **Critical systems**: Enhanced entanglement at phase transitions
- **Topological order**: Long-range entanglement patterns

## Further Reading
- "Quantum Computation and Quantum Information" (Nielsen & Chuang), Chapter 4
- "The Quantum Challenge" by George Greenstein and Arthur Zajonc
- "Entanglement: The Greatest Mystery in Physics" by Amihud Gilead