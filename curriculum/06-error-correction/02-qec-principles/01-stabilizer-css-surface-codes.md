# 6.2 QEC Principles

## Overview
Quantum error correction (QEC) protects quantum information from decoherence and errors. Unlike classical error correction, QEC must preserve quantum superposition and entanglement. The fundamental insight is that quantum errors can be detected and corrected without measuring the quantum state directly.

## Classical vs Quantum Error Correction

### Classical Error Correction
- **Redundancy**: Encode information in redundant bits
- **Error detection**: Check parity bits
- **Error correction**: Flip erroneous bits
- **No-cloning theorem**: Not applicable

### Quantum Challenges
- **No-cloning theorem**: Cannot copy unknown quantum states
- **Measurement disturbance**: Measuring quantum state collapses superposition
- **Continuous errors**: Quantum errors are continuous (unitary) rather than discrete

### Key Insight
Quantum error correction uses entanglement to create correlations that reveal error information without destroying the encoded quantum state.

## The Stabilizer Formalism

### Pauli Operators
The Pauli group forms the foundation of quantum error correction:

**Pauli Matrices:**
- I = [[1, 0], [0, 1]] (Identity)
- X = [[0, 1], [1, 0]] (Bit flip)
- Y = [[0, -i], [i, 0]] (Bit-phase flip)
- Z = [[1, 0], [0, -1]] (Phase flip)

### Stabilizer Group
A stabilizer group S is an abelian subgroup of the Pauli group that doesn't contain -I.

**Properties:**
- **Stabilizer states**: |ψ⟩ such that s|ψ⟩ = |ψ⟩ for all s ∈ S
- **Stabilizer code**: Quantum code defined by stabilizer group
- **Code dimension**: 2^n / |S| where n is physical qubits

### Example: Bit Flip Code
```python
def bit_flip_code():
    """3-qubit bit flip code"""
    # Logical |0⟩_L = |000⟩ + |111⟩, normalized
    # Logical |1⟩_L = |100⟩ + |011⟩, normalized
    
    # Stabilizers: ZZZ
    # This detects single X errors
    
    # Encoding circuit
    qc = QuantumCircuit(3)
    qc.cx(0, 1)
    qc.cx(0, 2)  # |ψ⟩ → |ψψψ⟩
    
    return qc
```

## CSS Codes

### Calderbank-Shor-Steane Construction
CSS codes are constructed from two classical codes C1 ⊂ C2.

**Construction:**
- **X-stabilizers**: From C2^\perp ∩ C1
- **Z-stabilizers**: From C1^\perp ∩ C2
- **Code distance**: min(d(C1), d(C2))

### Example: Steane Code
7-qubit CSS code with distance 3.

**Classical codes:**
- C1 = C2 = [7,4,3] Hamming code
- X-stabilizers: Weight-4 X-type stabilizers
- Z-stabilizers: Weight-4 Z-type stabilizers

**Properties:**
- **Length**: 7 physical qubits
- **Dimension**: 1 logical qubit
- **Distance**: 3 (corrects 1 error)

## Surface Codes

### Toric Code
The toric code is a topological quantum error correction code.

**Lattice Structure:**
- **Vertices**: Physical qubits
- **Edges**: Interactions between qubits
- **Plaquettes**: Stabilizer generators

**Stabilizers:**
- **Vertex stabilizers**: Product of X operators around vertices
- **Plaquette stabilizers**: Product of Z operators around plaquettes

### Surface Code Advantages
- **High threshold**: Error threshold ~1%
- **Local operations**: Only nearest-neighbor interactions needed
- **Fault tolerance**: Naturally fault-tolerant
- **Scalability**: Well-suited for large-scale implementations

### Logical Operations
- **Logical X**: Chain of physical X operations
- **Logical Z**: Chain of physical Z operations
- **Braiding**: Moving defects for logical operations

## Error Correction Protocol

### Syndrome Extraction
1. **Initialize**: Prepare encoded state |ψ⟩_L
2. **Syndrome measurement**: Measure stabilizer generators
3. **Error identification**: Determine which error occurred
4. **Error correction**: Apply corrective operation

### Example: Bit Flip Correction
```python
def bit_flip_correction():
    """Correct bit flip errors in 3-qubit code"""
    qc = QuantumCircuit(4, 3)  # 3 data + 1 ancilla
    
    # Encode logical qubit
    qc.cx(0, 1)
    qc.cx(0, 2)
    
    # Syndrome extraction
    qc.cx(0, 3)  # Measure ZZZ syndrome
    qc.cx(1, 3)
    qc.cx(2, 3)
    qc.measure(3, 0)  # Syndrome bit 1
    
    # Additional syndrome measurements for full correction
    # (Simplified - actual implementation needs more ancillas)
    
    return qc
```

## Fault Tolerance

### Fault-Tolerant Gates
Gates that can tolerate faults in their implementation.

**Requirements:**
- **Error threshold**: Maximum error rate for which correction works
- **Overhead**: Additional resources needed
- **Level structure**: Hierarchical error correction

### Threshold Theorem
There exists an error threshold ε such that if physical error rate < ε, then arbitrary accuracy can be achieved with sufficient resources.

**Key results:**
- **Surface code threshold**: ~0.7-1.1%
- **Concatenated codes**: Lower thresholds but more complex
- **Practical thresholds**: Depend on noise model and code

## Code Performance Metrics

### Distance and Dimension
- **Distance d**: Minimum weight of undetectable errors
- **Dimension k**: Number of logical qubits
- **Rate**: k/n (logical qubits per physical qubit)

### Error Correction Capability
- **Correction capability t**: Can correct up to t errors
- **Relation**: t = floor((d-1)/2)

### Encoding Rate
- **Asymptotic rate**: Limit of k/n as n → ∞
- **Hashing bound**: Theoretical maximum rate for given distance

## Advanced Code Constructions

### Color Codes
Topological codes on colorable lattices.

**Advantages:**
- **Higher dimensional**: Can encode higher-dimensional systems
- **Transversal gates**: Some logical gates are transversal
- **Threshold**: Similar to surface codes

### LDPC Codes
Low-density parity-check codes adapted for quantum.

**Advantages:**
- **High rate**: Better encoding rate than topological codes
- **Parallel decoding**: Syndrome extraction is parallel
- **Threshold**: Potentially higher thresholds

### Bosonic Codes
Codes using bosonic modes (oscillators).

**Advantages:**
- **Hardware efficient**: Use existing superconducting resonators
- **High rate**: Can achieve high encoding rates
- **Continuous variables**: Use continuous quantum variables

## Decoding Algorithms

### Minimum Weight Decoding
Find the most likely error given syndrome.

**Complexity:**
- **Classical**: NP-hard in general
- **Practical**: Use heuristic algorithms
- **Quantum**: Can be more efficient for some codes

### Belief Propagation
Message-passing algorithm for decoding.

**Algorithm:**
1. **Initialize**: Set beliefs based on syndrome
2. **Message passing**: Exchange information between checks
3. **Decision**: Make hard decisions on error locations
4. **Iteration**: Repeat until convergence

### Union-Find Decoder
Fast decoder for surface codes.

**Algorithm:**
1. **Grow clusters**: Connect syndrome defects
2. **Find boundaries**: Identify cluster boundaries
3. **Apply corrections**: Flip boundaries to correct errors

## Practical Considerations

### Code Capacity
Maximum error rate that can be corrected.

**Formula:**
p_correctable = sum_{k=0}^t binom(n,k) p^k (1-p)^{n-k}

Where t is the correction capability.

### Effective Error Rate
Error rate after error correction.

**Formula:**
p_logical = p_physical * (distance scaling factor)

For surface codes, p_logical ≈ (p_physical)^(d/2)

### Resource Requirements
- **Physical qubits**: n = k * (1 + overhead)
- **Gates**: Number of gates for syndrome extraction
- **Time**: Time for error correction cycle

## Exercises

1. **Stabilizer codes**: Construct the stabilizer group for the 3-qubit bit flip code
2. **CSS construction**: Build a small CSS code from classical codes
3. **Syndrome extraction**: Implement syndrome extraction for a simple code
4. **Decoding algorithms**: Implement minimum weight decoding for small codes
5. **Threshold calculation**: Calculate the error threshold for a simple code

## Advanced Topics

### Fault-Tolerant Architectures
- **Level structures**: Hierarchical error correction
- **Magic state distillation**: Creating high-fidelity ancilla states
- **Transversal gates**: Gates that don't propagate errors

### Active vs Passive Error Correction
- **Active**: Continuous error correction during computation
- **Passive**: Error-avoiding encodings (e.g., topological)
- **Hybrid approaches**: Combining both strategies

### Beyond Stabilizer Codes
- **Subsystem codes**: Codes with gauge degrees of freedom
- **Non-stabilizer codes**: Codes not described by stabilizers
- **Approximate QEC**: Codes that approximately correct errors

## Further Reading
- "Quantum Error Correction" - Lidar & Brun
- "Surface Codes: Towards Practical Large-Scale Quantum Computation" - Fowler et al.
- "Quantum Computation and Quantum Information" - Nielsen & Chuang