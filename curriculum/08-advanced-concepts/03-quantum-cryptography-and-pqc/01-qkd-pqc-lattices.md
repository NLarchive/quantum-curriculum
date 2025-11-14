# 8.3 Quantum Cryptography and PQC

## Overview
Quantum cryptography leverages quantum mechanical properties to enable secure communication and computation. Post-quantum cryptography (PQC) develops classical cryptographic algorithms resistant to quantum attacks. Together, they form the foundation of quantum-safe security.

## Quantum Key Distribution (QKD)

### BB84 Protocol

#### Protocol Description
BB84 uses quantum states to distribute cryptographic keys securely.

**Steps:**
1. **Preparation**: Alice prepares random bits and bases
2. **Transmission**: Alice sends quantum states to Bob
3. **Measurement**: Bob measures in random bases
4. **Sifting**: Alice and Bob compare bases, keep matching bits
5. **Error correction**: Correct errors in sifted key
6. **Privacy amplification**: Reduce Eve's information

#### Implementation
```python
import numpy as np

class BB84Protocol:
    def __init__(self, key_length=1024):
        self.key_length = key_length
    
    def prepare_states(self):
        """Alice prepares quantum states"""
        # Random bits and bases
        bits = np.random.randint(0, 2, self.key_length)
        bases = np.random.randint(0, 2, self.key_length)  # 0: rectilinear, 1: diagonal
        
        # Prepare quantum states
        states = []
        for bit, basis in zip(bits, bases):
            if basis == 0:  # Rectilinear basis
                state = |0⟩ if bit == 0 else |1⟩
            else:  # Diagonal basis
                state = |+⟩ if bit == 0 else |-⟩
            states.append(state)
        
        return bits, bases, states
    
    def measure_states(self, states):
        """Bob measures quantum states"""
        bob_bits = []
        bob_bases = np.random.randint(0, 2, len(states))
        
        for state, basis in zip(states, bob_bases):
            if basis == 0:  # Rectilinear measurement
                bit = 0 if measure_rectilinear(state) == |0⟩ else 1
            else:  # Diagonal measurement
                bit = 0 if measure_diagonal(state) == |+⟩ else 1
            bob_bits.append(bit)
        
        return bob_bits, bob_bases
    
    def sift_key(self, alice_bits, alice_bases, bob_bits, bob_bases):
        """Sift key by comparing bases"""
        sifted_bits = []
        for i, (a_basis, b_basis) in enumerate(zip(alice_bases, bob_bases)):
            if a_basis == b_basis:
                sifted_bits.append((alice_bits[i], bob_bits[i]))
        
        return sifted_bits
    
    def error_correction(self, sifted_key):
        """Correct errors in sifted key"""
        # Use CASCADE or other error correction protocol
        corrected_key = cascade_error_correction(sifted_key)
        return corrected_key
    
    def privacy_amplification(self, corrected_key, security_parameter):
        """Reduce Eve's information"""
        # Use universal hashing or similar
        final_key = universal_hash(corrected_key, security_parameter)
        return final_key
```

### Security Analysis

#### Information-Theoretic Security
BB84 is secure against any eavesdropping attack allowed by quantum mechanics.

**Key theorems:**
- **No-cloning theorem**: Prevents Eve from copying quantum states
- **Uncertainty principle**: Measuring quantum states disturbs them
- **Devoret-Yao bound**: Limits Eve's information

#### Error Rate Analysis
```python
def estimate_eavesdropping(sifted_key, error_rate):
    """Estimate eavesdropping from error rate"""
    
    # In BB84, error rate gives bound on Eve's information
    if error_rate <= 0.11:  # Threshold for secure key
        # Compute Devoret-Yao bound
        eve_information = mutual_information_bound(error_rate)
        
        # Privacy amplification reduces Eve's information
        key_length = len(sifted_key) * (1 - eve_information - security_margin)
        
        return max(0, key_length)
    else:
        return 0  # Insecure key
```

### Practical Implementations

#### Fiber-Based QKD
- **Distance**: Up to 100-200 km
- **Rate**: 1-10 kbps
- **Technology**: Phase encoding, polarization encoding

#### Satellite QKD
- **Global coverage**: Satellite-based distribution
- **Distance**: Unlimited (space-to-ground)
- **Challenges**: Atmospheric loss, pointing accuracy

## Post-Quantum Cryptography (PQC)

### Lattice-Based Cryptography

#### Learning With Errors (LWE)
LWE is the foundation for many lattice-based cryptosystems.

**Problem:** Given A, b = A·s + e, find s
Where A is a matrix, s is secret, e is small noise.

```python
def lwe_encrypt(message, public_key):
    """Encrypt using LWE"""
    A, b = public_key
    
    # Sample random vector
    r = sample_from_distribution(chi)
    
    # Compute ciphertext
    c1 = A.T @ r
    c2 = b @ r + message * (q//2)  # q is modulus
    
    return (c1, c2)

def lwe_decrypt(ciphertext, secret_key):
    """Decrypt using LWE"""
    c1, c2 = ciphertext
    s = secret_key
    
    # Compute b @ r
    br = c2 - s @ c1
    
    # Round to recover message
    message = round(2 * br / q) % 2
    
    return message
```

#### Ring-LWE
More efficient variant using polynomial rings.

```python
# Using numpy polynomial
from numpy.polynomial import Polynomial

class RingLWE:
    def __init__(self, n, q, sigma):
        self.n = n  # Degree
        self.q = q  # Modulus
        self.sigma = sigma  # Error distribution
    
    def keygen(self):
        """Generate key pair"""
        # Sample secret polynomial
        s_coeffs = np.random.normal(0, self.sigma, self.n)
        s = Polynomial(s_coeffs)
        
        # Sample public polynomial
        a_coeffs = np.random.randint(0, self.q, self.n)
        a = Polynomial(a_coeffs)
        
        # Compute b = a*s + e
        e_coeffs = np.random.normal(0, self.sigma, self.n)
        e = Polynomial(e_coeffs)
        b = (a * s + e) % self.q
        
        return (a, b), s
    
    def encrypt(self, message, public_key):
        """Encrypt message"""
        a, b = public_key
        
        # Sample randomness
        r_coeffs = np.random.normal(0, self.sigma, self.n)
        r = Polynomial(r_coeffs)
        
        # Encrypt
        u = (a * r) % self.q
        v = (b * r + message * (self.q // 2)) % self.q
        
        return u, v
    
    def decrypt(self, ciphertext, secret_key):
        """Decrypt message"""
        u, v = ciphertext
        s = secret_key
        
        # Decrypt
        decrypted = (v - s * u) % self.q
        
        # Round to recover bit
        message = round(2 * decrypted(self.n//2) / self.q) % 2
        
        return message
```

### Hash-Based Signatures

#### XMSS (eXtended Merkle Signature Scheme)
Stateful hash-based signature scheme.

```python
import hashlib

class XMSS:
    def __init__(self, height=10):
        self.height = height  # Tree height
        self.n = 32  # Hash output length
        self.w = 16  # Winternitz parameter
        
        # Generate WOTS+ keys
        self.wots_keys = [self.generate_wots_key() for _ in range(2**height)]
        
        # Build Merkle tree
        self.merkle_tree = self.build_merkle_tree(self.wots_keys)
    
    def sign(self, message, index):
        """Sign message using XMSS"""
        # Sign with WOTS+
        wots_sig = self.wots_sign(message, self.wots_keys[index])
        
        # Authentication path
        auth_path = self.get_authentication_path(index)
        
        return wots_sig, auth_path, index
    
    def verify(self, message, signature):
        """Verify XMSS signature"""
        wots_sig, auth_path, index = signature
        
        # Verify WOTS+ signature
        wots_pk = self.wots_verify(message, wots_sig)
        
        # Verify authentication path
        root = self.verify_auth_path(wots_pk, auth_path, index)
        
        return root == self.merkle_tree[1]  # Root of tree
```

### Multivariate Cryptography

#### Rainbow Signature Scheme
Multivariate public key cryptosystem.

```python
class Rainbow:
    def __init__(self, n=20, v1=5, o1=10, o2=15):
        self.n = n    # Variables
        self.v1 = v1  # First layer size
        self.o1 = o1  # First layer end
        self.o2 = o2  # Second layer end
        
        # Generate random polynomials
        self.F = self.generate_polynomials()
        self.public_key = self.compute_public_key()
    
    def sign(self, message_hash):
        """Sign message hash"""
        # Solve multivariate system
        signature = self.solve_system(message_hash)
        return signature
    
    def verify(self, message_hash, signature):
        """Verify signature"""
        # Evaluate public polynomials
        result = self.evaluate_public_polynomials(signature)
        return result == message_hash
```

### Code-Based Cryptography

#### McEliece Cryptosystem
Code-based public key encryption.

```python
import numpy as np
from scipy.sparse import random as sparse_random

class McEliece:
    def __init__(self, n=1024, k=524, t=50):
        self.n = n  # Code length
        self.k = k  # Code dimension
        self.t = t  # Error correction capability
        
        # Generate Goppa code (simplified)
        self.G = self.generate_goppa_code()
        
        # Generate permutation
        self.P = np.random.permutation(n)
        
        # Generate scrambling matrix
        self.S = self.generate_random_invertible(k)
        
        # Public key: G' = S * G * P
        self.public_key = self.S @ self.G @ self.P
    
    def encrypt(self, message):
        """Encrypt message"""
        # Encode message
        codeword = message @ self.public_key
        
        # Add errors
        error_vector = self.generate_error_vector()
        ciphertext = (codeword + error_vector) % 2
        
        return ciphertext
    
    def decrypt(self, ciphertext):
        """Decrypt ciphertext"""
        # Apply inverse permutation
        c_prime = ciphertext @ self.P.T
        
        # Decode using Goppa code
        message_prime = self.goppa_decode(c_prime)
        
        # Apply inverse scrambling
        message = message_prime @ self.S_inv
        
        return message
```

## Quantum Attacks on Classical Cryptography

### Shor's Algorithm for Factoring

#### Algorithm Overview
Shor's algorithm factors integers in polynomial time on a quantum computer.

**Steps:**
1. **Classical preprocessing**: Check if number is even, prime, etc.
2. **Quantum period finding**: Find period of f(x) = a^x mod N
3. **Classical post-processing**: Use period to find factors

```python
def shor_factoring(N):
    """Shor's factoring algorithm"""
    
    # Classical preprocessing
    if N % 2 == 0:
        return 2, N//2
    
    if is_prime(N):
        return N, 1
    
    # Choose random a
    a = random.randint(2, N-1)
    gcd = math.gcd(a, N)
    if gcd > 1:
        return gcd, N//gcd
    
    # Quantum period finding
    r = quantum_period_finding(a, N)
    
    if r % 2 == 1 or pow(a, r//2, N) == N-1:
        # Try different a
        return shor_factoring(N)
    
    # Compute factors
    factor1 = math.gcd(pow(a, r//2, N) - 1, N)
    factor2 = math.gcd(pow(a, r//2, N) + 1, N)
    
    return factor1, factor2
```

### Grover's Algorithm for Search

#### Database Search
Grover's algorithm searches unsorted databases quadratically faster than classical algorithms.

```python
def grover_search(database, target):
    """Grover's search algorithm"""
    n = len(database).bit_length()
    
    # Initialize uniform superposition
    state = uniform_superposition(n)
    
    # Number of iterations
    iterations = int(np.pi * np.sqrt(len(database)) / 4)
    
    for _ in range(iterations):
        # Apply oracle
        state = oracle(state, target, database)
        
        # Apply diffusion operator
        state = diffusion_operator(state)
    
    # Measure
    measured_index = measure_state(state)
    
    return database[measured_index]
```

## Hybrid Cryptographic Systems

### Quantum-Safe TLS
Transport Layer Security with quantum-resistant algorithms.

**Key exchange:**
- **Current**: ECDHE (vulnerable to Shor's algorithm)
- **Quantum-safe**: Kyber (lattice-based KEM)

**Signatures:**
- **Current**: ECDSA (vulnerable to Shor's algorithm)
- **Quantum-safe**: Dilithium (lattice-based signatures)

### Implementation
```python
# Hybrid TLS 1.3 with quantum-safe algorithms
class QuantumSafeTLS:
    def __init__(self):
        self.kem = KyberKEM()  # Key encapsulation
        self.signature = Dilithium()  # Digital signatures
    
    def key_exchange(self):
        """Perform quantum-safe key exchange"""
        # Client sends capabilities
        client_hello = {
            'supported_kems': ['kyber512', 'kyber768'],
            'supported_signatures': ['dilithium2', 'dilithium3']
        }
        
        # Server responds with chosen algorithms
        server_hello = {
            'chosen_kem': 'kyber768',
            'chosen_signature': 'dilithium3',
            'certificate': self.signature.sign(server_public_key)
        }
        
        # Key exchange using KEM
        ciphertext, shared_secret = self.kem.encapsulate(server_public_key)
        
        return shared_secret
    
    def handshake(self, client_cert, server_cert):
        """Complete TLS handshake"""
        # Verify certificates
        if not self.signature.verify(client_cert):
            raise ValueError("Invalid client certificate")
        
        # Perform key exchange
        master_secret = self.key_exchange()
        
        # Derive session keys
        session_keys = hkdf(master_secret, b"tls13 master secret")
        
        return session_keys
```

## Standardization and Deployment

### NIST PQC Standardization
NIST is standardizing post-quantum cryptographic algorithms.

**Selected algorithms:**
- **KEM**: Kyber, NTRU
- **Signatures**: Dilithium, Falcon
- **Hash-based**: XMSS, LMS

### Implementation Considerations

#### Performance Trade-offs
- **Security level**: Higher security requires larger keys
- **Speed**: PQC algorithms are slower than classical counterparts
- **Bandwidth**: Larger ciphertexts and signatures

#### Migration Strategies
- **Hybrid schemes**: Use both classical and quantum-safe algorithms
- **Gradual transition**: Phase in quantum-safe algorithms over time
- **Backward compatibility**: Maintain compatibility with existing systems

## Future Directions

### Quantum Cryptanalysis
- **Advanced attacks**: Beyond Shor's and Grover's algorithms
- **Quantum side-channel attacks**: Quantum-enhanced side-channel analysis
- **Post-quantum security**: Security against future quantum advances

### Unconditional Security
- **Device-independent QKD**: Security without trusting devices
- **Measurement-device-independent QKD**: Remove detector side-channels
- **Twin-field QKD**: Long-distance quantum key distribution

### Quantum Money and Blockchain
- **Quantum money**: Unforgeable quantum currency
- **Quantum blockchain**: Quantum-resistant distributed ledgers
- **Zero-knowledge proofs**: Quantum-enhanced privacy

## Exercises

1. **BB84 implementation**: Implement the BB84 QKD protocol
2. **LWE encryption**: Implement LWE-based encryption
3. **Hash-based signatures**: Implement XMSS signatures
4. **Shor's algorithm**: Implement Shor's factoring algorithm
5. **Hybrid TLS**: Design a quantum-safe TLS handshake

## Further Reading
- "Quantum Computation and Quantum Information" - Nielsen & Chuang
- "Post-Quantum Cryptography" - Bernstein et al.
- NIST PQC standardization process
- "Quantum Cryptography" - Gisin et al.