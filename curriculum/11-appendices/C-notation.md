# Appendix C: Notation and Conventions

Dirac Notation:
- |ψ⟩: state vector (ket)
- ⟨ψ|: dual vector (bra)
- ⟨ψ|φ⟩: inner product (scalar)
- |ψ⟩⟨φ|: outer product (operator)

Basis States:
- Z-basis (computational): |0⟩, |1⟩
- X-basis: |+⟩ = (|0⟩ + |1⟩)/√2, |-⟩ = (|0⟩ - |1⟩)/√2
- Y-basis: |+ᵢ⟩ = (|0⟩ + i|1⟩)/√2, |-ᵢ⟩ = (|0⟩ - i|1⟩)/√2

Multi-qubit:
- |ψ₀⟩ ⊗ |ψ₁⟩: tensor product (separable state)
- |00⟩, |01⟩, |10⟩, |11⟩: computational basis for 2 qubits

Operators:
- Pauli X, Y, Z; identity I
- H (Hadamard), S, T (phase gates)
- Rx(θ), Ry(θ), Rz(θ) (rotations)
- CNOT, CZ, SWAP (multi-qubit)

Measurement:
- ⟨O⟩ = ⟨ψ|O|ψ⟩: expectation value
- Var(O) = ⟨O²⟩ - ⟨O⟩²: variance
