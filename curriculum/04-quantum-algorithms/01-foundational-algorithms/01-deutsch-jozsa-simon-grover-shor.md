# 4.1 Foundational Algorithms

## Overview
Quantum algorithms exploit quantum mechanical properties to solve problems more efficiently than classical algorithms. We'll explore the foundational quantum algorithms that demonstrate quantum advantage and form the basis for more complex quantum computations.

## Deutsch-Jozsa Algorithm

### Problem Statement
Given a function f: {0,1}ⁿ → {0,1} that is either:
- **Constant**: f(x) = 0 for all x, or f(x) = 1 for all x
- **Balanced**: f(x) = 0 for exactly half the inputs, f(x) = 1 for the other half

Determine whether f is constant or balanced with a single function evaluation.

### Classical Complexity
- **Worst case**: O(2ⁿ⁻¹) queries to distinguish constant from balanced
- **Average case**: O(2ⁿ⁻¹) queries

### Quantum Algorithm

#### Circuit Construction
```python
def deutsch_jozsa_oracle(n, f_type):
    """Create oracle for Deutsch-Jozsa problem"""
    qc = QuantumCircuit(n+1)
    if f_type == 'constant_0':
        pass  # Identity
    elif f_type == 'constant_1':
        qc.x(n)  # Flip auxiliary qubit
    elif f_type == 'balanced':
        # Random balanced function
        for i in range(2**n):
            if i % 2 == 0:  # Example: flip for even inputs
                qc.x(n)
            # Apply controlled operation
            binary = format(i, f'0{n}b')
            for j, bit in enumerate(binary):
                if bit == '0':
                    qc.x(j)
            qc.cx(n-1, n)  # Example control pattern
            for j, bit in enumerate(binary):
                if bit == '0':
                    qc.x(j)
    return qc

def deutsch_jozsa_algorithm(n, oracle):
    """Implement Deutsch-Jozsa algorithm"""
    qc = QuantumCircuit(n+1, n)
    
    # Initialize auxiliary qubit to |1⟩
    qc.x(n)
    
    # Apply Hadamard to all qubits
    for i in range(n+1):
        qc.h(i)
    
    # Apply oracle
    qc.compose(oracle, inplace=True)
    
    # Apply Hadamard to input qubits
    for i in range(n):
        qc.h(i)
    
    # Measure input qubits
    qc.measure(range(n), range(n))
    
    return qc
```

#### Analysis
- **Query complexity**: O(1) - single oracle call
- **Quantum advantage**: Exponential speedup over classical algorithms
- **Success probability**: 1 (deterministic)

### Key Insights
- **Quantum parallelism**: Evaluates all inputs simultaneously
- **Interference**: Constructive/destructive interference distinguishes function types
- **Phase kickback**: Oracle phase affects input qubit states

## Simon's Algorithm

### Problem Statement
Given a function f: {0,1}ⁿ → {0,1}ⁿ that is either:
- **One-to-one**: Each output appears exactly once
- **Two-to-one**: Each output appears exactly twice, with inputs related by s ≠ 0

Find the secret string s that relates the inputs: f(x) = f(x ⊕ s)

### Classical Complexity
- **Worst case**: O(2^{n/2}) queries to find s
- **Average case**: O(2^{n/2}) queries

### Quantum Algorithm

#### Circuit Construction
```python
def simon_oracle(n, s):
    """Create oracle for Simon's problem"""
    qc = QuantumCircuit(2*n)
    
    # Encode secret string s
    # For each input x, compute f(x) and f(x⊕s)
    # This is a simplified implementation
    
    return qc

def simon_algorithm(n, oracle):
    """Implement Simon's algorithm"""
    qc = QuantumCircuit(2*n, n)
    
    # Apply Hadamard to first n qubits
    for i in range(n):
        qc.h(i)
    
    # Apply oracle
    qc.compose(oracle, inplace=True)
    
    # Measure second register
    qc.measure(range(n, 2*n), range(n))
    
    # Apply quantum Fourier transform to first register
    # (simplified - would need QFT implementation)
    
    return qc
```

#### Analysis
- **Query complexity**: O(n) oracle calls
- **Quantum advantage**: Exponential speedup (O(2^{n/2}) vs O(n))
- **Post-processing**: Solve system of linear equations

### Key Insights
- **Period finding**: Exploits periodic structure of function
- **Linear algebra**: Classical post-processing finds the period
- **Hybrid approach**: Combines quantum and classical computation

## Grover's Search Algorithm

### Problem Statement
Given an unsorted database of N items, find the item that satisfies a search criterion. The search oracle marks the target item(s).

### Classical Complexity
- **Worst case**: O(N) queries
- **Average case**: O(N/2) queries

### Quantum Algorithm

#### Oracle Construction
```python
def grover_oracle(n, target_state):
    """Create oracle that marks target state"""
    qc = QuantumCircuit(n)
    
    # Flip phase of target state
    binary = format(target_state, f'0{n}b')
    for i, bit in enumerate(binary):
        if bit == '0':
            qc.x(i)
    
    # Multi-controlled Z gate
    qc.h(n-1)
    qc.mcx(list(range(n-1)), n-1)
    qc.h(n-1)
    
    # Uncompute
    for i, bit in enumerate(binary):
        if bit == '0':
            qc.x(i)
    
    return qc
```

#### Diffuser (Amplitude Amplification)
```python
def grover_diffuser(n):
    """Create Grover diffuser operator"""
    qc = QuantumCircuit(n)
    
    # Apply Hadamard to all qubits
    for i in range(n):
        qc.h(i)
    
    # Apply Z to |0...0⟩ state
    for i in range(n):
        qc.x(i)
    qc.h(n-1)
    qc.mcx(list(range(n-1)), n-1)
    qc.h(n-1)
    for i in range(n):
        qc.x(i)
    
    # Apply Hadamard again
    for i in range(n):
        qc.h(i)
    
    return qc
```

#### Complete Algorithm
```python
def grover_search(n, target_state, iterations=None):
    """Implement Grover's search algorithm"""
    if iterations is None:
        iterations = int(np.pi * np.sqrt(2**n) / 4)
    
    qc = QuantumCircuit(n, n)
    
    # Initialize uniform superposition
    for i in range(n):
        qc.h(i)
    
    # Apply Grover iterations
    oracle = grover_oracle(n, target_state)
    diffuser = grover_diffuser(n)
    
    for _ in range(iterations):
        qc.compose(oracle, inplace=True)
        qc.compose(diffuser, inplace=True)
    
    # Measure
    qc.measure(range(n), range(n))
    
    return qc
```

#### Analysis
- **Query complexity**: O(√N) oracle calls
- **Quantum advantage**: Quadratic speedup
- **Optimal iterations**: π√N/4 iterations
- **Success probability**: Approaches 1 with optimal iterations

### Key Insights
- **Amplitude amplification**: Increases probability of target state
- **Geometric interpretation**: Rotation in two-dimensional subspace
- **General applicability**: Works for any search problem

## Shor's Factoring Algorithm

### Problem Statement
Given a composite integer N, find its prime factors.

### Classical Complexity
- **Best known**: Sub-exponential time (general number field sieve)
- **Integer factoring**: Believed to be hard classically

### Quantum Algorithm Overview

#### High-Level Steps
1. **Classical preprocessing**: Check if N is even, prime, or perfect power
2. **Quantum period finding**: Find period of f(x) = a^x mod N
3. **Classical post-processing**: Use period to find factors

#### Period Finding Circuit
```python
def shor_period_finding(a, N):
    """Implement quantum period finding for Shor's algorithm"""
    n = len(bin(N)) - 2  # Bits needed for N
    
    qc = QuantumCircuit(2*n, 2*n)
    
    # Initialize second register to |1⟩
    qc.x(n)
    
    # Apply Hadamard to first register
    for i in range(n):
        qc.h(i)
    
    # Apply controlled modular exponentiation
    # This is the complex part - implementing f(x) = a^x mod N
    
    # Apply inverse QFT to first register
    # (QFT implementation needed)
    
    # Measure both registers
    qc.measure(range(2*n), range(2*n))
    
    return qc
```

#### Analysis
- **Query complexity**: Polynomial in log N
- **Quantum advantage**: Exponential speedup over classical factoring
- **Practical limitations**: Requires large quantum computers

### Key Insights
- **Period finding**: Core quantum subroutine
- **Modular arithmetic**: Quantum implementation of classical math
- **Hybrid algorithm**: Combines quantum and classical components

## Algorithm Comparison

### Complexity Comparison
| Algorithm | Classical | Quantum | Speedup |
|-----------|-----------|---------|---------|
| Deutsch-Jozsa | O(2^{n-1}) | O(1) | Exponential |
| Simon | O(2^{n/2}) | O(n) | Exponential |
| Grover | O(N) | O(√N) | Quadratic |
| Shor | Sub-exp | Poly(log N) | Super-polynomial |

### Practical Considerations
- **Deutsch-Jozsa**: Theoretical demonstration of quantum advantage
- **Simon**: Basis for more complex period-finding algorithms
- **Grover**: Immediately practical for database search
- **Shor**: Threatens classical cryptography

## Exercises

1. **Deutsch-Jozsa implementation**: Implement the algorithm for n=3 qubits
2. **Grover optimization**: Find the optimal number of iterations analytically
3. **Simon analysis**: Show how the algorithm finds the secret string
4. **Shor components**: Implement modular exponentiation classically
5. **Algorithm comparison**: Compare quantum advantages quantitatively

## Advanced Topics

### Amplitude Estimation
- **Generalization of Grover**: Estimate amplitudes with high precision
- **Applications**: Quantum Monte Carlo, financial risk analysis
- **Complexity**: O(1/ε) vs O(1/√ε) for classical Monte Carlo

### Quantum Walk Algorithms
- **Discrete quantum walks**: Quantum analogs of random walks
- **Speedup mechanisms**: Quantum interference for faster searching
- **Applications**: Graph traversal, element distinctness

### Hybrid Algorithms
- **Variational approaches**: VQE, QAOA combine classical optimization with quantum circuits
- **Quantum-inspired classical**: Classical algorithms inspired by quantum methods

## Further Reading
- "Quantum Computation and Quantum Information" - Nielsen & Chuang
- "Quantum Algorithms via Linear Algebra" - Watrous
- Original papers: Deutsch-Jozsa (1992), Simon (1994), Grover (1996), Shor (1994)