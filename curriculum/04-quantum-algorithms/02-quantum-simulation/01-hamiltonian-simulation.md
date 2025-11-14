# 4.2 Quantum Simulation

## Overview
Quantum simulation uses quantum computers to simulate quantum systems more efficiently than classical computers. This is one of the most promising applications of quantum computing, with potential applications in chemistry, materials science, and fundamental physics.

## Hamiltonian Simulation

### Time Evolution Operator
The time evolution of a quantum system is governed by the Schrödinger equation:

iℏ ∂|ψ⟩/∂t = H|ψ⟩

The solution is |ψ(t)⟩ = e^{-iHt/ℏ}|ψ(0)⟩

### Trotter-Suzuki Decomposition

#### First-Order Trotter
For a Hamiltonian H = Σᵢ Hᵢ, approximate e^{-i(H₁+H₂)t} ≈ e^{-iH₁t} e^{-iH₂t}

**Error analysis:**
||e^{-i(H₁+H₂)t} - e^{-iH₁t} e^{-iH₂t}|| ≤ (t²/2) ||[H₁,H₂]||

#### Second-Order Trotter
e^{-i(H₁+H₂)t} ≈ e^{-iH₁t/2} e^{-iH₂t} e^{-iH₁t/2}

**Improved accuracy:** Error scales as t³ instead of t²

### Circuit Implementation

#### Single-Qubit Rotation Gates
```python
def hamiltonian_simulation(H, t, n_trotter=1):
    """Simulate time evolution under Hamiltonian H for time t"""
    # Assume H is a sum of Pauli operators
    # H = Σᵢ cᵢ Pᵢ where Pᵢ are Pauli strings
    
    qc = QuantumCircuit(n_qubits)
    
    # Implement Trotter steps
    for step in range(n_trotter):
        dt = t / n_trotter
        
        # Apply each term in Hamiltonian
        for coeff, pauli_string in H:
            # Convert Pauli string to gates
            apply_pauli_string(qc, pauli_string, coeff * dt)
    
    return qc

def apply_pauli_string(qc, pauli_string, angle):
    """Apply e^{-i θ P} where P is a Pauli string"""
    # Decompose Pauli string into X, Y, Z gates
    # Use CNOT ladders for multi-qubit Pauli strings
    
    # Example: ZZ on qubits 0,1
    if pauli_string == 'ZZ':
        qc.cx(0, 1)
        qc.rz(angle, 1)
        qc.cx(0, 1)
    
    # More general implementation needed for arbitrary strings
```

### Applications in Chemistry

#### Molecular Electronic Structure
The electronic Hamiltonian for a molecule:

H = Σᵢ hᵢ a†ᵢaᵢ + (1/2) Σᵢⱼ hᵢⱼ a†ᵢa†ⱼaⱼaᵢ

Where hᵢ, hᵢⱼ are one- and two-electron integrals.

#### Jordan-Wigner Transformation
Maps fermionic operators to qubit operators:

aⱼ → (∏_{k=1}^{j-1} Zₖ) Xⱼ
a†ⱼ → (∏_{k=1}^{j-1} Zₖ) Xⱼ  (with phase factors)

#### Parity Mapping
Alternative mapping that reduces circuit depth:

aⱼ → Xⱼ ∏_{k=j+1}^{n} Zₖ
a†ⱼ → Xⱼ ∏_{k=j+1}^{n} Zₖ  (with phase factors)

### Variational Quantum Eigensolver (VQE)

#### Algorithm Overview
1. **Prepare ansatz state**: |ψ(θ)⟩ using parameterized quantum circuit
2. **Measure energy**: ⟨ψ(θ)|H|ψ(θ)⟩
3. **Optimize parameters**: Use classical optimizer to minimize energy

#### Ansatz Circuits
```python
def hardware_efficient_ansatz(n_qubits, layers=1):
    """Hardware-efficient ansatz for VQE"""
    qc = QuantumCircuit(n_qubits)
    params = []  # Parameter list
    
    for layer in range(layers):
        # Single-qubit rotations
        for i in range(n_qubits):
            qc.ry(0, i)  # Parameterized Y rotation
            qc.rz(0, i)  # Parameterized Z rotation
        
        # Entangling gates
        for i in range(n_qubits - 1):
            qc.cx(i, i+1)
    
    return qc

def ucc_ansatz(n_qubits, excitations):
    """UCC ansatz based on unitary coupled cluster"""
    qc = QuantumCircuit(n_qubits)
    
    # Implement e^{T - T†} where T is excitation operator
    # This requires sophisticated decomposition
    
    return qc
```

#### Energy Measurement
```python
def measure_energy(qc, hamiltonian):
    """Measure expectation value of Hamiltonian"""
    # Decompose H into Pauli strings
    # Measure each term separately
    # Use classical post-processing for total energy
    
    energy = 0
    for coeff, pauli_string in hamiltonian:
        # Measure ⟨ψ|pauli_string|ψ⟩
        expectation = measure_pauli_expectation(qc, pauli_string)
        energy += coeff * expectation
    
    return energy
```

### Quantum Approximate Optimization Algorithm (QAOA)

#### Problem Hamiltonian
For combinatorial optimization: Hₚ = Σᵢ Cᵢ Zᵢ where Cᵢ are cost coefficients

#### Mixing Hamiltonian
Hₘ = Σᵢ Xᵢ (single-qubit X rotations)

#### QAOA Circuit
```python
def qaoa_circuit(cost_hamiltonian, p_layers=1):
    """Implement QAOA circuit"""
    n = len(cost_hamiltonian)
    qc = QuantumCircuit(n)
    
    # Initialize uniform superposition
    for i in range(n):
        qc.h(i)
    
    # Apply QAOA layers
    for layer in range(p_layers):
        # Cost Hamiltonian evolution
        for i, coeff in enumerate(cost_hamiltonian):
            qc.rz(2 * coeff, i)  # e^{-i γ Hₚ}
        
        # Mixing Hamiltonian evolution
        for i in range(n):
            qc.rx(2 * 0, i)  # e^{-i β Hₘ} (parameterized)
    
    return qc
```

#### Optimization
Classical optimizer varies γ and β parameters to minimize cost function.

## Quantum Phase Estimation

### Algorithm Overview
Given a unitary U and eigenvector |ψ⟩, estimate the eigenvalue e^{2πiθ}

#### Circuit Construction
```python
def quantum_phase_estimation(unitary, eigenvector, n_precision):
    """Implement quantum phase estimation"""
    n_system = len(eigenvector)
    qc = QuantumCircuit(n_precision + n_system, n_precision)
    
    # Initialize precision qubits to |0⟩
    # Eigenvector already prepared
    
    # Apply Hadamard to precision qubits
    for i in range(n_precision):
        qc.h(i)
    
    # Apply controlled unitary operations
    for i in range(n_precision):
        # Apply U^{2^i} controlled by precision qubit i
        controlled_unitary_power(qc, unitary, 2**i, i, n_system)
    
    # Apply inverse QFT to precision qubits
    inverse_qft(qc, n_precision)
    
    # Measure precision qubits
    qc.measure(range(n_precision), range(n_precision))
    
    return qc
```

### Applications
- **Eigenvalue problems**: Find energy eigenvalues of Hamiltonians
- **Period finding**: Used in Shor's factoring algorithm
- **Amplitude estimation**: Estimate probabilities and expectation values

## Quantum Walks

### Discrete Quantum Walks
```python
def discrete_quantum_walk(n_steps, n_positions):
    """Implement discrete quantum walk"""
    qc = QuantumCircuit(n_positions + 1)  # +1 for coin qubit
    
    # Initialize coin and position
    qc.h(0)  # Coin qubit
    
    for step in range(n_steps):
        # Coin operation (Hadamard)
        qc.h(0)
        
        # Position shift conditioned on coin
        for i in range(1, n_positions):
            qc.ccx(0, i, i+1)  # Shift right if coin=1
            qc.x(0)
            qc.ccx(0, i, i-1)  # Shift left if coin=0
            qc.x(0)
    
    return qc
```

### Continuous-Time Quantum Walks
Evolution under Hamiltonian H = -γ Σᵢ (|i⟩⟨i+1| + |i+1⟩⟨i|)

### Applications
- **Search algorithms**: Faster than classical random walks
- **Graph algorithms**: Quantum speedups for graph traversal
- **Transport phenomena**: Modeling quantum particle transport

## Simulation of Open Quantum Systems

### Lindblad Master Equation
dρ/dt = -i[H,ρ] + Σᵢ(LᵢρLᵢ† - {Lᵢ†Lᵢ,ρ}/2)

### Quantum Trajectories
Stochastic simulation of individual quantum trajectories.

### Applications
- **Quantum optics**: Simulate light-matter interactions
- **Quantum chemistry**: Include environmental effects
- **Quantum information**: Model decoherence processes

## Exercises

1. **Trotter decomposition**: Implement first and second-order Trotter for a simple Hamiltonian
2. **VQE ansatz**: Design a hardware-efficient ansatz for H₂ molecule
3. **QAOA implementation**: Solve a simple MaxCut problem using QAOA
4. **Phase estimation**: Implement QPE for a known eigenvector
5. **Quantum walk**: Compare classical vs quantum walk spreading

## Advanced Topics

### High-Performance Quantum Simulation
- **Tensor networks**: Efficient classical simulation methods
- **Sparse Hamiltonians**: Exploit sparsity in molecular systems
- **Symmetry exploitation**: Use molecular point group symmetries

### Error Mitigation in Simulation
- **Zero-noise extrapolation**: Extrapolate to zero noise
- **Probabilistic error cancellation**: Cancel systematic errors
- **Symmetry verification**: Check conservation laws

### Hybrid Classical-Quantum Approaches
- **Selected configuration interaction**: Choose important configurations classically
- **Quantum embedding**: Treat active space quantum mechanically
- **Density functional theory**: DFT with quantum corrections

## Further Reading
- "Simulating Hamiltonian dynamics with a truncated Taylor series" - Berry et al.
- "A variational eigenvalue solver on a photonic quantum processor" - McClean et al.
- "Quantum algorithms for quantum chemistry and quantum materials science" - Cao et al.