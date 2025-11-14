# 7.4 Hybrid Workflows

## Overview
Hybrid quantum-classical algorithms combine the strengths of quantum and classical computing to solve complex problems. These algorithms use quantum computers for specific computational tasks while leveraging classical computers for optimization, preprocessing, and post-processing.

## Variational Quantum Algorithms

### Variational Quantum Eigensolver (VQE)

#### Algorithm Overview
VQE finds the ground state energy of a molecular Hamiltonian by optimizing a parameterized quantum circuit.

**Steps:**
1. **Choose ansatz**: Select a parameterized quantum circuit
2. **Prepare state**: Create |ψ(θ)⟩ using the ansatz
3. **Measure energy**: Compute ⟨ψ(θ)|H|ψ(θ)⟩
4. **Optimize**: Use classical optimizer to update θ
5. **Repeat**: Iterate until convergence

#### Implementation
```python
from qiskit import QuantumCircuit
from qiskit.quantum_info import SparsePauliOp
from qiskit.algorithms import VQE
from qiskit.algorithms.optimizers import SLSQP
from qiskit.primitives import Estimator

def vqe_example():
    # Define Hamiltonian (H2 molecule)
    hamiltonian = SparsePauliOp.from_list([
        ("II", -1.052373245772859),
        ("IZ", 0.39793742484318045),
        ("ZI", -0.39793742484318045),
        ("ZZ", -0.01128010425623538),
        ("XX", 0.18093119978423156)
    ])
    
    # Create ansatz
    ansatz = create_h2_ansatz()
    
    # Setup VQE
    estimator = Estimator()
    optimizer = SLSQP(maxiter=100)
    
    vqe = VQE(estimator, ansatz, optimizer)
    
    # Run VQE
    result = vqe.compute_minimum_eigenvalue(hamiltonian)
    
    print(f"Ground state energy: {result.eigenvalue}")
    print(f"Optimal parameters: {result.optimal_parameters}")

def create_h2_ansatz():
    """Create VQE ansatz for H2 molecule"""
    from qiskit.circuit import Parameter
    
    qc = QuantumCircuit(2)
    theta = [Parameter(f'θ{i}') for i in range(8)]
    
    # Layer 1
    qc.ry(theta[0], 0)
    qc.ry(theta[1], 1)
    qc.cx(0, 1)
    
    # Layer 2
    qc.ry(theta[2], 0)
    qc.ry(theta[3], 1)
    qc.cx(0, 1)
    
    # Layer 3
    qc.ry(theta[4], 0)
    qc.ry(theta[5], 1)
    qc.cx(1, 0)
    
    # Layer 4
    qc.ry(theta[6], 0)
    qc.ry(theta[7], 1)
    qc.cx(1, 0)
    
    return qc
```

### Quantum Approximate Optimization Algorithm (QAOA)

#### Problem Formulation
QAOA solves combinatorial optimization problems by encoding them as quantum Hamiltonians.

**Cost Hamiltonian:**
H_C = Σᵢ Cᵢ Zᵢ  (for Ising model)

**Mixer Hamiltonian:**
H_M = Σᵢ Xᵢ  (transverse field)

#### Circuit Construction
```python
from qiskit import QuantumCircuit
from qiskit.circuit import Parameter

def qaoa_circuit(cost_hamiltonian, p_layers=1):
    """Create QAOA circuit"""
    n_qubits = len(cost_hamiltonian)
    qc = QuantumCircuit(n_qubits)
    
    # Parameters: γ for cost, β for mixer
    gamma = [Parameter(f'γ{i}') for i in range(p_layers)]
    beta = [Parameter(f'β{i}') for i in range(p_layers)]
    
    # Initial superposition
    for i in range(n_qubits):
        qc.h(i)
    
    # QAOA layers
    for layer in range(p_layers):
        # Cost Hamiltonian evolution
        for i, coeff in enumerate(cost_hamiltonian):
            qc.rz(2 * gamma[layer] * coeff, i)
        
        # Entangling gates (problem-dependent)
        for i in range(n_qubits - 1):
            qc.cx(i, i+1)
        
        # Mixer Hamiltonian evolution
        for i in range(n_qubits):
            qc.rx(2 * beta[layer], i)
    
    return qc

# Example: MaxCut problem
def maxcut_qaoa(adjacency_matrix, p=1):
    """QAOA for MaxCut"""
    n = len(adjacency_matrix)
    
    # Cost Hamiltonian from adjacency matrix
    cost_hamiltonian = []
    for i in range(n):
        for j in range(i+1, n):
            if adjacency_matrix[i][j] > 0:
                cost_hamiltonian.append((i, j, adjacency_matrix[i][j]))
    
    # Create QAOA circuit
    qc = create_maxcut_qaoa_circuit(cost_hamiltonian, p)
    
    return qc
```

## Hybrid Algorithm Frameworks

### Qiskit Nature
Framework for quantum chemistry and physics simulations.

```python
from qiskit_nature import settings
from qiskit_nature.drivers import PySCFDriver
from qiskit_nature.problems.second_quantization import ElectronicStructureProblem
from qiskit_nature.algorithms import GroundStateEigensolver
from qiskit_nature.algorithms.ground_state_solvers import VQEUCCFactory

def quantum_chemistry_example():
    # Setup molecule
    driver = PySCFDriver(atom='H 0 0 0; H 0 0 0.735', basis='sto3g')
    
    # Create electronic structure problem
    problem = ElectronicStructureProblem(driver)
    
    # Setup VQE
    vqe_factory = VQEUCCFactory(estimator=Estimator(), optimizer=SLSQP())
    solver = GroundStateEigensolver(problem, vqe_factory)
    
    # Solve
    result = solver.solve()
    
    print(f"Ground state energy: {result.total_energies[0]}")
```

### PennyLane
Hybrid quantum-classical machine learning library.

```python
import pennylane as qml
from pennylane import numpy as np

# Create quantum device
dev = qml.device('default.qubit', wires=2)

@qml.qnode(dev)
def circuit(params):
    qml.RY(params[0], wires=0)
    qml.RY(params[1], wires=1)
    qml.CNOT(wires=[0, 1])
    return qml.expval(qml.PauliZ(0))

def cost_function(params):
    return circuit(params)

# Optimize
opt = qml.GradientDescentOptimizer(stepsize=0.1)
params = np.array([0.1, 0.2])

for i in range(100):
    params = opt.step(cost_function, params)
    if i % 10 == 0:
        print(f"Step {i}: {cost_function(params)}")

print(f"Optimized parameters: {params}")
```

## Classical-Quantum Integration

### Data Preprocessing
Prepare classical data for quantum algorithms.

```python
def quantum_data_encoding(classical_data, encoding_method='amplitude'):
    """Encode classical data into quantum states"""
    
    if encoding_method == 'amplitude':
        # Normalize data
        normalized_data = classical_data / np.linalg.norm(classical_data)
        
        # Create quantum state preparation circuit
        qc = amplitude_encoding_circuit(normalized_data)
        
    elif encoding_method == 'angle':
        # Encode as rotation angles
        qc = QuantumCircuit(len(classical_data))
        for i, value in enumerate(classical_data):
            qc.ry(value, i)
    
    return qc

def amplitude_encoding_circuit(data):
    """Create amplitude encoding circuit"""
    n_qubits = int(np.log2(len(data)))
    qc = QuantumCircuit(n_qubits)
    
    # Use arbitrary state preparation
    # (Implementation depends on specific algorithm)
    return qc
```

### Result Post-Processing
Process quantum measurement results classically.

```python
def process_quantum_results(measurement_counts, post_processing_type='expectation'):
    """Process quantum measurement results"""
    
    if post_processing_type == 'expectation':
        # Calculate expectation values
        total_shots = sum(measurement_counts.values())
        expectation = 0
        
        for outcome, count in measurement_counts.items():
            # Convert bit string to numerical value
            value = int(outcome, 2)
            expectation += value * count / total_shots
        
        return expectation
    
    elif post_processing_type == 'probability_distribution':
        # Return normalized probability distribution
        total_shots = sum(measurement_counts.values())
        probabilities = {k: v/total_shots for k, v in measurement_counts.items()}
        
        return probabilities
```

## Optimization Strategies

### Classical Optimizers
Choose appropriate classical optimization algorithms.

```python
from qiskit.algorithms.optimizers import (
    COBYLA,      # Constrained optimization
    SLSQP,       # Sequential least squares
    SPSA,        # Simultaneous perturbation stochastic approximation
    ADAM,        # Adaptive moment estimation
    GradientDescent
)

# Choose optimizer based on problem
def select_optimizer(problem_type, n_parameters):
    """Select appropriate optimizer"""
    
    if problem_type == 'smooth':
        # For smooth, differentiable functions
        return ADAM(maxiter=200, lr=0.1)
    
    elif problem_type == 'noisy':
        # For noisy quantum measurements
        return SPSA(maxiter=100, last_avg=5)
    
    elif problem_type == 'constrained':
        # For constrained optimization
        return COBYLA(maxiter=200)
    
    else:
        return SLSQP(maxiter=100)
```

### Gradient Computation
Compute gradients for optimization.

```python
def parameter_shift_rule(circuit_func, params, shift=np.pi/2):
    """Compute gradients using parameter shift rule"""
    gradients = np.zeros(len(params))
    
    for i in range(len(params)):
        # Shift parameter up
        params_plus = params.copy()
        params_plus[i] += shift
        f_plus = circuit_func(params_plus)
        
        # Shift parameter down
        params_minus = params.copy()
        params_minus[i] -= shift
        f_minus = circuit_func(params_minus)
        
        # Compute gradient
        gradients[i] = (f_plus - f_minus) / (2 * np.sin(shift))
    
    return gradients
```

### Convergence Criteria
Determine when optimization has converged.

```python
def check_convergence(energies, tolerance=1e-6, window=5):
    """Check if optimization has converged"""
    
    if len(energies) < window:
        return False
    
    # Check if energy change is small
    recent_energies = energies[-window:]
    energy_change = abs(recent_energies[-1] - recent_energies[0])
    
    # Check if gradient is small
    # (Would need gradient information)
    
    return energy_change < tolerance
```

## Scalability Considerations

### Problem Decomposition
Break large problems into smaller subproblems.

```python
def divide_and_conquer_quantum(problem, max_qubits=20):
    """Solve large problems by decomposition"""
    
    if problem.size <= max_qubits:
        # Solve directly
        return solve_quantum_subproblem(problem)
    else:
        # Decompose into subproblems
        subproblems = decompose_problem(problem)
        solutions = []
        
        for subproblem in subproblems:
            solution = divide_and_conquer_quantum(subproblem, max_qubits)
            solutions.append(solution)
        
        # Combine solutions
        return combine_solutions(solutions)
```

### Resource Estimation
Estimate quantum and classical resources needed.

```python
def estimate_resources(ansatz, hamiltonian, optimizer):
    """Estimate resources for hybrid algorithm"""
    
    # Quantum resources
    n_qubits = ansatz.num_qubits
    circuit_depth = ansatz.depth()
    n_parameters = ansatz.num_parameters
    
    # Estimate measurements needed
    measurements_per_evaluation = len(hamiltonian.paulis)
    evaluations_needed = estimate_evaluations(optimizer, n_parameters)
    total_measurements = measurements_per_evaluation * evaluations_needed
    
    # Classical resources
    classical_memory = estimate_memory(n_qubits, n_parameters)
    classical_time = estimate_time(evaluations_needed, measurements_per_evaluation)
    
    return {
        'qubits': n_qubits,
        'measurements': total_measurements,
        'classical_memory': classical_memory,
        'estimated_time': classical_time
    }
```

## Error Mitigation in Hybrid Algorithms

### Readout Error Mitigation
Correct measurement errors in hybrid algorithms.

```python
from qiskit.utils.mitigation import CompleteMeasFitter

def mitigated_expectation_value(circuit, observable, backend, shots=8192):
    """Compute mitigated expectation value"""
    
    # Create measurement calibration circuits
    from qiskit.algorithms import meas_map
    meas_calibs, state_labels = meas_map(circuit.num_qubits)
    
    # Execute calibration
    cal_results = execute(meas_calibs, backend, shots=shots)
    
    # Build mitigator
    meas_fitter = CompleteMeasFitter(cal_results, state_labels)
    
    # Execute main circuit
    result = execute(circuit, backend, shots=shots).result()
    
    # Apply mitigation
    mitigated_result = meas_fitter.filter.apply(result)
    
    # Compute expectation value
    expectation = 0
    for outcome, probability in mitigated_result.get_counts(circuit).items():
        value = observable_value(outcome, observable)
        expectation += value * probability
    
    return expectation
```

### Zero-Noise Extrapolation
Extrapolate to zero noise using different noise levels.

```python
def zero_noise_extrapolation(circuit, observable, backend, noise_factors=[1, 2, 3]):
    """Apply zero-noise extrapolation"""
    
    expectations = []
    
    for factor in noise_factors:
        # Scale noise (implementation depends on backend)
        noisy_expectation = execute_with_noise(circuit, observable, backend, factor)
        expectations.append(noisy_expectation)
    
    # Fit and extrapolate
    # expectations = a + b * noise_factor
    # zero_noise = a
    
    coefficients = np.polyfit(noise_factors, expectations, 1)
    zero_noise_value = coefficients[1]  # Constant term
    
    return zero_noise_value
```

## Best Practices

### Algorithm Selection
- **Match algorithm to problem**: Choose appropriate hybrid algorithm
- **Consider hardware constraints**: Design for available quantum resources
- **Balance quantum-classical**: Optimize the quantum-classical split

### Implementation Tips
- **Modular design**: Separate quantum and classical components
- **Error handling**: Implement robust error handling
- **Logging and monitoring**: Track algorithm progress
- **Testing**: Thoroughly test hybrid algorithms

### Performance Optimization
- **Minimize quantum evaluations**: Reduce circuit executions
- **Efficient classical optimization**: Choose fast optimizers
- **Parallel execution**: Run independent evaluations in parallel
- **Caching**: Cache expensive computations

## Exercises

1. **VQE implementation**: Implement VQE for a simple Hamiltonian
2. **QAOA application**: Apply QAOA to a combinatorial optimization problem
3. **Hybrid optimization**: Compare different classical optimizers
4. **Error mitigation**: Implement error mitigation in a hybrid algorithm
5. **Scalability analysis**: Analyze scalability of a hybrid algorithm

## Advanced Topics

### Quantum Machine Learning
- **Quantum neural networks**: Hybrid quantum-classical neural networks
- **Quantum kernels**: Quantum-enhanced kernel methods
- **Quantum generative models**: Hybrid generative modeling

### Adaptive Algorithms
- **Dynamic circuits**: Adapt quantum circuits based on classical feedback
- **Measurement-based adaptation**: Use measurement results to modify circuits
- **Feedback loops**: Closed-loop quantum-classical algorithms

### Distributed Hybrid Computing
- **Multi-quantum-processor algorithms**: Use multiple quantum devices
- **Classical distributed computing**: Distribute classical computations
- **Communication overhead**: Minimize quantum-classical communication

## Further Reading
- "A Variational Quantum Eigensolver" - Peruzzo et al.
- "A Quantum Approximate Optimization Algorithm" - Farhi et al.
- PennyLane documentation: https://pennylane.ai/
- Qiskit Nature documentation