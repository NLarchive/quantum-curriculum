# Probability Theory for Quantum Computing

## Overview
Probability theory is essential for understanding quantum measurements and quantum algorithms. While classical probability deals with definite outcomes, quantum probability involves amplitudes and interference.

## Classical vs Quantum Probability

### Classical Probability
- **States**: Definite outcomes with probabilities p_i
- **Measurement**: Reveals pre-existing properties
- **Addition**: P(A or B) = P(A) + P(B) for mutually exclusive events

### Quantum Probability
- **States**: Superposition with amplitudes α_i
- **Measurement**: Causes wave function collapse
- **Probabilities**: |α_i|² from complex amplitudes
- **Interference**: Amplitudes can interfere constructively/destructively

## Key Concepts

### Probability Spaces
- **Sample space** Ω: Set of all possible outcomes
- **Events** A ⊆ Ω: Subsets of outcomes
- **Probability measure** P: Maps events to [0,1] with P(Ω) = 1

### Random Variables
- **Discrete**: X: Ω → ℝ with countable range
- **Continuous**: X: Ω → ℝ with density function
- **Expectation**: E[X] = ∑ x_i P(X = x_i)

### Conditional Probability
```math
P(A|B) = \frac{P(A ∩ B)}{P(B)}
```

### Bayes' Theorem
```math
P(A|B) = \frac{P(B|A) P(A)}{P(B)}
```

## Quantum Measurement Theory

### Born Rule
The probability of measuring outcome |i⟩ from state |ψ⟩ = ∑ α_j |j⟩ is:
```math
P(i) = |⟨i|ψ⟩|² = |α_i|²
```

### Measurement Postulates
1. **Measurement operators**: {M_i} with ∑ M_i† M_i = I
2. **Probabilities**: P(i) = ⟨ψ|M_i† M_i|ψ⟩
3. **State collapse**: |ψ⟩ → M_i|ψ⟩ / √P(i)

### Projective Measurements
For computational basis measurement:
- **Projectors**: P_0 = |0⟩⟨0|, P_1 = |1⟩⟨1|
- **Probabilities**: P(0) = ⟨ψ|P_0|ψ⟩, P(1) = ⟨ψ|P_1|ψ⟩

## Statistical Concepts

### Mean and Variance
```math
μ = E[X] = ∑ x_i p_i
σ² = Var(X) = E[X²] - (E[X])²
```

### Binomial Distribution
For n independent trials with success probability p:
```math
P(k) = \binom{n}{k} p^k (1-p)^{n-k}
```

### Normal Distribution
For large n, binomial → normal with μ = np, σ² = np(1-p)

## Quantum Statistics

### Expectation Values
For observable A with eigenvalues λ_i:
```math
⟨A⟩ = ⟨ψ|A|ψ⟩ = ∑ λ_i P(λ_i)
```

### Variance in Quantum States
```math
Var(A) = ⟨A²⟩ - ⟨A⟩²
```
Minimum variance (Heisenberg uncertainty): σ_x σ_p ≥ ℏ/2

### Statistical Distance
- **Classical**: Total variation distance
- **Quantum**: Fidelity, trace distance

## Hypothesis Testing

### Classical Hypothesis Testing
- **Null hypothesis** H₀ vs **alternative** H₁
- **p-value**: Probability of data under H₀
- **Significance level** α, **power** 1-β

### Quantum Hypothesis Testing
- **Quantum states** as hypotheses
- **Helstrom measurement**: Optimal discrimination
- **Chernoff bound**: Quantum advantage in discrimination

## Exercises

1. **Born rule**: For |ψ⟩ = (1/√2)|0⟩ + (1/√2)|1⟩, compute P(0) and P(1)
2. **Conditional probability**: Given P(A) = 0.3, P(B) = 0.4, P(A∩B) = 0.1, find P(A|B)
3. **Expectation values**: For observable Z, compute ⟨Z⟩ for |+⟩ and |-⟩ states
4. **Variance calculation**: Find Var(Z) for |ψ⟩ = cosθ|0⟩ + sinθ|1⟩

## Applications in Quantum Computing

### Quantum Algorithm Analysis
- **Grover's algorithm**: √N speedup in search
- **Shor's algorithm**: Exponential speedup in factoring
- **Amplitude estimation**: Quantum Monte Carlo methods

### Error Analysis
- **Depolarizing noise**: Random Pauli errors
- **Coherent errors**: Systematic phase errors
- **Error thresholds**: Fault-tolerant computing limits

### Benchmarking
- **Quantum volume**: Random circuit sampling
- **Fidelity metrics**: Process and state fidelities

## Further Reading
- "Introduction to Probability" by Blitzstein and Hwang
- "Quantum Computation and Quantum Information" (Nielsen & Chuang)
- "Quantum Probability" by Grigoryan