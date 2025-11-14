/**
 * Linear Algebra - Main Controller
 */

const vectorCtrl = new VectorController();
const matrixCtrl = new MatrixController();

document.addEventListener('DOMContentLoaded', function() {
    initializeVectorExercise();
    initializeOperationsExercise();
    initializeTransformExercise();
    initializeEigenvalueExercise();
});

/**
 * Exercise 1: Vector Visualization
 */
function initializeVectorExercise() {
    vectorCtrl.setCanvas('vectorCanvas');
    
    const drawBtn = document.getElementById('draw-vector-btn');
    drawBtn.addEventListener('click', function() {
        const x = parseFloat(document.getElementById('vec-x').value);
        const y = parseFloat(document.getElementById('vec-y').value);

        // Clear canvas and redraw
        vectorCtrl.ctx.clearRect(0, 0, vectorCtrl.canvas.width, vectorCtrl.canvas.height);
        vectorCtrl.drawGrid();
        vectorCtrl.drawVector(x, y);

        // Update properties
        const mag = vectorCtrl.getMagnitude(x, y);
        const angle = vectorCtrl.getAngle(x, y);
        const unit = vectorCtrl.getUnitVector(x, y);

        document.getElementById('vector-magnitude').textContent = mag.toFixed(2);
        document.getElementById('vector-angle').textContent = angle.toFixed(1) + '°';
        document.getElementById('vector-unit').textContent = `(${unit.x.toFixed(2)}, ${unit.y.toFixed(2)})`;
    });

    // Initial draw
    drawBtn.click();
}

/**
 * Exercise 2: Vector Operations
 */
function initializeOperationsExercise() {
    const operationCtrl = new VectorController();
    operationCtrl.setCanvas('operationCanvas');
    
    const computeBtn = document.getElementById('compute-operation-btn');
    const operationType = document.getElementById('operation-type');

    computeBtn.addEventListener('click', function() {
        const vecA = {
            x: parseFloat(document.getElementById('vec-a-x').value),
            y: parseFloat(document.getElementById('vec-a-y').value)
        };
        const vecB = {
            x: parseFloat(document.getElementById('vec-b-x').value),
            y: parseFloat(document.getElementById('vec-b-y').value)
        };

        const type = operationType.value;
        let result, resultText;

        operationCtrl.ctx.clearRect(0, 0, operationCtrl.canvas.width, operationCtrl.canvas.height);
        operationCtrl.drawGrid();

        switch(type) {
            case 'add':
                result = operationCtrl.addVectors(vecA, vecB);
                operationCtrl.drawVector(vecA.x, vecA.y, '#667eea', 'A');
                operationCtrl.drawVector(vecB.x, vecB.y, '#764ba2', 'B');
                operationCtrl.drawVector(result.x, result.y, '#ff6b6b', 'A+B');
                resultText = `Result: (${result.x.toFixed(2)}, ${result.y.toFixed(2)})`;
                break;

            case 'subtract':
                result = operationCtrl.subtractVectors(vecA, vecB);
                operationCtrl.drawVector(vecA.x, vecA.y, '#667eea', 'A');
                operationCtrl.drawVector(vecB.x, vecB.y, '#764ba2', 'B');
                operationCtrl.drawVector(result.x, result.y, '#ffd700', 'A-B');
                resultText = `Result: (${result.x.toFixed(2)}, ${result.y.toFixed(2)})`;
                break;

            case 'dot':
                result = operationCtrl.dotProduct(vecA, vecB);
                operationCtrl.drawVector(vecA.x, vecA.y, '#667eea', 'A');
                operationCtrl.drawVector(vecB.x, vecB.y, '#764ba2', 'B');
                resultText = `A · B = ${result.toFixed(2)}<br>Interpretation: ${result > 0 ? 'Vectors point in similar directions' : result < 0 ? 'Vectors point in opposite directions' : 'Vectors are orthogonal'}`;
                break;

            case 'cross':
                result = operationCtrl.crossProduct(vecA, vecB);
                operationCtrl.drawVector(vecA.x, vecA.y, '#667eea', 'A');
                operationCtrl.drawVector(vecB.x, vecB.y, '#764ba2', 'B');
                resultText = `A × B = ${result.toFixed(2)}<br>Interpretation: ${Math.abs(result) > 0.01 ? 'Vectors are not parallel' : 'Vectors are parallel'}`;
                break;
        }

        document.getElementById('operation-result').innerHTML = resultText;
    });

    // Initial computation
    computeBtn.click();
}

/**
 * Exercise 3: Matrix Transformations
 */
function initializeTransformExercise() {
    const transformCtrl = new VectorController();
    transformCtrl.setCanvas('transformCanvas');

    const applyBtn = document.getElementById('apply-transform-btn');
    const presetButtons = document.querySelectorAll('.preset-transforms .btn');

    function readMatrixFromInputs() {
        const m00 = parseFloat(document.getElementById('matrix-00').value);
        const m01 = parseFloat(document.getElementById('matrix-01').value);
        const m10 = parseFloat(document.getElementById('matrix-10').value);
        const m11 = parseFloat(document.getElementById('matrix-11').value);
        return [[m00, m01], [m10, m11]];
    }

    function setMatrixInputs(matrix) {
        document.getElementById('matrix-00').value = matrix[0][0].toFixed(2);
        document.getElementById('matrix-01').value = matrix[0][1].toFixed(2);
        document.getElementById('matrix-10').value = matrix[1][0].toFixed(2);
        document.getElementById('matrix-11').value = matrix[1][1].toFixed(2);
    }

    // Preset transformations
    document.getElementById('preset-identity').addEventListener('click', function() {
        setMatrixInputs(matrixCtrl.getIdentityMatrix());
    });

    document.getElementById('preset-scale').addEventListener('click', function() {
        setMatrixInputs(matrixCtrl.getScaleMatrix(2));
    });

    document.getElementById('preset-rotate').addEventListener('click', function() {
        setMatrixInputs(matrixCtrl.getRotationMatrix(Math.PI / 4)); // 45 degrees
    });

    document.getElementById('preset-shear').addEventListener('click', function() {
        setMatrixInputs(matrixCtrl.getShearMatrix(0.5, 0));
    });

    document.getElementById('preset-reflect').addEventListener('click', function() {
        setMatrixInputs(matrixCtrl.getReflectionMatrix());
    });

    applyBtn.addEventListener('click', function() {
        const matrix = readMatrixFromInputs();
        const inputVec = {
            x: parseFloat(document.getElementById('transform-x').value),
            y: parseFloat(document.getElementById('transform-y').value)
        };

        const outputVec = matrixCtrl.multiplyMatrixVector(matrix, inputVec);
        const det = matrixCtrl.getDeterminant(matrix);
        const invertible = matrixCtrl.isInvertible(matrix);

        transformCtrl.ctx.clearRect(0, 0, transformCtrl.canvas.width, transformCtrl.canvas.height);
        transformCtrl.drawGrid();

        // Draw original vector
        transformCtrl.drawVector(inputVec.x, inputVec.y, '#667eea', 'input');
        // Draw transformed vector
        transformCtrl.drawVector(outputVec.x, outputVec.y, '#ff6b6b', 'output');

        // Draw basis vectors
        const basis = matrixCtrl.getTransformedBasis(matrix);
        transformCtrl.drawVector(basis.i.x, basis.i.y, '#4ecdc4', 'î\'');
        transformCtrl.drawVector(basis.j.x, basis.j.y, '#95e1d3', 'ĵ\'');

        const resultText = `
            <strong>Transformation Matrix:</strong><br>
            ${matrixCtrl.formatMatrix(matrix)}<br><br>
            <strong>Input Vector:</strong> (${inputVec.x.toFixed(2)}, ${inputVec.y.toFixed(2)})<br>
            <strong>Output Vector:</strong> (${outputVec.x.toFixed(2)}, ${outputVec.y.toFixed(2)})<br><br>
            <strong>Determinant:</strong> ${det.toFixed(2)}<br>
            <strong>Invertible:</strong> ${invertible ? 'Yes' : 'No'}<br>
            <strong>Trace:</strong> ${matrixCtrl.getTrace(matrix).toFixed(2)}
        `;

        document.getElementById('transformResult').innerHTML = resultText;
    });

    // Initial transformation
    applyBtn.click();
}

/**
 * Exercise 4: Eigenvalue Computation
 */
function initializeEigenvalueExercise() {
    const eigenCtrl = new VectorController();
    eigenCtrl.setCanvas('eigenvalueCanvas');

    const computeBtn = document.getElementById('compute-eigenvalues-btn');
    const customSection = document.getElementById('custom-matrix-section');

    // Preset matrices
    document.getElementById('matrix-simple').addEventListener('click', function() {
        setEigenMatrixInputs([[3, 1], [1, 3]]);
    });

    document.getElementById('matrix-rotation').addEventListener('click', function() {
        const angle = Math.PI / 4;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        setEigenMatrixInputs([[cos, -sin], [sin, cos]]);
    });

    document.getElementById('matrix-projection').addEventListener('click', function() {
        setEigenMatrixInputs([[1, 0], [0, 0]]);
    });

    document.getElementById('matrix-custom').addEventListener('click', function() {
        customSection.style.display = 'block';
    });

    function readEigenMatrix() {
        return [
            [parseFloat(document.getElementById('eig-matrix-00').value), parseFloat(document.getElementById('eig-matrix-01').value)],
            [parseFloat(document.getElementById('eig-matrix-10').value), parseFloat(document.getElementById('eig-matrix-11').value)]
        ];
    }

    function setEigenMatrixInputs(matrix) {
        document.getElementById('eig-matrix-00').value = matrix[0][0].toFixed(2);
        document.getElementById('eig-matrix-01').value = matrix[0][1].toFixed(2);
        document.getElementById('eig-matrix-10').value = matrix[1][0].toFixed(2);
        document.getElementById('eig-matrix-11').value = matrix[1][1].toFixed(2);
        customSection.style.display = 'none';
    }

    computeBtn.addEventListener('click', function() {
        const matrix = readEigenMatrix();
        const decomp = EigenvalueCalculator.decompose(matrix);

        eigenCtrl.ctx.clearRect(0, 0, eigenCtrl.canvas.width, eigenCtrl.canvas.height);
        eigenCtrl.drawGrid();

        if (decomp.isComplex) {
            document.getElementById('eigenvalue-result').innerHTML = `
                <strong>Complex Eigenvalues:</strong><br>
                λ₁ = ${EigenvalueCalculator.formatEigenvalue(decomp.eigenvalues.lambda1)}<br>
                λ₂ = ${EigenvalueCalculator.formatEigenvalue(decomp.eigenvalues.lambda2)}<br><br>
                <strong>Note:</strong> This matrix has complex eigenvalues, which means it represents a rotation combined with scaling.
            `;
        } else {
            // Draw eigenvectors
            eigenCtrl.drawVector(decomp.eigenvectors.v1.x * 3, decomp.eigenvectors.v1.y * 3, '#667eea', 'v₁');
            eigenCtrl.drawVector(decomp.eigenvectors.v2.x * 3, decomp.eigenvectors.v2.y * 3, '#764ba2', 'v₂');

            const resultText = `
                <strong>Eigenvalues:</strong><br>
                λ₁ = ${decomp.eigenvalues.lambda1.toFixed(2)}<br>
                λ₂ = ${decomp.eigenvalues.lambda2.toFixed(2)}<br><br>
                <strong>Eigenvectors:</strong><br>
                v₁ = (${decomp.eigenvectors.v1.x.toFixed(2)}, ${decomp.eigenvectors.v1.y.toFixed(2)})<br>
                v₂ = (${decomp.eigenvectors.v2.x.toFixed(2)}, ${decomp.eigenvectors.v2.y.toFixed(2)})<br><br>
                <strong>Interpretation:</strong> The eigenvectors (shown in blue/purple) are directions that only get scaled (not rotated) by the matrix. The eigenvalues tell you how much scaling occurs.
            `;

            document.getElementById('eigenvalue-result').innerHTML = resultText;
        }
    });

    // Initial computation
    setEigenMatrixInputs([[3, 1], [1, 3]]);
    computeBtn.click();
}
