# 3.4 Circuit Construction

## Overview
Quantum circuit construction involves building complex quantum algorithms from basic gates. This requires understanding gate composition, circuit optimization, and practical implementation considerations. We'll explore how to construct circuits for common quantum operations and algorithms.

## Gate Composition Rules

### Matrix Multiplication Order
Quantum gates compose through matrix multiplication in reverse order:

```
U₁U₂|ψ⟩ = U₁(U₂|ψ⟩)
```

**Example:**
```python
# Circuit: H then X
qc = QuantumCircuit(1)
qc.x(0)  # Applied first
qc.h(0)  # Applied second
# Total operation: H ∘ X = H X
```

### Commutation Relations
Some gates commute, others don't:
- **Commuting**: X and Z gates on different qubits
- **Anti-commuting**: X and Z on same qubit
- **Conditional**: Controlled gates have specific commutation rules

## Basic Circuit Building Blocks

### State Preparation

#### Computational Basis States
```python
def prepare_basis_state(n, target_state):
    """Prepare |target_state⟩ from |0⟩"""
    qc = QuantumCircuit(n)
    binary = format(target_state, f'0{n}b')
    for i, bit in enumerate(binary):
        if bit == '1':
            qc.x(i)
    return qc
```

#### Superposition States
```python
def prepare_uniform_superposition(n):
    """Prepare uniform superposition of all computational basis states"""
    qc = QuantumCircuit(n)
    for i in range(n):
        qc.h(i)
    return qc
```

#### Arbitrary Single-Qubit States
```python
def prepare_arbitrary_state(alpha, beta):
    """Prepare |ψ⟩ = α|0⟩ + β|1⟩"""
    qc = QuantumCircuit(1)
    theta = 2 * np.arccos(abs(alpha))
    phi = np.angle(beta) - np.angle(alpha)
    qc.ry(theta, 0)
    qc.rz(phi, 0)
    return qc
```

### Entangled State Preparation

#### Bell States
```python
def prepare_bell_state(type_):
    """Prepare one of the four Bell states"""
    qc = QuantumCircuit(2)
    if type_ == 'phi_plus':    # |Φ⁺⟩ = (|00⟩ + |11⟩)/√2
        qc.h(0)
        qc.cx(0, 1)
    elif type_ == 'phi_minus': # |Φ⁻⟩ = (|00⟩ - |11⟩)/√2
        qc.h(0)
        qc.z(0)
        qc.cx(0, 1)
    elif type_ == 'psi_plus':  # |Ψ⁺⟩ = (|01⟩ + |10⟩)/√2
        qc.h(0)
        qc.x(1)
        qc.cx(0, 1)
    elif type_ == 'psi_minus': # |Ψ⁻⟩ = (|01⟩ - |10⟩)/√2
        qc.h(0)
        qc.x(1)
        qc.z(0)
        qc.cx(0, 1)
    return qc
```

#### GHZ States
```python
def prepare_ghz_state(n):
    """Prepare n-qubit GHZ state: (|0...0⟩ + |1...1⟩)/√2"""
    qc = QuantumCircuit(n)
    qc.h(0)
    for i in range(n-1):
        qc.cx(i, i+1)
    return qc
```

### Controlled Operations

#### Multi-Controlled Gates
```python
def multi_controlled_x(controls, target):
    """Implement multi-controlled X gate using Toffoli decomposition"""
    qc = QuantumCircuit(len(controls) + 1)
    # For simplicity, use Qiskit's built-in method
    qc.mcx(controls, target)
    return qc
```

#### Conditional Phase Gates
```python
def controlled_phase(controls, target, phase):
    """Implement controlled phase gate"""
    qc = QuantumCircuit(len(controls) + 1)
    qc.cp(phase, controls[-1], target)  # Use built-in controlled phase
    # For multiple controls, decompose using additional gates
    return qc
```

## Circuit Optimization Techniques

### Gate Cancellation
```python
def optimize_circuit(qc):
    """Basic gate cancellation optimization"""
    # Remove adjacent inverse gates
    optimized = qc.copy()
    # This would require more sophisticated analysis
    return optimized
```

### Commutation Rules Application
- **Hadamard commutation**: H X H = Z, H Z H = X
- **Phase gate commutation**: S X S† = Y
- **CNOT commutation**: Various rules for circuit optimization

### Depth vs Gate Count Trade-offs
- **Parallel execution**: Minimize circuit depth
- **Gate fidelity**: Minimize total gate count
- **Hardware constraints**: Consider connectivity limitations

## Practical Circuit Examples

### Quantum Fourier Transform
```python
def qft_circuit(n):
    """Construct QFT circuit for n qubits"""
    qc = QuantumCircuit(n)
    for i in range(n):
        # Apply Hadamard
        qc.h(i)
        # Apply controlled rotations
        for j in range(i+1, n):
            qc.cp(np.pi / (2**(j-i)), j, i)
    # Apply SWAP gates for bit reversal
    for i in range(n//2):
        qc.swap(i, n-1-i)
    return qc
```

### Grover Iteration
```python
def grover_iteration(n, oracle, diffuser):
    """Single Grover iteration"""
    qc = QuantumCircuit(n)
    # Apply oracle
    qc.compose(oracle, inplace=True)
    # Apply diffuser
    qc.compose(diffuser, inplace=True)
    return qc
```

### Variational Quantum Eigensolver (VQE)
```python
def vqe_ansatz(n, layers=1):
    """Simple VQE ansatz circuit"""
    qc = QuantumCircuit(n)
    params = []  # Parameter list would be passed
    for layer in range(layers):
        # Single-qubit rotations
        for i in range(n):
            qc.ry(0, i)  # Parameterized
            qc.rz(0, i)  # Parameterized
        # Entangling gates
        for i in range(n-1):
            qc.cx(i, i+1)
    return qc
```

## Circuit Analysis and Verification

### Unitary Matrix Construction
```python
def circuit_to_unitary(qc):
    """Convert quantum circuit to unitary matrix"""
    # Use Qiskit's operator representation
    from qiskit.quantum_info import Operator
    op = Operator(qc)
    return op.data
```

### Circuit Equivalence Checking
```python
def circuits_equivalent(qc1, qc2):
    """Check if two circuits implement the same unitary"""
    from qiskit.quantum_info import Operator
    op1 = Operator(qc1)
    op2 = Operator(qc2)
    return op1.equiv(op2)
```

### Circuit Properties
- **Depth**: Maximum number of gates in any path
- **Gate count**: Total number of gates
- **Connectivity**: Which qubits interact
- **Symmetries**: Invariances of the implemented operation

## Hardware-Aware Circuit Construction

### Qubit Connectivity Constraints
```python
def insert_swaps_for_connectivity(qc, coupling_map):
    """Insert SWAP gates to satisfy hardware connectivity"""
    # This requires routing algorithms
    routed_qc = qc.copy()
    # Implement routing logic here
    return routed_qc
```

### Gate Decomposition
```python
def decompose_to_basis_gates(qc, basis_gates):
    """Decompose circuit to specific gate basis"""
    # Use Qiskit's transpiler
    from qiskit import transpile
    transpiled = transpile(qc, basis_gates=basis_gates)
    return transpiled
```

### Error Mitigation
- **Gate teleportation**: Move gates to error-free qubits
- **Dynamical decoupling**: Insert identity operations
- **Error correction**: Encode logical qubits

## Advanced Construction Techniques

### Circuit Templates
- **Amplitude encoding**: Load classical data into quantum states
- **Basis encoding**: Use computational basis for discrete data
- **Angle encoding**: Encode data in rotation angles

### Automated Circuit Construction
- **Synthesis algorithms**: Generate circuits from specifications
- **Optimization passes**: Improve circuit performance
- **Verification tools**: Ensure correctness

### Hybrid Classical-Quantum Circuits
```python
def hybrid_circuit(classical_fn, quantum_circuit):
    """Construct hybrid classical-quantum algorithm"""
    # This would integrate classical processing with quantum circuits
    pass
```

## Exercises

1. **Bell state construction**: Build circuits for all four Bell states
2. **Circuit optimization**: Optimize a given circuit using commutation rules
3. **QFT implementation**: Construct and verify a 3-qubit QFT circuit
4. **Hardware mapping**: Map a fully-connected circuit to linear connectivity
5. **Unitary decomposition**: Decompose an arbitrary 2×2 unitary into basic gates

## Common Pitfalls

### Gate Order Confusion
- Remember: gates are applied right-to-left in circuit diagrams
- Matrix multiplication order: U₁U₂ means U₂ first, then U₁

### Phase Conventions
- Different conventions for global phases
- Relative vs absolute phase tracking

### Measurement Considerations
- Measurement collapses superposition
- Post-measurement state depends on basis

## Further Reading
- "Quantum Computation and Quantum Information" - Nielsen & Chuang
- Qiskit Circuit Library documentation
- "A Software Methodology for Compiling Quantum Programs" - Svore et al.