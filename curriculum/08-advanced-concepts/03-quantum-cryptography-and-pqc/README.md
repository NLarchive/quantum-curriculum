# Chapter 8.3: Quantum Cryptography and Post-Quantum Cryptography (PQC)

## 1. The Two Sides of Quantum: Breaking and Making Codes

Quantum computing presents a dual-edged sword to the field of cryptography. On one hand, it threatens to break much of the public-key cryptography that secures our digital world. On the other, it offers new, physically secure methods for communication. This creates two distinct but related fields:

1.  **Post-Quantum Cryptography (PQC):** The development of new *classical* cryptographic algorithms that are resistant to attacks from both classical and quantum computers. This is about making our current systems "quantum-safe."

2.  **Quantum Cryptography:** The use of quantum mechanical principles, such as entanglement and the no-cloning theorem, to achieve new cryptographic functionalities. The most prominent example is Quantum Key Distribution (QKD).

A quantum architect must understand both domains to design secure systems for a future where quantum computers are a reality.

---

## 2. The Threat: How Shor's Algorithm Breaks RSA

The foundation of modern e-commerce, secure communication (TLS/SSL), and digital signatures rests on public-key cryptosystems like RSA. The security of RSA relies on the classical difficulty of factoring large integers.

-   **RSA Encryption (Simplified):**
    1.  A recipient generates two large prime numbers, *p* and *q*, and multiplies them to get a public key, *N = pq*.
    2.  A sender uses *N* to encrypt a message.
    3.  The recipient uses their knowledge of the secret factors, *p* and *q*, to decrypt the message.
    4.  An eavesdropper who only knows *N* must factor it to find *p* and *q*, a task that is computationally infeasible for classical computers when *N* is large enough (e.g., 2048 bits).

**Shor's algorithm**, a quantum algorithm, can find the prime factors of a large number *N* in polynomial time, whereas the best known classical algorithms require exponential time.

-   **Impact:** A sufficiently large, fault-tolerant quantum computer running Shor's algorithm could break RSA encryption, rendering most of our current secure communication channels vulnerable. This extends to other public-key systems based on the discrete logarithm problem, such as Diffie-Hellman key exchange and Elliptic Curve Cryptography (ECC).

This impending threat has motivated a worldwide effort, led by institutions like the U.S. National Institute of Standards and Technology (NIST), to standardize a new generation of public-key algorithms.

---

## 3. The Solution: Post-Quantum Cryptography (PQC)

PQC algorithms are **classical algorithms** designed to run on **classical computers** but are believed to be secure against attacks from **both classical and quantum computers**. They are not "quantum algorithms." The goal is to find a "drop-in" replacement for systems like RSA and ECC.

NIST has been running a multi-year competition to select and standardize PQC algorithms. The main categories of mathematical problems underlying these new algorithms are:

### a) Lattice-Based Cryptography

-   **Underlying Problem:** Problems like the "Shortest Vector Problem" (SVP) on high-dimensional lattices. Finding the shortest non-zero vector in a lattice is believed to be hard for both classical and quantum computers.
-   **Advantages:** Strong security proofs and high efficiency. This category is a front-runner in the NIST competition.
-   **Example Algorithms:** CRYSTALS-Kyber (for key exchange) and CRYSTALS-Dilithium (for digital signatures).

### b) Code-Based Cryptography

-   **Underlying Problem:** Based on the difficulty of decoding a general linear error-correcting code.
-   **Advantages:** One of the oldest and most well-studied PQC approaches, with high confidence in its security.
-   **Disadvantages:** Often results in very large key sizes compared to other methods.
-   **Example Algorithm:** Classic McEliece.

### c) Hash-Based Signatures

-   **Underlying Problem:** Relies solely on the security of cryptographic hash functions (like SHA-256).
-   **Advantages:** The security is very well understood. As long as the hash function is secure, the signature scheme is secure.
-   **Disadvantages:** The signatures can be "stateful" (the private key must be updated after each use, which is complex to manage) or have a limited number of uses. Stateless schemes have larger signature sizes and slower performance.
-   **Example Algorithms:** SPHINCS+ (stateless).

### d) Multivariate Cryptography

-   **Underlying Problem:** Based on the difficulty of solving systems of multivariate polynomial equations over a finite field.
-   **Advantages:** Can produce very short signatures.
-   **Disadvantages:** Several schemes in this category have been broken over the years, reducing confidence.

**The Quantum-Safe Roadmap:**
For a system architect, preparing for the quantum threat involves creating a "crypto-agility" roadmap:
1.  **Inventory:** Identify all uses of public-key cryptography in the system.
2.  **Prioritize:** Assess which systems are most critical and have the longest-lived data. Data encrypted today could be harvested and decrypted in the future by a quantum computer.
3.  **Standardize:** Follow NIST's recommendations and plan to migrate to the new standardized PQC algorithms.
4.  **Implement:** Transition from current algorithms (RSA/ECC) to hybrid schemes (e.g., classical + PQC) and eventually to fully PQC-based systems.

---

## 4. Quantum Cryptography: Quantum Key Distribution (QKD)

While PQC aims to secure classical channels, **Quantum Key Distribution (QKD)** uses quantum mechanics to create a secure channel for distributing a shared secret key. This key can then be used with a classical symmetric encryption algorithm (like AES-256), which is considered quantum-resistant.

-   **Core Principle:** The security of QKD is based on the laws of physics, not on computational difficulty.
    -   **No-Cloning Theorem:** An unknown quantum state cannot be perfectly copied. An eavesdropper ("Eve") cannot intercept a qubit, copy it, and send the original on its way without being detected.
    -   **Measurement Disturbance:** The act of measuring a quantum state generally disturbs it. If Eve tries to measure the qubits being sent, she will introduce detectable errors into the communication.

**The BB84 Protocol (The First QKD Protocol):**
1.  **Alice Sends:** Alice sends a stream of single photons (qubits) to Bob. For each photon, she randomly chooses one of two bases (e.g., rectilinear `+` or diagonal `x`) and one of two states within that basis (0 or 1).
2.  **Bob Measures:** For each incoming photon, Bob randomly chooses one of the two bases (`+` or `x`) to measure it in.
3.  **Basis Reconciliation (Public Discussion):** Alice and Bob communicate over a classical public channel. They announce which basis they used for each photon, but not the state they sent or measured. They discard all measurements where they used different bases.
4.  **Key Sifting:** The remaining bits, where they used the same basis, form their initial shared secret key.
5.  **Error Checking:** They sacrifice a small portion of their key bits and compare them over the public channel. If the error rate is above a certain threshold, they assume an eavesdropper was present and abort the protocol.
6.  **Privacy Amplification:** They use classical techniques to distill a shorter, highly secure key from the remaining bits.

**Advantages of QKD:**
-   **Forward Secrecy:** The key is secure based on physics. Even future advances in mathematics or computing (including quantum computing) cannot break a key that was securely distributed.

**Disadvantages and Challenges:**
-   **Specialized Hardware:** QKD requires dedicated fiber optic or free-space laser links and single-photon detectors. It cannot simply run over the existing internet.
-   **Distance Limitations:** Photon loss and noise in fiber optic cables limit the maximum distance for QKD (typically ~100-200 km). "Quantum repeaters" are needed for longer distances, but they are still an active area of research.
-   **Denial-of-Service:** An eavesdropper can always be disruptive. By measuring all the photons, they can prevent Alice and Bob from establishing a key, even if they can't learn the key itself.

**Architectural Role:**
QKD is not a replacement for PQC. It is a high-security solution for a specific problem: point-to-point key distribution. It is best suited for applications requiring long-term, provable security, such as securing critical infrastructure, government communications, or financial data centers. A complete quantum-safe architecture may use PQC for general-purpose digital signatures and key exchange, and QKD for securing the most sensitive communication links.

---

## Key Takeaways
- Quantum computers threaten current public-key systems via Shor's algorithm, necessitating the adoption of PQC standards.
- Lattice-based schemes (Kyber, Dilithium) are leading PQC candidates, but organizations should evaluate multiple families for risk diversification.
- Quantum Key Distribution delivers information-theoretic security but requires specialized hardware and careful deployment planning.
- A quantum-safe roadmap blends PQC migration, selective QKD deployment, and robust governance, rather than relying on a single technology.

## Practice Exercises
1.  **Crypto Inventory:** Create a template for cataloging all public-key dependencies in an enterprise system. Include classification (TLS, code signing), algorithm used, key length, and data sensitivity.
2.  **PQC Readiness Plan:** Draft a migration plan that transitions an API service from RSA-2048 to a hybrid (RSA + Kyber) scheme. Outline testing phases, compatibility checks, and rollback strategies.
3.  **QKD Feasibility Study:** Evaluate the practicality of deploying QKD between two data centers 120 km apart. Consider fiber loss, required infrastructure, and integration with existing key management systems.
4.  **Executive Brief:** Write a two-page briefing that explains the difference between PQC and QKD, the timelines for adoption, and recommended immediate actions for a CISO.
