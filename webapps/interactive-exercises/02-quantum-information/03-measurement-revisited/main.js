/**
 * Measurement Revisited Exercise - Main Controller
 */

let controller;

document.addEventListener('DOMContentLoaded', function() {
    controller = new MeasurementRevisitedController();
    initializeObservableSelector();
    initializeMeasurement();
    initializeExpectationValue();
    initializeUncertaintyPrinciple();
});

/**
 * Initialize observable selector
 */
function initializeObservableSelector() {
    const btnZ = document.getElementById('obs-z-btn');
    const btnX = document.getElementById('obs-x-btn');
    const btnY = document.getElementById('obs-y-btn');

    [btnZ, btnX, btnY].forEach((btn, idx) => {
        if (!btn) return;
        const obsName = ['Z', 'X', 'Y'][idx];
        btn.addEventListener('click', function() {
            selectObservable(obsName);
        });
    });
}

/**
 * Select and display observable
 */
function selectObservable(obsName) {
    const buttons = document.querySelectorAll('.observable-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    
    event.target.classList.add('active');
    
    const observable = controller.getObservable(obsName);
    displayObservable(observable);
}

/**
 * Display observable information
 */
function displayObservable(observable) {
    const infoDiv = document.getElementById('observable-info');
    if (!infoDiv) return;

    let html = `<h3>${observable.name}</h3>
        <div class="matrix-display">
            <code>Matrix representation</code>
        </div>`;
    
    infoDiv.innerHTML = html;
}

/**
 * Initialize measurement
 */
function initializeMeasurement() {
    const measureBtn = document.getElementById('measure-observable-btn');
    if (!measureBtn) return;

    measureBtn.addEventListener('click', function() {
        const selectedBtn = document.querySelector('.observable-btn.active');
        if (!selectedBtn) {
            alert('Please select an observable first');
            return;
        }

        const obsName = selectedBtn.textContent.trim().split('\n')[0];
        const observable = controller.getObservable(obsName);
        const result = controller.measureWithProjection(observable);
        
        displayMeasurementResult(result);
    });
}

/**
 * Display measurement result
 */
function displayMeasurementResult(result) {
    const resultsDiv = document.getElementById('measurement-results');
    if (!resultsDiv) return;

    const html = `<div class="measurement-item">
        <p><strong>Observable:</strong> ${result.observable}</p>
        <p><strong>Eigenvalue:</strong> ${result.eigenvalue}</p>
        <p><strong>Eigenstate:</strong> ${result.eigenstate}</p>
        <p><strong>Probability:</strong> ${(result.probability * 100).toFixed(1)}%</p>
    </div>`;
    
    resultsDiv.innerHTML += html;
}

/**
 * Initialize expectation value calculation
 */
function initializeExpectationValue() {
    const calcBtn = document.getElementById('calc-expectation-btn');
    if (!calcBtn) return;

    calcBtn.addEventListener('click', function() {
        const selectedBtn = document.querySelector('.observable-btn.active');
        if (!selectedBtn) {
            alert('Please select an observable first');
            return;
        }

        const obsName = selectedBtn.textContent.trim().split('\n')[0];
        const observable = controller.getObservable(obsName);
        const expValue = controller.calculateExpectationValue(observable);
        const variance = controller.calculateVariance(observable);
        const uncertainty = controller.calculateUncertainty(observable);
        
        displayExpectationValue(expValue, variance, uncertainty);
    });
}

/**
 * Display expectation value
 */
function displayExpectationValue(value, variance, uncertainty) {
    const div = document.getElementById('expectation-display');
    if (!div) return;

    const html = `<h4>Observable Statistics</h4>
        <p><strong>⟨O⟩ (Expectation Value):</strong> ${value.toFixed(4)}</p>
        <p><strong>Var(O) (Variance):</strong> ${variance.toFixed(4)}</p>
        <p><strong>ΔO (Standard Deviation):</strong> ${uncertainty.toFixed(4)}</p>`;
    
    div.innerHTML = html;
    div.style.display = 'block';
}

/**
 * Initialize uncertainty principle demonstration
 */
function initializeUncertaintyPrinciple() {
    const demoBtn = document.getElementById('uncertainty-demo-btn');
    if (!demoBtn) return;

    demoBtn.addEventListener('click', function() {
        const obsX = controller.getObservable('X');
        const obsZ = controller.getObservable('Z');
        
        const uncX = controller.calculateUncertainty(obsX);
        const uncZ = controller.calculateUncertainty(obsZ);
        const product = uncX * uncZ;
        
        const div = document.getElementById('uncertainty-result');
        if (div) {
            const html = `<p><strong>ΔX · ΔZ = ${product.toFixed(4)}</strong></p>
                <p>Uncertainty Principle requires: ΔX · ΔZ ≥ ℏ/2 = 0.5</p>
                <p>Condition satisfied: <strong>${product >= 0.5 ? 'YES' : 'NO'}</strong></p>`;
            div.innerHTML = html;
            div.style.display = 'block';
        }
    });
}
