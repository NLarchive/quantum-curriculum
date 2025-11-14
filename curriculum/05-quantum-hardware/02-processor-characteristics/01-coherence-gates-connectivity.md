# 5.2 Processor Characteristics

## Overview
Quantum processors are characterized by various metrics that determine their computational power, reliability, and suitability for different applications. Understanding these characteristics is essential for assessing quantum hardware progress and designing quantum algorithms.

## Basic Qubit Metrics

### Coherence Times

#### T1 (Energy Relaxation Time)
Time for qubit to decay from |1⟩ to |0⟩ state.

**Measurement:**
- **Pulse sequences**: Apply π pulse, wait, measure population
- **Fitting**: Exponential decay fit to extract T1
- **Typical values**: 10-100 μs for superconducting qubits

#### T2 (Dephasing Time)
Time for off-diagonal elements of density matrix to decay.

**Types:**
- **T2* (Ramsey dephasing)**: Includes low-frequency noise
- **T2 (Hahn echo)**: Removes low-frequency noise with refocusing pulse
- **Typical values**: 5-50 μs for superconducting qubits

#### Measurement Example
```python
def measure_coherence_times(qubit_index):
    """Measure T1 and T2 for a qubit"""
    # T1 measurement
    t1_delays = np.linspace(0, 200e-6, 50)  # 0 to 200 μs
    t1_populations = []
    
    for delay in t1_delays:
        # Apply π pulse, wait, measure
        population = measure_population_after_delay(delay)
        t1_populations.append(population)
    
    # Fit exponential decay
    t1 = fit_exponential_decay(t1_delays, t1_populations)
    
    # T2 measurement (Hahn echo)
    t2_delays = np.linspace(0, 100e-6, 50)
    t2_contrasts = []
    
    for delay in t2_delays:
        # Ramsey sequence with π pulse in middle
        contrast = measure_ramsey_contrast(delay)
        t2_contrasts.append(contrast)
    
    t2 = fit_exponential_decay(t2_delays, t2_contrasts)
    
    return t1, t2
```

### Gate Fidelities

#### Single-Qubit Gate Fidelity
Measure how well a gate implements the desired unitary.

**Randomized Benchmarking:**
- **Protocol**: Apply random sequences of Clifford gates
- **Analysis**: Fit decay of fidelity with sequence length
- **Result**: Average gate fidelity

#### Two-Qubit Gate Fidelity
Measure entanglement fidelity or process fidelity.

**Cross-Resonance Benchmarking:**
- **Protocol**: Use cross-resonance interaction for CNOT
- **Analysis**: Measure leakage and coherence
- **Typical values**: 99.0-99.9% for superconducting qubits

### Qubit Connectivity

#### Linear Connectivity
Qubits arranged in a 1D chain.

**Advantages:**
- Simple routing
- Good for 1D algorithms

**Disadvantages:**
- Poor for 2D algorithms
- Requires SWAP gates for distant qubits

#### Heavy-Hex Connectivity
Qubits arranged in a hexagonal lattice with additional connections.

**Advantages:**
- Better for 2D algorithms
- Reduced SWAP overhead

#### All-to-All Connectivity
Every qubit can interact with every other qubit.

**Advantages:**
- No routing needed
- Optimal for arbitrary algorithms

**Disadvantages:**
- Physically challenging to implement

## Advanced Characterization

### Crosstalk Analysis

#### Qubit-Qubit Crosstalk
Unintended interactions between qubits.

**Measurement:**
- **Idle crosstalk**: Measure relaxation when neighboring qubits are operated
- **Active crosstalk**: Measure gate errors when neighbors are active

#### Control Crosstalk
Control signals affecting unintended qubits.

**Mitigation:**
- **Calibration**: Careful pulse calibration
- **Pulse shaping**: Optimized control pulses
- **Error correction**: Software mitigation

### Leakage and Higher Energy States

#### Leakage Errors
Qubit population in non-computational states.

**Measurement:**
- **State tomography**: Full quantum state reconstruction
- **Leakage detection**: Measure population in |2⟩ state

#### Mitigation
- **Post-selection**: Discard leaked states
- **Error correction**: Include leakage in error correction codes
- **Pulse optimization**: Minimize leakage during gates

### SPAM Errors

#### State Preparation Errors
Imperfect initialization of qubit states.

**Measurement:**
- **Preparation fidelity**: Measure |⟨ψ|ρ|ψ⟩| for target |ψ⟩
- **Process tomography**: Full characterization of preparation

#### Measurement Errors
Imperfect readout of qubit states.

**Measurement:**
- **Readout fidelity**: Accuracy of |0⟩ vs |1⟩ discrimination
- **Confusion matrix**: Full readout characterization

## Benchmarking Protocols

### Randomized Benchmarking

#### Single-Qubit RB
```python
def randomized_benchmarking(n_sequences, max_length):
    """Perform randomized benchmarking"""
    fidelities = []
    
    for length in range(1, max_length + 1):
        sequence_fidelities = []
        
        for _ in range(n_sequences):
            # Generate random Clifford sequence
            clifford_sequence = generate_random_cliffords(length)
            
            # Add inverse to return to identity
            inverse_clifford = get_inverse(clifford_sequence)
            
            # Execute sequence + inverse
            final_state = execute_sequence(clifford_sequence + [inverse_clifford])
            
            # Measure fidelity with |0⟩ state
            fidelity = measure_fidelity(final_state, |0⟩)
            sequence_fidelities.append(fidelity)
        
        avg_fidelity = np.mean(sequence_fidelities)
        fidelities.append(avg_fidelity)
    
    # Fit exponential decay: F = A * p^m + B
    # Extract average gate fidelity from p
    return fidelities
```

#### Interleaved RB
Compare fidelity with and without interleaved gate to characterize specific gates.

### Process Tomography

#### Quantum Process Tomography
Fully characterize a quantum operation.

**Protocol:**
1. Prepare input states (tomography basis)
2. Apply process
3. Measure output states
4. Reconstruct process matrix

**Requirements:**
- **State preparation**: High-fidelity input states
- **Measurement**: Full state tomography capability
- **Overhead**: Exponential in qubit number

### Benchmarking Applications

#### Algorithm Performance
- **Circuit fidelity**: How well hardware implements quantum circuits
- **Error rates**: Per-gate and per-qubit error rates
- **Scalability**: Performance vs system size

#### Hardware Comparison
- **Figure of merit**: Two-qubit gate fidelity × connectivity
- **Quantum volume**: Measure of quantum computational power
- **Application-specific**: Performance on specific algorithms

## Quantum Volume

### Definition
Quantum volume V_Q is a hardware-agnostic metric that accounts for:
- Number of qubits
- Gate fidelity
- Connectivity
- Coherence time

**Calculation:**
V_Q = 2^min(n, d, t)

Where:
- n: number of qubits
- d: circuit depth before fidelity drops below 2/3
- t: number of two-qubit gates per layer

### Measurement Protocol
1. **Random circuits**: Generate random quantum circuits
2. **Heavy output generation**: Find bit strings with high probability
3. **Verification**: Check if hardware can reproduce these outputs
4. **Fidelity threshold**: Find maximum circuit size with >2/3 fidelity

### Current Records
- **IBM**: Quantum volume 128 (127-qubit system)
- **Rigetti**: Quantum volume 32
- **IonQ**: Quantum volume 4 (but higher fidelity)

## Error Sources and Mitigation

### Decoherence Mechanisms

#### Thermal Relaxation
- **Cause**: Interaction with thermal bath
- **Temperature dependence**: T₁ ∝ 1/T
- **Mitigation**: Lower temperatures, better isolation

#### Dephasing
- **Cause**: Magnetic field fluctuations, charge noise
- **Measurement**: T₂ vs T₁ ratio
- **Mitigation**: Echo sequences, dynamical decoupling

#### Control Errors
- **Cause**: Imperfect pulse shapes, calibration drift
- **Measurement**: Process tomography
- **Mitigation**: Pulse optimization, real-time calibration

### Error Mitigation Techniques

#### Dynamical Decoupling
```python
def dynamical_decoupling(wait_time, pulse_spacing):
    """Apply dynamical decoupling sequence"""
    # Apply π pulses during idle time
    n_pulses = int(wait_time / pulse_spacing)
    
    for _ in range(n_pulses):
        apply_pi_pulse()
        wait(pulse_spacing)
```

#### Error Correction
- **Surface code**: Most promising for near-term implementation
- **Overhead**: Requires ~1000 physical qubits for 1 logical qubit
- **Threshold**: Error rates below ~1% enable correction

#### Calibration and Control
- **Real-time calibration**: Continuous parameter adjustment
- **Pulse shaping**: Optimized control waveforms
- **Feedback control**: Measurement-based corrections

## Performance Metrics Summary

### Key Metrics
- **T1/T2 coherence times**
- **Single-qubit gate fidelity**
- **Two-qubit gate fidelity**
- **Readout fidelity**
- **Crosstalk levels**
- **Leakage rates**

### Application-Specific Metrics
- **Algorithm fidelity**: Performance on specific quantum algorithms
- **Entangling rate**: Speed of creating entanglement
- **Calibration stability**: How long calibrations remain valid

## Exercises

1. **Coherence measurement**: Design a protocol to measure T1 and T2 times
2. **Randomized benchmarking**: Implement single-qubit randomized benchmarking
3. **Process tomography**: Design a process tomography experiment for a single-qubit gate
4. **Quantum volume**: Calculate quantum volume for a given processor specification
5. **Error analysis**: Analyze dominant error sources for a specific qubit modality

## Advanced Topics

### Device Characterization
- **Hamiltonian tomography**: Reconstruct system Hamiltonian
- **Noise spectroscopy**: Characterize noise power spectrum
- **Crosstalk tomography**: Full characterization of qubit-qubit interactions

### Performance Prediction
- **Microscopic modeling**: Predict performance from device parameters
- **Error extrapolation**: Estimate performance at different error rates
- **Scalability projections**: Predict large-scale system performance

### Standardization
- **Benchmarks**: Standardized benchmarking protocols
- **Metrics**: Agreed-upon performance metrics
- **Reporting**: Consistent reporting of device characteristics

## Further Reading
- "Quantum Benchmarking" - Proctor et al.
- "Randomized Benchmarking of Quantum Gates" - Knill et al.
- "Quantum Volume" - Cross et al.