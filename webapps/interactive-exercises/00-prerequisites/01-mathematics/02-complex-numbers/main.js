/**
 * Complex Numbers - Main Controller
 */

const complexCtrl = new ComplexController();
let argandViz, operationViz, eulerViz, rootsViz;

document.addEventListener('DOMContentLoaded', function() {
    initializeRepresentationExercise();
    initializeArithmeticExercise();
    initializeEulerExercise();
    initializeRootsExercise();
});

/**
 * Exercise 1: Complex Representation
 */
function initializeRepresentationExercise() {
    argandViz = new ArgandVisualizer('argandCanvas');
    
    // Rectangular to Polar conversion
    document.getElementById('rect-to-polar-btn').addEventListener('click', function() {
        const real = parseFloat(document.getElementById('rect-real').value);
        const imag = parseFloat(document.getElementById('rect-imag').value);
        
        const z = new ComplexNumber(real, imag);
        const polar = z.toPolar();
        
        // Update polar form inputs
        document.getElementById('polar-r').value = polar.r.toFixed(3);
        document.getElementById('polar-theta').value = polar.theta.toFixed(3);
        
        // Update display
        updateComplexDisplay(z);
        
        // Visualize
        argandViz.visualizeComplex(z, true);
    });
    
    // Polar to Rectangular conversion
    document.getElementById('polar-to-rect-btn').addEventListener('click', function() {
        const r = parseFloat(document.getElementById('polar-r').value);
        const theta = parseFloat(document.getElementById('polar-theta').value);
        
        const z = ComplexNumber.fromPolar(r, theta);
        
        // Update rectangular form inputs
        document.getElementById('rect-real').value = z.real.toFixed(3);
        document.getElementById('rect-imag').value = z.imag.toFixed(3);
        
        // Update display
        updateComplexDisplay(z);
        
        // Visualize
        argandViz.visualizeComplex(z, true);
    });
    
    // Initial visualization
    document.getElementById('rect-to-polar-btn').click();
}

function updateComplexDisplay(z) {
    const polar = z.toPolar();
    
    document.getElementById('display-rectangular').textContent = z.toString(2);
    document.getElementById('display-polar').innerHTML = `${polar.r.toFixed(2)}e<sup>i${polar.theta.toFixed(2)}</sup>`;
    document.getElementById('display-modulus').textContent = polar.r.toFixed(3);
    
    const degrees = (polar.theta * 180 / Math.PI).toFixed(1);
    document.getElementById('display-argument').textContent = `${polar.theta.toFixed(3)} rad (${degrees}°)`;
    
    const conj = z.conjugate();
    document.getElementById('display-conjugate').textContent = conj.toString(2);
}

/**
 * Exercise 2: Complex Arithmetic
 */
function initializeArithmeticExercise() {
    operationViz = new ArgandVisualizer('operationCanvas');
    
    const operationSelect = document.getElementById('complex-operation');
    const z2Group = document.getElementById('z2-group');
    const powerGroup = document.getElementById('power-group');
    
    // Show/hide inputs based on operation
    operationSelect.addEventListener('change', function() {
        const op = this.value;
        z2Group.style.display = (op === 'conjugate' || op === 'power') ? 'none' : 'block';
        powerGroup.style.display = (op === 'power') ? 'block' : 'none';
    });
    
    document.getElementById('compute-complex-btn').addEventListener('click', function() {
        try {
            const z1Str = document.getElementById('z1-input').value;
            const z2Str = document.getElementById('z2-input').value;
            const operation = document.getElementById('complex-operation').value;
            
            const z1 = ComplexNumber.fromString(z1Str);
            let z2, result, resultText;
            
            switch(operation) {
                case 'add':
                    z2 = ComplexNumber.fromString(z2Str);
                    result = z1.add(z2);
                    resultText = `${z1.toString()} + ${z2.toString()} = ${result.toString()}`;
                    operationViz.visualizeOperation(z1, z2, result, 'add');
                    break;
                    
                case 'subtract':
                    z2 = ComplexNumber.fromString(z2Str);
                    result = z1.subtract(z2);
                    resultText = `${z1.toString()} - ${z2.toString()} = ${result.toString()}`;
                    operationViz.visualizeOperation(z1, z2, result, 'subtract');
                    break;
                    
                case 'multiply':
                    z2 = ComplexNumber.fromString(z2Str);
                    result = z1.multiply(z2);
                    const p1 = z1.toPolar();
                    const p2 = z2.toPolar();
                    const pR = result.toPolar();
                    resultText = `${z1.toString()} × ${z2.toString()} = ${result.toString()}<br>`;
                    resultText += `Polar: (${p1.r.toFixed(2)}·e<sup>i${p1.theta.toFixed(2)}</sup>) × (${p2.r.toFixed(2)}·e<sup>i${p2.theta.toFixed(2)}</sup>) = ${pR.r.toFixed(2)}·e<sup>i${pR.theta.toFixed(2)}</sup>`;
                    operationViz.visualizeOperation(z1, z2, result, 'multiply');
                    break;
                    
                case 'divide':
                    z2 = ComplexNumber.fromString(z2Str);
                    result = z1.divide(z2);
                    resultText = `${z1.toString()} ÷ ${z2.toString()} = ${result.toString()}`;
                    operationViz.visualizeOperation(z1, z2, result, 'divide');
                    break;
                    
                case 'conjugate':
                    result = z1.conjugate();
                    resultText = `Conjugate of ${z1.toString()} = ${result.toString()}<br>`;
                    resultText += `Note: z · z* = |z|² = ${(z1.modulus ** 2).toFixed(3)}`;
                    operationViz.visualizeOperation(z1, null, result, 'conjugate');
                    break;
                    
                case 'power':
                    const n = parseInt(document.getElementById('power-input').value);
                    result = z1.power(n);
                    const polar = z1.toPolar();
                    const polarResult = result.toPolar();
                    resultText = `${z1.toString()}<sup>${n}</sup> = ${result.toString()}<br>`;
                    resultText += `De Moivre: (${polar.r.toFixed(2)}·e<sup>i${polar.theta.toFixed(2)}</sup>)<sup>${n}</sup> = ${polarResult.r.toFixed(2)}·e<sup>i${polarResult.theta.toFixed(2)}</sup>`;
                    operationViz.visualizeOperation(z1, null, result, 'power');
                    break;
            }
            
            document.getElementById('complex-result').innerHTML = resultText;
            
        } catch (error) {
            document.getElementById('complex-result').textContent = 'Error: ' + error.message;
        }
    });
    
    // Initial computation
    document.getElementById('compute-complex-btn').click();
}

/**
 * Exercise 3: Euler's Formula
 */
function initializeEulerExercise() {
    eulerViz = new ArgandVisualizer('eulerCanvas');
    
    const thetaSlider = document.getElementById('theta-slider');
    const thetaDisplay = document.getElementById('theta-display');
    
    function updateEuler() {
        const theta = parseFloat(thetaSlider.value);
        const degrees = (theta * 180 / Math.PI).toFixed(1);
        
        thetaDisplay.textContent = `${theta.toFixed(2)} rad (${degrees}°)`;
        
        const z = ComplexNumber.fromPolar(1, theta);
        
        document.getElementById('euler-exponential').innerHTML = `e<sup>i${theta.toFixed(2)}</sup>`;
        document.getElementById('euler-rectangular').textContent = z.toString(3);
        document.getElementById('euler-cosine').textContent = Math.cos(theta).toFixed(3);
        document.getElementById('euler-sine').textContent = Math.sin(theta).toFixed(3);
        
        eulerViz.visualizeEuler(theta);
    }
    
    thetaSlider.addEventListener('input', updateEuler);
    
    // Special values buttons
    document.querySelectorAll('[data-theta]').forEach(btn => {
        btn.addEventListener('click', function() {
            thetaSlider.value = this.dataset.theta;
            updateEuler();
        });
    });
    
    // Initial visualization
    updateEuler();
}

/**
 * Exercise 4: Roots of Unity
 */
function initializeRootsExercise() {
    rootsViz = new ComplexController();
    rootsViz.setCanvas('rootsCanvas');
    
    document.getElementById('compute-roots-btn').addEventListener('click', function() {
        const n = parseInt(document.getElementById('root-order').value);
        
        if (n < 2 || n > 16) {
            document.getElementById('roots-result').textContent = 'Please enter n between 2 and 16';
            return;
        }
        
        const roots = [];
        let resultHTML = `<strong>${n}th Roots of Unity:</strong><br><br>`;
        
        for (let k = 0; k < n; k++) {
            const theta = 2 * Math.PI * k / n;
            const z = ComplexNumber.fromPolar(1, theta);
            roots.push(z);
            
            resultHTML += `ω<sub>${k}</sub> = e<sup>i·2π·${k}/${n}</sup> = ${z.toString(3)}<br>`;
        }
        
        resultHTML += `<br><strong>Verification:</strong> Sum = ${roots.reduce((sum, z) => sum.add(z), new ComplexNumber(0, 0)).toString(3)} ≈ 0`;
        
        document.getElementById('roots-result').innerHTML = resultHTML;
        
        // Visualize
        rootsViz.drawRootsOfUnity(n);
    });
    
    // Initial computation
    document.getElementById('compute-roots-btn').click();
}
