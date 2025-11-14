/**
 * Complexity Classes Content Module
 * Educational content about P, NP, BQP, and other complexity classes
 */

export class ComplexityClassesContent {
    constructor() {
        this.title = "Complexity Classes";
        this.description = "Explore the fundamental complexity classes that categorize computational problems by their inherent difficulty and resource requirements.";
    }

    /**
     * Get overview information
     */
    getOverview() {
        return {
            title: this.title,
            description: this.description,
            objectives: [
                "Understand the definitions of P, NP, and other complexity classes",
                "Learn about the relationships between different complexity classes",
                "Explore the significance of NP-completeness",
                "Discover quantum complexity classes like BQP"
            ],
            keyConcepts: [
                {
                    name: "P (Polynomial Time)",
                    description: "Problems solvable in polynomial time by deterministic algorithms"
                },
                {
                    name: "NP (Nondeterministic Polynomial)",
                    description: "Problems whose solutions can be verified in polynomial time"
                },
                {
                    name: "BQP (Bounded-Error Quantum Polynomial)",
                    description: "Problems efficiently solvable by quantum computers"
                }
            ]
        };
    }

    /**
     * Get detailed information about key complexity classes
     */
    getComplexityClasses() {
        return {
            explanation: "Complexity classes group computational problems by their resource requirements. The most important classes for quantum computing are P, NP, and BQP.",
            classes: [
                {
                    name: "P (Polynomial Time)",
                    abbreviation: "P",
                    description: "The class of decision problems that can be solved by a deterministic algorithm in polynomial time. These are the 'easy' problems that classical computers can solve efficiently.",
                    examples: [
                        "Sorting algorithms (O(n log n))",
                        "Finding shortest paths in graphs",
                        "Matrix multiplication",
                        "Linear programming"
                    ],
                    significance: "P represents the problems we know how to solve efficiently on classical computers."
                },
                {
                    name: "NP (Nondeterministic Polynomial)",
                    abbreviation: "NP",
                    description: "The class of decision problems where a solution can be verified in polynomial time, even if finding the solution might take longer.",
                    examples: [
                        "Traveling Salesman Problem (verifying a tour)",
                        "Boolean Satisfiability (SAT)",
                        "Graph coloring problems",
                        "Knapsack problem"
                    ],
                    significance: "NP contains many important real-world problems. Whether P = NP is one of the most important open questions in computer science."
                },
                {
                    name: "NP-Complete",
                    abbreviation: "NP-C",
                    description: "A subset of NP problems that are as hard as any problem in NP. If you can solve one NP-complete problem efficiently, you can solve all NP problems efficiently.",
                    examples: [
                        "Boolean Satisfiability (SAT) - the first NP-complete problem identified",
                        "Traveling Salesman Problem (TSP)",
                        "Graph isomorphism",
                        "Subset sum problem"
                    ],
                    significance: "NP-complete problems are the hardest problems in NP. Finding an efficient algorithm for any NP-complete problem would prove P = NP."
                },
                {
                    name: "NP-Hard",
                    abbreviation: "NP-H",
                    description: "Problems that are at least as hard as the hardest problems in NP. These can be decision problems or optimization problems.",
                    examples: [
                        "Halting problem",
                        "Optimization versions of NP-complete problems",
                        "Many real-world optimization problems"
                    ],
                    significance: "NP-hard problems may be even harder than NP-complete problems and might not be in NP at all."
                },
                {
                    name: "BQP (Bounded-Error Quantum Polynomial)",
                    abbreviation: "BQP",
                    description: "The class of decision problems solvable by a quantum computer in polynomial time with bounded error probability.",
                    examples: [
                        "Integer factorization (Shor's algorithm)",
                        "Discrete logarithm problem",
                        "Simulating quantum systems",
                        "Quantum search (Grover's algorithm)"
                    ],
                    significance: "BQP contains problems that quantum computers can solve efficiently but classical computers likely cannot. BQP ⊃ P, and possibly BQP ⊃ NP."
                },
                {
                    name: "PSPACE",
                    abbreviation: "PSPACE",
                    description: "Problems solvable using polynomial space (memory), regardless of time complexity.",
                    examples: [
                        "Games like chess and checkers",
                        "Quantified Boolean formulas",
                        "Planning problems"
                    ],
                    significance: "PSPACE contains NP and is contained in EXPTIME. It's believed that PSPACE ≠ NP, but this is also an open question."
                },
                {
                    name: "L (Logarithmic Space)",
                    abbreviation: "L",
                    description: "Problems solvable using only O(log n) space.",
                    examples: [
                        "Graph connectivity",
                        "Palindromes",
                        "Some sorting problems"
                    ],
                    significance: "L is a very restrictive class. It's known that L ⊂ P ⊂ NP ⊂ PSPACE."
                }
            ]
        };
    }

    /**
     * Get information about relationships between complexity classes
     */
    getClassRelationships() {
        return {
            hierarchy: [
                "L ⊂ P ⊂ NP ⊂ PSPACE ⊂ EXPTIME ⊂ NEXPTIME ⊂ ...",
                "BQP is believed to be outside NP but contain P",
                "NP-complete problems are the hardest in NP",
                "All NP-complete problems are polynomially reducible to each other"
            ],
            openQuestions: [
                {
                    question: "Does P equal NP?",
                    significance: "If P = NP, then every problem whose solution can be verified quickly can also be solved quickly.",
                    implications: "Would revolutionize computer science and affect cryptography, optimization, and many fields."
                },
                {
                    question: "Is BQP contained in NP?",
                    significance: "Determines whether quantum computers can solve problems beyond what classical computers can verify.",
                    implications: "Affects our understanding of quantum computational power."
                },
                {
                    question: "Are there problems in NP that are neither in P nor NP-complete?",
                    significance: "Would show that NP has more structure than currently known.",
                    implications: "Could lead to new approaches for solving hard problems."
                }
            ],
            knownResults: [
                "L ⊂ P (log space vs polynomial time)",
                "P ⊂ NP (deterministic vs nondeterministic polynomial time)",
                "NP ⊂ PSPACE (nondeterministic polynomial time vs polynomial space)",
                "All NP-complete problems are polynomially equivalent"
            ]
        };
    }

    /**
     * Get quantum-specific complexity insights
     */
    getQuantumConnections() {
        return {
            introduction: "Quantum computing introduces new complexity classes and changes our understanding of computational difficulty.",
            quantumAdvantages: [
                {
                    problem: "Integer Factorization",
                    classicalComplexity: "Subexponential (not known to be in P)",
                    quantumComplexity: "BQP (polynomial time via Shor's algorithm)",
                    significance: "Breaks RSA cryptography"
                },
                {
                    problem: "Discrete Logarithm",
                    classicalComplexity: "Subexponential",
                    quantumComplexity: "BQP (polynomial time)",
                    significance: "Affects elliptic curve cryptography"
                },
                {
                    problem: "Unstructured Search",
                    classicalComplexity: "O(N)",
                    quantumComplexity: "O(√N) via Grover's algorithm",
                    significance: "Quadratic speedup for search problems"
                },
                {
                    problem: "Quantum Simulation",
                    classicalComplexity: "Exponential in system size",
                    quantumComplexity: "Polynomial in system size",
                    significance: "Enables simulation of quantum chemistry and materials"
                }
            ],
            complexityClassRelationships: {
                believedRelationships: [
                    "P ⊂ BQP (quantum computers can do everything classical can)",
                    "BQP ⊄ NP (quantum computers can solve problems classical computers can't verify)",
                    "NP ⊂ BQP (unknown, but possible)"
                ],
                implications: "If NP ⊂ BQP, quantum computers would solve all problems in NP, proving that P ≠ NP unless P = BQP."
            }
        };
    }

    /**
     * Get practice problems for complexity classes
     */
    getPracticeProblems() {
        return [
            {
                title: "Classify the Problem",
                description: "Determine which complexity class contains the following problem: 'Given a graph, does it contain a Hamiltonian cycle?'",
                solution: "This is NP-complete. We can verify a proposed Hamiltonian cycle in polynomial time, but finding one is hard.",
                difficulty: "Medium"
            },
            {
                title: "P vs NP Relationship",
                description: "If someone proves that P = NP, what would be the practical implications?",
                solution: "All NP problems (including many optimization problems) could be solved efficiently. Cryptography based on factoring would be broken. Many currently intractable problems would become solvable.",
                difficulty: "Easy"
            },
            {
                title: "Quantum Advantage Analysis",
                description: "Why does Shor's algorithm show that factoring is in BQP but not known to be in P?",
                solution: "Shor's algorithm uses quantum Fourier transform and interference to factor numbers in polynomial time. No classical polynomial-time algorithm is known, though it hasn't been proven that none exists.",
                difficulty: "Hard"
            },
            {
                title: "Complexity Class Containment",
                description: "Is it known whether NP ⊂ PSPACE? What about P ⊂ NP?",
                solution: "Yes, NP ⊂ PSPACE is known. P ⊂ NP is also known (trivially true since P problems can be solved and verified in polynomial time).",
                difficulty: "Medium"
            },
            {
                title: "NP-Complete Implications",
                description: "If you find a polynomial-time algorithm for any NP-complete problem, what follows?",
                solution: "P = NP would follow, since all NP-complete problems are polynomially reducible to each other, and NP-complete problems are in NP.",
                difficulty: "Medium"
            }
        ];
    }

    /**
     * Get key takeaways
     */
    getKeyTakeaways() {
        return [
            "P contains problems efficiently solvable by classical computers",
            "NP contains problems whose solutions can be efficiently verified",
            "NP-complete problems are the hardest problems in NP",
            "Whether P = NP is the most important open question in computer science",
            "BQP contains problems efficiently solvable by quantum computers",
            "Quantum computers can solve some problems (like factoring) that classical computers likely cannot"
        ];
    }
}