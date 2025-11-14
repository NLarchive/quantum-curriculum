# 7.1 Languages SDKs

## Overview
Quantum programming languages and software development kits (SDKs) provide the tools needed to develop quantum algorithms and applications. They abstract away hardware details while providing access to quantum operations. Understanding these tools is essential for quantum software development.

## Qiskit (IBM)

### Overview
Qiskit is IBM's comprehensive open-source quantum computing framework.

**Key Features:**
- **Language**: Python-based
- **Hardware**: Native support for IBM Quantum systems
- **Community**: Large developer community
- **Ecosystem**: Extensive library of algorithms and tools

### Core Components

#### QuantumCircuit Class
```python
from qiskit import QuantumCircuit

# Create a quantum circuit
qc = QuantumCircuit(2, 2)  # 2 qubits, 2 classical bits

# Add gates
qc.h(0)        # Hadamard on qubit 0
qc.cx(0, 1)    # CNOT gate
qc.measure_all()  # Measure all qubits

print(qc.draw())
```

#### Provider and Backend System
```python
from qiskit import IBMQ
from qiskit.providers.ibmq import IBMQProvider

# Load IBM Quantum account
IBMQ.load_account()
provider = IBMQ.get_provider(hub='ibm-q')

# Get available backends
backends = provider.backends()
print([backend.name() for backend in backends])

# Select a backend
backend = provider.get_backend('ibmq_manila')
```

#### Transpilation
```python
from qiskit import transpile

# Transpile circuit for specific backend
transpiled_qc = transpile(qc, backend=backend, optimization_level=3)

# Transpilation options
# optimization_level: 0-3 (higher = more optimization)
# basis_gates: target gate set
# coupling_map: qubit connectivity
```

### Advanced Features

#### Qiskit Runtime
```python
from qiskit.providers.ibmq.runtime import UserMessenger
from qiskit.runtime import QiskitRuntimeService

# Use runtime for better performance
service = QiskitRuntimeService()

# Submit job with runtime program
job = service.run(
    program_id='sampler',
    inputs={'circuits': [qc]},
    options={'backend': 'ibmq_manila'}
)
```

#### Error Mitigation
```python
from qiskit.utils.mitigation import CompleteMeasFitter
from qiskit import execute

# Execute with error mitigation
job = execute(qc, backend, shots=8192)
result = job.result()

# Apply measurement error mitigation
meas_fitter = CompleteMeasFitter(result, state_labels)
mitigated_result = meas_fitter.filter.apply(result)
```

## Cirq (Google)

### Overview
Cirq is Google's quantum programming framework, designed for NISQ algorithms.

**Key Features:**
- **Language**: Python-based
- **Focus**: Near-term quantum algorithms
- **Hardware**: Support for Google and other quantum processors
- **Design**: Explicit circuit construction

### Core Components

#### Circuit Construction
```python
import cirq

# Create qubits
q0, q1 = cirq.LineQubit.range(2)

# Create circuit
circuit = cirq.Circuit(
    cirq.H(q0),
    cirq.CNOT(q0, q1),
    cirq.measure(q0, q1, key='result')
)

print(circuit)
```

#### Gates and Operations
```python
# Custom gates
class SqrtXGate(cirq.Gate):
    def _num_qubits_(self):
        return 1
    
    def _unitary_(self):
        return np.array([[0.5+0.5j, 0.5-0.5j],
                        [0.5-0.5j, 0.5+0.5j]])
    
    def _circuit_diagram_info_(self, args):
        return '√X'

# Use custom gate
sqrt_x = SqrtXGate()
circuit.append(sqrt_x(q0))
```

#### Simulation
```python
# Simulate circuit
simulator = cirq.Simulator()
result = simulator.run(circuit, repetitions=1000)

# Get measurement results
measurements = result.measurements['result']
print(measurements)
```

### Advanced Features

#### Parameterized Circuits
```python
import sympy

# Create parameterized circuit
theta = sympy.Symbol('theta')
circuit = cirq.Circuit(
    cirq.X(q0)**theta,
    cirq.measure(q0, key='m')
)

# Resolve parameters
resolved_circuit = cirq.resolve_parameters(circuit, {theta: 0.5})
```

#### Noise Modeling
```python
# Add noise to simulation
noise_model = cirq.depolarize(p=0.01)  # 1% depolarization
noisy_simulator = cirq.DensityMatrixSimulator(noise=noise_model)

# Run noisy simulation
result = noisy_simulator.run(circuit, repetitions=1000)
```

## PyQuil (Rigetti)

### Overview
PyQuil is Rigetti's quantum programming framework for Forest.

**Key Features:**
- **Language**: Python-based
- **Hardware**: Native support for Rigetti quantum processors
- **Simulation**: Built-in quantum virtual machine (QVM)
- **Hybrid**: Support for hybrid quantum-classical algorithms

### Core Components

#### Program Construction
```python
from pyquil import Program
from pyquil.gates import H, CNOT, MEASURE

# Create program
p = Program()
p += H(0)
p += CNOT(0, 1)
p += MEASURE(0, 0)
p += MEASURE(1, 1)

print(p)
```

#### Quantum Virtual Machine
```python
from pyquil.api import QVMConnection

# Connect to QVM
qvm = QVMConnection()

# Run program
result = qvm.run(p, trials=1000)
print(result)
```

#### Parametric Gates
```python
from pyquil.gates import RX, RY, RZ

# Create parametric program
p = Program()
theta = p.declare('theta', 'REAL', 1)  # Declare parameter

p += RX(theta[0], 0)
p += RY(theta[0], 1)

# Run with specific parameter
result = qvm.run(p, memory_map={'theta': [np.pi/2]})
```

### Advanced Features

#### Compiler and Optimization
```python
from pyquil.compiler import compile

# Compile program for specific backend
compiled_program = compile(p, backend='Aspen-11')

# Apply optimizations
optimized_program = compiled_program.optimize()
```

#### Hybrid Computing
```python
from pyquil.api import ForestConnection

# Create hybrid program
def variational_circuit(params):
    p = Program()
    p += RX(params[0], 0)
    p += RY(params[1], 1)
    p += CNOT(0, 1)
    return p

# Use with classical optimizer
# (Integration with scipy.optimize or similar)
```

## Q# (Microsoft)

### Overview
Q# is Microsoft's quantum programming language.

**Key Features:**
- **Language**: Domain-specific language (DSL)
- **Integration**: Deep integration with .NET ecosystem
- **Focus**: Full-stack quantum programming
- **Tools**: Visual Studio integration

### Core Components

#### Q# Program Structure
```qsharp
namespace Quantum.Bell {
    open Microsoft.Quantum.Intrinsic;
    open Microsoft.Quantum.Canon;
    
    operation BellState() : (Result, Result) {
        use q1 = Qubit();
        use q2 = Qubit();
        
        H(q1);
        CNOT(q1, q2);
        
        let r1 = M(q1);
        let r2 = M(q2);
        
        return (r1, r2);
    }
}
```

#### Operations and Functions
```qsharp
// Define custom operation
operation PrepareSuperposition() : Unit {
    use q = Qubit();
    H(q);
}

// Function (deterministic classical computation)
function Square(x : Int) : Int {
    return x * x;
}
```

#### Control Flow
```qsharp
operation ConditionalOperation(condition : Bool) : Unit {
    if condition {
        // Quantum operations
        use q = Qubit();
        X(q);
    }
}
```

### Advanced Features

#### Functors
```qsharp
// Apply operation controlled
operation ControlledBell() : Unit {
    use control = Qubit();
    use target1 = Qubit();
    use target2 = Qubit();
    
    Controlled BellState([control], (target1, target2));
}
```

#### Adjoint Operations
```qsharp
operation AdjointExample() : Unit {
    use q = Qubit();
    
    // Apply operation then its adjoint
    H(q);
    Adjoint H(q);  // Equivalent to H(q) again
}
```

## Strawberry Fields (Xanadu)

### Overview
Strawberry Fields is specialized for continuous-variable quantum computing.

**Key Features:**
- **Paradigm**: Continuous-variable quantum computing
- **Hardware**: Photonic quantum processors
- **Applications**: Quantum machine learning, simulation
- **Language**: Python-based

### Core Components

#### Program Creation
```python
import strawberryfields as sf

# Create program
prog = sf.Program(2)

with prog.context as q:
    sf.ops.Sgate(0.5) | q[0]    # Squeezing gate
    sf.ops.BSgate(0.5, 0.0) | (q[0], q[1])  # Beam splitter
    sf.ops.MeasureFock() | q    # Fock state measurement
```

#### Engine and Execution
```python
# Create engine
eng = sf.Engine("fock", backend_options={"cutoff_dim": 10})

# Run program
result = eng.run(prog)
print(result.samples)
```

#### Symbolic Parameters
```python
import sympy

# Create parametric program
alpha = sympy.Symbol('alpha')
prog = sf.Program(1)

with prog.context as q:
    sf.ops.Dgate(alpha) | q[0]  # Displacement gate
    sf.ops.MeasureFock() | q[0]

# Execute with specific value
result = eng.run(prog, args={'alpha': 0.5})
```

## Comparison and Selection

### Language Comparison

| SDK | Language | Paradigm | Best For | Learning Curve |
|-----|----------|----------|----------|----------------|
| Qiskit | Python | Gate-based | IBM hardware, algorithms | Low |
| Cirq | Python | Gate-based | NISQ algorithms, research | Low |
| PyQuil | Python | Gate-based | Rigetti hardware, hybrid | Low |
| Q# | Q# | Gate-based | Full-stack development | Medium |
| Strawberry Fields | Python | CV | Photonic computing | Medium |

### Hardware Support

| SDK | IBM | Google | Rigetti | IonQ | Xanadu |
|-----|-----|--------|---------|------|--------|
| Qiskit | ✓ | Limited | Limited | ✓ | ✗ |
| Cirq | Limited | ✓ | Limited | Limited | ✗ |
| PyQuil | Limited | Limited | ✓ | Limited | ✗ |
| Q# | ✓ | Limited | Limited | ✓ | ✗ |
| Strawberry Fields | ✗ | ✗ | ✗ | ✗ | ✓ |

### Ecosystem Features

- **Qiskit**: Largest ecosystem, most algorithms, extensive documentation
- **Cirq**: Strong focus on NISQ algorithms, good for research
- **PyQuil**: Excellent hybrid computing support
- **Q#: Mature language with strong typing
- **Strawberry Fields**: Specialized for continuous-variable applications

## Best Practices

### Development Workflow
1. **Local development**: Use simulators for initial development
2. **Testing**: Thorough testing on classical simulators
3. **Optimization**: Optimize circuits for target hardware
4. **Hardware testing**: Validate on actual quantum hardware

### Code Organization
- **Modular design**: Break complex algorithms into smaller operations
- **Parameter management**: Handle parameterized circuits carefully
- **Error handling**: Implement proper error handling for quantum operations

### Performance Optimization
- **Circuit depth**: Minimize circuit depth for NISQ devices
- **Gate count**: Reduce total number of gates
- **Connectivity**: Respect hardware connectivity constraints
- **Transpilation**: Use appropriate optimization levels

## Exercises

1. **SDK comparison**: Implement the same algorithm in two different SDKs
2. **Circuit optimization**: Optimize a circuit for a specific hardware backend
3. **Hybrid algorithm**: Implement a hybrid quantum-classical algorithm
4. **Error analysis**: Compare simulation results across different backends
5. **Custom gates**: Implement a custom gate in your preferred SDK

## Advanced Topics

### Compiler Design
- **IR design**: Intermediate representations for quantum programs
- **Optimization passes**: Circuit optimization techniques
- **Hardware-specific compilation**: Target-specific code generation

### Language Extensions
- **Type systems**: Advanced type systems for quantum programs
- **Functional programming**: Functional approaches to quantum programming
- **Domain-specific languages**: Specialized languages for quantum applications

### Integration Frameworks
- **Classical integration**: Seamless classical-quantum integration
- **Distributed computing**: Quantum programs in distributed systems
- **Cloud integration**: Quantum computing in cloud architectures

## Further Reading
- Qiskit documentation: https://qiskit.org/
- Cirq documentation: https://quantumai.google/cirq
- PyQuil documentation: https://pyquil-docs.rigetti.com/
- Q# documentation: https://docs.microsoft.com/en-us/azure/quantum/
- Strawberry Fields: https://strawberryfields.ai/