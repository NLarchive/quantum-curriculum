# 7.2 Qiskit Runtime

## Overview
Qiskit Runtime is IBM's quantum computing service that provides optimized execution of quantum programs on IBM Quantum hardware. It offers improved performance, error mitigation, and a simplified programming model compared to traditional quantum job submission.

## Runtime Concepts

### Runtime Programs
Pre-built programs that encapsulate quantum algorithms and classical processing.

**Types:**
- **Sampler**: Executes quantum circuits and returns measurement results
- **Estimator**: Computes expectation values of observables
- **Custom programs**: User-defined runtime programs

### Execution Model
Runtime shifts computation to the cloud, reducing latency and improving performance.

**Benefits:**
- **Reduced latency**: Less data transfer between client and quantum hardware
- **Error mitigation**: Built-in error mitigation techniques
- **Optimization**: Hardware-specific optimizations
- **Resource management**: Efficient use of quantum resources

## Sampler Primitive

### Basic Usage
```python
from qiskit.providers.ibmq.runtime import QiskitRuntimeService
from qiskit import QuantumCircuit

# Initialize service
service = QiskitRuntimeService()

# Create quantum circuit
qc = QuantumCircuit(2)
qc.h(0)
qc.cx(0, 1)
qc.measure_all()

# Submit to sampler
job = service.run(
    program_id='sampler',
    inputs={
        'circuits': [qc],
        'shots': 1024
    },
    options={
        'backend': 'ibmq_manila'
    }
)

# Get results
result = job.result()
print(result.quasi_dists[0])
```

### Advanced Sampler Features

#### Multiple Circuits
```python
# Prepare multiple circuits
circuits = []
for angle in [0, np.pi/4, np.pi/2, np.pi]:
    qc = QuantumCircuit(1)
    qc.ry(angle, 0)
    qc.measure_all()
    circuits.append(qc)

# Submit batch
job = service.run(
    program_id='sampler',
    inputs={
        'circuits': circuits,
        'shots': 512
    }
)

# Process results
results = job.result()
for i, quasi_dist in enumerate(results.quasi_dists):
    print(f"Circuit {i}: {quasi_dist}")
```

#### Parameterized Circuits
```python
from qiskit.circuit import Parameter

# Create parameterized circuit
theta = Parameter('theta')
qc = QuantumCircuit(1)
qc.ry(theta, 0)
qc.measure_all()

# Submit with parameter values
parameter_values = [0, np.pi/4, np.pi/2, np.pi]
job = service.run(
    program_id='sampler',
    inputs={
        'circuits': [qc],
        'parameter_values': parameter_values,
        'shots': 1024
    }
)
```

## Estimator Primitive

### Expectation Value Computation
```python
from qiskit.quantum_info import SparsePauliOp

# Define Hamiltonian
hamiltonian = SparsePauliOp.from_list([
    ("ZZ", 1.0),
    ("XX", 0.5),
    ("YY", 0.5)
])

# Create ansatz circuit
qc = QuantumCircuit(2)
qc.ry(0.1, 0)  # Parameterized
qc.ry(0.2, 1)  # Parameterized
qc.cx(0, 1)

# Submit to estimator
job = service.run(
    program_id='estimator',
    inputs={
        'circuits': [qc],
        'observables': [hamiltonian],
        'parameter_values': [[0.1, 0.2]]
    }
)

# Get expectation value
result = job.result()
print(f"Expectation value: {result.values[0]}")
```

### Multiple Observables
```python
# Define multiple observables
observables = [
    SparsePauliOp.from_list([("ZZ", 1.0)]),
    SparsePauliOp.from_list([("XX", 1.0)]),
    SparsePauliOp.from_list([("YY", 1.0)])
]

# Submit batch
job = service.run(
    program_id='estimator',
    inputs={
        'circuits': [qc] * len(observables),
        'observables': observables,
        'parameter_values': [[0.1, 0.2]] * len(observables)
    }
)

# Process results
results = job.result()
for i, value in enumerate(results.values):
    print(f"Observable {i}: {value}")
```

## Error Mitigation

### Built-in Mitigation
Runtime automatically applies error mitigation techniques.

**Techniques:**
- **Readout error mitigation**: Corrects measurement errors
- **Zero-noise extrapolation**: Extrapolates to zero noise
- **Probabilistic error cancellation**: Cancels coherent errors

### Mitigation Options
```python
# Configure error mitigation
job = service.run(
    program_id='sampler',
    inputs={
        'circuits': [qc],
        'shots': 1024
    },
    options={
        'backend': 'ibmq_manila',
        'mitigation': {
            'readout': True,
            'zne': True,
            'pec': False
        }
    }
)
```

### Custom Mitigation
```python
# Use custom error mitigation
from qiskit.utils.mitigation import CompleteMeasFitter

# Build custom mitigator
# (This would typically be done with calibration data)

# Apply custom mitigation
mitigated_result = custom_mitigator.apply(result)
```

## Runtime Programs

### Creating Custom Programs
```python
from qiskit.providers.ibmq.runtime import UserMessenger

def custom_algorithm(backend, user_messenger: UserMessenger):
    """Custom runtime program"""
    
    # Send progress update
    user_messenger.publish({"progress": "Starting algorithm"})
    
    # Algorithm implementation
    qc = QuantumCircuit(2)
    qc.h(0)
    qc.cx(0, 1)
    qc.measure_all()
    
    # Execute on backend
    job = backend.run(qc, shots=1024)
    result = job.result()
    
    # Send final result
    user_messenger.publish({"progress": "Complete", "result": result})
    
    return result

# Upload program
program_id = service.upload_program(
    data=custom_algorithm,
    metadata={
        "name": "custom_algorithm",
        "description": "A custom quantum algorithm",
        "max_execution_time": 300
    }
)
```

### Program Metadata
```python
# Define program specifications
program_metadata = {
    "name": "vqe_algorithm",
    "description": "Variational Quantum Eigensolver",
    "version": "1.0",
    "max_execution_time": 3600,  # 1 hour
    "parameters": {
        "ansatz": {"type": "QuantumCircuit", "description": "VQE ansatz"},
        "hamiltonian": {"type": "SparsePauliOp", "description": "Hamiltonian"},
        "optimizer": {"type": "str", "description": "Classical optimizer"}
    },
    "return_values": {
        "ground_state_energy": {"type": "float", "description": "Ground state energy"},
        "optimal_parameters": {"type": "list", "description": "Optimal parameters"}
    }
}
```

## Performance Optimization

### Circuit Optimization
Runtime automatically optimizes circuits for target hardware.

**Optimizations:**
- **Gate decomposition**: Decompose to native gates
- **Routing**: Map to hardware connectivity
- **Optimization level**: Balance optimization vs compilation time

### Resource Management
```python
# Specify resource requirements
job = service.run(
    program_id='sampler',
    inputs={'circuits': circuits},
    options={
        'backend': 'ibmq_manila',
        'optimization_level': 3,  # Maximum optimization
        'resilience_level': 2     # Error mitigation level
    }
)
```

### Batch Processing
```python
# Process multiple jobs efficiently
jobs = []
for circuit_batch in circuit_batches:
    job = service.run(
        program_id='sampler',
        inputs={'circuits': circuit_batch}
    )
    jobs.append(job)

# Wait for all jobs to complete
results = [job.result() for job in jobs]
```

## Monitoring and Debugging

### Job Monitoring
```python
# Check job status
print(f"Job status: {job.status()}")

# Get job information
job_info = job.job_info()
print(f"Creation time: {job_info.creation_time}")
print(f"Execution time: {job_info.execution_time}")

# Cancel job if needed
if job.status() == 'RUNNING':
    job.cancel()
```

### Result Analysis
```python
# Detailed result analysis
result = job.result()

# For sampler
quasi_dist = result.quasi_dists[0]
print(f"Most probable outcome: {quasi_dist.most_probable()}")

# For estimator
values = result.values
metadata = result.metadata

# Check for errors
if hasattr(result, 'error'):
    print(f"Error: {result.error}")
```

### Logging and Progress
```python
# Enable logging
import logging
logging.basicConfig(level=logging.INFO)

# Monitor progress for long-running jobs
def monitor_job(job):
    import time
    
    while not job.done():
        status = job.status()
        print(f"Job status: {status}")
        time.sleep(10)
    
    return job.result()

result = monitor_job(job)
```

## Integration with Classical Computing

### Hybrid Algorithms
```python
def vqe_runtime(ansatz, hamiltonian, optimizer_config):
    """VQE implemented with runtime"""
    
    def vqe_program(backend, user_messenger):
        # Classical optimization loop
        params = np.random.random(ansatz.num_parameters)
        
        for iteration in range(optimizer_config['max_iter']):
            # Quantum expectation value computation
            job = backend.run_estimator(
                circuits=[ansatz],
                observables=[hamiltonian],
                parameter_values=[params]
            )
            energy = job.result().values[0]
            
            # Classical optimization step
            params = optimizer.step(energy, params)
            
            # Progress update
            user_messenger.publish({
                "iteration": iteration,
                "energy": energy,
                "parameters": params.tolist()
            })
        
        return {"optimal_energy": energy, "optimal_params": params}
    
    return vqe_program
```

### Classical Post-Processing
```python
# Runtime program with classical processing
def algorithm_with_postprocessing(backend, user_messenger):
    # Quantum computation
    qc = create_quantum_circuit()
    job = backend.run_sampler(circuits=[qc], shots=8192)
    result = job.result()
    
    # Classical post-processing
    processed_data = classical_analysis(result.quasi_dists[0])
    
    # Return processed results
    return {
        "raw_results": result.quasi_dists[0],
        "processed_data": processed_data
    }
```

## Best Practices

### Program Design
- **Modular design**: Break complex programs into smaller functions
- **Error handling**: Implement proper error handling and recovery
- **Resource awareness**: Be mindful of execution time and resource limits
- **Progress reporting**: Use UserMessenger for long-running programs

### Performance Tips
- **Batch operations**: Group similar operations together
- **Parameter management**: Efficiently handle parameterized circuits
- **Caching**: Reuse compiled circuits when possible
- **Optimization**: Choose appropriate optimization levels

### Cost Optimization
- **Shot allocation**: Use optimal number of shots for required precision
- **Circuit optimization**: Minimize circuit depth and gate count
- **Job scheduling**: Schedule jobs during optimal times
- **Resource selection**: Choose appropriate backend for the task

## Exercises

1. **Sampler usage**: Implement a quantum algorithm using the sampler primitive
2. **Estimator application**: Use the estimator for computing expectation values
3. **Custom program**: Create and upload a custom runtime program
4. **Error mitigation**: Compare results with and without error mitigation
5. **Performance optimization**: Optimize a runtime job for better performance

## Advanced Topics

### Runtime Architecture
- **Program lifecycle**: How runtime programs are executed
- **Resource allocation**: How resources are managed in runtime
- **Security model**: Security considerations for runtime programs

### Custom Primitives
- **Building primitives**: Creating custom runtime primitives
- **Integration**: Integrating with existing Qiskit ecosystem
- **Performance**: Optimizing custom primitives for performance

### Enterprise Features
- **Access control**: Managing access to runtime programs
- **Usage tracking**: Monitoring and billing for runtime usage
- **Compliance**: Ensuring compliance with enterprise requirements

## Further Reading
- Qiskit Runtime documentation: https://qiskit.org/documentation/partners/qiskit_runtime/
- IBM Quantum Runtime tutorials
- Runtime program examples and templates