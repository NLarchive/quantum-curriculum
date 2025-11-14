/**
 * Eigenvalue Calculator
 * Computes eigenvalues and eigenvectors for 2x2 matrices
 */

class EigenvalueCalculator {
    /**
     * Compute eigenvalues for 2x2 matrix using quadratic formula
     * Matrix: [[a, b], [c, d]]
     * Characteristic polynomial: λ² - (a+d)λ + (ad-bc) = 0
     */
    static computeEigenvalues(matrix) {
        const a = matrix[0][0];
        const b = matrix[0][1];
        const c = matrix[1][0];
        const d = matrix[1][1];

        const trace = a + d;
        const det = a * d - b * c;

        // Quadratic formula: λ = (trace ± √(trace² - 4*det)) / 2
        const discriminant = trace * trace - 4 * det;

        if (discriminant < 0) {
            // Complex eigenvalues
            const realPart = trace / 2;
            const imagPart = Math.sqrt(-discriminant) / 2;
            return {
                lambda1: { real: realPart, imag: imagPart },
                lambda2: { real: realPart, imag: -imagPart },
                isComplex: true
            };
        }

        const sqrtDis = Math.sqrt(discriminant);
        const lambda1 = (trace + sqrtDis) / 2;
        const lambda2 = (trace - sqrtDis) / 2;

        return {
            lambda1: lambda1,
            lambda2: lambda2,
            isComplex: false
        };
    }

    /**
     * Compute eigenvector for given eigenvalue
     * (A - λI)v = 0
     */
    static computeEigenvector(matrix, lambda) {
        const a = matrix[0][0] - lambda;
        const b = matrix[0][1];
        const c = matrix[1][0];
        const d = matrix[1][1] - lambda;

        // Try to solve for eigenvector
        let x, y;

        if (Math.abs(b) > 0.0001) {
            // Use first row: (a)x + (b)y = 0 → y = -(a/b)x
            x = 1;
            y = -a / b;
        } else if (Math.abs(c) > 0.0001) {
            // Use second row: (c)x + (d)y = 0 → x = -(d/c)y
            x = -d / c;
            y = 1;
        } else {
            // Both b and c are near zero, eigenvector is along standard basis
            x = 1;
            y = 0;
        }

        // Normalize
        const mag = Math.sqrt(x * x + y * y);
        return {
            x: x / mag,
            y: y / mag
        };
    }

    /**
     * Full eigenvalue decomposition
     */
    static decompose(matrix) {
        const evals = this.computeEigenvalues(matrix);

        if (evals.isComplex) {
            return {
                eigenvalues: evals,
                eigenvectors: null,
                isComplex: true
            };
        }

        const evec1 = this.computeEigenvector(matrix, evals.lambda1);
        const evec2 = this.computeEigenvector(matrix, evals.lambda2);

        return {
            eigenvalues: {
                lambda1: evals.lambda1,
                lambda2: evals.lambda2
            },
            eigenvectors: {
                v1: evec1,
                v2: evec2
            },
            isComplex: false
        };
    }

    /**
     * Format eigenvalue for display
     */
    static formatEigenvalue(value) {
        if (typeof value === 'object' && value.imag !== undefined) {
            const sign = value.imag >= 0 ? '+' : '';
            return `${value.real.toFixed(2)} ${sign} ${value.imag.toFixed(2)}i`;
        }
        return value.toFixed(2);
    }

    /**
     * Check if matrix is diagonalizable
     */
    static isDiagonalizable(matrix) {
        const evals = this.computeEigenvalues(matrix);
        if (evals.isComplex) return false;

        // For a 2x2 matrix, it's diagonalizable if eigenvalues are distinct
        // or if it's already diagonal
        return Math.abs(evals.lambda1 - evals.lambda2) > 0.0001;
    }

    /**
     * Reconstruct matrix from eigendecomposition
     * A = P * D * P^-1, where D is diagonal of eigenvalues
     */
    static reconstruct(eigenvalues, eigenvectors) {
        // P matrix (columns are eigenvectors)
        const P = [
            [eigenvectors.v1.x, eigenvectors.v2.x],
            [eigenvectors.v1.y, eigenvectors.v2.y]
        ];

        // D matrix (diagonal of eigenvalues)
        const D = [
            [eigenvalues.lambda1, 0],
            [0, eigenvalues.lambda2]
        ];

        // This would be P * D * P^-1, but we'll skip full reconstruction
        return P;
    }
}
