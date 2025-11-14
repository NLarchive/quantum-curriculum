# Calculus and Fourier Analysis for Quantum Computing

## Overview
Calculus provides the mathematical tools for understanding continuous quantum systems, while Fourier analysis is crucial for quantum algorithms like Shor's factoring algorithm and quantum phase estimation.

## Differential Calculus

### Limits and Continuity
- **Limit definition**: lim_{x→a} f(x) = L
- **Continuity**: f continuous at a if lim_{x→a} f(x) = f(a)
- **Differentiability**: f'(a) = lim_{h→0} [f(a+h) - f(a)]/h

### Derivatives
- **Power rule**: d/dx[x^n] = n x^{n-1}
- **Chain rule**: d/dx[f(g(x))] = f'(g(x)) g'(x)
- **Product rule**: d/dx[f(x)g(x)] = f'(x)g(x) + f(x)g'(x)

### Partial Derivatives
For functions of multiple variables:
```math
\frac{\partial f}{\partial x_i}(x_1, ..., x_n)
```

### Gradients and Directional Derivatives
- **Gradient**: ∇f = (∂f/∂x, ∂f/∂y, ∂f/∂z)
- **Directional derivative**: ∇f · û

## Integral Calculus

### Definite Integrals
```math
\int_a^b f(x) dx = F(b) - F(a)
```

### Fundamental Theorem of Calculus
```math
\frac{d}{dx} \int_a^x f(t) dt = f(x)
```

### Multiple Integrals
- **Double integrals**: ∬_D f(x,y) dA
- **Triple integrals**: ∭_D f(x,y,z) dV

### Line and Surface Integrals
- **Line integral**: ∫_C f ds or ∫_C F · dr
- **Surface integral**: ∬_S F · dS

## Fourier Analysis

### Fourier Series
Any periodic function can be written as:
```math
f(x) = a_0 + ∑_{n=1}^∞ [a_n cos(nx) + b_n sin(nx)]
```

Where the coefficients are:
```math
a_n = \frac{1}{\pi} \int_{-\pi}^{\pi} f(x) cos(nx) dx
b_n = \frac{1}{\pi} \int_{-\pi}^{\pi} f(x) sin(nx) dx
```

### Fourier Transforms
For non-periodic functions:
```math
\hat{f}(k) = \int_{-\infty}^{\infty} f(x) e^{-i k x} dx
f(x) = \frac{1}{2\pi} \int_{-\infty}^{\infty} \hat{f}(k) e^{i k x} dk
```

### Discrete Fourier Transform (DFT)
For finite sequences:
```math
\hat{f}_k = ∑_{n=0}^{N-1} f_n e^{-i 2\pi k n / N}
```

### Fast Fourier Transform (FFT)
- **Complexity**: O(N log N) vs O(N²) for DFT
 - **Quantum Fourier Transform (QFT)**: For n qubits representing a space of size N = 2^n, the quantum Fourier transform implements the discrete Fourier transform on basis states using a quantum circuit. A straightforward QFT circuit uses O(n^2) elementary gates (and can be optimized to O(n log n) with approximations). Framed in terms of the qubit count n, the QFT runs in polynomial time in n, which can correspond to an exponential speedup in N compared with a classical DFT that costs O(N log N) = O(2^n n).
	 - **Caveat**: QFT is most powerful as a subroutine inside larger algorithms (for example, Shor's algorithm). QFT alone does not automatically provide a black-box exponential speedup for arbitrary classical inputs; the algorithmic context and how data is encoded into quantum states matter for overall complexity gains.

## Vector Calculus

### Vector Fields
- **Gradient field**: ∇f
- **Divergence**: ∇ · F
- **Curl**: ∇ × F

### Theorems
- **Green's theorem**: ∬_D (∂Q/∂x - ∂P/∂y) dA = ∮_C P dx + Q dy
- **Stokes' theorem**: ∬_S (∇ × F) · dS = ∮_C F · dr
- **Divergence theorem**: ∭_V (∇ · F) dV = ∬_S F · dS

## Applications in Quantum Mechanics

### Wave Functions
- **Schrödinger equation**: iℏ ∂ψ/∂t = - (ℏ²/2m) ∇²ψ + Vψ
- **Continuity equation**: ∂ρ/∂t + ∇ · j = 0

### Quantum Fourier Transform
```math
|j⟩ → \frac{1}{\sqrt{N}} ∑_{k=0}^{N-1} e^{i 2\pi j k / N} |k⟩
```

### Phase Estimation Algorithm
- **Fourier sampling**: Extract phase information
- **Applications**: Order finding, factoring, eigenvalue estimation

## Exercises

1. **Derivatives**: Compute d/dx[sin(x) cos(x)]
2. **Integrals**: Evaluate ∫_0^π sin²(x) dx
3. **Fourier series**: Find Fourier coefficients for f(x) = x on [-π,π]
4. **Quantum Fourier transform**: Show QFT is unitary

## Quantum-Specific Applications

### Path Integrals
- **Feynman path integral**: Sum over all possible paths
- **Quantum amplitudes**: e^{iS/ℏ} where S is action

### Green's Functions
- **Time evolution**: Solve differential equations
- **Scattering theory**: Wave function asymptotics

### Variational Methods
- **Energy minimization**: Find ground state energy
- **Quantum Monte Carlo**: Statistical sampling methods

## Further Reading
- "Calculus" by James Stewart
- "Introduction to Fourier Analysis" by Robert Gunning
- "Quantum Mechanics" by Leonard Susskind