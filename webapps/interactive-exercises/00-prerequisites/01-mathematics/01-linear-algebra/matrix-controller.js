/**
 * Matrix Controller
 * Manages matrix operations and linear transformations
 */

class MatrixController {
    constructor() {
        this.matrix = [
            [1, 0],
            [0, 1]
        ];
    }

    /**
     * Set matrix values
     */
    setMatrix(m00, m01, m10, m11) {
        this.matrix = [
            [m00, m01],
            [m10, m11]
        ];
    }

    /**
     * Get identity matrix (no transformation)
     */
    getIdentityMatrix() {
        return [
            [1, 0],
            [0, 1]
        ];
    }

    /**
     * Get scale matrix (uniform scaling)
     */
    getScaleMatrix(scale) {
        return [
            [scale, 0],
            [0, scale]
        ];
    }

    /**
     * Get rotation matrix (angle in radians)
     */
    getRotationMatrix(angle) {
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        return [
            [cos, -sin],
            [sin, cos]
        ];
    }

    /**
     * Get shear matrix
     */
    getShearMatrix(shearX, shearY = 0) {
        return [
            [1, shearX],
            [shearY, 1]
        ];
    }

    /**
     * Get reflection matrix (across X-axis)
     */
    getReflectionMatrix() {
        return [
            [1, 0],
            [0, -1]
        ];
    }

    /**
     * Multiply matrix by vector
     */
    multiplyMatrixVector(matrix, vector) {
        return {
            x: matrix[0][0] * vector.x + matrix[0][1] * vector.y,
            y: matrix[1][0] * vector.x + matrix[1][1] * vector.y
        };
    }

    /**
     * Multiply two 2x2 matrices
     */
    multiplyMatrices(m1, m2) {
        return [
            [
                m1[0][0] * m2[0][0] + m1[0][1] * m2[1][0],
                m1[0][0] * m2[0][1] + m1[0][1] * m2[1][1]
            ],
            [
                m1[1][0] * m2[0][0] + m1[1][1] * m2[1][0],
                m1[1][0] * m2[0][1] + m1[1][1] * m2[1][1]
            ]
        ];
    }

    /**
     * Calculate determinant
     */
    getDeterminant(matrix) {
        return matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0];
    }

    /**
     * Check if matrix is invertible
     */
    isInvertible(matrix) {
        return Math.abs(this.getDeterminant(matrix)) > 0.0001;
    }

    /**
     * Get inverse matrix
     */
    getInverse(matrix) {
        const det = this.getDeterminant(matrix);
        if (Math.abs(det) < 0.0001) {
            return null; // Not invertible
        }

        return [
            [matrix[1][1] / det, -matrix[0][1] / det],
            [-matrix[1][0] / det, matrix[0][0] / det]
        ];
    }

    /**
     * Calculate trace (sum of diagonal elements)
     */
    getTrace(matrix) {
        return matrix[0][0] + matrix[1][1];
    }

    /**
     * Get transpose
     */
    getTranspose(matrix) {
        return [
            [matrix[0][0], matrix[1][0]],
            [matrix[0][1], matrix[1][1]]
        ];
    }

    /**
     * Check if matrix is symmetric
     */
    isSymmetric(matrix) {
        const eps = 0.0001;
        return Math.abs(matrix[0][1] - matrix[1][0]) < eps;
    }

    /**
     * Format matrix for display
     */
    formatMatrix(matrix) {
        return `[${matrix[0][0].toFixed(2)}, ${matrix[0][1].toFixed(2)}]\n[${matrix[1][0].toFixed(2)}, ${matrix[1][1].toFixed(2)}]`;
    }

    /**
     * Get basis vectors after transformation
     */
    getTransformedBasis(matrix) {
        return {
            i: { x: matrix[0][0], y: matrix[1][0] },
            j: { x: matrix[0][1], y: matrix[1][1] }
        };
    }
}
