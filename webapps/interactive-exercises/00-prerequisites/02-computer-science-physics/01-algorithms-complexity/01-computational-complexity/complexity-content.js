/**
 * Computational Complexity Content Manager
 * Defines and manages learning content for Big-O notation and complexity analysis
 */

export class ComputationalComplexityContent {
    constructor() {
        this.learningObjectives = [
            "Understand Big-O, Big-Ω, and Big-Θ notation",
            "Analyze time and space complexity of algorithms",
            "Compare algorithm efficiency using asymptotic analysis",
            "Recognize common complexity classes (constant, logarithmic, linear, polynomial, exponential)",
            "Apply complexity analysis to real-world algorithm examples"
        ];

        this.keyConcepts = {
            bigO: {
                title: "Big-O Notation (O)",
                description: "Upper bound on algorithm growth rate - worst-case scenario",
                examples: ["O(1) - constant time", "O(log n) - logarithmic", "O(n) - linear", "O(n²) - quadratic"],
                importance: "Tells us the maximum time/space an algorithm will take"
            },
            bigOmega: {
                title: "Big-Ω Notation (Ω)",
                description: "Lower bound on algorithm growth rate - best-case scenario",
                examples: ["Ω(1) - at least constant time", "Ω(n) - at least linear time"],
                importance: "Guarantees minimum performance"
            },
            bigTheta: {
                title: "Big-Θ Notation (Θ)",
                description: "Tight bound - both upper and lower bound are the same",
                examples: ["Θ(n) - exactly linear time", "Θ(n²) - exactly quadratic time"],
                importance: "Most precise complexity measure"
            }
        };

        this.complexityClasses = {
            constant: {
                notation: "O(1)",
                description: "Algorithm takes the same time regardless of input size",
                examples: ["Array access by index", "Simple arithmetic operations"],
                quantumRelevance: "Quantum gates operate in constant time"
            },
            logarithmic: {
                notation: "O(log n)",
                description: "Algorithm time grows logarithmically with input size",
                examples: ["Binary search", "Balanced binary tree operations"],
                quantumRelevance: "Grover's algorithm achieves O(√n) for search"
            },
            linear: {
                notation: "O(n)",
                description: "Algorithm time grows linearly with input size",
                examples: ["Linear search", "Simple iteration through array"],
                quantumRelevance: "Some quantum algorithms maintain linear scaling"
            },
            quadratic: {
                notation: "O(n²)",
                description: "Algorithm time grows quadratically",
                examples: ["Bubble sort", "Nested loops over input"],
                quantumRelevance: "Classical sorting algorithms are O(n²), quantum can be faster"
            },
            exponential: {
                notation: "O(2^n)",
                description: "Algorithm time doubles with each additional input element",
                examples: ["Brute force subset generation", "Traveling salesman naive approach"],
                quantumRelevance: "Shor's algorithm factors numbers in polynomial time vs exponential classical"
            }
        };

        this.quantumConnections = [
            "Complexity theory helps explain why quantum computers can solve certain problems faster",
            "BQP (Bounded-error Quantum Polynomial time) is a quantum complexity class",
            "Quantum advantage comes from algorithms that achieve lower complexity classes",
            "Understanding classical complexity is essential to appreciate quantum speedup"
        ];
    }

    /**
     * Get learning objectives for this module
     */
    getLearningObjectives() {
        return this.learningObjectives;
    }

    /**
     * Get detailed information about a specific complexity notation
     */
    getNotationInfo(notation) {
        return this.keyConcepts[notation.toLowerCase()] || null;
    }

    /**
     * Get information about a complexity class
     */
    getComplexityClass(className) {
        return this.complexityClasses[className.toLowerCase()] || null;
    }

    /**
     * Get all complexity classes
     */
    getAllComplexityClasses() {
        return this.complexityClasses;
    }

    /**
     * Get quantum computing connections
     */
    getQuantumConnections() {
        return this.quantumConnections;
    }

    /**
     * Generate practice problems for complexity analysis
     */
    generatePracticeProblems() {
        return [
            {
                code: "for(int i = 0; i < n; i++) { sum += arr[i]; }",
                correctComplexity: "O(n)",
                explanation: "Single loop through n elements"
            },
            {
                code: "for(int i = 0; i < n; i++) { for(int j = 0; j < n; j++) { matrix[i][j] = 0; } }",
                correctComplexity: "O(n²)",
                explanation: "Nested loops, each running n times"
            },
            {
                code: "int mid = n/2; while(mid > 0) { mid = mid/2; }",
                correctComplexity: "O(log n)",
                explanation: "Loop halves the value each iteration"
            }
        ];
    }

    /**
     * Get module overview
     */
    getModuleOverview() {
        return {
            title: "Computational Complexity",
            description: "Understanding how algorithms scale with input size using asymptotic analysis",
            importance: "Foundation for understanding quantum advantage and algorithm efficiency",
            prerequisites: ["Basic programming concepts", "Mathematics fundamentals"],
            learningOutcomes: [
                "Analyze algorithm complexity using Big-O notation",
                "Compare algorithm efficiency objectively",
                "Understand complexity classes and their implications",
                "Apply complexity analysis to quantum algorithms"
            ]
        };
    }

    /**
     * Get overview information (alias for getModuleOverview)
     */
    getOverview() {
        return this.getModuleOverview();
    }

    /**
     * Get key concepts
     */
    getKeyConcepts() {
        return Object.values(this.keyConcepts);
    }

    /**
     * Get practice problems
     */
    getPracticeProblems() {
        return this.generatePracticeProblems();
    }
}

// Export an instance and also export the class as the default for maximum compatibility
export const complexityContent = new ComputationalComplexityContent();
export default ComputationalComplexityContent;
